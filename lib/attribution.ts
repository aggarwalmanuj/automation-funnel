import posthog from "posthog-js";
import type { WaitlistAttribution } from "@/lib/types";

/**
 * First-touch attribution, captured once per browser at boot
 * (instrumentation-client.ts) and attached to waitlist submissions.
 *
 * Stored in localStorage because the lead usually converts minutes after
 * landing — by then the UTM query string is long gone from the URL. First
 * touch wins: a return visit via a different channel doesn't overwrite the
 * channel that actually acquired the lead.
 */

const KEY = "tn_first_touch";

const UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "gclid",
] as const;

type FirstTouch = Partial<Record<(typeof UTM_PARAMS)[number], string>> & {
  landing_page?: string;
  referrer?: string;
  captured_at?: string;
};

/** Idempotent — records the first visit's URL, referrer and UTM params. */
export function captureFirstTouchAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    if (localStorage.getItem(KEY)) return;
    const touch: FirstTouch = {
      landing_page: window.location.href.slice(0, 500),
      referrer: document.referrer ? document.referrer.slice(0, 500) : undefined,
      captured_at: new Date().toISOString(),
    };
    const params = new URLSearchParams(window.location.search);
    for (const p of UTM_PARAMS) {
      const v = params.get(p);
      if (v) touch[p] = v.slice(0, 200);
    }
    localStorage.setItem(KEY, JSON.stringify(touch));
  } catch {
    // Storage unavailable — attribution is best-effort, never break the page.
  }
}

function getFirstTouch(): FirstTouch {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as FirstTouch;
  } catch {
    return {};
  }
}

/**
 * PostHog ids for the current visitor. The session id links a waitlist row in
 * the admin panel to its session replay; the distinct id to the person.
 * Returns {} when PostHog isn't initialized (dev, missing token, opt-out).
 */
export function getPostHogIds(): {
  posthogSessionId?: string;
  posthogDistinctId?: string;
} {
  try {
    if (!posthog.__loaded) return {};
    return {
      posthogSessionId: posthog.get_session_id() || undefined,
      posthogDistinctId: posthog.get_distinct_id() || undefined,
    };
  } catch {
    return {};
  }
}

/** Everything the waitlist POST sends alongside the form answers. */
export function getLeadAttribution(): WaitlistAttribution {
  const touch = getFirstTouch();
  return {
    landingPage: touch.landing_page,
    referrer: touch.referrer,
    utmSource: touch.utm_source,
    utmMedium: touch.utm_medium,
    utmCampaign: touch.utm_campaign,
    utmTerm: touch.utm_term,
    utmContent: touch.utm_content,
    fbclid: touch.fbclid,
    gclid: touch.gclid,
    ...getPostHogIds(),
  };
}

/** posthog.capture that's safe to call when PostHog never initialized. */
export function phCapture(
  event: string,
  properties?: Record<string, unknown>
): void {
  try {
    if (posthog.__loaded) posthog.capture(event, properties);
  } catch {
    // Analytics must never break the funnel.
  }
}

/** Ties the PostHog person to the lead once we know who they are. */
export function phIdentify(
  email: string,
  properties?: Record<string, unknown>
): void {
  try {
    if (posthog.__loaded) posthog.identify(email, { email, ...properties });
  } catch {
    // Best-effort.
  }
}
