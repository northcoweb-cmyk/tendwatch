# Render prompts (ChatGPT / GPT Image)

Every render used on the site gets a "Concept render" tag.

## 1. White bracelet — studio white background

```
Ultra-realistic studio product photograph of a minimalist wearable AI bracelet in matte white silicone, shot on a seamless pure white studio background. The bracelet is a single continuous thin loop, about as thin as a hair tie (roughly 4 mm thick), with one slightly wider, smoothly blended section about 12 mm wide where the electronics sit. Centered on top of that wider section is one small circular LED window, about 4 mm across, flush with the surface, with a frosted translucent lens and a faint soft teal glow. No screen, no clasp, no buttons, no metal parts, no logos, no text.

Material: smooth-touch matte silicone with a very fine soft-velvet micro-texture, subtle subsurface light scattering at the edges, tiny realistic imperfections, no plastic sheen. The bracelet stands upright on its edge at a three-quarter angle so the LED faces the camera, with a soft natural contact shadow beneath it.

Lighting: large diffused softbox key light from upper left, gentle fill from the right, soft rim light separating the white bracelet from the white background, high-key but with enough soft gray shading to show the round form and thickness.

Camera: 100mm macro lens, f/8, sharp focus across the whole bracelet, shallow falloff into the background, 8K detail, commercial product photography in the style of premium consumer tech (clean, minimal, Apple-level studio quality). Photorealistic, true-to-life proportions, no illustration, no CGI look.
```

## 2. Black bracelet — studio white background

```
Ultra-realistic studio product photograph of a minimalist wearable AI bracelet in matte black silicone, shot on a seamless pure white studio background. The bracelet is a single continuous thin loop, about as thin as a hair tie (roughly 4 mm thick), with one slightly wider, smoothly blended section about 12 mm wide where the electronics sit. Centered on top of that wider section is one small circular LED window, about 4 mm across, flush with the surface, with a frosted translucent lens and a faint soft teal glow. No screen, no clasp, no buttons, no metal parts, no logos, no text.

Material: smooth-touch matte black silicone with a very fine soft-velvet micro-texture, subtle soft highlights along the curved edges showing the round profile, tiny realistic imperfections, no glossy plastic sheen, no dust. The bracelet stands upright on its edge at a three-quarter angle so the LED faces the camera, with a soft natural contact shadow beneath it.

Lighting: large diffused softbox key light from upper left, gentle fill from the right, thin soft specular highlight along the top edge of the band to define its shape against the white background.

Camera: 100mm macro lens, f/8, sharp focus across the whole bracelet, 8K detail, commercial product photography in the style of premium consumer tech (clean, minimal, Apple-level studio quality). Photorealistic, true-to-life proportions, no illustration, no CGI look.
```

## Consistency tips
- Generate the white one first, then attach it and say: "same exact bracelet, angle, lighting and framing, but in matte black silicone."
- If it looks like a watch or chunky fitness band, add: "NOT a smartwatch, NOT a fitness tracker, extremely thin like a hair tie."
- Use 1:1 or 4:5. Save finished files to `web/public/renders/bracelet-white.png` and `bracelet-black.png`; the site will use them.

Status (2026-12-09): hero renders done and in the site as `web/public/renders/bracelet-black.webp` / `bracelet-white.webp`. The final look is a smooth band that swells gently on one side, with one flush LED dot — use that as the reference for everything below.

---

# Internal views (transparent PNGs)

For all three: **attach the black bracelet render** to the chat first and start with "Use the attached bracelet as the exact design reference." Ask for **PNG with a transparent background**. Save to `web/public/renders/` with the filenames given; the site picks them up automatically.

Components shown are the *planned* parts list from CLAUDE.md §8E. The site will tag these "Concept render."

## 3. Exploded view → `inside-exploded.png`

```
Use the attached bracelet as the exact design reference. Create an ultra-realistic exploded-view product render of this wearable AI bracelet, PNG with a fully transparent background, no floor, no shadow plane.

The bracelet is pulled apart into layers floating in a clean vertical stack at a three-quarter angle, evenly spaced, perfectly aligned, like a premium Apple-style engineering hero shot. From top to bottom:
1. The outer matte black silicone shell, cut open so it reads as a thin hollow skin, with the small circular frosted LED lens window.
2. A tiny round frosted LED lens, about 4 mm.
3. A thin flexible printed circuit board (flex PCB) shaped to follow the curve of the band, matte dark green-black with fine gold traces, carrying: a small Bluetooth chip, a tiny RGB LED, a pinhead-size MEMS microphone, a small accelerometer chip and a few micro components.
4. A thin curved lithium-polymer battery cell, silver foil pouch, shaped to sit inside the wider section of the band.
5. A small linear vibration motor (haptic actuator), a flat silver capsule.
6. On the inner side: a small optical heart-rate sensor window with two tiny green LEDs and a photodiode, and two small gold magnetic charging contacts.
7. The inner silicone layer that touches the skin.

Style: photorealistic studio render, soft diffused lighting from upper left, crisp micro detail on chips and traces, realistic materials (silicone, gold, copper, glass, foil), true-to-scale miniature parts, minimal and calm composition with generous spacing. No text, no labels, no callout lines, no logos, no brand names.
```

### 3b. Exploded view, v2 (use this; v1 came out with a giant battery and a broken-up band)

```
Use the attached bracelet as the exact design reference. Ultra-realistic exploded-view product render, PNG with a fully transparent background, wide 16:9 landscape composition.

Composition: the bracelet stays one complete, unbroken closed loop, standing upright at a three-quarter angle on the left half of the image, exactly like the reference. Only the small wider section of the band, where the LED dot is, has been opened up. Its internal parts float out of that spot to the right in a single straight diagonal line, evenly spaced, like an Apple engineering hero shot. Every part keeps the same gentle curve as the band, so they all look like they were peeled out of it in order.

Parts, in order from the band outward (exactly these five, nothing else):
1. A tiny round frosted LED lens, 4 mm across.
2. A thin flexible circuit board, about 35 mm long and 9 mm wide, curved to match the band, matte black with fine gold traces, with a few very small chips, one tiny RGB LED and a pinhead microphone.
3. A slim curved lithium-polymer battery, a thin silver strip about 30 mm long, 7 mm wide and 2 mm thick, smaller than the circuit board.
4. A small flat haptic vibration motor, a silver capsule about 8 mm long.
5. A thin curved inner sensor plate, 30 mm long, with two tiny green LEDs and a photodiode in the middle and two small gold charging dots.

Scale is critical: every part is tiny and delicate, matching a band that is only about 6 mm thick. Nothing is bigger than the wide section of the band it came out of. No extra shells, trays, frames, brackets or housings.

Style: photorealistic studio render, soft diffused light from upper left, crisp micro detail, realistic materials (matte silicone, gold, copper, glass, foil), lots of empty space, calm and minimal. No text, no labels, no callout lines, no logos.
```

Fix-up lines if needed (send in the same chat):
- "Keep the bracelet as one closed loop. Do not cut it into pieces."
- "Make the battery much smaller and thinner, about the size of a stick of gum cut in half."
- "Remove the bottom tray / housing piece entirely."

Status (2026-12-09): v2 worked. In the site as `web/public/renders/inside-exploded-black.webp` (white version saved as `inside-exploded-white.webp`).

### 3c. Underside close-up, fading into white → `inside-underside.png`

Do NOT ask for a transparent background: GPT Image tends to paint a fake checkerboard. Ask for solid pure white instead; the site is white so it blends.

```
Use the attached bracelet and exploded-view images as the exact design reference. Ultra-realistic macro close-up product render of the underside (the skin side) of the wider section of this black silicone bracelet, wide 16:9 landscape composition.

Camera looks at the inner surface of the band from slightly below, so we see the sensor area that touches the wrist: a smooth slightly raised sensor window in the middle with two tiny glowing green LEDs and a small dark photodiode between them, and two small round gold magnetic charging contacts beside it, all flush and neatly integrated into the matte black silicone. Part of the outer shell near the sensor is rendered as frosted, semi-transparent smoky silicone so you can faintly see the internals behind it: the thin curved circuit board with gold traces, the slim silver battery and the small haptic motor, exactly as in the exploded reference.

The band runs horizontally across the frame and the image fades smoothly into pure white at the top and bottom edges (soft vertical gradient fade to #FFFFFF), so the product appears to float out of a white page. Shallow depth of field: the sensor window is razor sharp, the band softly falls out of focus toward the left and right.

Background: solid pure white #FFFFFF everywhere. NOT transparent, NO checkerboard pattern, no gray backdrop, no floor, no visible shadow plane.

Style: macro product photography, 100mm macro, soft diffused studio light from above, subtle glow from the green LEDs on the silicone, crisp micro detail, premium and minimal, Apple-level hero shot. No text, no labels, no callout lines, no logos.
```

Fix-up lines (same chat):
- "Background must be solid white #FFFFFF, not a checkerboard."
- "Fade the top and bottom edges to pure white more strongly."
- "Show the underside / inner surface, not the outside with the LED dot."

## 4. X-ray / see-through view → `inside-xray.png`

```
Use the attached bracelet as the exact design reference: same shape, same angle, standing upright on its edge in a three-quarter view. Create an ultra-realistic "x-ray" product render, PNG with a fully transparent background.

The silicone shell is rendered as a frosted, semi-transparent smoky glass ghost of the bracelet, so the internals are clearly visible inside the wider section of the band: a thin flexible circuit board following the curve, a tiny Bluetooth chip, a small RGB LED glowing soft teal behind the round lens, a pinhead MEMS microphone, a slim curved lithium-polymer battery, a small flat haptic vibration motor, an optical heart-rate sensor with two tiny green LEDs on the inner side, and two small gold charging contacts. Fine copper and gold traces run through the thin part of the band.

Style: photorealistic, premium tech hero shot, soft studio lighting, subtle internal glow from the LED, crisp detail, realistic scale (everything tiny and densely packed), clean and minimal. No text, no labels, no callout lines, no logos.
```

## 5. Cross-section close-up → `inside-section.png`

```
Use the attached bracelet as the exact design reference. Create an ultra-realistic macro cross-section render of the wider section of this bracelet, sliced cleanly in half to show its layers, PNG with a fully transparent background.

Show, inside a matte black silicone outer skin about 4 mm thick: the round frosted LED lens on top with a tiny teal-glowing LED beneath it, a thin flexible circuit board with micro chips, a slim lithium-polymer battery cell, a small flat haptic motor, and on the bottom (skin side) an optical heart-rate sensor window with tiny green LEDs. The cut surface of the silicone is smooth and matte. Everything is tightly packed and realistically miniature.

Style: macro product photography look, 100mm macro, soft diffused studio light, shallow but readable depth of field, premium and clean. No text, no labels, no logos.
```

## Tips for internal views
- If it adds labels or text anyway, say: "remove all text and labels, keep everything else identical."
- If the background isn't transparent, say: "same image, transparent PNG background." Or remove it with any free background remover before saving.
- Keep the parts small. If it makes them look like a phone's insides, add "everything must fit inside a band about 4 mm thick."

---

# Google Flow videos

Reference image ("Ingredients to Video"): `web/public/renders/bracelet-black.webp` — the cleanest, most consistent shot of the product. Add `bracelet-white.webp` only for a white-band scene. Every clip on the site is tagged "AI-generated concept video".

## Scene 1 — The package (8s, 16:9; re-run at 9:16 for social)

```
Use the reference image as the exact bracelet design: a thin matte black silicone band that gently swells on one side, with one small flush round LED. No other device on the wrist, no watch.

Cinematic 8-second shot, natural daylight, modern city street outside a glass office building in the morning. Medium tracking shot following a man in his late 20s in a plain charcoal crewneck and dark chinos, walking toward the office entrance with a coffee in one hand. The bracelet is on his left wrist, clearly visible.

Second 3: the camera pushes in to a close-up of his wrist. The bracelet gives a subtle double vibration (a tiny visible tremor in the band) and the LED glows soft warm amber twice. He glances down at it, a small knowing nod, and changes direction toward the building's front desk.

Second 6-8: over-the-shoulder shot as the front-desk attendant slides a small cardboard package across the counter to him. He picks it up and walks off. Final beat: brief close-up of the bracelet, LED fading out.

Style: shot on a 35mm cinema camera, shallow depth of field, soft natural light, clean minimal color grade with neutral whites and deep blacks, premium tech-commercial feel, realistic skin and fabric, smooth stabilized camera moves. The bracelet design stays consistent in every shot. No on-screen text, no captions, no logos, no phone screens, no voiceover, no dialogue. Ambient city sound only.
```

## 360 turntable (drag-to-spin on the site), v2

Flow: model **Omni**, 8 seconds, 16:9. Attach the black render (`web/public/renders/bracelet-black.webp`) as the **start frame only. No end frame.** (v1 used it as both start and end frame; Flow ran out of time at ~250 degrees and cross-faded back to the end frame.)

The prompt asks for 1.25 turns, so the clip always passes a full 360. `npm run turntable -- video.mp4` then finds the exact point where the bracelet matches the first frame again, trims there, and warns if it sees a cut or fade.

See the chat on 2026-12-09 for the full prompt text (also pasted below).

```
REFERENCE LOCK
Use the attached image as the single source of truth for the product and as the exact first frame of the video. The bracelet in every frame must be the exact same object as in the reference image: same shape, same proportions, same thickness, same material, same color, same LED position and size. Do not redesign, simplify, stylize, add or remove anything. When the rotation reveals sides that are not visible in the reference image, continue the exact same geometry and material smoothly and logically; do not invent new parts, seams, buttons, logos, text, clasps, screens or textures.

THE PRODUCT (describe exactly this, nothing else)
A minimalist wearable AI bracelet. One single continuous closed loop of matte black silicone, standing upright on its edge, slightly oval. The band is a smooth rounded strip about 8 mm wide with fully rounded soft edges, no sharp corners anywhere. On one side of the loop the band gradually swells thicker and slightly wider, a smooth organic bulge that blends seamlessly into the thin part of the band over about one third of the loop, with no visible join or seam. In the middle of that thicker section, on the outer surface, sits one small round LED about 3 mm across, perfectly flush with the silicone, glowing a soft steady mint-teal with a small gentle halo on the surface around it. The rest of the outer surface is completely plain.
The inner surface of the band is smooth, plain matte black silicone. Only on the inner side of the thicker section, directly behind the LED, there is a small flush rounded-rectangle sensor window in slightly glossy dark grey, containing two tiny glowing green LEDs with a small dark sensor square between them, and just below it two small round gold metal contacts. Nothing else anywhere on the bracelet.
Material: smooth-touch matte silicone with a very fine soft velvet texture, deep charcoal black (not pure black), soft wide specular highlights rolling along the curved edges, no gloss, no plastic shine, no dust, no scratches, no seams, no mold lines, no printed text.

MOTION (one continuous shot, more than one full turn)
One single unbroken shot from the first frame to the last. No cuts, no edits, no transitions, no fades, no cross-dissolves, no jump back to the start, no second angle, no close-up inserts, no freeze at the end.
The bracelet spins in place on an invisible turntable around its vertical axis, clockwise, at a perfectly constant speed for the entire 8 seconds, completing one and a quarter full turns (450 degrees) in total. It passes through the starting position once around the 6.4 second mark and simply keeps turning at the same speed until the last frame. No acceleration at the start, no slowing down, no stopping, no reversing direction.
The camera is completely locked off at the height of the center of the bracelet: no camera movement of any kind, no zoom in, no zoom out, no dolly, no pan, no tilt, no shake. The bracelet stays perfectly centered and exactly the same size in frame from start to finish.

PRODUCT BEHAVIOR
The bracelet only rotates; it does not wobble, bounce, float, lean, bend, deform, morph or change shape at any angle. Its proportions are identical in every frame. The LED stays the same steady soft mint-teal glow for the whole clip: no blinking, no color change, no pulsing.

LIGHTING AND BACKGROUND
Seamless pure white infinite studio background (#FFFFFF), no horizon line, no visible floor edge, no props, no environment. Soft, even, diffused studio lighting from large softboxes, fixed in place and identical in every frame, so the white background stays clean, bright and evenly lit. A single soft, subtle contact shadow directly under the bracelet that rotates naturally with it. No harsh reflections, no lens flare, no glow on the background.

QUALITY
Photorealistic premium product render, the quality of a flagship consumer-tech launch video. 85mm lens look, entire bracelet in sharp focus at all times, crisp silicone texture detail, accurate realistic scale, clean and minimal.

DO NOT
No hands, no people, no wrist, no text, no captions, no logos, no watermarks, no UI, no extra objects, no second bracelet, no duplicated parts, no changes to the design, no cuts, no fades, no zoom, no camera movement, no music, no voiceover.
```
