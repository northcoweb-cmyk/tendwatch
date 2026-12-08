"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ConceptTag, ProductImage } from "@/components/site/product-image";
import { WaitlistForm } from "@/components/site/waitlist-form";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -8]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-20 text-center md:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-muted"
        >
          <span className="led-breathe h-1.5 w-1.5 rounded-full bg-[#2fd6a0]" />
          Concept in development
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.08, ease }}
          className="display mt-5 max-w-6xl text-[clamp(3rem,7.6vw,7.5rem)]"
        >
          Your AI finally knows your actual day.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease }}
          className="mt-7 max-w-xl text-[19px] leading-relaxed text-muted md:text-[21px]"
        >
          A bracelet as thin as a hair tie that connects the AIs you already use to your real day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.38, ease }}
          className="mt-10 flex w-full justify-center"
        >
          <WaitlistForm id="waitlist" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, delay: 0.3, ease }}
        className="mx-auto mt-6 flex max-w-6xl flex-col items-center px-6 pb-24"
      >
        <motion.div style={{ scale, rotate, y }} className="w-[78%] max-w-[640px]">
          <ProductImage tone="black" priority sizes="(min-width: 768px) 640px, 80vw" />
        </motion.div>
        <ConceptTag className="mt-2" />
      </motion.div>
    </section>
  );
}
