import { isAdminAuthorized, unauthorized } from "@/lib/server/admin-auth";
import {
  isCosmosConfigured,
  searchWaitlistEntries,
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
  const query = url.searchParams.get("q")?.slice(0, 200) || undefined;
  const from = url.searchParams.get("from") || undefined;
  const to = url.searchParams.get("to") || undefined;

  // Make an inclusive "to" cover the whole calendar day.
  const dateTo = to ? `${to}T23:59:59.999Z` : undefined;
  const dateFrom = from ? `${from}T00:00:00.000Z` : undefined;

  try {
    const entries = await searchWaitlistEntries({
      query,
      dateFrom,
      dateTo,
    });
    return Response.json({ entries }, { headers: noStore });
  } catch (err) {
    console.error("[admin/waitlist] search failed:", err);
    return Response.json(
      { error: "Search failed." },
      { status: 500, headers: noStore }
    );
  }
}
