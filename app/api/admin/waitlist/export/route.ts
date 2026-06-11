import { isAdminAuthorized, unauthorized } from "@/lib/server/admin-auth";
import {
  isCosmosConfigured,
  fetchAllWaitlistEntries,
} from "@/lib/server/cosmos-db";
import type { WaitlistDocument } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COLUMNS: { header: string; get: (e: WaitlistDocument) => string }[] = [
  { header: "createdAt", get: (e) => e.createdAt },
  { header: "name", get: (e) => e.name },
  { header: "email", get: (e) => e.email },
  { header: "company", get: (e) => e.company ?? "" },
  { header: "revenue", get: (e) => e.revenue ?? "" },
  { header: "reason", get: (e) => e.reason ?? "" },
  { header: "tried", get: (e) => (e.tried ?? []).join("; ") },
  { header: "phone", get: (e) => e.phone ?? "" },
  // Older docs predate status — they came from completed submits.
  { header: "status", get: (e) => e.status ?? "complete" },
  { header: "lastStep", get: (e) => (e.lastStep != null ? String(e.lastStep) : "") },
  { header: "paidCallBookedAt", get: (e) => e.paidCallBookedAt ?? "" },
  { header: "paidCallEventUri", get: (e) => e.paidCallEventUri ?? "" },
  { header: "paidCallInviteeUri", get: (e) => e.paidCallInviteeUri ?? "" },
  { header: "updatedAt", get: (e) => e.updatedAt ?? "" },
  { header: "source", get: (e) => e.source ?? "" },
  { header: "utmSource", get: (e) => e.attribution?.utmSource ?? "" },
  { header: "utmMedium", get: (e) => e.attribution?.utmMedium ?? "" },
  { header: "utmCampaign", get: (e) => e.attribution?.utmCampaign ?? "" },
  { header: "utmTerm", get: (e) => e.attribution?.utmTerm ?? "" },
  { header: "utmContent", get: (e) => e.attribution?.utmContent ?? "" },
  { header: "fbclid", get: (e) => e.attribution?.fbclid ?? "" },
  { header: "gclid", get: (e) => e.attribution?.gclid ?? "" },
  { header: "referrer", get: (e) => e.attribution?.referrer ?? "" },
  { header: "landingPage", get: (e) => e.attribution?.landingPage ?? "" },
  {
    header: "posthogSessionId",
    get: (e) => e.attribution?.posthogSessionId ?? "",
  },
  {
    header: "posthogDistinctId",
    get: (e) => e.attribution?.posthogDistinctId ?? "",
  },
  { header: "id", get: (e) => e.id },
];

/** RFC-4180-style escaping: wrap in quotes, double any embedded quotes. */
function csvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export async function GET(req: Request) {
  if (!isAdminAuthorized(req)) return unauthorized();

  if (!isCosmosConfigured()) {
    return Response.json(
      { error: "Database is not configured.", notConfigured: true },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const entries = await fetchAllWaitlistEntries();
    const rows = [
      COLUMNS.map((c) => csvCell(c.header)).join(","),
      ...entries.map((e) =>
        COLUMNS.map((c) => csvCell(c.get(e))).join(",")
      ),
    ];
    // Prepend BOM so Excel reads UTF-8 correctly.
    const csv = "﻿" + rows.join("\r\n");

    const date = new Date().toISOString().slice(0, 10);
    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="waitlist-${date}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[admin/waitlist] export failed:", err);
    return Response.json(
      { error: "Export failed." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
