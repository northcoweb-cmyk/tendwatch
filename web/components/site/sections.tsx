import Image from "next/image";
import { CameraSlashIcon, MapPinSimpleIcon, MicrophoneIcon } from "@phosphor-icons/react/ssr";
import { ProductImage } from "@/components/site/product-image";
import { Reveal } from "@/components/site/reveal";
import { WaitlistForm } from "@/components/site/waitlist-form";
import explodedBlack from "@/public/renders/inside-exploded-black.webp";
import undersideWhite from "@/public/renders/inside-underside.png";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@yourdomain.com";

/** Left-aligned section header: kicker + title on the left, optional note on the right. */
function SectionHead({ kicker, title, note }: { kicker: string; title: React.ReactNode; note?: React.ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
      <div>
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{kicker}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display mt-4 max-w-[16ch] text-4xl tracking-tighter md:text-6xl">{title}</h2>
        </Reveal>
      </div>
      {note ? (
        <Reveal delay={0.1}>
          <p className="max-w-[42ch] text-[16px] leading-relaxed text-muted md:justify-self-end">{note}</p>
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
  { name: "Flex circuit board", body: "Bends with the band. Bluetooth, the motion sensor that reads your taps, and a close-talk microphone." },
  { name: "Battery", body: "A slim curved cell inside the thicker side of the band." },
  { name: "Haptic motor", body: "Taps you can feel and nobody else hears." },
  { name: "Sensor plate", body: "Heart-rate sensor against your wrist, plus magnetic charging contacts." },
];

export function Breakdown() {
  return (
    <section id="breakdown" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-40">
        <SectionHead
          kicker="Inside"
          title="Five parts. One thin band."
          note="Everything lives in the slightly thicker side of the band. The rest stays as thin as a hair tie."
        />

        <Reveal className="mt-10 md:mt-20">
          <Image
            src={explodedBlack}
            alt="Exploded view of the tend. bracelet: LED lens, flex circuit board, battery, haptic motor and sensor plate."
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="h-auto w-full select-none"
            draggable={false}
          />
        </Reveal>

        <div className="mt-10 grid gap-12 md:mt-24 md:grid-cols-[1.25fr_1fr] md:gap-24">
          <ol className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
            {PARTS.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={0.04 * i} className="grid grid-cols-[3.25rem_1fr] gap-4 py-6">
                  <span className="font-mono text-[13px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="text-[18px] font-semibold tracking-tight">{p.name}</p>
                    <p className="mt-1 max-w-[52ch] text-[15px] leading-relaxed text-muted">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.1} className="md:-mt-10">
            <div className="flex justify-center">
              <Image
                src={undersideWhite}
                alt="Underside of the white tend. bracelet with the heart-rate sensor and charging contacts."
                sizes="(min-width: 768px) 340px, 60vw"
                className="h-auto w-[60%] max-w-[340px] select-none"
                draggable={false}
              />
            </div>
            <p className="mt-6 text-[18px] font-semibold tracking-tight">The side that touches you.</p>
            <p className="mt-1 max-w-[42ch] text-[15px] leading-relaxed text-muted">
              The heart-rate sensor sits flush against your wrist, with two charging contacts beside it. All of it is
              sealed into smooth silicone.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Works with your AI                                                  */
/* ------------------------------------------------------------------ */

const AIS = [
  { name: "Claude", logo: "/logos/claude.svg", mode: "Work mode" },
  { name: "ChatGPT", logo: "/logos/chatgpt.svg", mode: "Work or life" },
  { name: "Grok", logo: "/logos/grok.svg", mode: "Life mode" },
  { name: "Perplexity", logo: "/logos/perplexity.svg", mode: "Work or life" },
];

export function WorksWith() {
  return (
    <section id="ai" className="bg-tile">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1fr_1.15fr] md:items-center md:gap-20 md:py-36">
        <div>
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Bring your own AI</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-4 max-w-[14ch] text-4xl tracking-tighter md:text-6xl">
              Built for the AIs you already use.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-muted">
              Pick one for work and one for life. Tap the light three times, talk, and it goes straight to the right one. No new
              assistant to learn.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {AIS.map((ai, i) => (
            <Reveal key={ai.name} delay={0.05 * i} className={i % 2 === 1 ? "md:translate-y-10" : undefined}>
              <div className="rounded-[2rem] border border-zinc-200/60 bg-white p-7 shadow-[0_20px_40px_-15px_rgba(24,24,27,0.06)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 md:p-9">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ai.logo} alt="" className="h-10 w-10" />
                <p className="mt-10 text-[18px] font-semibold tracking-tight">{ai.name}</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{ai.mode}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Privacy                                                             */
/* ------------------------------------------------------------------ */

export function PrivacyStrip() {
  const items = [
    { icon: MicrophoneIcon, t: "Listens only after three taps.", b: "And only to a voice right at the mic. Nothing from the people around you." },
    { icon: CameraSlashIcon, t: "No camera.", b: "Context comes from signals, not footage." },
    { icon: MapPinSimpleIcon, t: "Location off by default.", b: "Turn it on if you want it. Say “pause” to stop everything." },
  ];
  return (
    <section id="privacy" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1fr_1.25fr] md:gap-24 md:py-36">
        <div>
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Privacy</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-4 max-w-[12ch] text-4xl tracking-tighter md:text-6xl">
              Context, not surveillance.
            </h2>
          </Reveal>
        </div>
        <ul className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
          {items.map((it, i) => (
            <li key={it.t}>
              <Reveal delay={0.05 * i} className="grid grid-cols-[2.75rem_1fr] gap-4 py-7">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-tile text-ink">
                  <it.icon size={18} weight="regular" />
                </span>
                <div>
                  <p className="text-[20px] font-semibold tracking-tight">{it.t}</p>
                  <p className="mt-1 max-w-[48ch] text-[15px] leading-relaxed text-muted">{it.b}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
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
      <div className="mx-auto max-w-7xl px-6 pb-28 md:pb-40">
        <Reveal className="overflow-hidden rounded-[2.5rem] border border-zinc-200/60 bg-white shadow-[0_20px_40px_-15px_rgba(24,24,27,0.06)]">
          <div className="grid grid-cols-1 items-stretch md:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0 p-8 sm:p-10 md:p-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Coming soon</p>
              <h2 className="display mt-4 max-w-[12ch] text-4xl tracking-tighter md:text-6xl">Be first to wear it.</h2>
              <WaitlistForm id="waitlist-final" className="mt-10" />
            </div>
            <div className="flex items-center justify-center px-10 py-12 md:p-16">
              <ProductImage tone="white" sizes="(min-width: 768px) 440px, 80vw" className="w-full max-w-[440px]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/70 bg-white text-[12px] text-muted">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-[18px] font-semibold tracking-[-0.05em] text-ink">tend.</p>
          <p className="mt-3 max-w-[70ch] leading-relaxed">
            tend. is in development and not yet for sale. Product images are renders. Claude, ChatGPT, Grok and
            Perplexity are trademarks of their respective owners; tend. is not affiliated with or endorsed by them.
          </p>
        </div>
        <nav className="flex gap-6 md:items-end">
          <a href="/privacy" className="transition-colors hover:text-ink">Privacy</a>
          <a href="/terms" className="transition-colors hover:text-ink">Terms</a>
          <a href={`mailto:${contactEmail}`} className="transition-colors hover:text-ink">Contact</a>
        </nav>
        <p className="font-mono text-[11px] md:col-span-2">© 2026 tend.</p>
      </div>
    </footer>
  );
}
