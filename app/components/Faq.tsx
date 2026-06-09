import { Chevron } from "./icons";

const FAQS = [
  {
    q: "What's the difference between you and an AI agency?",
    a: "An agency starts by building. We start by diagnosing. Most six-figure AI mistakes happen because someone built the wrong thing first. We map your operation, find the one process where automation actually pays back, and only then build it — so you're never betting on a guess.",
  },
  {
    q: "Where does our data live — and do we own the code?",
    a: "Everything runs inside a private AI vault on your infrastructure and your accounts. Your data, your operation, and your customer information never sit on someone else's server or train someone else's model. When we hand over, you own the system, the code, and the keys — no lock-in.",
  },
  {
    q: "What happens on the Diagnostic Call?",
    a: "About 30 minutes with Manuj. He maps your operation, surfaces the highest-ROI, lowest-risk opportunity, and tells you plainly whether there's one worth pursuing. You leave with a clear plan you can act on — with us or without us.",
  },
  {
    q: "What is the four-week protocol — the “human element”?",
    a: "It's the part nobody else offers. Alongside the build, we run a structured four-week protocol that embeds the system into how your team actually works — so automation becomes a change in how the business runs, not just another tool you bought and forgot.",
  },
  {
    q: "Will I be sold something at the end?",
    a: "No pitch unless we both think there's a clear fit. If the honest answer is that you don't need us yet, we'll tell you. We review every application personally and would rather be the people who told you the truth than the ones who sold you the wrong project.",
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
