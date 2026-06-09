import Image from "next/image";
import { SiteHeader } from "./components/SiteHeader";
import { Footer } from "./components/Footer";
import { LogoBar } from "./components/LogoBar";
import { Faq } from "./components/Faq";
import { Reveal } from "./components/Reveal";
import { ApplyButton } from "./components/ApplyButton";
import { ApplyModal } from "./components/ApplyModal";
import { ScreenshotFrame } from "./components/ScreenshotFrame";
import {
  ArrowRight,
  Check,
  Minus,
  Pencil,
  Shield,
  Scan,
  Target,
  Lock,
  Users,
  Quote,
} from "./components/icons";
import shotOverview from "@/public/screenshots/1.png";
import shotCapacity from "@/public/screenshots/4.png";
import shotVelocity from "@/public/screenshots/9.png";
import manujPortrait from "@/public/manuj/manuj-portrait.jpg";

const MANUJ_CHIPS = [
  "4 US Patents",
  "Mensa Research Journal",
  "30 Years",
  "Microsoft · IBM · T-Mobile · Pearson",
];

const SIGNS = [
  "You're the only one who knows how the business actually runs.",
  "You've hired people — but you still can't step away from the day-to-day.",
  "You've tried AI tools, and none of them solved the problem you actually have.",
];

const RECOGNITION = [
  "I spend half my week doing things my team should be doing — but the systems don't exist to hand them off.",
  "We've bought four different AI tools this year. I can't tell which ones are actually helping.",
  "I'm not afraid of AI. I'm afraid of betting six figures on the wrong implementation.",
];

const STEPS = [
  {
    icon: Pencil,
    title: "Apply",
    body: "Four questions, sixty seconds. Tell us the one operational problem costing you the most time or money right now.",
  },
  {
    icon: Shield,
    title: "Qualify",
    body: "We review every application personally. Within 48 hours you hear back — either with Manuj's calendar, or an honest no and where else to look.",
  },
  {
    icon: Scan,
    title: "Diagnose",
    body: "Thirty minutes with Manuj. He maps where automation actually fits in your operation. You leave with a clear plan — whether or not we work together.",
  },
];

const WHY = [
  {
    icon: Target,
    title: "Diagnostic first",
    body: "Built by someone who has been inside hundreds of operations. We figure out what to build before we build it — the step most agencies skip, and why six-figure AI projects fail.",
  },
  {
    icon: Lock,
    title: "Private AI vault",
    body: "Your data, your operation, your customer information — all of it stays inside infrastructure you own. Not on someone else's server. Not training someone else's model.",
  },
  {
    icon: Users,
    title: "The human element",
    body: "Every engagement includes our four-week protocol — the piece nobody else offers. It's what turns automation from a tool you bought into a system that changes how the business runs.",
  },
];

const PROOF = [
  {
    quote:
      "The founder stepped back from the CEO function. The team operates with greater autonomy and faster alignment than it ever has.",
    name: "TetraNoodle",
    role: "Internal · an 8-person team running on a company-level digital twin",
    initial: "T",
  },
  {
    quote:
      "It shows you the other side of the mirror. When you're thinking you — this comes back and says: here is what you are seeing, but here is what it could represent.",
    name: "Richard",
    role: "CEO, Mining Industry",
    initial: "R",
  },
];

const FOR = [
  "You own or operate a $1M–$50M business",
  "Operational complexity is growing faster than your team",
  "You're comfortable with technology but frustrated with past vendors",
  "You can name the one problem worth solving first",
];

const NOT_FOR = [
  "You want an off-the-shelf chatbot",
  "You expect a fixed-price quote before any diagnosis",
  "Your business is under $1M in revenue",
  "You're not ready to be honest about where the real bottleneck is",
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        {/* ============================================================
            1 — HERO ("You can't hire your way out of being the bottleneck")
            ============================================================ */}
        <section id="top" className="relative overflow-hidden">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl pb-20 pt-16 text-center sm:pb-28 sm:pt-24">
              <p className="anim-in pill mx-auto [animation-delay:0ms]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                For founders &amp; operators of $1M–$50M businesses
              </p>

              <h1 className="anim-in text-hero text-balance mt-7 [animation-delay:80ms]">
                You can&apos;t hire your way out of{" "}
                <span className="italic text-accent">being the bottleneck.</span>
              </h1>

              <p className="anim-in text-lead text-pretty mx-auto mt-6 max-w-2xl text-muted [animation-delay:160ms]">
                You need more hands but not the cash. You hire more people and
                still end up doing it all yourself — the to-do list never gets
                shorter. The fix isn&apos;t headcount. It&apos;s the right
                automation, built on a{" "}
                <strong className="font-semibold text-foreground">
                  private AI vault you own
                </strong>
                , with the human element that keeps you from depending on yet
                another vendor.
              </p>

              <ul className="anim-in mx-auto mt-9 grid max-w-xl gap-3 text-left [animation-delay:240ms]">
                {SIGNS.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[0.975rem] leading-relaxed text-muted">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="anim-in mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row [animation-delay:320ms]">
                <ApplyButton className="btn-primary group w-full sm:w-auto">
                  <span>Apply for a Diagnostic Call</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </ApplyButton>
                <a href="#how" className="btn-ghost w-full sm:w-auto">
                  See how it works
                </a>
              </div>

              <p className="anim-in mt-5 text-sm text-subtle [animation-delay:400ms]">
                4 questions. 60 seconds. If you&apos;re a fit, you&apos;re on
                Manuj&apos;s calendar within 48 hours.
              </p>
            </div>

            {/* Hero product shot — the system you walk away owning */}
            <div className="anim-in mx-auto max-w-5xl pb-16 [animation-delay:480ms] sm:pb-20">
              <ScreenshotFrame
                src={shotOverview}
                alt="A private operations dashboard showing active bottleneck alerts, manual hours saved, team response rate, and processing volume versus capacity."
                theme="light"
                url="vault · your infrastructure"
                maskFooter
                priority
                sizes="(min-width: 1024px) 960px, 100vw"
              />
            </div>
          </div>
        </section>

        {/* ============================================================
            2 — CREDIBILITY BAR
            ============================================================ */}
        <section
          id="trust"
          aria-label="Track record"
          className="border-y border-border bg-surface"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-eyebrow text-center text-subtle">
                Trusted across 30 years and 4 continents
              </p>
              <div className="mt-9">
                <LogoBar />
              </div>
              <p className="mt-9 text-center font-mono text-[0.8125rem] tracking-tight text-subtle">
                4 US Patents · Mensa Research Journal — Peer Reviewed · 30 Years
                · 4 Continents
              </p>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            3 — RECOGNITION ("Does this sound like your business?")
            ============================================================ */}
        <section id="pain" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-eyebrow text-accent">The reality</p>
              <h2 className="text-display text-balance mt-4">
                Does this sound like your business?
              </h2>
              <p className="text-pretty mx-auto mt-4 max-w-xl text-muted">
                If you nod at even one of these, the bottleneck isn&apos;t
                effort. It&apos;s that the right system was never built.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {RECOGNITION.map((quote, i) => (
                <Reveal key={quote} delay={i * 60}>
                  <figure className="card card-hover h-full p-7">
                    <Quote className="h-6 w-6 text-accent" />
                    <blockquote className="mt-5 text-[1.0625rem] leading-relaxed text-foreground text-pretty">
                      “{quote}”
                    </blockquote>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            4 — HOW THE DIAGNOSTIC WORKS (Apply → Qualify → Diagnose)
            ============================================================ */}
        <section id="how" className="border-t border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The process</p>
              <h2 className="text-display text-balance mt-4">
                How the diagnostic works.
              </h2>
              <p className="text-pretty mt-4 max-w-xl text-muted">
                From a 60-second application to a clear plan — usually inside a
                week, and with no obligation to go further.
              </p>
            </Reveal>

            <ol className="mt-14 grid gap-5 md:grid-cols-3">
              {STEPS.map((step, i) => (
                <li key={step.title} className="h-full">
                  <Reveal delay={i * 70} className="h-full">
                    <div className="card card-hover h-full p-7">
                      <div className="flex items-center justify-between">
                        <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface-3 text-accent">
                          <step.icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-sm text-subtle">
                          0{i + 1}
                        </span>
                      </div>
                      <h3 className="text-title mt-6">{step.title}</h3>
                      <p className="text-pretty mt-2.5 text-[0.975rem] leading-relaxed text-muted">
                        {step.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================================================
            5 — WHY THIS, NOT ANOTHER AI AGENCY
            ============================================================ */}
        <section id="why" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The difference</p>
              <h2 className="text-display text-balance mt-4">
                Why this, not another AI agency.
              </h2>
              <p className="text-pretty mt-4 max-w-xl text-muted">
                It isn&apos;t the build. It&apos;s the diagnosis that comes
                first, the vault your data never leaves, and the human element
                that makes it stick.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {WHY.map((item, i) => (
                <Reveal key={item.title} delay={i * 70}>
                  <div className="card card-hover h-full p-7">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-title mt-6">{item.title}</h3>
                    <p className="text-pretty mt-2.5 text-[0.975rem] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            5.5 — INSIDE YOUR PRIVATE DASHBOARD (product peek)
            ============================================================ */}
        <section
          id="dashboard"
          className="border-t border-border bg-surface py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">What you get</p>
              <h2 className="text-display text-balance mt-4">
                See your whole operation at a glance.
              </h2>
              <p className="text-pretty mt-4 max-w-xl text-muted">
                The diagnostic ends with a system you own — a private dashboard
                that surfaces the bottleneck, the hours handed back, and where to
                look next. Your data never leaves your infrastructure.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              <Reveal>
                <figure>
                  <ScreenshotFrame
                    src={shotCapacity}
                    alt="Team and capacity intelligence: a weekly workload heatmap by department, micro-experiment suggestions, and an adoption monitor."
                    theme="light"
                    url="vault · team & capacity"
                    maskFooter
                  />
                  <figcaption className="mt-3 text-sm text-subtle text-pretty">
                    Team &amp; capacity — who&apos;s stretched, who has room, and
                    where to improve.
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={80}>
                <figure>
                  <ScreenshotFrame
                    src={shotVelocity}
                    alt="A dark delivery dashboard tracking sprint velocity, predictability, and flow bottlenecks across teams."
                    theme="dark"
                    url="vault · delivery & velocity"
                  />
                  <figcaption className="mt-3 text-sm text-subtle text-pretty">
                    Delivery &amp; velocity — throughput and flow bottlenecks,
                    called out before they cost you.
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============================================================
            6 — PROOF
            ============================================================ */}
        <section id="proof" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The proof</p>
              <h2 className="text-display text-balance mt-4">
                What happens when this works.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {PROOF.map((p, i) => (
                <Reveal key={p.name} delay={i * 80}>
                  <figure className="card h-full p-8 sm:p-10">
                    <Quote className="h-7 w-7 text-accent" />
                    <blockquote className="mt-6 text-balance text-[1.5rem] font-medium leading-snug tracking-tight text-foreground">
                      “{p.quote}”
                    </blockquote>
                    <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-6 text-sm">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft font-semibold text-accent">
                        {p.initial}
                      </span>
                      <span>
                        <span className="font-medium text-foreground">
                          {p.name}
                        </span>
                        <span className="text-subtle"> — {p.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            6.5 — MEET MANUJ (founder credibility band)
            ============================================================ */}
        <section
          id="manuj"
          className="border-t border-border bg-surface py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
                  <Image
                    src={manujPortrait}
                    alt="Manuj Aggarwal speaking at a session, mid-gesture."
                    sizes="(min-width: 1024px) 440px, 100vw"
                    placeholder="blur"
                    className="aspect-[4/5] w-full object-cover object-[center_22%]"
                  />
                </div>
              </Reveal>

              <Reveal delay={80} className="lg:col-span-7">
                <p className="text-eyebrow text-accent">
                  The operator behind the diagnostic
                </p>
                <h2 className="text-display text-balance mt-4">
                  You&apos;re not getting a sales rep. You&apos;re getting Manuj.
                </h2>
                <p className="text-pretty mt-5 max-w-xl text-muted">
                  Thirty years building systems for Microsoft, IBM, T-Mobile,
                  Pearson and Fortune 10 operations. Four US patents in human-AI
                  decision systems. Peer-reviewed in the Mensa Research Journal.
                  The diagnostic call is with him — not a junior account manager
                  reading from a script.
                </p>

                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {MANUJ_CHIPS.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-border bg-surface-3 px-3.5 py-1.5 text-[0.8125rem] text-muted shadow-[var(--shadow-sm)]"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <ApplyButton className="btn-primary group">
                    <span>Apply for a Diagnostic Call</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </ApplyButton>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============================================================
            7 — WHO THIS IS FOR / NOT FOR
            ============================================================ */}
        <section id="fit" className="border-t border-border py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The fit</p>
              <h2 className="text-display text-balance mt-4">
                Be honest with yourself.
              </h2>
              <p className="text-pretty mt-4 max-w-xl text-muted">
                The fastest path to a good outcome is an honest fit. Here&apos;s
                who this is — and isn&apos;t — for.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-2">
              <Reveal>
                <div className="card h-full p-8">
                  <h3 className="text-title flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-accent-soft text-accent">
                      <Check className="h-4 w-4" />
                    </span>
                    This is for you if
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {FOR.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <span className="mt-1 text-accent">
                          <Check className="h-4 w-4" />
                        </span>
                        <span className="text-[0.975rem] leading-relaxed text-muted">
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="card h-full p-8">
                  <h3 className="text-title flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-full border border-border text-subtle">
                      <Minus className="h-4 w-4" />
                    </span>
                    This isn&apos;t for you if
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {NOT_FOR.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <span className="mt-1 text-subtle">
                          <Minus className="h-4 w-4" />
                        </span>
                        <span className="text-[0.975rem] leading-relaxed text-subtle">
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============================================================
            8 — FAQ
            ============================================================ */}
        <section id="faq" className="border-t border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-eyebrow text-accent">FAQ</p>
              <h2 className="text-display text-balance mt-4">
                The questions operators actually ask.
              </h2>
            </Reveal>
            <Reveal>
              <Faq />
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            9 — FINAL CTA
            ============================================================ */}
        <section id="book" className="px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-surface-3 px-6 py-16 text-center shadow-[var(--shadow-card-hover)] sm:px-12 sm:py-20">
            <div className="hero-backdrop" aria-hidden="true" />
            <div className="relative z-10">
              <Reveal>
                <p className="text-eyebrow text-accent">Name the bottleneck</p>
                <h2 className="text-display text-balance mx-auto mt-4 max-w-2xl">
                  If you can name one operational problem worth solving this
                  quarter, we should talk.
                </h2>
                <p className="text-pretty mx-auto mt-5 max-w-xl text-muted">
                  Four questions. Sixty seconds. An honest answer within 48
                  hours — whether or not we think we&apos;re the right fit.
                </p>

                <div className="mt-9 flex justify-center">
                  <ApplyButton className="btn-primary group w-full sm:w-auto">
                    <span>Apply for a Diagnostic Call</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </ApplyButton>
                </div>
                <p className="mt-5 text-sm text-subtle">
                  We review every application personally — no automated
                  rejections, no spam.
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ApplyModal />
    </>
  );
}
