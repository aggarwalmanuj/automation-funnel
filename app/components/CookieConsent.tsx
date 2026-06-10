"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

/**
 * Cookie consent banner, shown once to new visitors.
 *
 * The site sets no analytics or marketing cookies today — the only thing
 * stored is the visitor's choice itself (localStorage). Gate any future
 * analytics snippet on hasAnalyticsConsent() so the banner stays honest.
 *
 * Motion intent: the banner fades up ~1s after load so it never competes
 * with the hero sequence — it asks for attention only once the page has it.
 */

const KEY = "tn_cookie_consent";

export type ConsentChoice = "accepted" | "essential";

let cached: ConsentChoice | null | undefined; // undefined = not read yet
const listeners = new Set<() => void>();

function read(): ConsentChoice | null {
  if (cached === undefined) {
    try {
      const v = localStorage.getItem(KEY);
      cached = v === "accepted" || v === "essential" ? v : null;
    } catch {
      // Storage unavailable (e.g. blocked) — treat as undecided each visit.
      cached = null;
    }
  }
  return cached;
}

function choose(choice: ConsentChoice) {
  cached = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Can't persist — the choice still applies for this page view.
  }
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** True once the visitor opted into analytics — gate any tracking on this. */
export function hasAnalyticsConsent(): boolean {
  return read() === "accepted";
}

export function CookieConsent() {
  // Server snapshot pretends a choice exists so SSR/hydration render nothing;
  // the banner appears client-side only when no stored choice is found.
  const choice = useSyncExternalStore(
    subscribe,
    read,
    () => "essential" as const
  );

  if (choice !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="cookie-banner fixed inset-x-0 bottom-0 z-[150] px-4 pb-4 sm:bottom-6 sm:left-6 sm:right-auto sm:w-full sm:max-w-sm sm:p-0"
    >
      <div className="rounded-2xl border border-border bg-surface-3 p-5 shadow-[var(--shadow-card-hover)]">
        <h2 className="text-sm font-semibold tracking-tight">
          Cookies, kept honest
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">
          We use essential browser storage to make this site work. With your
          OK, we&apos;d also use lightweight analytics to learn what&apos;s
          useful. No ad trackers, ever.{" "}
          <Link
            href="/privacy"
            className="font-medium text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            Privacy policy
          </Link>
        </p>
        <div className="mt-4 flex gap-2.5">
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="btn-primary !min-h-11 flex-1 !px-4 text-sm"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => choose("essential")}
            className="btn-ghost !min-h-11 flex-1 !px-4 text-sm"
          >
            Essential only
          </button>
        </div>
      </div>
    </div>
  );
}
