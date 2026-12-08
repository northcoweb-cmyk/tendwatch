"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ConceptTag, ProductImage } from "@/components/site/product-image";

/**
 * Sticky scroll section: the LED changes color as each illustrative moment
 * scrolls by. Scenarios only use signals Tend can actually know (CLAUDE.md §3b).
 */
const MOMENTS = [
  {
    label: "Agent done",
    color: "#2fd6a0",
    title: "One soft tap. Green.",
    body: "The booking your agent was working on is ready. Hold to talk: “Confirm it.”",
  },
  {
    label: "Something nearby",
    color: "#ffad33",
    title: "Two short taps. Amber.",
    body: "You're back near the office. Your AI saw the delivery email: the package is at the front desk.",
  },
  {
    label: "Life mode",
    color: "#5b8cff",
    title: "Work's over. Blue.",
    body: "Switch to Life and a different AI takes over. Claude for work, Grok for everything after.",
  },
  {
    label: "Paused",
    color: "off" as const,
    title: "One press. Quiet.",
    body: "Sensors, taps, all of it pauses until you say so.",
  },
];

export function LedStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(MOMENTS.length - 1, Math.max(0, Math.floor(v * MOMENTS.length)));
    setActive(i);
  });

  const m = MOMENTS[active];

  return (
    <section id="taps" ref={ref} className="relative bg-white" style={{ height: `${MOMENTS.length * 90 + 40}vh` }}>
      <div className="sticky top-12 flex h-[calc(100svh-3rem)] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-16">
          <div className="order-2 md:order-1">
            <p className="text-[17px] font-semibold text-muted">It taps you when it matters.</p>

            <div className="relative mt-6 min-h-[12rem] md:min-h-[17rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="display text-[clamp(2.4rem,5vw,4.5rem)]">{m.title}</p>
                  <p className="mt-6 max-w-md text-[19px] leading-relaxed text-muted">{m.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <ol className="mt-10 flex flex-wrap gap-2">
              {MOMENTS.map((x, i) => (
                <li
                  key={x.label}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-500 ${
                    i === active ? "bg-ink text-white" : "bg-tile text-muted"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: x.color === "off" ? "#a1a1a6" : x.color }}
                  />
                  {x.label}
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[12px] text-muted">Illustrative scenarios. Colors and patterns are not final.</p>
          </div>

          <div className="order-1 flex flex-col items-center md:order-2">
            <div className="w-[62%] max-w-[520px] md:w-full">
              <ProductImage tone="black" led={m.color} sizes="(min-width: 768px) 520px, 90vw" />
            </div>
            <ConceptTag className="mt-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
