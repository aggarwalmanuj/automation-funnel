import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "../components/LegalShell";

/* TODO(handoff): confirm the contact email and the governing-law jurisdiction
   below, and have counsel review before launch — this is a sensible default,
   not legal advice. */
const CONTACT_EMAIL = "legal@tetranoodle.com";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply when you use the TetraNoodle Technologies website and join the waitlist.",
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Service" updated="June 10, 2026">
      <p>
        These terms govern your use of this website, operated by TetraNoodle
        Technologies (&ldquo;TetraNoodle&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;). By using the site or joining the waitlist, you
        agree to them. If you don&apos;t agree, please don&apos;t use the
        site.
      </p>

      <h2>What this site is</h2>
      <p>
        This site describes our diagnostic-first automation work and lets you
        join a waitlist for a Clarity Call. Content on this site is general
        information about how we work; it isn&apos;t business, financial, or
        legal advice, and outcomes described (including client results) are
        examples, not guarantees.
      </p>

      <h2>The waitlist</h2>
      <ul>
        <li>
          Joining the waitlist is a request, not a contract for services. We
          review every submission personally and onboard in waves; we may
          decline a submission at our discretion, and we&apos;ll tell you
          either way.
        </li>
        <li>
          You agree to provide accurate information and to submit only
          information you have the right to share.
        </li>
        <li>
          Any engagement that follows a Clarity Call is governed by its own
          written agreement, not these terms.
        </li>
      </ul>

      <h2>Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>
          probe, scan, overload, or otherwise interfere with the site or its
          security;
        </li>
        <li>submit false, misleading, or automated (bot) waitlist entries;</li>
        <li>use the site in violation of applicable law.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        The site and its content (text, design, methodology descriptions,
        and trademarks) belong to TetraNoodle or its licensors. You may not
        copy, scrape, or republish them beyond what the law permits without
        our written permission.
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle your personal information, including answers saved while
        you fill in the waitlist form, is described in our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Disclaimers</h2>
      <p>
        The site is provided &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo;. To the fullest extent the law allows, we disclaim
        all warranties, express or implied, including merchantability, fitness
        for a particular purpose, and non-infringement. We don&apos;t promise
        the site will be uninterrupted or error-free.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent the law allows, TetraNoodle will not be liable
        for indirect, incidental, special, consequential, or punitive damages
        arising from your use of this website, and our total liability
        relating to the website will not exceed one hundred US dollars
        (US$100). Nothing in these terms limits liability that cannot be
        limited by law.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. The date at the top
        reflects the latest version, and continued use of the site after a
        change means you accept the updated terms.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the jurisdiction in which
        TetraNoodle Technologies is established, without regard to
        conflict-of-laws rules, and disputes will be resolved in the courts of
        that jurisdiction.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalShell>
  );
}
