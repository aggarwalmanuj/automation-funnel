"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { applyStore, useApplyOpen } from "./applyStore";
import { ArrowRight, Check } from "./icons";
import { trackCustom, trackWhenReady } from "@/lib/fbpixel";
import { getLeadAttribution, phCapture, phIdentify } from "@/lib/attribution";

/* Paid "skip the line" Clarity Call, embedded inline (no Calendly widget.js:
   the iframe alone gives us the same UI plus the postMessage events we need). */
const CALENDLY_URL = "https://calendly.com/manuj/skip-the-waitlist";

type Data = {
  revenue: string;
  problem: string;
  tried: string[];
  firstName: string;
  business: string;
  email: string;
  phone: string;
};

const EMPTY: Data = {
  revenue: "",
  problem: "",
  tried: [],
  firstName: "",
  business: "",
  email: "",
  phone: "",
};

const REVENUE = [
  "Under $1M",
  "$1M – $5M",
  "$5M – $20M",
  "$20M – $50M",
  "Over $50M",
];
const TRIED = [
  "Hired more people",
  "Bought an AI tool or SaaS subscription",
  "Hired an agency or consultant",
  "Built something internally",
  "Not yet",
];

const TOTAL = 4;

export function ApplyModal() {
  const isOpen = useApplyOpen();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>(EMPTY);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const saveChain = useRef<Promise<unknown>>(Promise.resolve());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  // Funnel signal: the visitor showed intent by opening the form.
  useEffect(() => {
    if (!isOpen) return;
    trackCustom("WaitlistOpened");
    phCapture("waitlist_opened");
  }, [isOpen]);

  // Lock scroll, trap focus, handle ESC + Tab while open.
  useEffect(() => {
    if (!isOpen) return;
    restoreRef.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        applyStore.close();
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = root.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Reset shortly after close so the exit isn't visibly janky.
  useEffect(() => {
    if (isOpen) return;
    restoreRef.current?.focus?.();
    const t = setTimeout(() => {
      setStep(1);
      setData(EMPTY);
      setError("");
      setDone(false);
      setSubmitting(false);
      setBooking(false);
      setBooked(false);
      setCalendlyLoaded(false);
    }, 250);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Move focus to the step heading on each step (announces to screen readers).
  useEffect(() => {
    if (isOpen) headingRef.current?.focus();
  }, [step, isOpen, done, booking]);

  // While the Calendly embed is showing, listen for its event_scheduled
  // message and record the paid-call booking against this lead's email.
  // Best-effort: Calendly enforces payment, this just captures the signal.
  useEffect(() => {
    if (!booking) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      const msg = e.data as {
        event?: string;
        payload?: { event?: { uri?: string }; invitee?: { uri?: string } };
      };
      if (msg?.event !== "calendly.event_scheduled") return;
      setBooked(true);
      // Payment is enforced by Calendly at booking time, so a booking is the
      // paid conversion. Price lives in Calendly, hence no value/currency.
      trackWhenReady("Schedule", { content_name: "clarity-call" });
      trackCustom("PaidCallBooked");
      phCapture("clarity_call_booked");
      void fetch("/api/waitlist/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          eventUri: msg.payload?.event?.uri,
          inviteeUri: msg.payload?.invitee?.uri,
        }),
        keepalive: true,
      }).catch(() => {});
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [booking, data.email]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    if (step === 1) {
      if (!data.firstName.trim()) return fail("We'll need a first name.");
      if (!data.business.trim()) return fail("Add your business name.");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email))
        return fail("Enter a valid email so we can reach you.");
    }
    if (step === 2 && !data.revenue) return fail("Pick a revenue range to continue.");
    if (step === 3 && data.problem.trim().length < 3)
      return fail("Tell us the one problem. A sentence is plenty.");
    setError("");
    return true;
  };

  const fail = (msg: string) => {
    setError(msg);
    return false;
  };

  const payload = (stage: "partial" | "complete", completedStep: number) =>
    JSON.stringify({
      firstName: data.firstName,
      business: data.business,
      email: data.email,
      phone: data.phone || undefined,
      revenue: data.revenue || undefined,
      problem: data.problem.trim() || undefined,
      tried: data.tried,
      stage,
      step: completedStep,
      // UTM/referrer first-touch + PostHog session/distinct ids, so the
      // admin panel shows where the lead came from and links to the replay.
      attribution: getLeadAttribution(),
    });

  // Best-effort progress save on every Continue — captures the lead the moment
  // contact details are valid, so a half-finished form is still a follow-up.
  // Never blocks or interrupts the user; the final submit carries everything.
  // Saves are chained, not fired in parallel: two in-flight first saves for
  // the same email would race the server-side existence check and create
  // duplicate rows for one session.
  const saveProgress = (completedStep: number) => {
    const body = payload("partial", completedStep);
    saveChain.current = saveChain.current
      .then(() =>
        fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
        })
      )
      .catch(() => {});
  };

  const next = () => {
    if (!validate()) return;
    if (step < TOTAL) {
      saveProgress(step);
      trackCustom("WaitlistStepCompleted", { step });
      phCapture("waitlist_step_completed", { step });
      setStep((s) => s + 1);
    }
  };
  const back = () => {
    setError("");
    if (step > 1) setStep((s) => s - 1);
  };
  const submit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    setError("");
    try {
      // Let any in-flight progress save land first so the final submit
      // updates that document instead of racing it.
      await saveChain.current;
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload("complete", TOTAL),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        // 200 (already on the list) and 201 (new) are both success.
        setDone(true);
        // Standard Meta conversion events fired the moment the "You're on the
        // list" success state shows. CompleteRegistration is what the ad
        // campaign optimizes toward, so it must fire here for Meta to count
        // signups and optimize delivery toward people who actually convert.
        // status:"completed" is Meta's documented registration param. New (201)
        // vs. already-on-list (200) is passed so duplicate joins are visible.
        trackWhenReady("CompleteRegistration", {
          content_name: "waitlist",
          status: "completed",
          registration_status: res.status === 201 ? "new" : "existing",
        });
        trackWhenReady("Lead", { content_name: "waitlist" });
        trackCustom("WaitlistJoined", { revenue: data.revenue });
        phCapture("waitlist_submitted", { revenue: data.revenue });
        phIdentify(data.email, {
          name: data.firstName,
          company: data.business,
        });
      } else if (res.status === 429) {
        setError("Too many attempts. Please wait a moment and try again.");
      } else if (res.status === 400) {
        setError("Please check your details and try again.");
      } else {
        setError(
          body?.error ||
            "Something went wrong saving your submission. Please try again."
        );
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const pct = done ? 100 : (step / TOTAL) * 100;

  // Prefill the lead's details so Calendly's form matches the waitlist doc.
  const calendlySrc =
    `${CALENDLY_URL}?embed_type=Inline&hide_gdpr_banner=1` +
    `&embed_domain=${encodeURIComponent(
      typeof window === "undefined" ? "" : window.location.host
    )}` +
    `&name=${encodeURIComponent(data.firstName)}` +
    `&email=${encodeURIComponent(data.email)}`;

  return (
    <div
      className="fixed inset-0 z-[200] overflow-y-auto bg-[color-mix(in_srgb,var(--background)_80%,#000)] px-4 py-10 backdrop-blur-md sm:py-16 dialog-fade"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) applyStore.close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`dialog-pop mx-auto w-full ${
          booking ? "max-w-2xl" : "max-w-xl"
        } rounded-2xl border border-border bg-surface-3 p-6 shadow-[var(--shadow-card-hover)] sm:p-9`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-eyebrow text-accent">Waitlist</p>
            <p className="mt-1.5 text-sm text-muted">
              We review every submission personally and reach out when a spot
              opens for your profile.
            </p>
          </div>
          <button
            type="button"
            onClick={() => applyStore.close()}
            aria-label="Close waitlist form"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Progress */}
        <div
          className="mt-6 h-1.5 overflow-hidden rounded-full bg-surface-2"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          aria-label="Waitlist progress"
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>

        {done && booking ? (
          <div className="pt-2 dialog-step">
            <h2
              id={titleId}
              ref={headingRef}
              tabIndex={-1}
              className="text-title mt-4 outline-none"
            >
              Book your Clarity Call
            </h2>
            <p className="mt-2 text-sm text-muted">
              Pick a time with Manuj below. Payment is handled by
              Calendly&apos;s secure checkout.
            </p>
            <p
              role="status"
              aria-live="polite"
              className={
                booked
                  ? "mt-3 rounded-xl bg-accent-soft px-4 py-3 text-sm font-medium text-accent"
                  : "sr-only"
              }
            >
              {booked
                ? `You're booked. A confirmation is on its way to ${data.email}.`
                : ""}
            </p>
            <div className="relative mt-4 overflow-hidden rounded-xl border border-border bg-surface-2">
              {!calendlyLoaded && (
                <p className="absolute inset-0 grid place-items-center text-sm text-subtle">
                  Loading scheduler…
                </p>
              )}
              <iframe
                src={calendlySrc}
                title="Book a paid Clarity Call with Manuj (Calendly)"
                onLoad={() => setCalendlyLoaded(true)}
                className="relative h-[min(660px,70dvh)] w-full"
              />
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setBooking(false)}
                className="btn-ghost"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => applyStore.close()}
                className="text-sm text-subtle underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Close
              </button>
            </div>
          </div>
        ) : done ? (
          <div className="py-8 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-accent">
              <Check className="h-7 w-7" />
            </span>
            <h2
              id={titleId}
              ref={headingRef}
              tabIndex={-1}
              className="text-title mt-6 outline-none"
            >
              You&apos;re on the waitlist.
            </h2>
            <p className="text-pretty mx-auto mt-3 max-w-sm text-muted">
              We&apos;ll review your submission and reach out when a spot opens
              for your profile. You&apos;ll hear from us either way, whether or
              not we think we&apos;re the right fit.
            </p>

            {/* Skip the line — paid Clarity Call */}
            <div className="mt-8 rounded-xl border border-border bg-surface-2 p-5 text-left">
              <p className="text-eyebrow text-accent">Can&apos;t wait?</p>
              <p className="text-pretty mt-2 text-sm text-muted">
                If your situation is urgent, you can book a paid Clarity Call
                and skip the queue: the same 30-minute session with Manuj,
                available now.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBooking(true);
                  trackWhenReady("InitiateCheckout", {
                    content_name: "clarity-call",
                  });
                  phCapture("clarity_call_booking_opened");
                }}
                className="btn-ghost mt-4 w-full !border-accent-line text-accent"
              >
                Book a call now and skip the line
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => applyStore.close()}
              className="mt-6 text-sm text-subtle underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="mt-7">
            <p className="text-eyebrow text-subtle">
              Step {step} of {TOTAL}
            </p>

            {step === 1 && (
              <Field
                titleId={titleId}
                headingRef={headingRef}
                title="First, who are we holding a spot for?"
                hint="Takes about 60 seconds. You'll hear back within 48 hours, either way."
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    label="First name"
                    required
                    value={data.firstName}
                    onChange={(v) => setData((d) => ({ ...d, firstName: v }))}
                    autoComplete="given-name"
                  />
                  <Input
                    label="Business name"
                    required
                    value={data.business}
                    onChange={(v) => setData((d) => ({ ...d, business: v }))}
                    autoComplete="organization"
                  />
                  <div className="sm:col-span-2">
                    <Input
                      label="Email"
                      type="email"
                      required
                      value={data.email}
                      onChange={(v) => setData((d) => ({ ...d, email: v }))}
                      autoComplete="email"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Input
                      label="Phone"
                      type="tel"
                      hint="Optional, flagged as higher priority"
                      value={data.phone}
                      onChange={(v) => setData((d) => ({ ...d, phone: v }))}
                      autoComplete="tel"
                    />
                  </div>
                </div>
              </Field>
            )}

            {step === 2 && (
              <Field
                titleId={titleId}
                headingRef={headingRef}
                title="What's your business revenue range?"
                hint="This helps us understand where you are and what's most relevant to build first."
              >
                <RadioGroup
                  name="revenue"
                  legend="Revenue range"
                  options={REVENUE}
                  value={data.revenue}
                  onChange={(v) => {
                    setData((d) => ({ ...d, revenue: v }));
                    setError("");
                  }}
                />
              </Field>
            )}

            {step === 3 && (
              <Field
                titleId={titleId}
                headingRef={headingRef}
                title="What's the one operational problem costing you the most right now?"
                hint='Be specific. "I spend 8 hours a week chasing invoices" beats "we need to be more efficient."'
              >
                <textarea
                  value={data.problem}
                  onChange={(e) => {
                    setData((d) => ({ ...d, problem: e.target.value }));
                    setError("");
                  }}
                  rows={5}
                  placeholder="Describe it in your own words…"
                  className="w-full resize-y rounded-xl border border-border bg-surface-2 px-4 py-3 text-[0.975rem] leading-relaxed text-foreground outline-none transition-colors placeholder:text-subtle focus-visible:border-accent"
                />
              </Field>
            )}

            {step === 4 && (
              <Field
                titleId={titleId}
                headingRef={headingRef}
                title="Last one: have you already tried to solve this?"
                hint="Optional. Check all that apply."
              >
                <fieldset className="grid gap-2.5">
                  <legend className="sr-only">What you&apos;ve tried</legend>
                  {TRIED.map((opt) => {
                    const checked = data.tried.includes(opt);
                    return (
                      <label
                        key={opt}
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3 text-[0.95rem] transition-colors hover:border-accent-line has-[:checked]:border-accent has-[:checked]:bg-accent-soft"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setData((d) => ({
                              ...d,
                              tried: e.target.checked
                                ? [...d.tried, opt]
                                : d.tried.filter((x) => x !== opt),
                            }))
                          }
                          className="h-4 w-4 accent-[var(--accent)]"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </fieldset>
              </Field>
            )}

            <p
              role="alert"
              aria-live="assertive"
              className={`mt-4 text-sm text-[#c4413c] dark:text-[#ff8b87] ${
                error ? "" : "sr-only"
              }`}
            >
              {error}
            </p>

            <div className="mt-7 flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={back}
                  disabled={submitting}
                  className="btn-ghost disabled:opacity-60"
                >
                  Back
                </button>
              ) : (
                <span />
              )}
              {step < TOTAL ? (
                <button type="button" onClick={next} className="btn-primary group">
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submit}
                  disabled={submitting}
                  aria-busy={submitting}
                  className="btn-primary disabled:opacity-70"
                >
                  {submitting ? "Joining…" : "Join the Waitlist"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  title,
  hint,
  titleId,
  headingRef,
  children,
}: {
  title: string;
  hint?: string;
  titleId: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  children: ReactNode;
}) {
  return (
    <div className="mt-3 dialog-step">
      <h2
        id={titleId}
        ref={headingRef}
        tabIndex={-1}
        className="text-[1.375rem] font-semibold leading-snug tracking-tight outline-none"
      >
        {title}
      </h2>
      {hint && <p className="mt-2 text-sm italic text-muted">{hint}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function RadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="grid gap-2.5">
      <legend className="sr-only">{legend}</legend>
      {options.map((opt) => (
        <label
          key={opt}
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3 text-[0.95rem] transition-colors hover:border-accent-line has-[:checked]:border-accent has-[:checked]:bg-accent-soft"
        >
          <input
            type="radio"
            name={name}
            checked={value === opt}
            onChange={() => onChange(opt)}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          <span>{opt}</span>
        </label>
      ))}
    </fieldset>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required,
  hint,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
}) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[0.8125rem] font-medium text-muted"
      >
        {label}
        {required && <span className="text-accent"> *</span>}
        {hint && <span className="font-normal text-subtle"> · {hint}</span>}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-[0.95rem] text-foreground outline-none transition-colors placeholder:text-subtle focus-visible:border-accent"
      />
    </div>
  );
}
