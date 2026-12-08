import Image from "next/image";
import { cn } from "@/lib/utils";
import { ProductImage } from "@/components/site/product-image";
import { Reveal } from "@/components/site/reveal";
import { WaitlistForm } from "@/components/site/waitlist-form";
import explodedBlack from "@/public/renders/inside-exploded-black.webp";
import undersideWhite from "@/public/renders/inside-underside.png";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@yourdomain.com";

function SectionHead({
  kicker,
  title,
  sub,
  className,
}: {
  kicker: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      <Reveal>
        <p className="text-[17px] font-semibold text-muted">{kicker}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="display mt-3 text-[clamp(2.5rem,6vw,5rem)]">{title}</h2>
      </Reveal>
      {sub ? (
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-[19px] leading-relaxed text-muted">{sub}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Breakdown                                                           */
/* ------------------------------------------------------------------ */

const PARTS = [
  { name: "LED lens", body: "One frosted light. Its color tells you what the tap means." },
  { name: "Flex circuit board", body: "Bends with the band. Bluetooth, motion sensor and a microphone for hold-to-talk." },
  { name: "Battery", body: "A slim curved cell that sits inside the thicker side of the band." },
  { name: "Haptic motor", body: "Taps you can feel and nobody else hears." },
  { name: "Sensor plate", body: "Heart-rate sensor against your wrist, with magnetic charging contacts." },
];

export function Breakdown() {
  return (
    <section id="breakdown" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-40">
        <SectionHead kicker="Inside" title="Five parts. One thin band." />

        <Reveal className="mt-16">
          <Image
            src={explodedBlack}
            alt="Exploded view of the tend. bracelet: LED lens, flex circuit board, battery, haptic motor and sensor plate."
            sizes="(min-width: 1152px) 1100px, 100vw"
            className="mx-auto h-auto w-full max-w-[1100px] select-none"
            draggable={false}
          />
        </Reveal>

        <ol className="mt-10 grid gap-px overflow-hidden rounded-[28px] bg-black/[0.06] sm:grid-cols-2 lg:grid-cols-5">
          {PARTS.map((p, i) => (
            <li key={p.name} className="bg-white p-6">
              <Reveal delay={0.04 * i}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white">
                  {i + 1}
                </span>
                <p className="mt-5 text-[17px] font-semibold tracking-[-0.02em]">{p.name}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Underside */}
        <div className="mt-32 grid items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <Reveal className="flex justify-center">
            <Image
              src={undersideWhite}
              alt="Underside of the white tend. bracelet with the heart-rate sensor and charging contacts."
              sizes="(min-width: 768px) 360px, 70vw"
              className="h-auto w-[70%] max-w-[360px] select-none"
              draggable={false}
            />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-[17px] font-semibold text-muted">Underside</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h3 className="display mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)]">The side that touches you.</h3>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
                A heart-rate sensor sits flush against your wrist, with two charging contacts beside it. All of it is
                sealed into smooth silicone.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Works with your AI                                                  */
/* ------------------------------------------------------------------ */

const AIS = [
  { name: "Claude", logo: "/logos/claude.svg" },
  { name: "ChatGPT", logo: "/logos/chatgpt.svg" },
  { name: "Grok", logo: "/logos/grok.svg" },
  { name: "Perplexity", logo: "/logos/perplexity.svg" },
];

export function WorksWith() {
  return (
    <section id="ai" className="bg-tile">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-36">
        <SectionHead
          kicker="Bring your own AI"
          title="Built for the AIs you already use."
          sub="Pick one for work and one for life. Hold to talk and it goes straight to the right one."
        />
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {AIS.map((ai, i) => (
            <Reveal key={ai.name} delay={0.05 * i}>
              <div className="flex flex-col items-center gap-4 rounded-[24px] bg-white px-6 py-9">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ai.logo} alt="" className="h-11 w-11" />
                <p className="text-[17px] font-semibold tracking-[-0.02em]">{ai.name}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Privacy strip                                                       */
/* ------------------------------------------------------------------ */

export function PrivacyStrip() {
  const items = [
    ["Listens only while you hold it.", "No always-on recording."],
    ["No camera.", "Context from signals, not footage."],
    ["Location off by default.", "One tap to pause everything."],
  ];
  return (
    <section id="privacy" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-3">
          {items.map(([t, b], i) => (
            <Reveal key={t} delay={0.05 * i} className="text-center md:text-left">
              <p className="text-[24px] font-semibold leading-tight tracking-[-0.03em]">{t}</p>
              <p className="mt-2 text-[16px] text-muted">{b}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Final CTA + Footer                                                  */
/* ------------------------------------------------------------------ */

export function FinalCta() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 pb-28 md:pb-40">
        <Reveal className="overflow-hidden rounded-[36px] bg-white ring-1 ring-black/[0.06] shadow-[0_30px_80px_rgba(0,0,0,0.05)]">
          <div className="grid grid-cols-1 items-center md:grid-cols-2">
            <div className="min-w-0 p-7 sm:p-10 md:p-16">
              <p className="text-[17px] font-semibold text-muted">Coming soon</p>
              <h2 className="display mt-3 text-[clamp(2.5rem,5vw,4.5rem)]">Be first to wear it.</h2>
              <WaitlistForm id="waitlist-final" className="mt-10 [&_p]:text-left" />
            </div>
            <div className="flex justify-center px-10 pb-12 md:p-16">
              <ProductImage tone="white" sizes="(min-width: 768px) 460px, 80vw" className="w-full max-w-[460px]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-tile text-[12px] text-muted">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="max-w-3xl leading-relaxed">
          tend. is in development and not yet for sale. Product images are renders. Claude, ChatGPT, Grok and
          Perplexity are trademarks of their respective owners; tend. is not affiliated with or endorsed by them.
        </p>
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-6 md:flex-row">
          <p>© 2026 tend.</p>
          <nav className="flex gap-6">
            <a href="/privacy" className="hover:text-ink">Privacy</a>
            <a href="/terms" className="hover:text-ink">Terms</a>
            <a href={`mailto:${contactEmail}`} className="hover:text-ink">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
