# CLAUDE.md — Wearable AI Bracelet Project

Source: founder handoff PDF (`Downloads/CLAUDE.pdf`), converted 2026-12-08. Competitor section updated the same night (see `docs/viability-assessment.md`).

**Direction (founder decision, 2026-12-08):** stick with the original concept, the hardware bracelet described below. Alternatives discussed that night (app-only Tend, ADHD co-pilot, trades B2B) were rejected. Don't re-pitch them.

Working name: **tend.** (wordmark always lowercase with the period; body copy may say "Tend" mid-sentence). (placeholder; trademark/domain NOT checked. Alternatives: Vesper, Nuo.)

## 0. How to work with the founder
- Heavy daily AI user (Claude, ChatGPT, Perplexity, Grok, automations). Is the target customer. Picky; wants honest, specific answers, not hype.
- Likes numbered question lists to answer quickly.
- Founder does: logistics, website build (with Claude Code), product renders (ChatGPT image), Google Flow video prompting. Claude is the project's brain and planner.
- Primary lens: **QOL**. Every feature must make daily life easier and add zero chores. If it needs upkeep, it is dead.
- No budget. Funding from angel investors the founder knows personally. Marketing organic only (DMs, friends/family, one influencer who wears a Pebble ring).
- Be a sales-minded partner but never allow claims we can't back up.

## 1. Product in one paragraph
A thin, hair-tie-style silicone bracelet (black or white) that connects the AIs the user already uses to their real day. Learns context passively (no logging), taps proactively with haptics and an LED when something is useful, takes quick voice input via a mic, and routes to the right AI per mode (e.g., Grok for Life, Claude for Work). Sensors (HR, sleep) and optional location feed context. One fixed form factor so sensor placement stays consistent.

Tagline direction: "Your AI finally knows your actual day."

## 2. Decisions made (and why)
| Decision | Why |
|---|---|
| Bracelet, not ring/pin/clip/hairclip | Hairclip niche; pins get set down; rings saturated and too small for sensors+haptics+mic; wrist is a consistent sensor spot |
| No interchangeable shells/modules | Sensor accuracy depends on consistent placement |
| No logging / no schedule | Chores cause churn; context from passive signals only |
| No camera | Privacy/regulatory headache |
| Not a phone replacement | Humane Pin and Rabbit R1 failed trying that; we are a layer on top of existing AIs |
| Model-agnostic (MCP / API keys) | Competitors tied to one company's AI — our gap |
| Built-in sleep/HR + import from Apple Health/Oura/Whoop | Founder wants built-in; import is fallback |
| Location built in, OFF by default, one toggle | Privacy |
| Mic yes (nice-to-have if hard), no speaker | Voice input matters; speaker adds size/cost |
| No display; one multi-color LED + haptic patterns | Thin, minimal |
| Black/white only | Minimalist brand |
| iPhone first, Android planned | Android allows more background geofences |
| Free waitlist, no payments/deposits | Avoid chargebacks and FTC preorder obligations |
| Own landing site, not Kickstarter (for now) | Kickstarter needs a working prototype, bans realistic renders |
| Rejected: agent "approval key" | Power users auto-approve |
| Rejected: cube/keychain form | Weak wow; keys not always carried |

## 3. Core features (priority order)
1. Passive learned context (location opt-in, motion, time, sensors, user's AI memory, accept/dismiss feedback).
2. Proactive nudges via haptic pattern + LED color. Rare and clearly useful.
3. AI routing by mode (Work / Life), per-mode AI; MCP or pasted API key.
4. Voice capture (hold or tap) routed to chosen AI.
5. Health/sleep: HR and sleep stages from wrist PPG; imports allowed.
6. QOL actions: Maps/Tesla destinations, remember things, book/order via user's agents.
7. Privacy controls: local-first, pause button, visible log of data used and why.

## 3b. Signal rule for every nudge (decided 2026-12-08)
A nudge may only use signals the band/phone actually know with zero user effort. If a feature needs the right column, cut it.

| Knows reliably | Knows roughly | Can't know |
|---|---|---|
| Time | Which area you're in (minutes late) | What you're doing / working on |
| Heart rate, sleep | Stress (HR-based, guessy) | Whether you're stuck or focused |
| Walking / sitting / driving / asleep | | That you're at a door, desk or shelf |
| What you say when you press the button | | What's around you (no camera) |
| Calendar/messages, if connected; user's AI memory | | |

The OG nudge examples pass: package at the office = "in the area" + AI memory; vacation burger = area + taste memory. "Leaving the house" or "you're stuck on a task" nudges fail and are out.

## 3c. How you talk to it (founder decision, 2026-12-09)
No button. **Triple-tap the LED** (only taps on the light count, so typing, clapping or desk bumps don't trigger it), then it listens **only to a voice right at the mic** (close-talk). No close voice within ~3 seconds = it goes back to sleep; nothing recorded or sent. Pause = triple-tap and say "pause". Site copy says "Listens only after three taps." Firmware must tune tap detection (motion sensor) and near-field voice detection on the prototype.

## 4. Honest constraints and risks
- **Location:** iOS ~20 monitored geofence regions/app, needs "Always", not instant. Design for "in the area". Android ~100.
- **Sleep accuracy:** wrist weaker than finger at wake detection; loose thin band hurts contact. Never claim to beat Whoop/Oura. Say "sleep and heart-rate insights."
- **Hardware feasibility:** sensors+mic+haptics+LED+BLE+battery in a hair-tie band is the hardest problem. Charging every few days. Needs a hardware/firmware engineer.
- **Nudges can annoy:** fewer, higher-confidence; learn from dismissals.
- **Phone overlap:** must be faster than pulling out a phone (Rabbit lesson).
- **Subscription:** sell the device; test small optional tier later.
- **Pricing:** unset; needs BOM estimate.
- **Data security:** location + health = sensitive. Local-first, encryption, plain-language policy, legal review.

## 5. Competition (re-verified 2026-12-08 — see docs/viability-assessment.md for sources)
- **Vexo Band (YC F26)** — $199 screenless AI bracelet, mic + health sensors, "acts before you ask", 2,000+ app integrations. Preorders Nov 2026, ships ~Jan 30 2027. **Closest direct competitor; not in original handoff.**
- **Persona / Agent Band** — $179 preorder ($219 list) screenless wristband, 2 mics, speaker, LED ring, ~5-day battery. Raised ~$10M, reported $100M valuation. Ships Dec 2026.
- **Amazon Bee Frontier** — $74.99 wristband/clip, Bee Pro ~$12/mo, Alexa+ tie-in. Launched US Oct 15 2026.
- **Nirva** — $249 pendant also wearable as bracelet, ~3-day battery; raised $25M pre-Series A (Oct 2026), $33M total.
- **Pebble Index 01** — $75→$99 voice ring; ~11.7k preorders implied (Jun 2026 production update); not "15,000+ shipped" as previously stated.
- **AxiomsTen Spīro** — AI bracelet, seed (undisclosed).
- **Nexting ring** — could not verify existence or funding. Founder to supply link.
- Sandbar Stream ring, Meta Muse Charm, Whoop/Oura, Humane (dead), Rabbit R1 — as in original handoff.

Wedge as stated (open BYO-AI + passive context + haptic taps + health, no logging, privacy-first) now overlaps heavily with Vexo and Persona. BYO-AI routing is the only clearly unclaimed piece.

## 6. Brand and design
Minimalist, black and white, large type, whitespace, subtle motion. Smooth-touch silicone, hair-tie thin (wider at electronics), small LED circle.

**Site look (founder decision, 2026-12-09):** super clean, white background, inspired by apple.com/airpods-pro but our own style. The earlier dark black/white split design was rejected. Official renders: `web/public/renders/bracelet-black.webp`, `bracelet-white.webp` (smooth band that swells on one side, one flush LED dot).

**21st.dev prompt (saved verbatim — do not edit the file):** `docs/site-prompts/21st-spatial-product-showcase.txt` — the "spatial product showcase" component (two-option switcher, animated rings, feature bars). Founder's intent: use it to showcase the **Black and White colorways** (switcher = Black / White instead of Left / Right). When adapting it in the codebase, change only the copy so its default demo data doesn't become fake claims: swap the blue/emerald accents for black/white, replace the earbud copy, and drop or relabel the fake stats (battery %, "Connected", latency/bitrate bars) — they'd be invented numbers. Tag renders "Concept render."

## 7. Honesty and legal rules (hard rules)
- Founder decision 2026-12-09: no "concept"/"idea" labels in the page body. Stage is shown as "Coming soon" + waitlist, and one footer line: "tend. is in development and not yet for sale. Product images are renders." Keep that footer line. Never imply shipping, a price, or a real order flow.
- AI videos, if added, still get a small "AI-generated" tag (they show people and scenes that didn't happen).
- No fake testimonials, reviews, user counts, press logos, or invented stats (FTC rule, Oct 2024). Videos are "illustrative scenarios".
- Never claim to beat Whoop/Oura/Pebble. Never "medical-grade."
- Waitlist only. If payments later: FTC Mail Order Rule, chargebacks, legal advice.
- Privacy Policy and Terms drafted and flagged for legal review.

## 8. Workstreams
**A. Website (Claude Code):** Next.js App Router + TS + Tailwind + shadcn/ui + Framer Motion, Vercel. Waitlist API with Supabase or Resend (validate, rate-limit, honeypot). Store only email, timestamp, optional use-case, iPhone/Android. Plausible analytics. `.env.example`, README, placeholders in `/public/renders`, `/public/videos`.
Sections: Hero / Problem / How it works / Three illustrative scenes / Work & Life modes / Privacy & control / Planned specs / FAQ / Final CTA / Footer (Privacy, Terms, contact, "Concept stage").
Tone short, confident, plain; no "revolutionary". "Early access will be limited." No price.
Build order: scaffold + design system → full page w/ placeholders → working waitlist → legal drafts → README. Ask up to 5 clarifying questions before coding.

**B. Renders (ChatGPT image; Claude writes prompts):** character-sheet prompt first, then variations (black/white backgrounds, on-wrist, LED close-ups in 3-4 colors, dock, packaging).

**C. Google Flow videos (Claude writes prompts):** package at office; vacation taste; agent done; mode switch + privacy pause; sleep/morning summary. 5-8s, vertical + horizontal, tagged.

**D. Logistics/funding:** Phase 1 site+renders+waitlist ($0) → Phase 2 show influencer + angels → Phase 3 cheap prototype → Phase 4 engineering hire, BOM, price. Angel/pre-seed.

**E. Tech plan:** iOS app (location, motion, BLE, MCP/API connectors, nudge rule engine, local-first store, privacy log); firmware (BLE, PPG HR, accel sleep, mic, haptic, RGB LED, power); routing layer; nudge engine (thresholds, daily cap, learn from dismissals).

## 9. Open questions
1. Final name. 2. Price after BOM; paid tier? 3. Mic in v1? 4. Android timing. 5. Local-only vs optional cloud. 6. Lead three scenes. 7. Who builds hardware. 8. Which pitch first and what proof they need.

## 10. First actions for Claude
1. Confirm read; challenge assumptions. 2. Three names + trademark/domain plan. 3. Landing site scaffold + copy. 4. Render prompt pack. 5. Flow prompt pack. 6. One-page pitch + 20-person interview script.
