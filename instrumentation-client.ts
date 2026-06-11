import posthog from "posthog-js";
import { captureFirstTouchAttribution } from "@/lib/attribution";

// Record first-touch UTM/referrer regardless of whether PostHog runs — the
// waitlist submission carries it to the admin panel either way.
try {
  captureFirstTouchAttribution();
} catch {
  // Never block boot on attribution.
}

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

// Dev is opt-in (NEXT_PUBLIC_POSTHOG_ENABLE_DEV=true): dev clicks would
// pollute production funnels/replays, and machines that can't reach
// posthog.com would log endless "Failed to fetch" noise.
const enabled =
  process.env.NODE_ENV === "production" ||
  process.env.NEXT_PUBLIC_POSTHOG_ENABLE_DEV === "true";

if (token && typeof window !== "undefined" && enabled) {
  posthog.init(token, {
    // Same-origin reverse proxy (next.config.ts rewrites) — requests to
    // *.posthog.com get dropped by ad blockers; /ingest does not.
    api_host: "/ingest",
    // Toolbar/"Open in PostHog" links must point at the real dashboard host.
    ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    defaults: "2026-01-30",
    // The dated defaults use 'history_change', which can miss the very first
    // page load in some Next.js boot orderings; true guarantees both the init
    // pageview and history-change pageviews.
    capture_pageview: true,
    // distinct_id must survive refresh.
    persistence: "localStorage+cookie",
    debug: process.env.NODE_ENV !== "production",
    session_recording: { maskAllInputs: true },
    loaded: (ph) => {
      // A stale opt-out flag in localStorage from any earlier code silently
      // blocks ALL captures forever; clearing it on boot is self-healing.
      try {
        if (ph.has_opted_out_capturing()) ph.opt_in_capturing();
      } catch {
        // Never block boot on opt-in repair.
      }
    },
  });
}
