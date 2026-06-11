"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { FB_PIXEL_ID, pageview, trackCustom, routeEventName } from "@/lib/fbpixel";

/**
 * Fires Meta Pixel events on SPA route changes. Rendered once in the root
 * layout, inside <Suspense> (useSearchParams requires a boundary).
 *
 * First load: the base snippet in layout.tsx already fired PageView, so only
 * the route's custom funnel event fires — via a poll, because this component
 * usually mounts before fbevents.js finishes loading.
 * Subsequent client-side navigations: one PageView + the route's custom event.
 */
export function FacebookPixelTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (!FB_PIXEL_ID) return;

    const custom = routeEventName(pathname);

    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      if (!custom) return;
      // Wait for fbq — fbevents.js loads async and may not exist yet at mount.
      let attempts = 20;
      const timer = setInterval(() => {
        if (window.fbq) {
          clearInterval(timer);
          trackCustom(custom, { path: pathname });
        } else if (--attempts <= 0) {
          clearInterval(timer);
        }
      }, 150);
      return () => clearInterval(timer);
    }

    pageview();
    if (custom) trackCustom(custom, { path: pathname });
  }, [pathname, searchParams]);

  return null;
}
