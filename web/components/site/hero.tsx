"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ProductImage } from "@/components/site/product-image";
import { WaitlistForm } from "@/components/site/waitlist-form";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const AIS = [
  { name: "Claude", logo: "/logos/claude.svg" },
  { name: "ChatGPT", logo: "/logos/chatgpt.svg" },
  { name: "Grok", logo: "/logos/grok.svg" },
  { name: "Perplexity", logo: "/logos/perplexity.svg" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -10]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[calc(100dvh-3.5rem)] max-w-7xl grid-cols-1 items-center gap-2 px-6 py-10 md:grid-cols-[1.05fr_1fr] md:gap-10 md:py-20">
        {/* Copy */}
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[12px] font-medium text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            Coming soon
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.06 }}
            className="display mt-6 max-w-[14ch] text-[2.75rem] tracking-tighter md:text-6xl"
          >
            Your AI finally knows your actual day.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.14 }}
            className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-muted"
          >
            A bracelet as thin as a hair tie. It connects the AIs you already use to your real day, and taps your
            wrist only when something matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.22 }}
            className="mt-10"
          >
            <WaitlistForm id="waitlist" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex items-center gap-4 border-t border-zinc-200/70 pt-6"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Works with</span>
            <ul className="flex items-center gap-4">
              {AIS.map((ai) => (
                <li key={ai.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ai.logo} alt={ai.name} title={ai.name} className="h-5 w-5 opacity-80" />
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Product */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...spring, delay: 0.1 }}
          className="order-1 flex justify-center md:order-2 md:justify-end"
        >
          <motion.div style={{ y, rotate }} className="relative w-[58%] max-w-[560px] md:w-full">
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <ProductImage tone="black" priority sizes="(min-width: 768px) 560px, 80vw" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
