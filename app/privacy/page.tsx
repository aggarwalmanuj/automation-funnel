import type { Metadata } from "next";
import { LegalShell } from "../components/LegalShell";

/* TODO(handoff): confirm the contact email below and have counsel review
   this policy before launch — it describes current behavior accurately but
   is not legal advice. */
const CONTACT_EMAIL = "privacy@tetranoodle.com";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How TetraNoodle Technologies collects, uses, and protects the information you share with us.",
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="June 10, 2026">
      <p>
        TetraNoodle Technologies (&ldquo;TetraNoodle&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;) builds private AI operating
        systems for founders and operators. We take the same position on your
        personal data that we take on our clients&apos; data: collect the
        minimum, keep it private, and never let it train someone else&apos;s
        model. This policy explains what we collect on this website, why, and
        the choices you have.
      </p>

      <h2>What we collect</h2>
      <p>
        <strong>Waitlist submissions.</strong> If you join the waitlist, we
        ask for your first name, business name, email address, and optionally
        a phone number, along with your revenue range, the operational
        problem you describe, and what you&apos;ve already tried.
      </p>
      <p>
        <strong>In-progress form answers.</strong> The waitlist form saves
        your answers step by step, starting once you&apos;ve entered your
        contact details, including if you don&apos;t finish the form. We do
        this so our team can follow up personally with people who started a
        submission. If you&apos;d rather we delete a partial submission, email
        us and we will.
      </p>
      <p>
        <strong>Technical basics.</strong> Like most websites, our
        infrastructure records standard request information (such as IP
        address and browser type) in server logs, which we use for security
        and to keep the site working, for example by rate-limiting abusive
        traffic. We also record the page a submission came from.
      </p>

      <h2>What we don&apos;t collect</h2>
      <ul>
        <li>No advertising trackers, ever.</li>
        <li>No selling or renting of your personal information.</li>
        <li>
          No analytics cookies unless you choose &ldquo;Accept&rdquo; in the
          cookie banner. As of the date above, we have no analytics running at
          all; the banner records your choice for when we do.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To review your waitlist submission (a person reads every one).</li>
        <li>
          To contact you about your submission, including following up if you
          started but didn&apos;t finish the form.
        </li>
        <li>To prepare for your Clarity Call if we offer you a spot.</li>
        <li>To protect the site against abuse and keep it reliable.</li>
      </ul>

      <h2>Cookies and local storage</h2>
      <p>
        We use essential browser storage to make the site function, for
        example remembering your cookie-consent choice in your
        browser&apos;s local storage. If you opt in via the banner, we may
        also use lightweight, privacy-respecting analytics to understand which
        parts of the site are useful. You can change your mind any time by
        clearing this site&apos;s data in your browser, which brings the
        banner back.
      </p>

      <h2>Where your data lives</h2>
      <p>
        Waitlist data is stored in a Microsoft Azure (Cosmos DB) database
        controlled by us. Access is restricted to the small team that reviews
        submissions. We don&apos;t hand your data to offshore teams, data
        brokers, or model-training pipelines.
      </p>

      <h2>Sharing</h2>
      <p>
        We share personal information only with the service providers that
        host this site and our database (such as Microsoft Azure), and only so
        they can provide those services to us. If you book a Clarity Call
        through the scheduling embed on this site, your booking details and
        any payment are handled by Calendly under{" "}
        <a
          href="https://calendly.com/privacy"
          rel="noopener noreferrer"
          target="_blank"
        >
          Calendly&apos;s privacy policy
        </a>
        , and we record that the booking happened. We may also disclose
        information if the law genuinely requires it.
      </p>

      <h2>Retention</h2>
      <p>
        We keep waitlist submissions for as long as they&apos;re relevant to
        onboarding conversations, then delete them. You can shortcut that at
        any time: ask, and we&apos;ll delete your data.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us to access, correct, export, or delete the personal
        information we hold about you. Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&apos;ll
        respond within a reasonable time, and within any period your local law
        requires. Depending on where you live (for example, the EU/EEA, UK,
        California, or Canada), you may have additional statutory rights; we
        honor reasonable requests regardless of where you&apos;re writing
        from.
      </p>

      <h2>Children</h2>
      <p>
        This site is for business operators and isn&apos;t directed at
        children under 16. We don&apos;t knowingly collect their data; if you
        believe a child has submitted information, contact us and we&apos;ll
        delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy in a meaningful way, we&apos;ll update the
        date at the top and, where appropriate, note the change prominently on
        this page. We won&apos;t quietly weaken your protections.
      </p>

      <h2>Contact</h2>
      <p>
        Questions, concerns, or requests:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalShell>
  );
}
