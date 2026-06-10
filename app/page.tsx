import Image from "next/image";
import { SiteHeader } from "./components/SiteHeader";
import { Footer } from "./components/Footer";
import { LogoBar } from "./components/LogoBar";
import { Faq } from "./components/Faq";
import { Reveal } from "./components/Reveal";
import { ApplyButton } from "./components/ApplyButton";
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

const SIGNS = [
  "You hired people this year. You're still doing everything yourself.",
  "You've tried the tools: the CRM, the automation that was supposed to give you ten hours back. You're still the bottleneck.",
  "Every approval, every exception, every thing that has to be done right: all of it still comes through you.",
];

const STATS = [
  {
    num: "68%",
    label: "of a founder's time goes to operational work, not growth",
    source: "Harvard Business Review",
  },
  {
    num: "85%",
    label: "of small business owners work while on vacation",
    source: "Xero, 2024",
  },
  {
    num: "40%",
    label: "fewer decision delays when the founder is no longer the system",
    source: "McKinsey & Company",
  },
];

const PATTERN = [
  {
    quote: "If you want it done right, do it yourself.",
    sub: "The rule that made complete sense early on, and became the ceiling on everything you've been trying to build since.",
  },
  {
    quote:
      "I've tried the tools. The CRM. The automation that was supposed to give me ten hours back. I'm still the bottleneck.",
    sub: "Better technology. Same founder at the center of everything. Six months later.",
  },
  {
    quote:
      "Once this quarter closes, I'll fix the systems. Once things slow down, I'll sort it out.",
    sub: "Things have not slowed down. They are not going to.",
  },
];

const COST_COPY = [
  "The people who need you at your best (the real conversations, the relationships only you can build, the decisions only you can make) get the version of you that has already spent eight hours approving, checking, correcting, managing.",
  "Not the best version. The depleted one.",
  "Ten years from now: more staff, better tools, same founder at the center, still the last thing standing in the way of your own business.",
  "You've tried before. New hires. New software. New systems. And you always drift back. Of course you do: every tool works on the outside of the pattern. And the pattern lives on the inside.",
];

const CHANGES = [
  {
    title: "Something that names what's been running underneath",
    body: "The specific pattern: where it came from, why it made complete sense then, and why it's costing you now. Not a generic personality framework. The exact thing running your business today.",
  },
  {
    title: "The decisions that should never require you again",
    body: "And the ones that always will. That clarity alone changes what your week looks like. You stop spending yourself on the wrong things.",
  },
  {
    title: "A private AI operating system built around how you work",
    body: "Not a generic automation stack. Yours. Secure. No offshore team with access to your business. No data training someone else's model. Infrastructure you own.",
  },
  {
    title: "The human protocol that makes it hold",
    body: "Not three weeks and collapse. The piece that makes this different from every tool you've tried before: the part that actually holds.",
  },
  {
    title: "The Tuesday where your phone is quiet",
    body: "You're doing the work that's actually yours, the conversation only you can have, the decision only you can make, and the business runs without you holding it up.",
  },
];

const PROOF = [
  {
    stat: "40%",
    statLabel: "Reduction in operational outlay in four weeks",
    quote:
      "I'm no longer overwhelmed by the day-to-day demands of running my business. Tasks that took hours now take minutes.",
    name: "Michelle Jacobik",
    role: "Business Advisor",
    note: "Reduced operational outlay by 40% in four weeks.",
  },
  {
    stat: "$300M+",
    statLabel: "Career sales · award-winning realtor",
    quote:
      "AI hasn't replaced the personal touch in my business. It has enhanced it. More time for relationships and strategic decisions.",
    name: "Dianne Needle",
    role: "Realtor",
    note: "$300M+ in career sales. More efficiency, less stress.",
  },
];

const WHY = [
  {
    icon: Target,
    title: "Diagnostic first",
    body: "We name what's running underneath before we build anything. Most vendors skip this, and that's why six-figure AI projects fail. Not because the technology failed, but because the wrong thing got built first.",
  },
  {
    icon: Lock,
    title: "Private AI vault",
    body: "Your data, your operation, your client information: all of it stays inside infrastructure you own. Not on someone else's server. Not training someone else's model. No offshore team with access.",
  },
  {
    icon: Users,
    title: "The human protocol",
    body: "Every engagement includes the four-week protocol that makes the system hold, the piece no generic automation vendor offers. The difference between a tool you bought and a system that changes how the business runs.",
  },
];

const WAITLIST_STEPS = [
  {
    icon: Pencil,
    title: "Join",
    body: "Four questions, sixty seconds. Tell us the one operational problem costing you the most time or money right now. That's all we need to start.",
  },
  {
    icon: Shield,
    title: "Personal review",
    body: "We read every submission ourselves. Within 48 hours you hear back: either a spot on Manuj's calendar, or an honest no and where else to look.",
  },
  {
    icon: Scan,
    title: "Your Clarity Call",
    body: "Thirty minutes with Manuj. He maps what's been running underneath the operational problem. The first call is free, so you understand what's there before you commit to anything.",
  },
];

const FOR = [
  "You run a business and you're still the center of every decision",
  "You've hired people but haven't been able to step back from the day-to-day",
  "You've tried tools and automations, and nothing has touched the real bottleneck",
  "You're ready to be honest about what's actually running, not just fix the surface",
];

const NOT_FOR = [
  "You want an off-the-shelf chatbot or a quick AI tool",
  "You expect a fixed scope and price before any conversation",
  "You need a simple, fast fix with no real change required",
  "You're not ready to look at what's running underneath the problem",
];

const MANUJ_CHIPS = [
  "4 US Patents",
  "Mensa Research Journal",
  "30 Years",
  "Microsoft · IBM · T-Mobile · Pearson",
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        {/* ============================================================
            1 — HERO
            ============================================================ */}
        <section id="top" className="relative overflow-hidden">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-24">
              <div className="mx-auto max-w-2xl text-center lg:col-span-6 lg:mx-0 lg:text-left">
                <p className="anim-in pill [animation-delay:0ms]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  For founders &amp; operators of growing businesses
                </p>

                <h1 className="anim-in text-hero text-balance mt-7 [animation-delay:80ms]">
                  You can&apos;t hire your way out of{" "}
                  <span className="italic text-accent">
                    being the bottleneck.
                  </span>
                </h1>

                <p className="anim-in text-lead text-pretty mt-6 text-muted [animation-delay:160ms]">
                  According to Harvard Business Review, founders spend{" "}
                  <strong className="font-semibold text-foreground">
                    68% of their time on operational work
                  </strong>{" "}
                  instead of the work that actually grows the business. Not
                  because they can&apos;t delegate. Because nobody built the
                  system that can hold the decisions without the founder at the
                  center.
                </p>

                <ul className="anim-in mx-auto mt-8 grid max-w-xl gap-3 text-left lg:mx-0 [animation-delay:240ms]">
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

                <div className="anim-in mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start [animation-delay:320ms]">
                  <ApplyButton className="btn-primary group w-full sm:w-auto">
                    <span>Join the Waitlist</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </ApplyButton>
                  <a href="#waitlist" className="btn-ghost w-full sm:w-auto">
                    See how it works
                  </a>
                </div>

                <p className="anim-in mt-5 text-sm text-subtle [animation-delay:400ms]">
                  We&apos;re onboarding in waves. 60 seconds to tell us about
                  your situation.
                </p>
              </div>

              {/* Hero product shot — the private system you walk away owning.
                  Visible above the fold so the promise has a face. */}
              <div className="anim-in relative lg:col-span-6 [animation-delay:360ms]">
                <div className="hero-glow" aria-hidden="true" />
                <ScreenshotFrame
                  src={shotOverview}
                  alt="A private operations dashboard showing active bottleneck alerts, manual hours saved, team response rate, and processing volume versus capacity."
                  theme="light"
                  url="vault · your infrastructure"
                  maskFooter
                  priority
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="relative"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            2 — CREDIBILITY BAR + STAT BAR
            ============================================================ */}
        <section
          id="trust"
          aria-label="Track record"
          className="border-y border-border bg-surface"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-eyebrow text-center text-subtle">
                30 years · four continents · peer-reviewed methodology
              </p>
              <div className="mt-9">
                <LogoBar />
              </div>
              <p className="mt-9 text-center font-mono text-[0.8125rem] tracking-tight text-subtle">
                4 US Patents · Mensa Research Journal, Peer Reviewed · 30 Years
                · 4 Continents
              </p>
            </Reveal>

            <Reveal>
              <ul className="mt-12 grid gap-8 border-t border-border pt-12 sm:grid-cols-3">
                {STATS.map((s) => (
                  <li key={s.num} className="text-center">
                    <p className="text-[2.75rem] font-semibold leading-none tracking-tight text-accent">
                      {s.num}
                    </p>
                    <p className="text-pretty mx-auto mt-3 max-w-[15rem] text-sm leading-relaxed text-muted">
                      {s.label}
                    </p>
                    <p className="mt-2 text-xs italic text-subtle">{s.source}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            3 — THE PATTERN ("You already know what this sounds like")
            ============================================================ */}
        <section id="pattern" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-eyebrow text-accent">The pattern</p>
              <h2 className="text-display text-balance mt-4">
                You already know what this sounds like.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {PATTERN.map((item, i) => (
                <Reveal key={item.quote} delay={i * 60}>
                  <figure className="card card-hover h-full p-7">
                    <Quote className="h-6 w-6 text-accent" />
                    <blockquote className="mt-5 text-[1.0625rem] font-medium leading-relaxed text-foreground text-pretty">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-4 text-[0.9rem] leading-relaxed text-subtle text-pretty">
                      {item.sub}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            4 — THE COST ("Here is what nobody names")
            ============================================================ */}
        <section id="cost" className="border-t border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The cost</p>
              <h2 className="text-display text-balance mt-4">
                Here is what nobody names.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <div className="space-y-5">
                  {COST_COPY.map((p) => (
                    <p
                      key={p}
                      className="text-pretty text-[1.0625rem] leading-relaxed text-muted"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={80}>
                <figure className="card h-full border-l-2 border-l-accent p-8 sm:p-10">
                  <blockquote className="text-balance text-[1.375rem] font-medium leading-snug tracking-tight text-foreground">
                    “Someone, probably before you were old enough to question
                    it, taught you something that made complete sense at the time.
                    What was once a smart response to a real situation became the
                    unconscious rule running your business today.”
                  </blockquote>
                  <figcaption className="mt-6 text-[0.975rem] leading-relaxed text-muted text-pretty">
                    Not because you chose it. Because it became how you work. And
                    it has a specific name. And a specific solution.
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============================================================
            5 — WHAT CHANGES IN FOUR WEEKS
            ============================================================ */}
        <section id="process" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The process</p>
              <h2 className="text-display text-balance mt-4">
                What changes in four weeks.
              </h2>
              <p className="text-pretty mt-4 max-w-xl text-muted">
                This isn&apos;t another tool layered on top of the same problem.
                Here&apos;s what the four weeks actually produce.
              </p>
            </Reveal>

            <ol className="mt-14 divide-y divide-border border-y border-border">
              {CHANGES.map((item, i) => (
                <li key={item.title}>
                  <Reveal>
                    <div className="grid grid-cols-[2.5rem_1fr] gap-x-5 py-8 sm:grid-cols-[5rem_1fr] sm:gap-x-8">
                      <span
                        aria-hidden="true"
                        className="font-mono text-[1.25rem] font-medium tabular-nums text-accent sm:text-[2rem]"
                      >
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="text-title">{item.title}</h3>
                        <p className="text-pretty mt-2.5 max-w-2xl text-[0.975rem] leading-relaxed text-muted">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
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
                The private AI operating system surfaces the bottleneck, the
                hours handed back, and where to look next, running on
                infrastructure you own. Your data never leaves your business.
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
                    Team &amp; capacity: who&apos;s stretched, who has room, and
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
                    Delivery &amp; velocity: throughput and flow bottlenecks,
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
        <section id="proof" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The proof</p>
              <h2 className="text-display text-balance mt-4">
                What happens when the pattern is removed.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {PROOF.map((p, i) => (
                <Reveal key={p.name} delay={i * 80}>
                  <figure className="card h-full p-8 sm:p-10">
                    <p className="text-[2.75rem] font-semibold leading-none tracking-tight text-accent">
                      {p.stat}
                    </p>
                    <p className="text-eyebrow mt-3 text-subtle">
                      {p.statLabel}
                    </p>
                    <blockquote className="mt-7 text-balance text-[1.375rem] font-medium leading-snug tracking-tight text-foreground">
                      “{p.quote}”
                    </blockquote>
                    <figcaption className="mt-7 border-t border-border pt-5 text-sm">
                      <span className="font-medium text-foreground">
                        {p.name}
                      </span>
                      <span className="text-subtle"> · {p.role}</span>
                      <span className="mt-1 block text-subtle">{p.note}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            7 — WHY THIS, NOT ANOTHER AI VENDOR (+ Mensa note)
            ============================================================ */}
        <section id="why" className="border-t border-border bg-surface py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The difference</p>
              <h2 className="text-display text-balance mt-4">
                Why this, not another AI vendor.
              </h2>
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

            <Reveal>
              <div className="card mt-8 border-l-2 border-l-accent p-7 sm:p-8">
                <p className="text-pretty text-[0.975rem] leading-relaxed text-muted">
                  This methodology is{" "}
                  <span className="font-medium text-foreground">
                    published in the Mensa Research Journal
                  </span>
                  : peer-reviewed, documented, and tested across 14
                  transformations in multiple countries. One trained therapist
                  said it reached, in three days, something her own decades of
                  practice never had.{" "}
                  <span className="font-medium text-foreground">
                    4 patents in AI/ML.
                  </span>{" "}
                  Microsoft, IBM, and Pearson Education background.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            7.5 — MEET MANUJ (founder credibility band)
            ============================================================ */}
        <section id="manuj" className="py-20 sm:py-28">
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
                  The operator behind the diagnosis
                </p>
                <h2 className="text-display text-balance mt-4">
                  You&apos;re not getting a sales rep. You&apos;re getting Manuj.
                </h2>
                <p className="text-pretty mt-5 max-w-xl text-muted">
                  Thirty years building systems for Microsoft, IBM, T-Mobile,
                  Pearson and Fortune 10 operations. Four US patents in human-AI
                  decision systems. Peer-reviewed in the Mensa Research Journal.
                  The Clarity Call is with him, not a junior account manager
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
                    <span>Join the Waitlist</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </ApplyButton>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============================================================
            8 — HOW THE WAITLIST WORKS
            ============================================================ */}
        <section
          id="waitlist"
          className="border-t border-border bg-surface py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The waitlist</p>
              <h2 className="text-display text-balance mt-4">
                How the waitlist works.
              </h2>
              <p className="text-pretty mt-4 max-w-xl text-muted">
                We&apos;re onboarding in waves, and we read every submission
                ourselves. The first Clarity Call is free.
              </p>
            </Reveal>

            <ol className="mt-14 grid gap-5 md:grid-cols-3">
              {WAITLIST_STEPS.map((step, i) => (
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
            9 — WHO THIS IS FOR / NOT FOR
            ============================================================ */}
        <section id="fit" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-eyebrow text-accent">The fit</p>
              <h2 className="text-display text-balance mt-4">
                Be honest with yourself.
              </h2>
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
            10 — FAQ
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
            11 — FINAL CTA
            ============================================================ */}
        <section id="book" className="px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-surface-3 px-6 py-16 text-center shadow-[var(--shadow-card-hover)] sm:px-12 sm:py-20">
            <div className="hero-backdrop" aria-hidden="true" />
            <div className="relative z-10">
              <Reveal>
                <p className="text-eyebrow text-accent">The first call is free</p>
                <h2 className="text-display text-balance mx-auto mt-4 max-w-2xl">
                  Understand what&apos;s been running before you commit to
                  anything.
                </h2>
                <p className="text-pretty mx-auto mt-5 max-w-xl text-muted">
                  We&apos;re onboarding new clients in waves. Join the waitlist
                  and we&apos;ll reach out when a spot opens for your profile.
                </p>

                <div className="mt-9 flex justify-center">
                  <ApplyButton className="btn-primary group w-full sm:w-auto">
                    <span>Join the Waitlist</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </ApplyButton>
                </div>
                <p className="mt-5 text-sm text-subtle">
                  We review every submission personally. No automated
                  rejections, no spam.
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
