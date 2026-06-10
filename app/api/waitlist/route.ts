import { isCosmosConfigured, upsertWaitlistEntry } from "@/lib/server/cosmos-db";
import { waitlistFormSchema, toWaitlistInput } from "@/lib/server/validation";
import { rateLimit, clientIp } from "@/lib/server/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB is generous for this payload

function json(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(req: Request) {
  // Rate limit per IP (best-effort). One pass through the form makes up to
  // four requests (a save per step + the final submit), so allow headroom.
  const { ok, retryAfter } = rateLimit(`waitlist:${clientIp(req)}`, 15);
  if (!ok) {
    return Response.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  // Cap body size.
  const len = Number(req.headers.get("content-length") || 0);
  if (len > MAX_BODY_BYTES) {
    return json({ error: "Payload too large." }, 413);
  }

  if (!isCosmosConfigured()) {
    return json(
      { error: "Submissions are temporarily unavailable. Please try again later." },
      503
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  const parsed = waitlistFormSchema.safeParse(raw);
  if (!parsed.success) {
    return json(
      {
        error: "Please check the form and try again.",
        fields: parsed.error.flatten().fieldErrors,
      },
      400
    );
  }

  const source =
    req.headers.get("referer")?.slice(0, 500) || undefined;

  try {
    const result = await upsertWaitlistEntry(
      toWaitlistInput(parsed.data, source)
    );
    // Mid-form progress saves: quiet success either way — the user is still
    // filling the form and nothing should interrupt them.
    if (parsed.data.stage === "partial") {
      return json({ ok: true }, 200);
    }
    // Duplicate emails get the same friendly 200 — never leak existence.
    if (result.status === "duplicate") {
      return json(
        { ok: true, duplicate: true, message: "You're already on the list." },
        200
      );
    }
    return json({ ok: true, message: "You're on the list." }, 201);
  } catch (err) {
    console.error("[waitlist] write failed:", err);
    return json(
      { error: "Something went wrong saving your submission. Please try again." },
      500
    );
  }
}
