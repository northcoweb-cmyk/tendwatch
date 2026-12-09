"use client";

import { motion } from "framer-motion";
import { ProductImage } from "@/components/site/product-image";
import { Turntable, type TurntableManifest } from "@/components/site/turntable";
import { WaitlistForm } from "@/components/site/waitlist-form";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

const AIS = [
  { name: "Claude", logo: "/logos/claude.svg" },
  { name: "ChatGPT", logo: "/logos/chatgpt.svg" },
  { name: "Grok", logo: "/logos/grok.svg" },
  { name: "Perplexity", logo: "/logos/perplexity.svg" },
];

export function Hero({ manifest }: { manifest: TurntableManifest | null }) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[calc(100dvh-3.5rem)] max-w-7xl grid-cols-1 items-center gap-0 px-6 pb-8 pt-4 md:grid-cols-[1fr_1.1fr] md:gap-10 md:py-16">
        {/* Copy */}
        <div className="order-2 mt-4 md:order-1 md:mt-0">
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
            className="display mt-5 max-w-[14ch] text-[2.6rem] tracking-tighter md:mt-6 md:text-6xl"
          >
            Your AI finally knows your actual day.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.14 }}
            className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-muted md:mt-6 md:text-[17px]"
          >
            A bracelet as thin as a hair tie. It connects the AIs you already use to your real day, and taps your
            wrist only when something matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.22 }}
            className="mt-7 md:mt-10"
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

        {/* Product: the draggable 360 view is the hero */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.1 }}
          className="order-1 flex justify-center md:order-2 md:justify-end"
        >
          {manifest ? (
            <Turntable manifest={manifest} poster className="w-[70%] max-w-[640px] md:w-full" />
          ) : (
            <ProductImage tone="black" priority sizes="(min-width: 768px) 560px, 80vw" className="w-[58%] max-w-[560px] md:w-full" />
          )}
        </motion.div>
      </div>
    </section>
  );
}
