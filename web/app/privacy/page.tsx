import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Privacy Policy (draft) — tend." };

const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@yourdomain.com";

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        Tend is a concept in development. Right now this website only runs a waitlist. This policy covers the
        website and waitlist only. A separate policy will cover the product before anything ships.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Your email address.</li>
        <li>The time you signed up.</li>
        <li>Your phone type (iPhone or Android), if you choose it.</li>
        <li>What you&apos;d use Tend for, if you choose to tell us.</li>
      </ul>
      <p>We don&apos;t ask for your name, address, payment details or health data.</p>

      <h2>Analytics</h2>
      <p>
        We may use Plausible, a privacy-friendly analytics tool that doesn&apos;t use cookies or collect personal
        data, to count page visits.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To send you updates about Tend and early access.</li>
        <li>To understand which uses matter most to people.</li>
      </ul>
      <p>We don&apos;t sell your information or share it for advertising.</p>

      <h2>Where it&apos;s stored</h2>
      <p>
        Waitlist data is stored with a third-party provider (for example Supabase or Resend) that processes it on
        our behalf. [Confirm final provider and storage region before launch.]
      </p>

      <h2>Your choices</h2>
      <p>
        Every email has an unsubscribe link. To delete your data, email{" "}
        <a className="underline" href={`mailto:${contact}`}>
          {contact}
        </a>{" "}
        and we&apos;ll remove it.
      </p>

      <h2>Children</h2>
      <p>The waitlist is not meant for anyone under 16.</p>

      <h2>Changes</h2>
      <p>If this policy changes, we&apos;ll update the date above.</p>
    </LegalPage>
  );
}
