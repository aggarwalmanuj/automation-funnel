import { Chevron } from "./icons";

const FAQS = [
  {
    q: "What's the difference between you and another AI vendor?",
    a: "A vendor starts by building. We start by naming what's running underneath: the pattern that keeps the founder at the center of every decision. Most six-figure AI projects fail not because the technology failed, but because the wrong thing got built first. We diagnose before we build.",
  },
  {
    q: "Where does our data live, and do we own it?",
    a: "Everything runs inside a private AI vault on infrastructure you own. Your data, your operation, and your client information never sit on someone else's server or train someone else's model, and there's no offshore team with access. When we hand over, you own the system and the keys.",
  },
  {
    q: "What happens on the Clarity Call?",
    a: "About 30 minutes with Manuj. He maps what's been running underneath the operational problem and shows you what's actually there. The first call is free, so you understand the situation before you commit to anything.",
  },
  {
    q: "What is the four-week protocol, the “human” part?",
    a: "It's the piece no generic automation vendor offers. Alongside the build, a structured four-week protocol embeds the system into how you and your team actually work, so it holds instead of being three weeks of enthusiasm and then collapse back to you doing everything.",
  },
  {
    q: "I've joined the waitlist. What happens next?",
    a: "We read every submission ourselves and onboard in waves, so you'll hear back within 48 hours either way: a spot on Manuj's calendar, or an honest no and where else to look. If your situation is urgent, you can book a paid Clarity Call to skip the queue.",
  },
];

export function Faq() {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface-3 shadow-[var(--shadow-card)]">
      {FAQS.map((item, i) => (
        <details
          key={i}
          name="faq"
          className="faq-item group px-5 sm:px-7"
        >
          <summary className="flex items-center justify-between gap-4 py-5 text-left">
            <span className="text-[1.0625rem] font-medium tracking-tight text-foreground">
              {item.q}
            </span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors group-hover:text-foreground">
              <Chevron className="faq-chevron h-4 w-4" />
            </span>
          </summary>
          <div className="faq-answer">
            <div>
              <p className="max-w-2xl pb-6 text-[0.975rem] leading-relaxed text-muted text-pretty">
                {item.a}
              </p>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
