import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PostHog endpoints (/e/, /flags/, /decide/) require trailing slashes;
  // Next's default trailing-slash redirect breaks them. No route in this
  // project relies on that redirect.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    // Same-origin reverse proxy for PostHog so ad blockers (which drop
    // *.posthog.com by hostname) can't kill analytics or session replay.
    // More specific source first.
    return [
      {
        // Lazy chunks: session-recorder.js, surveys.js, web-vitals.js.
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        // Events, flags, session-recording payloads.
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
};

export default nextConfig;
