import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { ConceptTag, ProductImage } from "@/components/site/product-image";
import { Reveal } from "@/components/site/reveal";
import { WaitlistForm } from "@/components/site/waitlist-form";
import explodedBlack from "@/public/renders/inside-exploded-black.webp";
import undersideWhite from "@/public/renders/inside-underside.png";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@yourdomain.com";

function SectionHead({
  kicker,
  title,
  className,
  align = "center",
}: {
  kicker: string;
  title: React.ReactNode;
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-3xl", className)}>
      <Reveal>
        <p className="text-[17px] font-semibold text-muted">{kicker}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="display mt-3 text-[clamp(2.5rem,6vw,5rem)]">{title}</h2>
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* How it works                                                        */
/* ------------------------------------------------------------------ */

export function HowItWorks() {
  const steps = [
    {
      n: "1",
      title: "Connect your AIs.",
      body: "Bring the ones you already pay for. Claude for work, Grok for life, or any mix.",
    },
    {
      n: "2",
      title: "Wear it.",
      body: "No logging, no schedules. It learns from time, motion, sleep and, only if you allow it, location.",
    },
    {
      n: "3",
      title: "It taps you when it matters.",
      body: "Rarely, and only when it's useful. A daily cap keeps it quiet. Dismiss a tap and it learns.",
    },
  ];
  return (
    <section id="how" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-40">
        <SectionHead kicker="How it works" title="Three steps. Zero chores." />
        <div className="mt-20 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={0.06 * i} className="flex flex-col rounded-[28px] bg-tile p-9 md:min-h-[360px]">
              <span className="display text-[64px] text-ink/15">{s.n}</span>
              <h3 className="mt-auto pt-16 text-[26px] font-semibold leading-tight tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mx-auto mt-10 max-w-xl text-center text-[17px] text-muted">
            Need something now? <span className="font-medium text-ink">Hold to talk.</span> It goes straight to the
            AI you picked for that mode.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Inside                                                              */
/* ------------------------------------------------------------------ */

/** Optional extra internal view: drop one of these into public/renders/. */
const EXTRA_INSIDE = ["inside-xray.png", "inside-xray.webp"];

function extraRenders() {
  return EXTRA_INSIDE.filter((f) => fs.existsSync(path.join(process.cwd(), "public", "renders", f)));
}

export function Inside() {
  const parts = [
    ["Flexible circuit board", "Follows the curve of the band"],
    ["Bluetooth", "Low-energy link to your phone"],
    ["RGB LED", "Under one frosted lens"],
    ["Microphone", "Only on while you hold to talk"],
    ["Haptic motor", "Taps you can feel, not hear"],
    ["Heart-rate sensor", "Optical, on the inside of the band"],
    ["Motion sensor", "Walking, sitting, sleeping"],
    ["Battery", "Thin lithium-polymer cell"],
    ["Charging contacts", "Magnetic dock"],
  ];
  const extras = extraRenders();

  return (
    <section id="inside" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-40">
        <SectionHead kicker="Inside" title="Everything it needs. Nothing it doesn't." />

        <Reveal className="mt-16 flex flex-col items-center">
          <Image
            src={explodedBlack}
            alt="Exploded view of the Tend bracelet: LED lens, flexible circuit board, battery, haptic motor and sensor plate. Concept render."
            sizes="(min-width: 1152px) 1100px, 100vw"
            className="h-auto w-full max-w-[1100px] select-none"
            draggable={false}
          />
          <ConceptTag className="mt-2" />
        </Reveal>

        {/* Underside: the side that touches your wrist */}
        <div className="mt-28 grid items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <Reveal className="flex flex-col items-center">
            <Image
              src={undersideWhite}
              alt="Underside of the white Tend bracelet showing the heart-rate sensor and charging contacts. Concept render."
              sizes="(min-width: 768px) 360px, 70vw"
              className="h-auto w-[70%] max-w-[360px] select-none"
              draggable={false}
            />
            <ConceptTag className="mt-2" />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-[17px] font-semibold text-muted">The inside</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h3 className="display mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)]">The side that touches you.</h3>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
                An optical heart-rate sensor sits flush against your wrist, with two small charging contacts beside it.
                Everything is sealed into the silicone, so there&apos;s nothing to snag and nothing to clean around.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-3 text-[15px]">
                {[
                  ["Optical heart-rate sensor", "Two green LEDs and a light sensor"],
                  ["Magnetic charging contacts", "Snap onto the dock"],
                  ["Sealed, flush design", "Smooth silicone all the way around"],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2fd6a0]" />
                    <span>
                      <span className="font-medium">{t}.</span> <span className="text-muted">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[12px] text-muted">Planned design. Subject to change.</p>
            </Reveal>
          </div>
        </div>

        {extras.length ? (
          <div className="mt-16 grid gap-4">
            {extras.map((f) => (
              <Reveal key={f} className="flex flex-col items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/renders/${f}`} alt="Tend bracelet internals, concept render" className="w-full max-w-[1100px]" />
                <ConceptTag className="mt-2" />
              </Reveal>
            ))}
          </div>
        ) : null}

        <div className="mt-28 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] bg-black/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {parts.map(([name, note], i) => (
            <Reveal key={name} delay={0.03 * i} className="bg-white p-7">
              <p className="text-[17px] font-semibold tracking-[-0.02em]">{name}</p>
              <p className="mt-1 text-[15px] text-muted">{note}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-center text-[12px] text-muted">Planned components. Subject to change.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Modes                                                               */
/* ------------------------------------------------------------------ */

export function Modes() {
  return (
    <section id="modes" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-40">
        <SectionHead kicker="Work and Life modes" title="Bring your own AI." />
        <Reveal>
          <p className="mx-auto mt-6 max-w-xl text-center text-[19px] leading-relaxed text-muted">
            Pick one for each side of your day and swap whenever you want. Connect with MCP or paste your own key.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <Reveal className="rounded-[28px] bg-tile p-10 md:p-14">
            <p className="text-[15px] font-semibold text-muted">Work</p>
            <p className="display mt-20 text-[clamp(4rem,9vw,7.5rem)]">Claude</p>
            <p className="mt-4 text-[16px] text-muted">Example. Meetings, agents, what you were halfway through.</p>
          </Reveal>
          <Reveal delay={0.06} className="rounded-[28px] bg-ink p-10 text-white md:p-14">
            <p className="text-[15px] font-semibold text-white/55">Life</p>
            <p className="display mt-20 text-[clamp(4rem,9vw,7.5rem)]">Grok</p>
            <p className="mt-4 text-[16px] text-white/55">Example. Places, plans, food you&apos;ll actually like.</p>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {["Claude", "ChatGPT", "Grok", "Perplexity"].map((ai) => (
              <span key={ai} className="rounded-full bg-tile px-4 py-2 text-[14px]">
                {ai}
              </span>
            ))}
            <span className="px-2 text-[12px] text-muted">Planned support</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Privacy                                                             */
/* ------------------------------------------------------------------ */

export function Privacy() {
  return (
    <section id="privacy" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-40">
        <SectionHead kicker="Privacy and control" title="Context, not surveillance." />

        <div className="mt-20 grid gap-4 md:grid-cols-6">
          <Reveal className="rounded-[28px] bg-tile p-10 md:col-span-4 md:min-h-[320px]">
            <p className="display text-[clamp(2.2rem,4vw,3.4rem)]">It listens only while you hold it.</p>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
              No always-on recording. Nothing from the people around you.
            </p>
          </Reveal>
          <Reveal delay={0.05} className="flex flex-col justify-end rounded-[28px] bg-ink p-10 text-white md:col-span-2">
            <p className="text-[26px] font-semibold leading-tight tracking-[-0.03em]">No camera. Ever.</p>
            <p className="mt-3 text-[16px] text-white/55">Context comes from signals, not footage.</p>
          </Reveal>
          {[
            ["Location is off by default.", "One toggle on. One toggle off."],
            ["One press pauses everything.", "Sensors and taps, until you say so."],
            ["See what was used, and why.", "Every tap shows its reasons in plain language."],
          ].map(([t, b], i) => (
            <Reveal key={t} delay={0.05 * i} className="rounded-[28px] bg-tile p-9 md:col-span-2">
              <p className="text-[22px] font-semibold leading-tight tracking-[-0.03em]">{t}</p>
              <p className="mt-3 text-[16px] text-muted">{b}</p>
            </Reveal>
          ))}
          <Reveal className="rounded-[28px] border border-black/[0.08] p-9 md:col-span-6 md:flex md:items-center md:justify-between">
            <p className="text-[22px] font-semibold tracking-[-0.03em]">Local-first.</p>
            <p className="mt-2 text-[16px] text-muted md:mt-0">Processing happens on your phone wherever possible.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Specs                                                               */
/* ------------------------------------------------------------------ */

export function Specs() {
  const rows = [
    ["Form", "Thin silicone band, slightly wider where the electronics sit"],
    ["Colors", "Black, White"],
    ["Display", "None. One multi-color LED"],
    ["Feedback", "Haptic tap patterns"],
    ["Input", "Hold to talk with a built-in microphone"],
    ["Sensors", "Heart rate, motion, sleep"],
    ["Location", "Through your phone. Off by default"],
    ["Connection", "Bluetooth to iPhone. Android planned"],
    ["AI", "Claude, ChatGPT, Grok, Perplexity via MCP or API key"],
    ["Charging", "Magnetic dock. Multi-day battery is the goal; real numbers after testing"],
    ["Health data", "Import from Apple Health, Oura, Whoop"],
  ];
  return (
    <section id="specs" className="bg-tile">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-40">
        <SectionHead kicker="Planned specs" title="Less on it. More for you." />
        <Reveal className="mx-auto mt-16 max-w-3xl">
          <dl className="rounded-[28px] bg-white px-8 md:px-12">
            {rows.map(([k, v], i) => (
              <div
                key={k}
                className={cn(
                  "grid gap-1 py-5 md:grid-cols-[11rem_1fr] md:gap-8",
                  i > 0 && "border-t border-black/[0.06]",
                )}
              >
                <dt className="text-[15px] font-semibold">{k}</dt>
                <dd className="text-[15px] text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-center text-[12px] text-muted">Concept stage. Subject to change.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

const FAQ = [
  [
    "Is this a real product?",
    "Tend is a concept in development. The images on this page are concept renders, not a shipping product. There's no price or ship date yet. Join the waitlist to follow along.",
  ],
  ["Does it always listen?", "No. The microphone only records while you hold to talk."],
  [
    "Which AIs will it work with?",
    "We're planning support for Claude, ChatGPT, Grok and Perplexity, connected through MCP or your own API key. Pick a different one for Work and Life.",
  ],
  [
    "Does it replace my phone?",
    "No. Tend is a layer on top of your phone and the AIs you already use. Your phone does the heavy lifting.",
  ],
  ["iPhone or Android?", "iPhone first. Android is planned."],
  ["How much will it cost?", "Pricing isn't set yet. People on the waitlist hear first."],
  [
    "Is it a medical device?",
    "No. Heart rate and sleep give your AI context about your day. They aren't medical measurements.",
  ],
  [
    "What happens to my data?",
    "Location is off by default, processing is local-first wherever possible, and you can see what was used for every tap. A full privacy policy comes before launch.",
  ],
  [
    "How long does the battery last?",
    "The goal is several days between charges. We'll publish real numbers once we've tested a prototype.",
  ],
];

export function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-28 md:py-40">
        <SectionHead kicker="FAQ" title="Straight answers." />
        <div className="mt-16 border-t border-black/[0.08]">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-black/[0.08]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[19px] font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                {q}
                <Plus
                  size={20}
                  strokeWidth={1.6}
                  className="shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-xl pb-7 text-[17px] leading-relaxed text-muted">{a}</p>
            </details>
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
          <div className="grid items-center md:grid-cols-2">
            <div className="p-10 md:p-16">
              <p className="text-[17px] font-semibold text-muted">Waitlist</p>
              <h2 className="display mt-3 text-[clamp(2.5rem,5vw,4.5rem)]">Early access will be limited.</h2>
              <p className="mt-5 max-w-sm text-[17px] text-muted">
                Be first to hear about prototypes, demos and early access.
              </p>
              <WaitlistForm id="waitlist-final" className="mt-10 [&_p]:text-left" />
            </div>
            <div className="flex flex-col items-center px-10 pb-12 md:p-16">
              <ProductImage tone="white" sizes="(min-width: 768px) 460px, 80vw" className="w-full max-w-[460px]" />
              <ConceptTag className="mt-2" />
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
          Tend is a concept in development. Images are concept renders and scenarios are illustrative. Nothing on this
          site is for sale. Claude, ChatGPT, Grok and Perplexity are trademarks of their owners; Tend is not affiliated
          with them.
        </p>
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-6 md:flex-row">
          <p>© 2026 tend. Working name.</p>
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
