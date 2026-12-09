"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ProductImage } from "@/components/site/product-image";
import { LED } from "@/lib/led";

/**
 * How you talk to tend.: triple-tap the light (only that spot counts), speak
 * up close to the mic, or it goes back to sleep after a few seconds.
 * Planned interaction; final tuning is a firmware decision.
 */
const STEPS = [
  {
    title: "Tap the light three times.",
    body: "Only taps on the light count. Typing, clapping or bumping a desk won't set it off.",
    tag: "Triple tap",
  },
  {
    title: "Talk up close.",
    body: "It only listens to a voice right at the mic. Nothing from the people around you.",
    tag: "Close-talk mic",
  },
  {
    title: "Or it goes back to sleep.",
    body: "No voice up close within 3 seconds and the light goes dark. Nothing is recorded or sent.",
    tag: "3-second window",
  },
];

const STEP_MS = 3400;
// LED position on the black render (percent of the image box)
const LED_X = 68.4;
const LED_Y = 43.8;

export function Talk() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0); // restarts the visuals when a step is re-picked

  useEffect(() => {
    if (!inView || reduced) return;
    const t = setTimeout(() => {
      setStep((s) => (s + 1) % STEPS.length);
      setCycle((c) => c + 1);
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [inView, reduced, step, cycle]);

  function pick(i: number) {
    setStep(i);
    setCycle((c) => c + 1);
  }

  const led = step === 2 ? "off" : step === 1 ? LED.listening : undefined;

  return (
    <section id="talk" className="bg-white">
      <div ref={ref} className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-16 md:grid-cols-[1fr_1.15fr] md:grid-rows-[auto_1fr] md:gap-x-20 md:gap-y-8 md:py-36">
        {/* Heading */}
        <div className="md:col-start-1 md:row-start-1 md:self-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Talk to it</p>
          <h2 className="display mt-4 max-w-[12ch] text-4xl tracking-tighter md:text-6xl">Three taps. Then talk.</h2>
          <p className="mt-6 max-w-[42ch] text-[16px] leading-relaxed text-muted">
            No button to find. Tap the light, speak close, and your AI hears you. Anything else, it ignores.
          </p>
        </div>

        {/* Visual: on phones it sits between the heading and the steps, so a tapped step changes what's right above it */}
        <div className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
          <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-[2.5rem] bg-tile md:max-w-[520px]">
            <div className="absolute inset-[8%]">
              <ProductImage tone="black" blend led={led} sizes="(min-width: 768px) 460px, 80vw" />

              {/* Overlays anchored to the LED */}
              <div className="pointer-events-none absolute" style={{ left: `${LED_X}%`, top: `${LED_Y}%` }}>
                <AnimatePresence mode="wait">
                  {step === 0 ? <TapRipples key={`tap-${cycle}`} reduced={!!reduced} /> : null}
                  {step === 2 ? <SleepRing key={`sleep-${cycle}`} reduced={!!reduced} /> : null}
                </AnimatePresence>
              </div>
            </div>

            {/* Status line at the bottom of the stage */}
            <div className="absolute inset-x-0 bottom-0 p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`status-${step}-${cycle}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="mx-auto flex w-fit items-center gap-2.5 rounded-full bg-white px-4 py-2 text-[13px] shadow-[0_8px_24px_-12px_rgba(24,24,27,0.25)]"
                >
                  {step === 0 ? <TapCounter key={cycle} reduced={!!reduced} /> : null}
                  {step === 1 ? <VoiceMeter reduced={!!reduced} /> : null}
                  {step === 2 ? (
                    <>
                      <span className="h-2 w-2 rounded-full bg-zinc-400" />
                      <span className="text-ink">No voice up close. Off.</span>
                    </>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="md:col-start-1 md:row-start-2">
          <ol className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
            {STEPS.map((s, i) => {
              const active = i === step;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={active}
                    className="relative grid w-full grid-cols-[2.25rem_1fr] gap-3 py-5 text-left transition-colors active:bg-tile/60"
                  >
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full text-[13px] font-semibold transition-colors duration-300 ${
                        active ? "bg-ink text-white" : "bg-tile text-muted"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className={`block text-[18px] font-semibold tracking-tight transition-colors ${active ? "text-ink" : "text-ink/45"}`}>
                        {s.title}
                      </span>
                      <span className={`mt-1 block max-w-[46ch] text-[15px] leading-relaxed transition-colors ${active ? "text-muted" : "text-muted/60"}`}>
                        {s.body}
                      </span>
                      <span className="mt-2 inline-block rounded-full border border-zinc-200 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        {s.tag}
                      </span>
                    </span>
                    {active && !reduced ? (
                      <motion.span
                        key={`bar-${cycle}`}
                        className="absolute bottom-[-1px] left-0 h-px bg-ink"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-[12px] text-muted">Planned interaction. Final tuning happens on the prototype.</p>
        </div>
      </div>
    </section>
  );
}

/** Three taps landing on the light, one after another. */
function TapRipples({ reduced }: { reduced: boolean }) {
  return (
    <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-white shadow-[0_0_0_1.5px_rgba(24,24,27,0.35),0_0_14px_rgba(255,255,255,0.6)]"
          initial={{ scale: 0.3, opacity: 0 }}
          animate={reduced ? { scale: 1, opacity: 0.6 } : { scale: [0.3, 1.5], opacity: [1, 0] }}
          transition={{ duration: 0.6, delay: 0.25 + i * 0.45, ease: "easeOut" }}
        />
      ))}
      {/* fingertip */}
      <motion.span
        className="absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 ring-2 ring-white shadow-[0_2px_10px_rgba(24,24,27,0.35)]"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={reduced ? { opacity: 0.5 } : { scale: [1.2, 0.9, 1.2, 0.9, 1.2, 0.9, 1.2], opacity: [0, 0.8, 0.5, 0.8, 0.5, 0.8, 0] }}
        transition={{ duration: 1.8, delay: 0.1, times: [0, 0.14, 0.3, 0.42, 0.58, 0.7, 1] }}
      />
    </motion.div>
  );
}

/** "1 2 3" filling in as the taps land, then "Listening". */
function TapCounter({ reduced }: { reduced: boolean }) {
  return (
    <>
      <span className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-2 w-2 rounded-full"
            initial={{ backgroundColor: "#d4d4d8" }}
            animate={{ backgroundColor: "#18181b" }}
            transition={{ delay: reduced ? 0 : 0.3 + i * 0.45, duration: 0.15 }}
          />
        ))}
      </span>
      <span className="text-ink">Three taps on the light</span>
    </>
  );
}

/** Voice meter: fills only because the voice is close to the mic. */
function VoiceMeter({ reduced }: { reduced: boolean }) {
  return (
    <>
      <span className="relative grid h-2.5 w-2.5 place-items-center">
        <span className="absolute h-2.5 w-2.5 animate-ping rounded-full opacity-60" style={{ background: "#7dd3fc" }} />
        <span className="relative h-2 w-2 rounded-full bg-sky-300" />
      </span>
      <span className="flex h-4 items-end gap-[3px]" aria-hidden>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-ink/70"
            initial={{ height: "25%" }}
            animate={reduced ? { height: "70%" } : { height: ["25%", "100%", "50%", "85%", "35%", "90%", "25%"] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.07 }}
          />
        ))}
      </span>
      <span className="text-ink">Listening, voice at the mic</span>
    </>
  );
}

/** A 3-second ring around the light that runs out, then the light is off. */
function SleepRing({ reduced }: { reduced: boolean }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <motion.svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      className="absolute -translate-x-1/2 -translate-y-1/2 -rotate-90 drop-shadow-[0_0_3px_rgba(24,24,27,0.55)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="3.5" />
      <motion.circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: reduced ? c : c }}
        transition={{ duration: reduced ? 0 : 2.6, ease: "linear" }}
      />
    </motion.svg>
  );
}
