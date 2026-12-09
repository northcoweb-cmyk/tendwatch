"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { CheckCircleIcon } from "@phosphor-icons/react";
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
  /** Demo date shown on the lock screen */
  date: string;
  steps: Step[];
};

const CLAUDE = { name: "Claude", logo: "/logos/claude.svg" };
const GROK = { name: "Grok", logo: "/logos/grok.svg" };
const PERPLEXITY = { name: "Perplexity", logo: "/logos/perplexity.svg" };
const CHATGPT = { name: "ChatGPT", logo: "/logos/chatgpt.svg" };

const SCENARIOS: Scenario[] = [
  {
    id: "leave",
    date: "Friday, March 13",
    title: "Running late for dinner",
    mode: "Life",
    ai: GROK,
    color: LED.leave,
    colorName: "Coral",
    steps: [
      { kind: "trigger", time: "6:41 PM", text: "Dinner with Maya at 7:30. Traffic just added 12 minutes.", knows: ["Calendar", "Location"] },
      { kind: "tap", pattern: "Three quick taps", taps: 3 },
      { kind: "you", text: "How bad is it?" },
      { kind: "ai", text: "Leave in the next 4 minutes and you're on time. Harbor Rd is clear. Want the route?" },
      { kind: "you", text: "Yeah, open it." },
      { kind: "done", text: "Route open in Google Maps · ETA 7:28" },
    ],
  },
  {
    id: "agent",
    date: "Tuesday, March 10",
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
      { kind: "done", text: "Added to Google Calendar · Confirmation in Gmail" },
    ],
  },
  {
    id: "meeting",
    date: "Wednesday, March 11",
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
      { kind: "you", text: "Pin the deck for me." },
      { kind: "done", text: "Deck pinned in Slack · Opened in Google Drive" },
    ],
  },
  {
    id: "trip",
    date: "Saturday, March 14",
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
      { kind: "done", text: "Walking directions open in Google Maps" },
    ],
  },
  {
    id: "sleep",
    date: "Sunday, March 15",
    title: "Short on sleep",
    mode: "Life",
    ai: CHATGPT,
    color: LED.winddown,
    colorName: "Violet",
    steps: [
      { kind: "trigger", time: "10:14 PM", text: "You slept 5 hours last night and your first meeting is at 7:00.", knows: ["Sleep", "Calendar"] },
      { kind: "tap", pattern: "One slow pulse", taps: 1 },
      { kind: "you", text: "What can I move?" },
      { kind: "ai", text: "Your 7:00 is an internal sync with Sam. I can ask him to push it to 9:30 so you get a full night." },
      { kind: "you", text: "Do it." },
      { kind: "done", text: "Asked Sam in Slack · Moved in Google Calendar" },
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
    <section id="conversations" className="relative overflow-hidden bg-white text-ink">
      {/* Scenario-colored glow behind everything */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        animate={{ background: `radial-gradient(60% 50% at 75% 45%, ${scenario.color}14, transparent 70%)` }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16 md:py-36">
        {/* Left: scenario picker */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">In real life</p>
          <h2 className="display mt-4 max-w-[12ch] text-4xl tracking-tighter md:text-6xl">Feel it. Ask. Done.</h2>
          <p className="mt-6 max-w-[40ch] text-[16px] leading-relaxed text-muted">
            Five moments from a normal week. The band notices, taps you once, and the AI you already use does the rest.
          </p>

          <ul className="mt-10 hidden gap-1.5 lg:grid">
            {SCENARIOS.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={isActive}
                    className={`relative w-full overflow-hidden rounded-2xl px-4 py-3.5 text-left transition-colors duration-300 active:scale-[0.99] ${
                      isActive ? "bg-tile" : "hover:bg-tile/60"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: s.color, boxShadow: isActive ? `0 0 12px 2px ${s.color}88` : "none" }}
                      />
                      <span className={`text-[15px] ${isActive ? "text-ink" : "text-muted"}`}>{s.title}</span>
                      <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-muted/80">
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

        {/* Right: the phone. On phones, the scenario chips sit right above it so taps change what you see */}
        <div ref={ref} className="flex min-w-0 flex-col items-center gap-5 lg:items-end">
          <div className="-mx-6 w-[calc(100%+3rem)] lg:hidden">
            <ul className="flex snap-x scroll-px-6 gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none]">
              {SCENARIOS.map((s, i) => {
                const isActive = i === active;
                return (
                  <li key={s.id} className="snap-start">
                    <button
                      type="button"
                      onClick={() => pick(i)}
                      aria-pressed={isActive}
                      className={`flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[14px] transition-colors duration-200 active:scale-[0.97] ${
                        isActive ? "border-ink bg-ink text-white" : "border-zinc-200 bg-white text-ink"
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                      {s.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <Phone scenario={scenario} steps={scenario.steps.slice(0, visible)} reduced={!!reduced} />
        </div>
      </div>
    </section>
  );
}

/** Lock-screen phone: status bar, island, big time and date, stacking notifications. */
function Phone({ scenario, steps, reduced }: { scenario: Scenario; steps: Step[]; reduced: boolean }) {
  const tap = steps.find((st): st is Extract<Step, { kind: "tap" }> => st.kind === "tap");
  const lastKind = steps[steps.length - 1]?.kind;
  const islandOpen = !reduced && lastKind === "tap";
  const clock = (steps[0] as Extract<Step, { kind: "trigger" }>).time.replace(/\s?[AP]M$/, "");

  // Every step except the tap becomes a notification; newest on top
  const notes = steps
    .map((st, i) => ({ st, i }))
    .filter(({ st }) => st.kind !== "tap")
    .reverse();

  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[380px]">
      {/* Frame */}
      <div className="relative rounded-[3.25rem] bg-[#111113] p-[11px] shadow-[0_40px_80px_-30px_rgba(24,24,27,0.45)] ring-1 ring-black/10">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.6rem] bg-[#0c0c0e]">
          {/* Wallpaper tinted by the scenario's LED color */}
          <motion.div
            aria-hidden
            className="absolute inset-0"
            animate={{
              background: `radial-gradient(120% 70% at 20% 0%, ${scenario.color}66, transparent 60%), radial-gradient(90% 60% at 100% 100%, ${scenario.color}33, transparent 60%), linear-gradient(180deg, #17171a, #0c0c0e)`,
            }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Status bar */}
          <div className="relative z-10 flex items-center justify-between px-7 pt-4 text-[13px] font-semibold text-white">
            <span>{clock}</span>
            <span aria-hidden className="flex items-center gap-1.5">
              <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
              <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="currentColor" opacity="0.5" /><rect x="2" y="2" width="15" height="8" rx="1.8" fill="currentColor" /><rect x="22.5" y="4" width="1.8" height="4" rx="0.9" fill="currentColor" opacity="0.5" /></svg>
            </span>
          </div>

          {/* Island: expands with the LED when the band taps */}
          <div className="absolute inset-x-0 top-2.5 z-20 flex justify-center">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="flex items-center overflow-hidden rounded-full bg-black text-white"
              style={{ height: islandOpen ? 52 : 30, width: islandOpen ? 250 : 104 }}
            >
              {islandOpen && tap ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 }}
                  className="flex w-full items-center gap-3 px-3"
                >
                  <span className="scale-[0.6]">
                    <TapOrb color={scenario.color} taps={tap.taps} active />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold">{tap.pattern}</span>
                    <span className="block truncate text-[11px] text-white/60">{scenario.colorName} light on your wrist</span>
                  </span>
                </motion.div>
              ) : (
                <span className="ml-auto mr-3 h-2 w-2 rounded-full" style={{ background: scenario.color, boxShadow: `0 0 8px ${scenario.color}` }} />
              )}
            </motion.div>
          </div>

          {/* Date + big time */}
          <div className="relative z-10 mt-9 text-center text-white">
            <p className="text-[15px] font-medium text-white/80">{scenario.date}</p>
            <p className="mt-0.5 text-[76px] font-semibold leading-none tracking-[-0.03em]">{clock}</p>
          </div>

          {/* Notifications */}
          <div className="relative z-10 mt-6 px-3">
            <AnimatePresence initial={false}>
              {notes.map(({ st, i }, n) => (
                <motion.div
                  key={`${scenario.id}-${i}`}
                  layout
                  initial={{ opacity: 0, y: -24, scale: 0.94 }}
                  animate={{ opacity: n > 3 ? 0 : 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  className="mb-2"
                >
                  <Notification step={st} scenario={scenario} isLatest={!reduced && n === 0} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom fade + home indicator */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#0c0c0e] to-transparent" />
          <div aria-hidden className="absolute bottom-2.5 left-1/2 z-20 h-1 w-32 -translate-x-1/2 rounded-full bg-white/70" />
        </div>
      </div>
    </div>
  );
}

function AppIcon({ scenario, kind }: { scenario: Scenario; kind: Step["kind"] }) {
  if (kind === "ai") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={scenario.ai.logo} alt="" className="h-[38px] w-[38px] shrink-0 rounded-[10px] bg-white p-[7px]" />;
  }
  return (
    <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#111113]">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: scenario.color, boxShadow: `0 0 8px ${scenario.color}` }} />
    </span>
  );
}

function Notification({ step, scenario, isLatest }: { step: Step; scenario: Scenario; isLatest: boolean }) {
  let app = "tend.";
  let title = "";
  let body: React.ReactNode = null;

  switch (step.kind) {
    case "trigger":
      title = "Noticed";
      body = step.text;
      break;
    case "you":
      title = "You, after three taps";
      body = (
        <>
          {isLatest ? <Waveform /> : null}
          {"“"}
          {step.text}
          {"”"}
        </>
      );
      break;
    case "ai":
      app = scenario.ai.name;
      title = isLatest ? "Working on it" : "Reply";
      body = <Typed text={step.text} animate={isLatest} />;
      break;
    case "done":
      title = "Done";
      body = (
        <span className="flex items-start gap-1.5">
          <CheckCircleIcon size={15} weight="fill" className="mt-[2px] shrink-0" style={{ color: scenario.color }} />
          {step.text}
        </span>
      );
      break;
    default:
      return null;
  }

  return (
    <div className="flex gap-2.5 rounded-[22px] bg-white/80 p-3 text-[#18181b] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl">
      <AppIcon scenario={scenario} kind={step.kind} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-[13px] font-semibold">{title}</p>
          <p className="shrink-0 text-[11px] text-[#18181b]/50">now</p>
        </div>
        <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#18181b]/45">{app}</p>
        <div className="mt-0.5 text-[13px] leading-snug text-[#18181b]/85">{body}</div>
      </div>
    </div>
  );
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
            className="h-1.5 w-1.5 rounded-full bg-ink/40"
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
