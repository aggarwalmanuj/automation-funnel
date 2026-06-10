import { isCosmosConfigured, markPaidCallBooked } from "@/lib/server/cosmos-db";
import { bookingSchema } from "@/lib/server/validation";
import { rateLimit, clientIp } from "@/lib/server/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8 * 1024;

function json(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

/**
 * Called by the waitlist modal when the Calendly embed reports a scheduled
 * event. Best-effort, client-attested signal: payment itself is enforced by
 * Calendly at booking time. For an authoritative record, subscribe a Calendly
 * webhook to invitee.created and call markPaidCallBooked from that handler.
 */
export async function POST(req: Request) {
  const { ok, retryAfter } = rateLimit(`booking:${clientIp(req)}`, 10);
  if (!ok) {
    return Response.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  const len = Number(req.headers.get("content-length") || 0);
  if (len > MAX_BODY_BYTES) {
    return json({ error: "Payload too large." }, 413);
  }

  if (!isCosmosConfigured()) {
    return json({ error: "Temporarily unavailable." }, 503);
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    return json({ error: "Invalid request." }, 400);
  }

  try {
    await markPaidCallBooked(parsed.data.email, {
      eventUri: parsed.data.eventUri,
      inviteeUri: parsed.data.inviteeUri,
    });
    return json({ ok: true }, 200);
  } catch (err) {
    console.error("[waitlist/booking] write failed:", err);
    return json({ error: "Something went wrong." }, 500);
  }
}
