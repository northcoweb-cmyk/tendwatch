import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Terms (draft) — tend." };

const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@yourdomain.com";

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>By using this website or joining the waitlist, you agree to these terms.</p>

      <h2>In development</h2>
      <p>
        Tend is in development. Nothing on this site is for sale. Product images are renders and any videos are
        AI-generated. Features, specifications, timing and pricing may change.
      </p>

      <h2>The waitlist</h2>
      <p>
        Joining the waitlist is free. It doesn&apos;t reserve a product, guarantee access, or create any obligation to
        buy. You can leave at any time.
      </p>

      <h2>Not medical advice</h2>
      <p>Tend is not a medical device and nothing on this site is medical advice.</p>

      <h2>Third-party AIs</h2>
      <p>
        Names like Claude, ChatGPT, Grok and Perplexity belong to their owners. Tend is not affiliated with or
        endorsed by them. Integrations depend on those services.
      </p>

      <h2>Content</h2>
      <p>The site&apos;s design, text and images belong to Tend. Please don&apos;t copy them without permission.</p>

      <h2>Liability</h2>
      <p>The site is provided as is. [Liability limits and governing law to be completed by counsel.]</p>

      <h2>Contact</h2>
      <p>
        <a className="underline" href={`mailto:${contact}`}>
          {contact}
        </a>
      </p>
    </LegalPage>
  );
}
