import { isAdminAuthorized, unauthorized } from "@/lib/server/admin-auth";
import {
  isCosmosConfigured,
  dedupeWaitlistEntries,
} from "@/lib/server/cosmos-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Merges waitlist documents that share an email (duplicates from before
 * document ids became deterministic) and deletes the extras. Idempotent.
 */
export async function POST(req: Request) {
  if (!isAdminAuthorized(req)) return unauthorized();

  if (!isCosmosConfigured()) {
    return Response.json(
      { error: "Database is not configured.", notConfigured: true },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const result = await dedupeWaitlistEntries();
    return Response.json(
      { ok: true, ...result },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[admin/waitlist] dedupe failed:", err);
    return Response.json(
      { error: "Merge failed." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
