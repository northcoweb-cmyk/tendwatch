"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ProductImage } from "@/components/site/product-image";
import { LED } from "@/lib/led";

/**
 * Sticky scroll section: the LED changes color as each moment
 * scrolls by. Scenarios only use signals Tend can actually know (CLAUDE.md §3b).
 */
const MOMENTS = [
  {
    label: "Agent done",
    color: LED.agent,
    title: "One soft tap. Green.",
    body: "The booking your agent was working on is ready. Tap the light three times: “Confirm it.”",
  },
  {
    label: "Meeting soon",
    color: LED.meeting,
    title: "Two taps. Yellow.",
    body: "Your 2:00 starts in ten minutes. No screen to check, no notification to clear.",
  },
  {
    label: "Time to leave",
    color: LED.leave,
    title: "Three quick taps. Coral.",
    body: "Traffic is building on the way to dinner. Leave now and you're on time.",
  },
  {
    label: "Something nearby",
    color: LED.nearby,
    title: "Two short taps. Amber.",
    body: "You're near the office and your AI saw the delivery email. The package is at the front desk.",
  },
  {
    label: "A message that matters",
    color: LED.message,
    title: "A long, soft tap. Pink.",
    body: "Only the people you picked get through. Everyone else waits until you look.",
  },
  {
    label: "Listening",
    color: LED.listening,
    title: "Tap, tap, tap. White.",
    body: "The light stays white while you talk up close, and goes dark if it doesn't hear you right at the mic.",
  },
  {
    label: "Life mode",
    color: LED.life,
    title: "Work's over. Blue.",
    body: "Switch to Life and a different AI takes over. Claude for work, Grok for everything after.",
  },
  {
    label: "Wind down",
    color: LED.winddown,
    title: "One slow pulse. Violet.",
    body: "It's close to your usual bedtime and tomorrow starts early.",
  },
  {
    label: "Paused",
    color: LED.off,
    title: "“Pause.” Quiet.",
    body: "Tap three times and say “pause.” Sensors, taps, all of it stops until you say so.",
  },
];

export function LedStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollY } = useScroll();

  // Measure the section live on each scroll, so layout changes above it can't skew the mapping
  useMotionValueEvent(scrollY, "change", () => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const v = -r.top / Math.max(r.height - window.innerHeight, 1);
    const i = Math.min(MOMENTS.length - 1, Math.max(0, Math.floor(v * MOMENTS.length)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const m = MOMENTS[active];

  // Clicking a chip scrolls to that moment
  function goTo(i: number) {
    const el = ref.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + range * ((i + 0.5) / MOMENTS.length), behavior: "smooth" });
  }

  return (
    <section id="taps" ref={ref} className="relative bg-white" style={{ height: `${MOMENTS.length * 55 + 60}vh` }}>
      <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-16">
          <div className="order-2 md:order-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">It taps you when it matters</p>

            <div className="relative mt-6 min-h-[12rem] md:min-h-[17rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="display text-4xl tracking-tighter md:text-6xl">{m.title}</p>
                  <p className="mt-6 max-w-md text-[19px] leading-relaxed text-muted">{m.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <ol className="mt-10 flex flex-wrap gap-2">
              {MOMENTS.map((x, i) => (
                <li key={x.label}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === active}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-500 active:scale-[0.98] ${
                      i === active ? "bg-ink text-white" : "bg-tile text-muted hover:text-ink"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full ring-1 ring-black/10"
                      style={{ background: x.color === "off" ? "#a1a1a6" : x.color }}
                    />
                    {x.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="order-1 flex flex-col items-center md:order-2">
            <div className="w-[62%] max-w-[520px] md:w-full">
              <ProductImage tone="black" led={m.color} sizes="(min-width: 768px) 520px, 90vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
