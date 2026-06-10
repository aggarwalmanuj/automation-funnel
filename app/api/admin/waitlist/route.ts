import { isAdminAuthorized, unauthorized } from "@/lib/server/admin-auth";
import {
  isCosmosConfigured,
  fetchWaitlistEntries,
  countWaitlistEntries,
} from "@/lib/server/cosmos-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

export async function GET(req: Request) {
  if (!isAdminAuthorized(req)) return unauthorized();

  if (!isCosmosConfigured()) {
    return Response.json(
      { error: "Database is not configured.", notConfigured: true },
      { status: 503, headers: noStore }
    );
  }

  const url = new URL(req.url);
  const limit = Number(url.searchParams.get("limit")) || 25;
  const offset = Number(url.searchParams.get("offset")) || 0;

  try {
    const page = await fetchWaitlistEntries(limit, offset);
    const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const last7Days = await countWaitlistEntries(since);
    return Response.json({ ...page, last7Days }, { headers: noStore });
  } catch (err) {
    console.error("[admin/waitlist] list failed:", err);
    return Response.json(
      { error: "Failed to load entries." },
      { status: 500, headers: noStore }
    );
  }
}
