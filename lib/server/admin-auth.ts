import "server-only";

import { timingSafeEqual } from "node:crypto";

/**
 * Constant-time check of the X-Admin-Password header against ADMIN_API_PASSWORD.
 *
 * - Fails CLOSED: if ADMIN_API_PASSWORD is unset, every admin request is denied.
 * - Uses timingSafeEqual on equal-length buffers; for unequal lengths it still
 *   performs a comparison so response time doesn't leak the password length.
 */
export function isAdminAuthorized(req: Request): boolean {
  const expected = process.env.ADMIN_API_PASSWORD;
  if (!expected) return false; // fail closed — no password configured

  const provided = req.headers.get("x-admin-password") ?? "";

  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");

  if (a.length !== b.length) {
    // Compare b to itself to keep the work (and timing) roughly constant.
    timingSafeEqual(b, b);
    return false;
  }
  return timingSafeEqual(a, b);
}

/** Standard 401 for admin routes. */
export function unauthorized(): Response {
  return Response.json(
    { error: "Unauthorized" },
    { status: 401, headers: { "Cache-Control": "no-store" } }
  );
}
