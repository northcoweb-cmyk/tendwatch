'use client';

/**
 * Adapted from the founder's 21st.dev "spatial product showcase" prompt
 * (docs/site-prompts/21st-spatial-product-showcase.txt, kept verbatim).
 *
 * Changes from the original, per CLAUDE.md §6-7:
 * - Left/Right earbuds -> Black/White colorways, using the real concept renders.
 * - Dark theme -> clean white theme; blue/emerald accents -> neutral.
 * - Invented stats removed (battery %, "Connected", latency/bitrate bars).
 *   Feature rows are planned capabilities, no numbers.
 * - fixed positioning -> absolute, so it works as one section of a page.
 */

import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ArrowDownRight, Circle, HeartPulse, Mic, Vibrate, LucideIcon } from 'lucide-react';
import { ConceptTag, ProductImage } from '@/components/site/product-image';

// =========================================
// 1. CONFIGURATION & DATA TYPES
// =========================================

export type ProductId = 'black' | 'white';

export interface PlannedFeature {
  label: string;
  detail: string;
  icon: LucideIcon;
}

export interface ProductData {
  id: ProductId;
  label: string;
  title: string;
  description: string;
  glow: string;
  features: PlannedFeature[];
}

const SHARED_FEATURES: PlannedFeature[] = [
  { label: 'Haptic taps', detail: 'Distinct patterns, felt not heard', icon: Vibrate },
  { label: 'One LED, no screen', detail: 'Color shows mode and status at a glance', icon: Circle },
  { label: 'Hold to talk', detail: 'Listens only while you hold it', icon: Mic },
  { label: 'Heart rate and sleep', detail: 'Context for your AI, not a medical device', icon: HeartPulse },
];

const PRODUCT_DATA: Record<ProductId, ProductData> = {
  black: {
    id: 'black',
    label: 'Black',
    title: 'Disappears on you.',
    description: 'Matte black silicone, as thin as a hair tie. You forget it is there until it taps you.',
    glow: 'rgba(0,0,0,0.06)',
    features: SHARED_FEATURES,
  },
  white: {
    id: 'white',
    label: 'White',
    title: 'Quiet. Bright. Yours.',
    description: 'Soft white silicone with one small light. Nothing to read, nothing to scroll.',
    glow: 'rgba(0,0,0,0.035)',
    features: SHARED_FEATURES,
  },
};

// =========================================
// 2. ANIMATION VARIANTS
// =========================================

const ANIMATIONS: {
  container: Variants;
  item: Variants;
  image: (isLeft: boolean) => Variants;
} = {
  container: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  },
  item: {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
    exit: { opacity: 0, y: -10, filter: 'blur(5px)' },
  },
  image: (isLeft: boolean): Variants => ({
    initial: { opacity: 0, scale: 1.2, filter: 'blur(15px)', rotate: isLeft ? -14 : 14, x: isLeft ? -50 : 50 },
    animate: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      rotate: 0,
      x: 0,
      transition: { type: 'spring', stiffness: 200, damping: 24 },
      transitionEnd: { filter: 'none' },
    },
    exit: { opacity: 0, scale: 0.8, filter: 'blur(20px)', transition: { duration: 0.25 } },
  }),
};

// =========================================
// 3. SUB-COMPONENTS
// =========================================

const BackgroundGradient = ({ isLeft, glow }: { isLeft: boolean; glow: string }) => (
  <div className="absolute inset-0 pointer-events-none">
    <motion.div
      animate={{
        background: isLeft
          ? `radial-gradient(circle at 22% 50%, ${glow}, transparent 50%)`
          : `radial-gradient(circle at 78% 50%, ${glow}, transparent 50%)`,
      }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0"
    />
  </div>
);

const ProductVisual = ({ data, isLeft }: { data: ProductData; isLeft: boolean }) => (
  <motion.div layout="position" className="relative shrink-0">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-[-10%] rounded-full border border-dashed border-black/10"
    />

    <div className="relative h-80 w-80 md:h-[480px] md:w-[480px] rounded-full bg-white ring-1 ring-black/[0.05] shadow-[0_30px_90px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden">
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="relative z-10 w-full h-full flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={data.id}
            variants={ANIMATIONS.image(isLeft)}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-[70%]"
          >
            <ProductImage tone={data.id} sizes="(min-width: 768px) 340px, 230px" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>

    <motion.div layout="position" className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap">
      <ConceptTag />
    </motion.div>
  </motion.div>
);

const ProductDetails = ({ data, isLeft }: { data: ProductData; isLeft: boolean }) => {
  const alignClass = isLeft ? 'items-start text-left' : 'items-end text-right';
  const flexDirClass = isLeft ? 'flex-row' : 'flex-row-reverse';

  return (
    <motion.div
      variants={ANIMATIONS.container}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`flex flex-col ${alignClass}`}
    >
      <motion.p variants={ANIMATIONS.item} className="text-[13px] font-semibold text-muted mb-3">
        {data.label}
      </motion.p>
      <motion.h3 variants={ANIMATIONS.item} className="display text-5xl md:text-6xl mb-5 text-ink">
        {data.title}
      </motion.h3>
      <motion.p
        variants={ANIMATIONS.item}
        className={`text-[17px] text-muted mb-10 max-w-sm leading-relaxed ${isLeft ? 'mr-auto' : 'ml-auto'}`}
      >
        {data.description}
      </motion.p>

      <motion.div variants={ANIMATIONS.item} className="w-full rounded-3xl bg-tile divide-y divide-black/[0.06]">
        {data.features.map((feature) => (
          <div key={feature.label} className={`flex items-center gap-4 px-6 py-4 ${flexDirClass}`}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink">
              <feature.icon size={15} strokeWidth={1.7} />
            </span>
            <div className={isLeft ? 'text-left' : 'text-right'}>
              <p className="text-[15px] font-medium text-ink">{feature.label}</p>
              <p className="text-[13px] text-muted">{feature.detail}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.a
        variants={ANIMATIONS.item}
        href="#specs"
        className={`mt-6 inline-flex items-center gap-1.5 text-[15px] text-[#0066cc] hover:underline ${flexDirClass}`}
      >
        Planned specs <ArrowDownRight size={15} />
      </motion.a>
    </motion.div>
  );
};

const Switcher = ({ activeId, onToggle }: { activeId: ProductId; onToggle: (id: ProductId) => void }) => {
  const options = Object.values(PRODUCT_DATA).map((p) => ({ id: p.id, label: p.label }));

  return (
    <div className="absolute bottom-10 inset-x-0 flex justify-center z-20 pointer-events-none">
      <motion.div
        layout
        role="tablist"
        aria-label="Colorway"
        className="pointer-events-auto flex items-center gap-1 p-1.5 rounded-full bg-white/80 backdrop-blur-2xl border border-black/[0.08] shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
      >
        {options.map((opt) => (
          <motion.button
            key={opt.id}
            role="tab"
            aria-selected={activeId === opt.id}
            onClick={() => onToggle(opt.id)}
            whileTap={{ scale: 0.96 }}
            className="relative w-28 h-11 rounded-full flex items-center justify-center gap-2 text-[14px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/30"
          >
            {activeId === opt.id && (
              <motion.div
                layoutId="colorway-surface"
                className="absolute inset-0 rounded-full bg-tile"
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              />
            )}
            <span
              className={`relative z-10 h-3 w-3 rounded-full ring-1 ring-black/15 ${
                opt.id === 'black' ? 'bg-[#1b1b1b]' : 'bg-white'
              }`}
            />
            <span
              className={`relative z-10 transition-colors duration-300 ${
                activeId === opt.id ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {opt.label}
            </span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};

// =========================================
// 4. MAIN COMPONENT
// =========================================

export default function ColorwayShowcase() {
  const [active, setActive] = useState<ProductId>('black');
  const currentData = PRODUCT_DATA[active];
  const isLeft = active === 'black';

  return (
    <div className="relative min-h-[100svh] w-full bg-white text-ink overflow-hidden flex flex-col items-center justify-center py-28">
      <BackgroundGradient isLeft={isLeft} glow={currentData.glow} />

      <div className="relative z-10 w-full px-6 pb-24 flex flex-col justify-center max-w-6xl mx-auto">
        <motion.div
          layout
          transition={{ type: 'spring', bounce: 0, duration: 0.9 }}
          className={`flex flex-col md:flex-row items-center justify-center gap-20 md:gap-20 lg:gap-32 w-full ${
            isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
          }`}
        >
          <ProductVisual data={currentData} isLeft={isLeft} />
          <motion.div layout="position" className="w-full max-w-md">
            <AnimatePresence mode="wait">
              <ProductDetails key={active} data={currentData} isLeft={isLeft} />
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      <Switcher activeId={active} onToggle={setActive} />
    </div>
  );
}
