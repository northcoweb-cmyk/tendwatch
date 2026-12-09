"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { CheckCircleIcon, MicrophoneIcon } from "@phosphor-icons/react";
import { LED } from "@/lib/led";

/**
 * Five scenarios played out step by step: what the band notices, the tap,
 * what you say, what your AI answers, what got done.
 * Triggers only use signals the band/phone actually know (CLAUDE.md §3b).
 */

type Step =
  | { kind: "trigger"; time: string; text: string; knows: string[] }
  | { kind: "tap"; pattern: string; taps: number }
  | { kind: "you"; text: string }
  | { kind: "ai"; text: string }
  | { kind: "done"; text: string };

type Scenario = {
  id: string;
  title: string;
  mode: "Work" | "Life";
  ai: { name: string; logo: string };
  color: string;
  colorName: string;
  steps: Step[];
};

const CLAUDE = { name: "Claude", logo: "/logos/claude.svg" };
const GROK = { name: "Grok", logo: "/logos/grok.svg" };
const PERPLEXITY = { name: "Perplexity", logo: "/logos/perplexity.svg" };
const CHATGPT = { name: "ChatGPT", logo: "/logos/chatgpt.svg" };

const SCENARIOS: Scenario[] = [
  {
    id: "leave",
    title: "Running late for dinner",
    mode: "Life",
    ai: GROK,
    color: LED.leave,
    colorName: "Coral",
    steps: [
      { kind: "trigger", time: "6:41 PM", text: "Dinner with Maya at 7:30. Traffic just added 12 minutes.", knows: ["Calendar", "Location"] },
      { kind: "tap", pattern: "Three quick taps", taps: 3 },
      { kind: "you", text: "How bad is it?" },
      { kind: "ai", text: "Leave in the next 4 minutes and you're on time. Harbor Rd is clear. Want me to send the route to your car?" },
      { kind: "you", text: "Yeah, and tell Maya I'm on my way." },
      { kind: "done", text: "Route sent to your car · Text sent to Maya" },
    ],
  },
  {
    id: "agent",
    title: "Your agent found a flight",
    mode: "Work",
    ai: CLAUDE,
    color: LED.agent,
    colorName: "Green",
    steps: [
      { kind: "trigger", time: "11:12 AM", text: "The flight search you started this morning just finished.", knows: ["Your AI agents"] },
      { kind: "tap", pattern: "One soft tap", taps: 1 },
      { kind: "you", text: "What did it find?" },
      { kind: "ai", text: "Two good options to Denver under $400. The 8:05 AM nonstop gets you in before your 1:00 meeting. Book it?" },
      { kind: "you", text: "Book the 8:05. Aisle." },
      { kind: "done", text: "Booked · Confirmation in your inbox" },
    ],
  },
  {
    id: "meeting",
    title: "Investor call in ten",
    mode: "Work",
    ai: CLAUDE,
    color: LED.meeting,
    colorName: "Yellow",
    steps: [
      { kind: "trigger", time: "2:50 PM", text: "Call with Priya Shah starts at 3:00.", knows: ["Calendar"] },
      { kind: "tap", pattern: "Two taps", taps: 2 },
      { kind: "you", text: "Give me the 20-second version." },
      { kind: "ai", text: "Partner at Northline. Last time she pushed on battery life and asked for waitlist numbers. Lead with the prototype timeline." },
      { kind: "you", text: "Send me the deck link." },
      { kind: "done", text: "Deck link sent to your phone" },
    ],
  },
  {
    id: "trip",
    title: "Hungry on a trip",
    mode: "Life",
    ai: PERPLEXITY,
    color: LED.nearby,
    colorName: "Amber",
    steps: [
      { kind: "trigger", time: "8:03 PM", text: "You're in a new city, it's dinnertime, and you always order the same thing.", knows: ["Location", "Your AI's memory"] },
      { kind: "tap", pattern: "Two short taps", taps: 2 },
      { kind: "you", text: "What's good around here?" },
      { kind: "ai", text: "Smoke & Rye is a 6-minute walk and does a double smash burger with Swiss, basically your usual. Open until 11." },
      { kind: "you", text: "Walk me there." },
      { kind: "done", text: "Walking directions on your phone" },
    ],
  },
  {
    id: "sleep",
    title: "Short on sleep",
    mode: "Life",
    ai: CHATGPT,
    color: LED.winddown,
    colorName: "Violet",
    steps: [
      { kind: "trigger", time: "10:14 PM", text: "You slept 5 hours last night and your first meeting is at 7:00.", knows: ["Sleep", "Calendar"] },
      { kind: "tap", pattern: "One slow pulse", taps: 1 },
      { kind: "you", text: "What can I move?" },
      { kind: "ai", text: "Your 7:00 is an internal sync with Sam. I can ask to push it to 9:30 so you get a full night." },
      { kind: "you", text: "Do it." },
      { kind: "done", text: "Request sent to Sam · Alarm moved to 8:15" },
    ],
  },
];

/** How long each step stays before the next one appears (ms). */
const STEP_MS: Record<Step["kind"], number> = { trigger: 1500, tap: 1700, you: 1500, ai: 2300, done: 1400 };
const HOLD_AT_END = 3800;

export function Conversations() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(1); // how many steps of the active scenario are visible
  const scenario = SCENARIOS[active];
  const total = scenario.steps.length;
  const visible = reduced ? total : shown; // reduced motion: show the whole conversation at once

  useEffect(() => {
    if (reduced || !inView) return;
    const last = scenario.steps[shown - 1];
    const delay = shown >= total ? HOLD_AT_END : STEP_MS[last.kind];
    const t = setTimeout(() => {
      if (shown >= total) {
        setActive((a) => (a + 1) % SCENARIOS.length);
        setShown(1);
      } else {
        setShown((s) => s + 1);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [inView, shown, total, scenario, reduced]);

  function pick(i: number) {
    setActive(i);
    setShown(1);
  }

  return (
    <section id="conversations" className="relative overflow-hidden bg-[#0d0d0f] text-white">
      {/* Scenario-colored glow behind everything */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        animate={{ background: `radial-gradient(60% 50% at 75% 45%, ${scenario.color}26, transparent 70%)` }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-28 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16 md:py-36">
        {/* Left: scenario picker */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">In real life</p>
          <h2 className="display mt-4 max-w-[12ch] text-4xl tracking-tighter md:text-6xl">Feel it. Ask. Done.</h2>
          <p className="mt-6 max-w-[40ch] text-[16px] leading-relaxed text-white/55">
            Five moments from a normal week. The band notices, taps you once, and the AI you already use does the rest.
          </p>

          <ul className="mt-10 grid gap-1.5">
            {SCENARIOS.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={isActive}
                    className={`relative w-full overflow-hidden rounded-2xl px-4 py-3.5 text-left transition-colors duration-300 active:scale-[0.99] ${
                      isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: s.color, boxShadow: isActive ? `0 0 12px 2px ${s.color}88` : "none" }}
                      />
                      <span className={`text-[15px] ${isActive ? "text-white" : "text-white/55"}`}>{s.title}</span>
                      <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                        {s.mode}
                      </span>
                    </span>
                    {isActive ? (
                      <motion.span
                        className="absolute bottom-0 left-0 h-px"
                        style={{ background: s.color }}
                        initial={false}
                        animate={{ width: `${(visible / total) * 100}%` }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: the conversation */}
        <div ref={ref} className="relative min-h-[620px] rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl md:p-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={scenario.ai.logo} alt="" className="h-5 w-5 rounded-[4px] bg-white p-[2px]" />
              <span className="text-[14px] text-white/80">{scenario.ai.name}</span>
            </div>
            <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
              {scenario.mode} mode
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.ol
              key={scenario.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="mt-6 grid gap-4"
            >
              <AnimatePresence initial={false}>
                {scenario.steps.slice(0, visible).map((step, i) => (
                  <motion.li
                    key={i}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 140, damping: 20 }}
                  >
                    <StepView step={step} scenario={scenario} isLatest={!reduced && i === visible - 1} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function StepView({ step, scenario, isLatest }: { step: Step; scenario: Scenario; isLatest: boolean }) {
  switch (step.kind) {
    case "trigger":
      return (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
            <span>{step.time}</span>
            <span className="h-px w-4 bg-white/20" />
            <span>The band notices</span>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-white/85">{step.text}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {step.knows.map((k) => (
              <span key={k} className="rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                {k}
              </span>
            ))}
          </div>
        </div>
      );

    case "tap":
      return (
        <div className="flex items-center gap-5 py-2 pl-1">
          <TapOrb color={scenario.color} taps={step.taps} active={isLatest} />
          <div>
            <p className="text-[17px] font-semibold tracking-tight">{step.pattern}</p>
            <p className="text-[13px] text-white/50">{scenario.colorName} light on your wrist</p>
          </div>
        </div>
      );

    case "you":
      return (
        <div className="flex justify-end">
          <div className="max-w-[82%]">
            <p className="mb-1.5 flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
              <MicrophoneIcon size={12} weight="bold" /> Hold to talk
            </p>
            <div className="rounded-2xl rounded-br-md bg-white px-4 py-3 text-[15px] text-[#18181b]">
              {isLatest ? <Waveform /> : null}
              {step.text}
            </div>
          </div>
        </div>
      );

    case "ai":
      return (
        <div className="flex gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scenario.ai.logo} alt="" className="mt-1 h-7 w-7 shrink-0 rounded-lg bg-white p-1" />
          <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.06] px-4 py-3 text-[15px] leading-relaxed text-white/90">
            <Typed text={step.text} animate={isLatest} />
          </div>
        </div>
      );

    case "done":
      return (
        <div
          className="flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[14px]"
          style={{ background: `${scenario.color}1f`, color: scenario.color }}
        >
          <CheckCircleIcon size={18} weight="fill" />
          <span className="text-white/90">{step.text}</span>
        </div>
      );
  }
}

/** The LED: a glowing dot that pulses once per tap in the pattern. */
function TapOrb({ color, taps, active }: { color: string; taps: number; active: boolean }) {
  return (
    <span className="relative grid h-14 w-14 shrink-0 place-items-center">
      {active
        ? Array.from({ length: taps }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute inset-0 rounded-full border"
              style={{ borderColor: color }}
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 0.9, delay: i * 0.28, repeat: Infinity, repeatDelay: 1.2 }}
            />
          ))
        : null}
      <span className="absolute h-10 w-10 rounded-full blur-md" style={{ background: color, opacity: 0.55 }} />
      <span className="relative h-4 w-4 rounded-full" style={{ background: color, boxShadow: `0 0 16px 4px ${color}` }} />
    </span>
  );
}

/** Small animated voice waveform shown while "you" are speaking. */
function Waveform() {
  return (
    <span aria-hidden className="mb-1.5 flex h-3 items-end gap-[3px]">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-[#18181b]/50"
          animate={{ height: ["30%", "100%", "45%", "80%", "30%"] }}
          transition={{ duration: 0.9, repeat: 1, delay: i * 0.06 }}
        />
      ))}
    </span>
  );
}

/** AI reply: three typing dots, then the words fade in one after another. */
function Typed({ text, animate }: { text: string; animate: boolean }) {
  const words = text.split(" ");
  if (!animate) return <>{text}</>;
  return (
    <motion.span initial="hidden" animate="show" variants={{ show: { transition: { delayChildren: 0.45, staggerChildren: 0.035 } } }}>
      <motion.span
        className="mr-1 inline-flex gap-1 align-middle"
        variants={{ hidden: { opacity: 1 }, show: { opacity: 0, width: 0, transition: { delay: 0.4, duration: 0.05 } } }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-white/60"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </motion.span>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          variants={{ hidden: { opacity: 0, y: 4, filter: "blur(4px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } }}
          transition={{ duration: 0.3 }}
        >
          {w}{" "}
        </motion.span>
      ))}
    </motion.span>
  );
}
