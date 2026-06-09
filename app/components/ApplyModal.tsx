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

/* TODO(handoff): POST these answers to your CRM / endpoint in submit().
   Today it validates client-side and shows the confirmation state. */

type Data = {
  revenue: string;
  problem: string;
  tried: string[];
  urgency: string;
  firstName: string;
  business: string;
  email: string;
  phone: string;
};

const EMPTY: Data = {
  revenue: "",
  problem: "",
  tried: [],
  urgency: "",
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
  "Haven't tried anything yet",
];
const URGENCY = [
  "This month",
  "Within the next quarter",
  "Sometime this year",
  "Just exploring for now",
];

const TOTAL = 5;

export function ApplyModal() {
  const isOpen = useApplyOpen();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>(EMPTY);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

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
    }, 250);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Move focus to the step heading on each step (announces to screen readers).
  useEffect(() => {
    if (isOpen) headingRef.current?.focus();
  }, [step, isOpen, done]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    if (step === 1 && !data.revenue) return fail("Pick a revenue range to continue.");
    if (step === 2 && data.problem.trim().length < 3)
      return fail("Tell us the one problem — a sentence is plenty.");
    if (step === 4 && !data.urgency) return fail("Let us know your timeline.");
    if (step === 5) {
      if (!data.firstName.trim()) return fail("We'll need a first name.");
      if (!data.business.trim()) return fail("Add your business name.");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email))
        return fail("Enter a valid email so we can reach you.");
    }
    setError("");
    return true;
  };

  const fail = (msg: string) => {
    setError(msg);
    return false;
  };

  const next = () => {
    if (!validate()) return;
    if (step < TOTAL) setStep((s) => s + 1);
  };
  const back = () => {
    setError("");
    if (step > 1) setStep((s) => s - 1);
  };
  const submit = () => {
    if (!validate()) return;
    // TODO(handoff): send `data` to your endpoint here.
    setDone(true);
  };

  const pct = done ? 100 : (step / TOTAL) * 100;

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
        className="dialog-pop mx-auto w-full max-w-xl rounded-2xl border border-border bg-surface-3 p-6 shadow-[var(--shadow-card-hover)] sm:p-9"
      >
        <div className="flex items-center justify-between gap-4">
          {/* Progress */}
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pct)}
            aria-label="Application progress"
          >
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => applyStore.close()}
            aria-label="Close application"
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

        {done ? (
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
              Application received.
            </h2>
            <p className="text-pretty mx-auto mt-3 max-w-sm text-muted">
              We review every application personally. You&apos;ll hear from us
              within 48 hours either way — whether or not we think we&apos;re the
              right fit.
            </p>
            <p className="mt-5 text-sm italic text-subtle">Watch your inbox.</p>
            <button
              type="button"
              onClick={() => applyStore.close()}
              className="btn-ghost mt-8"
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
                title="What's your business revenue range?"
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

            {step === 2 && (
              <Field
                titleId={titleId}
                headingRef={headingRef}
                title="What's the one operational problem costing you the most time or money right now?"
                hint='Be specific. "I spend 8 hours a week chasing invoices" beats "we need to be more efficient."'
              >
                <textarea
                  value={data.problem}
                  onChange={(e) => {
                    setData((d) => ({ ...d, problem: e.target.value }));
                    setError("");
                  }}
                  rows={5}
                  placeholder="Describe your one problem in your own words…"
                  className="w-full resize-y rounded-xl border border-border bg-surface-2 px-4 py-3 text-[0.975rem] leading-relaxed text-foreground outline-none transition-colors placeholder:text-subtle focus-visible:border-accent"
                />
              </Field>
            )}

            {step === 3 && (
              <Field
                titleId={titleId}
                headingRef={headingRef}
                title="Have you already tried any of these?"
                hint="Optional — check all that apply."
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

            {step === 4 && (
              <Field
                titleId={titleId}
                headingRef={headingRef}
                title="When are you looking to solve this?"
              >
                <RadioGroup
                  name="urgency"
                  legend="Timeline"
                  options={URGENCY}
                  value={data.urgency}
                  onChange={(v) => {
                    setData((d) => ({ ...d, urgency: v }));
                    setError("");
                  }}
                />
              </Field>
            )}

            {step === 5 && (
              <Field
                titleId={titleId}
                headingRef={headingRef}
                title="Last bit — how do we reach you?"
                hint="We review every application personally. You'll hear back within 48 hours, either way."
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
                      hint="Optional — flagged as higher priority"
                      value={data.phone}
                      onChange={(v) => setData((d) => ({ ...d, phone: v }))}
                      autoComplete="tel"
                    />
                  </div>
                </div>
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
                <button type="button" onClick={back} className="btn-ghost">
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
                <button type="button" onClick={submit} className="btn-primary">
                  Submit application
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
