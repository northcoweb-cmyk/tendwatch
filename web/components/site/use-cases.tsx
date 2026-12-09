import { Reveal } from "@/components/site/reveal";
import { LED } from "@/lib/led";

type UseCase = { color: string; title: string; body: string; knows: string[] };

/**
 * Example use cases. Each one names the signals it relies on, and every signal
 * is something the band or phone actually knows (CLAUDE.md §3b).
 */
const GROUPS: { name: string; note: string; items: UseCase[] }[] = [
  {
    name: "Work",
    note: "Your work AI, without opening it.",
    items: [
      {
        color: LED.agent,
        title: "Agent finished",
        body: "Your research agent wraps up while you're in a meeting. One soft tap. Three taps: “Send it to Jordan.”",
        knows: ["Your AI agents"],
      },
      {
        color: LED.meeting,
        title: "Meeting in ten",
        body: "A double tap before your 2:00. No screen to check, nothing to dismiss.",
        knows: ["Calendar"],
      },
      {
        color: LED.message,
        title: "A message that matters",
        body: "Your cofounder or your kid gets through. Everyone else waits until you look.",
        knows: ["Messages you connect"],
      },
      {
        color: LED.listening,
        title: "Catch a thought",
        body: "Tap three times and say it. It lands in your AI's notes, not lost in a voice memo app.",
        knows: ["Triple tap"],
      },
    ],
  },
  {
    name: "Life",
    note: "Out of the office, a different AI.",
    items: [
      {
        color: LED.leave,
        title: "Time to leave",
        body: "Traffic is building on the way to dinner. Three quick taps and you're out the door on time.",
        knows: ["Calendar", "Location, if on"],
      },
      {
        color: LED.nearby,
        title: "Errand nearby",
        body: "You're near the pharmacy and there's a refill on your list.",
        knows: ["Location, if on", "Your AI's memory"],
      },
      {
        color: LED.nearby,
        title: "Somewhere you'd like",
        body: "On a trip, close to a burger place that matches what you always order.",
        knows: ["Location, if on", "Your AI's memory"],
      },
      {
        color: LED.life,
        title: "Switch to Life",
        body: "After work, Grok takes over from Claude. On a schedule you set, or just ask.",
        knows: ["Time"],
      },
    ],
  },
  {
    name: "Body",
    note: "Quiet nudges, never a lecture.",
    items: [
      {
        color: LED.move,
        title: "Been still a while",
        body: "Two hours at the desk. One nudge to stand up, then it leaves you alone.",
        knows: ["Motion"],
      },
      {
        color: LED.winddown,
        title: "Wind down",
        body: "Your usual bedtime is close and tomorrow starts at 7.",
        knows: ["Sleep", "Calendar"],
      },
      {
        color: LED.agent,
        title: "Rough night, lighter day",
        body: "Five hours of sleep. Your AI knows, so tomorrow's plan can go easier.",
        knows: ["Sleep"],
      },
      {
        color: "#3a3a3d",
        title: "Do not disturb",
        body: "Tap three times and say “pause.” Sensors, taps, all of it.",
        knows: ["You"],
      },
    ],
  },
];

function Dot({ color }: { color: string }) {
  return (
    <span className="relative mt-1.5 grid h-5 w-5 shrink-0 place-items-center">
      <span className="absolute inset-0 rounded-full opacity-35 blur-[5px]" style={{ background: color }} />
      <span className="relative h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style={{ background: color }} />
    </span>
  );
}

export function UseCases() {
  return (
    <section id="use-cases" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-36">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Use cases</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display mt-4 max-w-[15ch] text-4xl tracking-tighter md:text-6xl">
                A color for every kind of moment.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[42ch] text-[16px] leading-relaxed text-muted md:justify-self-end">
              Each tap has its own pattern and color, so you know what it is without looking at a screen. Here&apos;s
              what that looks like across a day.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-16 md:mt-24 md:space-y-24">
          {GROUPS.map((g) => (
            <div key={g.name} className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-16">
              <Reveal>
                <p className="text-[24px] font-semibold tracking-tight">{g.name}</p>
                <p className="mt-1 text-[15px] text-muted">{g.note}</p>
              </Reveal>
              <ul className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
                {g.items.map((it, i) => (
                  <li key={it.title}>
                    <Reveal
                      delay={0.03 * i}
                      className="grid grid-cols-[1.75rem_1fr] gap-x-4 gap-y-3 py-6 md:grid-cols-[1.75rem_1fr_auto] md:items-start"
                    >
                      <Dot color={it.color} />
                      <div>
                        <p className="text-[18px] font-semibold tracking-tight">{it.title}</p>
                        <p className="mt-1 max-w-[56ch] text-[15px] leading-relaxed text-muted">{it.body}</p>
                      </div>
                      <div className="col-start-2 flex flex-wrap gap-1.5 md:col-start-3 md:justify-end">
                        {it.knows.map((k) => (
                          <span
                            key={k}
                            className="rounded-full border border-zinc-200 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                          >
                            {k}
                          </span>
                        ))}
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Reveal>
          <p className="mt-12 max-w-[60ch] text-[13px] text-muted">
            Tags show what each tap uses. Location is off until you turn it on, and you choose which apps and people can
            reach you.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
