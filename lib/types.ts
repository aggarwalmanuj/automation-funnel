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
};

export type WaitlistPage = {
  entries: WaitlistDocument[];
  nextOffset: number | null;
  hasMore: boolean;
  total: number;
  last7Days?: number;
};
