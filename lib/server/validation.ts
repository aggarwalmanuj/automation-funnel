import "server-only";

import { z } from "zod";
import type { WaitlistInput } from "@/lib/types";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined));

/**
 * Server-side schema for the POST /api/waitlist body. Field names match what
 * the public waitlist modal sends; the route maps the result to WaitlistInput.
 */
export const waitlistFormSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(200),
  business: z.string().trim().min(1, "Business name is required").max(200),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(320),
  phone: optionalText(50),
  revenue: optionalText(50),
  problem: optionalText(5000),
  tried: z.array(z.string().max(200)).max(20).optional(),
  /** "partial" = saved mid-form at a Continue click; "complete" = final submit. */
  stage: z.enum(["partial", "complete"]).default("complete"),
  /** Form step the lead just completed (for sales follow-up context). */
  step: z.number().int().min(1).max(10).optional(),
  /** Client-captured marketing attribution + PostHog ids (lib/attribution). */
  attribution: z
    .object({
      landingPage: optionalText(500),
      referrer: optionalText(500),
      utmSource: optionalText(200),
      utmMedium: optionalText(200),
      utmCampaign: optionalText(200),
      utmTerm: optionalText(200),
      utmContent: optionalText(200),
      fbclid: optionalText(200),
      gclid: optionalText(200),
      posthogSessionId: optionalText(100),
      posthogDistinctId: optionalText(100),
    })
    .optional(),
});

export type WaitlistFormInput = z.infer<typeof waitlistFormSchema>;

/** Calendly API resource URIs, e.g. https://api.calendly.com/scheduled_events/… */
const calendlyUri = z
  .string()
  .trim()
  .startsWith("https://api.calendly.com/")
  .max(500)
  .optional();

/**
 * Body for POST /api/waitlist/booking, sent by the modal when the Calendly
 * embed fires its event_scheduled message.
 */
export const bookingSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(320),
  eventUri: calendlyUri,
  inviteeUri: calendlyUri,
});

/** Map the validated form payload to the DB input shape. */
export function toWaitlistInput(
  form: WaitlistFormInput,
  source?: string
): WaitlistInput {
  return {
    name: form.firstName,
    email: form.email,
    company: form.business,
    reason: form.problem,
    revenue: form.revenue,
    tried: form.tried,
    phone: form.phone,
    status: form.stage,
    lastStep: form.step,
    source,
    attribution: form.attribution,
  };
}
