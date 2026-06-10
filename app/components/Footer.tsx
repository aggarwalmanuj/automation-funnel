import Image from "next/image";
import Link from "next/link";
import logo from "@/public/icons/bluelogo.png";
import { ApplyButton } from "./ApplyButton";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Image
                src={logo}
                alt=""
                width={28}
                height={28}
                className="h-6 w-6 object-contain"
              />
              <span className="text-[0.95rem] font-semibold tracking-tight">
                TetraNoodle&nbsp;Technologies
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted text-pretty">
              Diagnostic-first automation for founders who&apos;ve become the
              bottleneck. A private AI operating system you own, built so the
              business runs without you holding it up.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {/* Absolute paths so these work from /privacy and /terms too */}
            {[
              { href: "/#process", label: "What you get" },
              { href: "/#why", label: "Why us" },
              { href: "/#proof", label: "Proof" },
              { href: "/#waitlist", label: "How it works" },
              { href: "/#faq", label: "FAQ" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <ApplyButton className="text-sm font-medium text-accent transition-colors hover:text-accent-strong">
              Join the Waitlist
            </ApplyButton>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p>© {2026} TetraNoodle Technologies. All rights reserved.</p>
            <Link
              href="/privacy"
              className="transition-colors hover:text-foreground"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-foreground"
            >
              Terms
            </Link>
          </div>
          <p className="font-mono tracking-tight">
            4 US Patents · Mensa Research Journal · 30 Years · 4 Continents
          </p>
        </div>
      </div>
    </footer>
  );
}
