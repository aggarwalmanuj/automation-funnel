"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/icons/bluelogo.png";
import { ArrowRight } from "./icons";
import { applyStore } from "./applyStore";

// Absolute paths so the nav works from /privacy and /terms too.
const NAV = [
  { href: "/#process", label: "What you get" },
  { href: "/#why", label: "Why us" },
  { href: "/#proof", label: "Proof" },
  { href: "/#faq", label: "FAQ" },
];

/**
 * Motion intent: the header is weightless at the top of the page and only
 * earns a hairline border + blur once the user scrolls — signalling "you've
 * left the hero" without a hard visual cut.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-[color-mix(in_srgb,var(--background)_82%,transparent)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8"
      >
        <Link
          href="/#top"
          className="flex items-center gap-2.5 rounded-lg py-1 pr-1 -ml-0.5"
        >
          <Image
            src={logo}
            alt=""
            width={30}
            height={30}
            priority
            className="h-7 w-7 object-contain"
          />
          <span className="text-[0.975rem] font-semibold tracking-tight">
            TetraNoodle
            <span className="hidden sm:inline">&nbsp;Technologies</span>
          </span>
          <span className="sr-only">, home</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-lg px-3 py-2 text-[0.875rem] font-medium text-muted transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => applyStore.open()}
          aria-haspopup="dialog"
          className="btn-primary min-h-10! px-4! text-[0.875rem] group whitespace-nowrap"
        >
          <span>Join the Waitlist</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </nav>
    </header>
  );
}
