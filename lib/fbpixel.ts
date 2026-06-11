/**
 * Meta (Facebook) Pixel helpers — client-side only.
 *
 * The base snippet lives in app/layout.tsx (it only renders when the pixel id
 * passes a strict numeric check, so everything here must tolerate fbq being
 * absent). Route-change events are fired by components/facebook-pixel.tsx.
 */

export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Standard PageView. Safe no-op when the pixel isn't loaded. */
export function pageview(): void {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "PageView");
}

/** Standard Meta event (Lead, InitiateCheckout, Purchase, Schedule, …). */
export function track(name: string, data: Record<string, unknown> = {}): void {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", name, data);
}

/** Custom event — shows up under its own name in Meta Events Manager. */
export function trackCustom(
  name: string,
  data: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("trackCustom", name, data);
}

/**
 * Fires a standard event, polling for window.fbq first (150ms × attempts).
 *
 * fbevents.js loads async, so on pages reached via a full-page redirect (or
 * any conversion fired soon after mount on a slow connection) fbq may not
 * exist yet — a plain track() would silently drop the event. When eventID is
 * supplied it's passed as the 4th fbq arg so Meta can deduplicate the browser
 * event against a matching server-side Conversions API event.
 */
export function trackWhenReady(
  name: string,
  data: Record<string, unknown> = {},
  eventID?: string,
  attempts = 30
): void {
  if (typeof window === "undefined") return;
  const fire = () => {
    if (eventID) window.fbq!("track", name, data, { eventID });
    else window.fbq!("track", name, data);
  };
  if (window.fbq) {
    fire();
    return;
  }
  let remaining = attempts;
  const timer = setInterval(() => {
    if (window.fbq) {
      clearInterval(timer);
      fire();
    } else if (--remaining <= 0) {
      clearInterval(timer);
    }
  }, 150);
}

/**
 * Pathname → custom funnel-event name, one per page that matters in Meta
 * Events Manager. The waitlist funnel itself is modal-based (see ApplyModal),
 * so its steps fire their own events; these cover page-level intent.
 * /admin is deliberately absent — internal traffic shouldn't pollute the funnel.
 */
export const ROUTE_EVENT_MAP: Record<string, string> = {
  "/": "Landing",
  "/privacy": "PrivacyPolicy",
  "/terms": "TermsOfService",
};

/**
 * Looks up the custom event for a pathname. Trailing slashes and dynamic
 * segments are normalized first — un-normalized lookups against literal map
 * keys silently miss (this broke once in the source project).
 */
export function routeEventName(pathname: string): string | undefined {
  let path = pathname || "/";
  // Strip trailing slash (except root) so "/privacy/" still matches.
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  // No dynamic routes exist today; if any are added, collapse their segments
  // here (e.g. /posts/123 → /posts/[id]) before the lookup.
  return ROUTE_EVENT_MAP[path];
}
