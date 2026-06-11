/**
 * Shared types — safe to import from client or server (types are erased at
 * compile time, so no server-only code or secrets travel to the browser).
 */

/**
 * "partial" — saved mid-form (lead captured at a Continue click, form not
 * finished). "complete" — final submit. Older documents predate this field;
 * treat a missing status as "complete".
 */
export type WaitlistStatus = "partial" | "complete";

/**
 * Marketing/session metadata captured client-side and stored with the lead so
 * the admin panel can answer "where did this signup come from?" and jump to
 * the matching PostHog session replay. First touch wins — see lib/attribution.
 */
export type WaitlistAttribution = {
  /** Full URL of the first page the visitor landed on. */
  landingPage?: string;
  /** document.referrer at first touch. */
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  /** Meta / Google click ids, when present in the landing URL. */
  fbclid?: string;
  gclid?: string;
  /** PostHog session id at submit time — links the row to a session replay. */
  posthogSessionId?: string;
  /** PostHog distinct id — links the row to a PostHog person. */
  posthogDistinctId?: string;
};

export type WaitlistDocument = {
  id: string;
  /** First name from the form. */
  name: string;
  /** Lowercased, trimmed. Also the Cosmos partition key. */
  email: string;
  /** Business name. */
  company?: string;
  /** The "one operational problem" free-text. */
  reason?: string;
  /** Revenue band. */
  revenue?: string;
  /** What they've already tried. */
  tried?: string[];
  /** Optional phone. */
  phone?: string;
  /** ISO timestamp. */
  createdAt: string;
  /** ISO timestamp of the most recent save (partial or final). */
  updatedAt?: string;
  /** Whether the lead finished the form — partials are sales follow-ups. */
  status?: WaitlistStatus;
  /** Highest form step the lead completed (1-based). */
  lastStep?: number;
  /**
   * Set when the lead booked the paid skip-the-line Clarity Call through the
   * Calendly embed. Payment is enforced by Calendly at booking time, so a
   * booking implies payment; the URIs identify the event in Calendly's API.
   */
  paidCallBookedAt?: string;
  paidCallEventUri?: string;
  paidCallInviteeUri?: string;
  /** Optional referrer/utm captured server-side. */
  source?: string;
  /** Client-side attribution (UTM, referrer, PostHog ids). First touch wins. */
  attribution?: WaitlistAttribution;
};

/** Input accepted by upsertWaitlistEntry (already mapped from the form). */
export type WaitlistInput = {
  name: string;
  email: string;
  company?: string;
  reason?: string;
  revenue?: string;
  tried?: string[];
  phone?: string;
  status?: WaitlistStatus;
  lastStep?: number;
  source?: string;
  attribution?: WaitlistAttribution;
};

export type WaitlistPage = {
  entries: WaitlistDocument[];
  nextOffset: number | null;
  hasMore: boolean;
  total: number;
  last7Days?: number;
};
