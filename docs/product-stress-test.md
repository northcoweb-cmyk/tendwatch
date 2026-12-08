# Product stress test — Tend

Date: 2026-12-08. Purpose: have the key points, positioning and hard answers ready before the website build. Read with `viability-assessment.md`.

Rule for everything below: if a line isn't true yet, it goes on the site as "planned" or not at all.

---

## 1. Virality score: 5 / 10

| Factor | Score | Notes |
|---|---|---|
| Visual hook | 6 | A hair-tie-thin band with a glowing LED is clean and photogenic. But "thin black band" looks like every fitness band in a thumbnail. The LED color moment is your best visual. |
| "Wait, it does what?" moment | 7 | "My wrist buzzed and reminded me about my package as I walked past the office" is a great 6-second clip. Proactive is more shareable than voice notes. |
| Category fatigue | 3 | After Humane and Rabbit, "AI gadget" videos get dunked on. Comments will say "so... a phone notification?" and "Vexo already does this." |
| Shareability by AI power users | 6 | "Claude for work, Grok for life, one band" is a strong in-group line. Narrow audience, but loud on X/YouTube. |
| Proof | 2 | Concept renders and AI video don't go viral in this category; real people wearing a real prototype do. Until Phase 2-3 the ceiling is low. |
| Organic reach (no budget) | 4 | One influencer + DMs. Fine for a waitlist of hundreds, not millions. |

**Bottom line:** it can get attention inside the AI-power-user niche, especially on X and YouTube. It will not go mass-market viral on renders alone. The one moment most likely to spread is a **real** clip of a well-timed nudge. That's another reason to get a watch-based prototype working fast.

## 2. Can it be marketed easily to AI users? Mostly yes, with one big if
Easy parts:
- AI power users already understand MCP, API keys, multiple subscriptions. "Bring your own AI" lands instantly with them.
- The pain is real and specific: "my AIs are smart but don't know where I am, how I slept, or what I'm doing."
- They're early adopters and they buy gadgets (Pebble ring, Rabbit, etc.).

The big if: **burned buyers.** This exact audience bought Rabbit and Humane and got hurt. They will be skeptical of renders and preorders. Honest "concept in development" labeling is a selling point with them, not a weakness.

Hard parts:
- Non-AI-power-users won't understand "routes to your AI per mode." Don't market to them yet.
- Explaining "passive context" without sounding creepy. Lead with control (off by default, pause, visible log).

## 3. What actually makes it stand out (ranked by how defensible)

| # | Differentiator | Real vs. competitors? | Use on site? |
|---|---|---|---|
| 1 | **Bring your own AI** (Claude, ChatGPT, Grok, Perplexity via MCP/API key) | Yes. Vexo, Persona, Bee, Nirva each run their own assistant. | **Lead message.** |
| 2 | **Work / Life modes** with a different AI per mode | Yes, nobody else frames it this way. | Yes, as a section. |
| 3 | **Few, high-value nudges** (daily cap, learns from dismissals) | Partly. Vexo is also proactive. Your angle is restraint. | Yes: "It taps you when it matters. Rarely." |
| 4 | **Zero chores** (no logging, no schedules) | Soft claim; others also avoid logging. | Yes, as tone. |
| 5 | **Privacy you can see** (location off by default, pause, "what was used and why" log) | Partial. Vexo and Persona are cloud-heavy and get privacy criticism. | Yes, strong for this audience. |
| 6 | **No always-on recording** (you hold to talk) | Real vs. Bee, Vexo, Nirva, which listen to conversations. | **Yes. Big one.** Bystander privacy is their weak spot. |
| 7 | **Hair-tie thin** | Real if you can build it; competitors are chunkier (Persona is 27g aluminum). | Show in renders, label "concept". Don't promise dimensions. |
| 8 | Health (HR, sleep) | Not a differentiator. Everyone has it; Whoop/Oura do it better. | Mention as "context," never lead with it. |

Suggested one-line positioning:
**"The AI bracelet for people who already have their AIs."**
Alt: "Your AIs, on your wrist. They finally know your day."

Note #6: the original concept says "learns context passively." Make sure the site says clearly the mic only records while you hold the button. That separates you from Bee/Vexo/Nirva and kills the creepy objection.

## 4. Why would someone buy it?
Honest buyer reasons, in order:
1. "I pay for Claude and ChatGPT and they don't know anything about my actual day." (Context gap.)
2. "I don't want another AI company's assistant on my wrist. I want mine." (BYO-AI.)
3. "I want to talk to my AI without pulling out my phone." (Hands-busy capture, like Pebble's appeal.)
4. "I don't want something recording everyone around me." (Privacy, vs. Bee/Vexo.)
5. "It's thin enough to just leave on." (Never-take-it-off, the thing you love about the Pebble ring.)

Reasons they won't buy (have answers ready):
- "My Apple Watch does this." → Answer: Apple Watch doesn't route to your Claude/Grok and doesn't proactively nudge from your AI's memory. But honestly, this is the hardest objection. It's also why a watch app may be your best v1.
- "Vexo/Persona already exist." → BYO-AI, no always-on mic, thinner.
- "Another charger." → Every few days, magnetic dock. Don't hide it.
- "Rabbit burned me." → Not a phone replacement, no subscription required (if you decide that), honest stage labeling.

## 5. Price: is it justifiable? There is no price yet
The handoff leaves price unset pending a BOM. So nothing to justify yet, and **the site should show no price** (already in the brief). Here's the market so you can pick later:

| Product | Price | Subscription |
|---|---|---|
| Amazon Bee Frontier | $74.99 | Bee Pro ~$12/mo optional |
| Pebble Index 01 | $75-99 | No |
| Persona/Agent Band | $179 pre / $219 | Unclear |
| Vexo Band | $199 | Unclear |
| Nirva | $249 | — |
| Sandbar Stream | $249-299 | After trial |
| Whoop / Oura | ~$200-350 + sub | Yes |

My read:
- **$149-199 device, no required subscription** is the defensible zone. Under Vexo/Persona, well above Amazon. "You already pay for your AI; we don't charge you again" is a sales line in itself.
- The $20/mo idea is hard to defend: you'd be charging on top of the AI plans they already pay for, at a higher monthly than Amazon's Bee Pro. Only add a paid tier later for clear extras.
- Healthy margin target for hardware: retail around 3-4x landed unit cost. So $179 retail needs roughly ≤$45-60 landed cost. Unknown until an engineer estimates BOM. Don't promise a price until then.
- Waitlist question to add: "What would you pay? $99 / $149 / $199 / $249." That gives you real data for investors.

## 6. Stress-test Q&A
Answers marked **[Founder]** need your call. Answer by number.

### Product
1. What is it in one sentence? → A thin bracelet that connects the AIs you already use to your real day and taps you when something matters.
2. What does it do that my phone doesn't? → Haptic + LED taps without looking, hold-to-talk to your chosen AI hands-busy, per-mode AI routing. If it's not faster than the phone, it fails.
3. What does it do that Apple Watch doesn't? → BYO-AI routing, proactive nudges from your AI's memory, thinner and always-on. **Weakest answer we have.**
4. Does it always listen? → **[Founder]** Recommend: no. Mic only while held.
5. Does it have a screen? → No. One LED, haptic patterns.
6. Speaker? → No. Replies go to your phone or are summarized as a tap/LED.
7. Where do replies go then? → **[Founder]** Phone notification? Earbuds? Needs a decision; site should show it.
8. How many nudges a day? → Few. Default cap **[Founder: 3? 5?]**.
9. How does it learn without me logging? → Location (opt-in), motion, time, sensors, your AI's memory, and which nudges you accept or dismiss.
10. What if a nudge is wrong? → Dismiss it; it learns. One-tap "less of this."
11. Can I turn it off? → Pause button, location off by default.
12. Battery life? → Planned "a few days." Don't state a number until tested.
13. Water resistance? → Unknown. Don't claim.
14. Sizes? → **[Founder]** One stretch size? S/M/L?
15. Colors? → Black, white.
16. iPhone or Android? → iPhone first, Android planned.
17. Does it work without the phone? → No. Phone is the hub.
18. Which AIs? → Planned: Claude, ChatGPT, Grok, Perplexity. Via MCP or API key.
19. Does BYO-AI cost me API fees? → Probably yes with API keys. **[Founder]** Big question: API keys bill per use, separate from Claude Pro/ChatGPT Plus subscriptions. Need to explain or find a way to use their existing accounts. This affects the core pitch.
20. Is setup easy for non-developers? → "Paste a key" isn't easy for most people. Fine for power users; v2 needs OAuth-style connect.
21. Health features? → HR and sleep insights. Not medical. Import from Apple Health/Oura/Whoop.
22. Accuracy vs. Oura/Whoop? → Never compare. "Insights," not measurements.
23. Tesla/Maps actions? → Planned via your agents. Keep as "planned."
24. Can it order/book things? → Through your agents; the band triggers and confirms. Planned.

### Privacy and trust
25. Where is my data stored? → **[Founder]** Local-first only, or optional cloud?
26. Who sees my location? → Only your phone, unless you send it to your AI.
27. Does my AI provider see my health data? → Only what's needed for a nudge, shown in the log. **[Founder]** confirm.
28. Can I delete everything? → Must be yes.
29. What about people around me? → Not recorded. Hold-to-talk only.
30. Is it HIPAA-compliant? → Don't claim. Legal review.
31. Why should I trust a startup with this? → Local-first, visible log, plain-language policy. Earned, not claimed.

### Market and competition
32. Why not just buy Vexo? → Vexo uses its own AI and listens to conversations. We use yours and only listen when you hold.
33. Why not Persona? → Persona is its own assistant via iMessage, bigger aluminum band with speaker. We're thinner and BYO-AI.
34. Why not Amazon Bee at $75? → Tied to Alexa/Amazon shopping, records conversations, subscription for the good stuff.
35. Why not a Pebble ring? → Pebble captures notes. It doesn't tap you, doesn't know context, no sensors. Many people could wear both.
36. What stops Vexo adding BYO-AI? → Nothing. Our real moat has to be execution + community of power users + nudge quality. Be honest with investors about this.
37. What stops Apple doing this? → Nothing long-term. Which is why speed and a software layer that could also run on Apple Watch matter.
38. Who is the first customer? → Heavy multi-AI users, mostly men 22-45, tech/creator/founder jobs, already own a wearable.
39. How big is that market? → Unknown honestly. Don't cite TAM numbers on the site.

### Price and business
40. Price? → Not set. Site shows none.
41. Subscription? → **[Founder]** Recommend no required subscription.
42. Preorders? → No. Waitlist only.
43. When does it ship? → No date. "Concept in development."
44. Unit cost? → Unknown until BOM.
45. Who manufactures? → Unknown. Phase 4.
46. Warranty/returns? → Later, with legal.

### Funding and team
47. Who's building it? → You + Claude for software/site. **Hardware engineer needed.**
48. What do angels get for their money? → **[Founder]** Define milestone: e.g., working watch prototype + 500 waitlist + 20 interviews.
49. How much to raise? → **[Founder]** First check could be small ($25-100k) for a prototype and a contract hardware engineer. Full hardware needs more.
50. Why you? → You're the customer, heavy multi-AI user, you've owned and judged Rabbit and Pebble.
51. What's the biggest risk? → Hardware cost/thinness + funded competitors shipping first.
52. What would kill it? → Watch prototype shows nudges are annoying or not used.

### Website-specific
53. Hero message? → "Your AIs, on your wrist. They finally know your day." + "Concept in development."
54. Primary CTA? → Join the waitlist. "Early access will be limited."
55. Waitlist fields? → Email, iPhone/Android, optional "what would you use it for?", **add** "which AIs do you use?" and "what would you pay?"
56. Lead three scenes? → Recommend: (a) package-at-office nudge, (b) Work/Life mode switch with Claude/Grok, (c) hold-to-talk "agent done" reply. Vacation burger is fun but weaker; sleep summary risky on claims.
57. Show competitors on the site? → No. Keep comparisons for investors.
58. FAQ must include → Does it always listen? Which AIs? Price? When? iPhone/Android? Health accuracy? Data storage?

## 7. Website key points (build from this tomorrow)
1. **Hero:** "Your AIs, on your wrist." Sub: "A thin bracelet that connects Claude, ChatGPT, Grok and Perplexity to your actual day, and taps you only when it matters." Waitlist + concept render. "Concept in development."
2. **Problem:** Your AI is brilliant and clueless. It doesn't know where you are, how you slept, or what you're in the middle of.
3. **How it works:** Connect your AIs → Wear it → It taps you when it matters.
4. **Bring your own AI / Work & Life modes:** Claude for work, Grok for life. Your call.
5. **Three scenes** (tagged "AI-generated concept video").
6. **Privacy & control:** Off by default. Hold to talk, never always listening. Pause anytime. See what was used and why.
7. **Planned specs:** no screen, one LED, haptics, mic, HR + sleep sensing, iPhone first. All labeled "planned."
8. **FAQ** (from §6.58).
9. **Final CTA + footer:** Privacy, Terms, contact, "Concept stage."

## 8. Decisions I need from you (quick numbered answers)
1. Mic: hold-to-talk only, never always-listening? (Recommend yes.)
2. Where do AI replies show up: phone notification, earbuds, or both?
3. Subscription: none required at launch? (Recommend yes.)
4. API-key cost issue (Q19): OK to say "uses your own AI accounts" and solve the billing detail later, or do you want me to research how to connect to existing Claude/ChatGPT subscriptions?
5. Lead three scenes: package, mode switch, agent-done reply?
6. Add "which AIs do you use?" and "what would you pay?" to the waitlist form?
7. Do you want the software-first path (Apple Watch prototype) in the site/plan, or stay hardware-only?
8. Paste the 21st.dev prompt and the Nexting ring link.
