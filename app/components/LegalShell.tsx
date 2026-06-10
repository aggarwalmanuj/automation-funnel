import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { Footer } from "./Footer";

/**
 * Shared frame for legal pages (/privacy, /terms): narrow measure, quiet
 * typography via .legal-prose, same header/footer as the rest of the site.
 */
export function LegalShell({
  eyebrow = "Legal",
  title,
  updated,
  children,
}: {
  eyebrow?: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-6 sm:pt-20">
        <p className="text-eyebrow text-accent">{eyebrow}</p>
        <h1 className="text-display text-balance mt-4">{title}</h1>
        <p className="mt-4 text-sm text-subtle">Last updated {updated}</p>
        <div className="legal-prose mt-10">{children}</div>
      </main>
      <Footer />
    </>
  );
}
