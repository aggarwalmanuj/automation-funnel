import "server-only";

import {
  CosmosClient,
  type Container,
  type SqlQuerySpec,
} from "@azure/cosmos";
import { createHash } from "node:crypto";
import type {
  WaitlistDocument,
  WaitlistInput,
  WaitlistPage,
} from "@/lib/types";

const DATABASE_ID = process.env.COSMOS_DATABASE || "waitlist-db";
const CONTAINER_ID = "waitlist";

const NAME_MAX = 200;
const COMPANY_MAX = 200;
const REASON_MAX = 5000;

/** True when the env vars needed to talk to Cosmos are present. */
export function isCosmosConfigured(): boolean {
  return Boolean(process.env.COSMOS_ENDPOINT && process.env.COSMOS_KEY);
}

// ── Lazy singletons ────────────────────────────────────────────────────────
let client: CosmosClient | null = null;
let initPromise: Promise<Container> | null = null;

function getClient(): CosmosClient {
  if (!isCosmosConfigured()) {
    throw new Error("Cosmos DB is not configured (missing COSMOS_ENDPOINT / COSMOS_KEY).");
  }
  if (!client) {
    client = new CosmosClient({
      endpoint: process.env.COSMOS_ENDPOINT!,
      key: process.env.COSMOS_KEY!,
    });
  }
  return client;
}

/**
 * Creates the database + container if they don't exist. Runs at most once per
 * process — the promise is cached so concurrent requests share one init.
 */
function ensureInitialized(): Promise<Container> {
  if (!initPromise) {
    initPromise = (async () => {
      const c = getClient();
      const { database } = await c.databases.createIfNotExists({
        id: DATABASE_ID,
      });
      const { container } = await database.containers.createIfNotExists({
        id: CONTAINER_ID,
        partitionKey: { paths: ["/email"] },
      });
      return container;
    })().catch((err) => {
      // Reset so a transient failure can be retried on the next request.
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

function clip(value: string | undefined, max: number): string | undefined {
  if (value == null) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, max);
}

/**
 * Deterministic document id per email. Concurrent first-time saves (the form
 * fires one per Continue click) would otherwise both pass the existence check
 * and both create a row; with the same id, Cosmos rejects the second create
 * (409) and the caller merges instead. One document per email, guaranteed.
 * (Hashed rather than the raw email: Cosmos ids forbid some characters.)
 */
function emailDocId(email: string): string {
  return createHash("sha256").update(email).digest("hex");
}

function isConflict(err: unknown): boolean {
  return (err as { code?: number })?.code === 409;
}

// ── Writes ───────────────────────────────────────────────────────────────
/**
 * Email-keyed upsert so the form can save progress at every step:
 * - no document yet → create one (status "partial" mid-form, "complete" on submit)
 * - existing partial → merge in the newer answers
 * - existing complete → never clobbered; a re-submit reports "duplicate"
 */
export async function upsertWaitlistEntry(
  input: WaitlistInput
): Promise<
  | { status: "created"; id: string }
  | { status: "updated"; id: string }
  | { status: "duplicate" }
> {
  const container = await ensureInitialized();
  const email = input.email.trim().toLowerCase();
  const now = new Date().toISOString();

  const fields = {
    name: clip(input.name, NAME_MAX) ?? "",
    company: clip(input.company, COMPANY_MAX),
    reason: clip(input.reason, REASON_MAX),
    revenue: clip(input.revenue, 50),
    tried: Array.isArray(input.tried)
      ? input.tried.slice(0, 20).map((t) => String(t).slice(0, 200))
      : undefined,
    phone: clip(input.phone, 50),
  };
  const status = input.status ?? "complete";

  const mergeInto = async (
    existing: WaitlistDocument
  ): Promise<{ status: "updated"; id: string } | { status: "duplicate" }> => {
    // Docs without a status predate partial saves — they came from final submits.
    if ((existing.status ?? "complete") === "complete") {
      return { status: "duplicate" };
    }
    const merged: WaitlistDocument = {
      ...existing,
      name: fields.name || existing.name,
      company: fields.company ?? existing.company,
      reason: fields.reason ?? existing.reason,
      revenue: fields.revenue ?? existing.revenue,
      tried: fields.tried ?? existing.tried,
      phone: fields.phone ?? existing.phone,
      status,
      lastStep:
        Math.max(existing.lastStep ?? 0, input.lastStep ?? 0) || undefined,
      // First touch wins; only fill in when the earlier save had none.
      attribution: existing.attribution ?? input.attribution,
      updatedAt: now,
    };
    await container.item(existing.id, email).replace(merged);
    return { status: "updated", id: existing.id };
  };

  const existing = await findByEmail(container, email);
  if (existing) return mergeInto(existing);

  const doc: WaitlistDocument = {
    id: emailDocId(email),
    email,
    ...fields,
    status,
    lastStep: input.lastStep,
    createdAt: now,
    updatedAt: now,
    source: clip(input.source, 500),
    attribution: input.attribution,
  };
  try {
    await container.items.create(doc);
    return { status: "created", id: doc.id };
  } catch (err) {
    // A concurrent save won the create; fold this one into the winner.
    if (!isConflict(err)) throw err;
    const winner = await findByEmail(container, email);
    if (!winner) throw err;
    return mergeInto(winner);
  }
}

/** Single-partition lookup; works for legacy docs with random UUID ids too. */
async function findByEmail(
  container: Container,
  email: string
): Promise<WaitlistDocument | undefined> {
  const spec: SqlQuerySpec = {
    query: "SELECT TOP 1 * FROM c WHERE c.email = @email",
    parameters: [{ name: "@email", value: email }],
  };
  const { resources } = await container.items
    .query<WaitlistDocument>(spec, { partitionKey: email })
    .fetchAll();
  return resources[0];
}

/**
 * Records that a lead booked the paid Clarity Call via the Calendly embed.
 * Keyed by email like everything else. If no document exists (a booking
 * without a waitlist submission), a minimal one is created so a paying lead
 * is never dropped. First booking wins; repeat events don't overwrite it.
 */
export async function markPaidCallBooked(
  email: string,
  info: { eventUri?: string; inviteeUri?: string }
): Promise<{ status: "created" | "updated" }> {
  const container = await ensureInitialized();
  const key = email.trim().toLowerCase();
  const now = new Date().toISOString();

  const mergeInto = async (existing: WaitlistDocument) => {
    const merged: WaitlistDocument = {
      ...existing,
      paidCallBookedAt: existing.paidCallBookedAt ?? now,
      paidCallEventUri: existing.paidCallEventUri ?? clip(info.eventUri, 500),
      paidCallInviteeUri:
        existing.paidCallInviteeUri ?? clip(info.inviteeUri, 500),
      updatedAt: now,
    };
    await container.item(existing.id, key).replace(merged);
    return { status: "updated" as const };
  };

  const existing = await findByEmail(container, key);
  if (existing) return mergeInto(existing);

  const doc: WaitlistDocument = {
    id: emailDocId(key),
    name: "",
    email: key,
    status: "partial",
    createdAt: now,
    updatedAt: now,
    paidCallBookedAt: now,
    paidCallEventUri: clip(info.eventUri, 500),
    paidCallInviteeUri: clip(info.inviteeUri, 500),
    source: "paid-call-booking",
  };
  try {
    await container.items.create(doc);
    return { status: "created" };
  } catch (err) {
    if (!isConflict(err)) throw err;
    const winner = await findByEmail(container, key);
    if (!winner) throw err;
    return mergeInto(winner);
  }
}

/**
 * One-off cleanup for duplicates created before ids became deterministic:
 * per email, keep the oldest document (preserves the original signup time),
 * fold newer answers into it, and delete the extras. Safe to run repeatedly.
 */
export async function dedupeWaitlistEntries(): Promise<{
  groups: number;
  deleted: number;
}> {
  const container = await ensureInitialized();
  const all = await fetchAllWaitlistEntries();

  const byEmail = new Map<string, WaitlistDocument[]>();
  for (const doc of all) {
    const list = byEmail.get(doc.email) ?? [];
    list.push(doc);
    byEmail.set(doc.email, list);
  }

  let groups = 0;
  let deleted = 0;
  for (const [email, docs] of byEmail) {
    if (docs.length < 2) continue;
    groups++;

    const asc = [...docs].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const keeper = asc[0];
    const merged: WaitlistDocument = { ...keeper };
    for (const d of asc.slice(1)) {
      // Newer answers win for content fields; completion/booking are sticky.
      merged.name = d.name || merged.name;
      merged.company = d.company ?? merged.company;
      merged.reason = d.reason ?? merged.reason;
      merged.revenue = d.revenue ?? merged.revenue;
      merged.tried = d.tried ?? merged.tried;
      merged.phone = d.phone ?? merged.phone;
      merged.lastStep =
        Math.max(merged.lastStep ?? 0, d.lastStep ?? 0) || undefined;
      if ((d.status ?? "complete") === "complete") merged.status = "complete";
      merged.paidCallBookedAt = merged.paidCallBookedAt ?? d.paidCallBookedAt;
      merged.paidCallEventUri = merged.paidCallEventUri ?? d.paidCallEventUri;
      merged.paidCallInviteeUri =
        merged.paidCallInviteeUri ?? d.paidCallInviteeUri;
      merged.attribution = merged.attribution ?? d.attribution;
    }
    merged.updatedAt = new Date().toISOString();

    await container.item(keeper.id, email).replace(merged);
    for (const d of asc.slice(1)) {
      await container.item(d.id, email).delete();
      deleted++;
    }
  }
  return { groups, deleted };
}

// ── Reads ──────────────────────────────────────────────────────────────────
export async function fetchWaitlistEntries(
  pageSize = 25,
  offset = 0
): Promise<WaitlistPage> {
  const container = await ensureInitialized();
  const limit = Math.max(1, Math.min(pageSize, 100));
  const safeOffset = Math.max(0, offset);

  // Fetch one extra row to learn hasMore in a single round trip.
  const spec: SqlQuerySpec = {
    query:
      "SELECT * FROM c ORDER BY c.createdAt DESC OFFSET @offset LIMIT @limit",
    parameters: [
      { name: "@offset", value: safeOffset },
      { name: "@limit", value: limit + 1 },
    ],
  };
  const { resources } = await container.items
    .query<WaitlistDocument>(spec)
    .fetchAll();

  const hasMore = resources.length > limit;
  const entries = hasMore ? resources.slice(0, limit) : resources;
  const total = await countWaitlistEntries();

  return {
    entries,
    hasMore,
    nextOffset: hasMore ? safeOffset + limit : null,
    total,
  };
}

export async function searchWaitlistEntries(params: {
  query?: string;
  dateFrom?: string;
  dateTo?: string;
  limit?: number;
}): Promise<WaitlistDocument[]> {
  const container = await ensureInitialized();
  const conditions: string[] = [];
  const parameters: SqlQuerySpec["parameters"] = [];

  const q = params.query?.trim().toLowerCase();
  if (q) {
    conditions.push(
      "(CONTAINS(LOWER(c.name), @q) OR CONTAINS(LOWER(c.email), @q) OR CONTAINS(LOWER(c.company), @q))"
    );
    parameters.push({ name: "@q", value: q });
  }
  if (params.dateFrom) {
    conditions.push("c.createdAt >= @from");
    parameters.push({ name: "@from", value: params.dateFrom });
  }
  if (params.dateTo) {
    conditions.push("c.createdAt <= @to");
    parameters.push({ name: "@to", value: params.dateTo });
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const limit = Math.max(1, Math.min(params.limit ?? 100, 200));
  parameters.push({ name: "@limit", value: limit });

  const spec: SqlQuerySpec = {
    query: `SELECT * FROM c ${where} ORDER BY c.createdAt DESC OFFSET 0 LIMIT @limit`,
    parameters,
  };
  const { resources } = await container.items
    .query<WaitlistDocument>(spec)
    .fetchAll();
  return resources;
}

export async function countWaitlistEntries(since?: string): Promise<number> {
  const container = await ensureInitialized();
  const spec: SqlQuerySpec = since
    ? {
        query: "SELECT VALUE COUNT(1) FROM c WHERE c.createdAt >= @since",
        parameters: [{ name: "@since", value: since }],
      }
    : { query: "SELECT VALUE COUNT(1) FROM c", parameters: [] };
  const { resources } = await container.items.query<number>(spec).fetchAll();
  return resources[0] ?? 0;
}

/** Streams every entry (newest first) for CSV export. */
export async function fetchAllWaitlistEntries(): Promise<WaitlistDocument[]> {
  const container = await ensureInitialized();
  const spec: SqlQuerySpec = {
    query: "SELECT * FROM c ORDER BY c.createdAt DESC",
    parameters: [],
  };
  const { resources } = await container.items
    .query<WaitlistDocument>(spec)
    .fetchAll();
  return resources;
}
