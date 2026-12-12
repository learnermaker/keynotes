# Title slide image: prompt for Gemini or ChatGPT

**What the image must say:** human "thinking" is prediction you never notice. You expect a cup to be full and heavy, so you brace for the weight. When the cup is empty, your hand shoots up. The prediction was wrong, and you corrected it in a fraction of a second. This is the "empty-cup surprise" that opens the talk; slide 17 calls back to it.

**Where it goes:** slide 1, on the right side of a 1920×1080 slide. The title text sits on the left 45%, so that part of the image must be empty.

## Main prompt (copy this)

> A clean technical line drawing in the style of an engineering drawing, on a plain warm off-white paper background (hex #f3f0e8). On the right half of a wide 16:9 frame, a human hand and forearm are lifting a simple ceramic coffee mug that turned out to be empty: the hand has moved up too fast, slightly overshooting. Draw the hand and arm in thin, even, dark charcoal ink lines (hex #1b1d20), with no shading, no hatching on the skin, and no fill. Draw the mug's outline only in a single burnt orange-red ink (hex #c8401a); it is the only coloured object in the image. Below the real mug, draw a second "expected" mug and hand position as a dashed charcoal outline, lower down, where the hand expected a heavy, full mug to be. Join the expected position to the real position with one thin dashed curved arrow pointing upward. Draw a simple thin horizontal table line under the expected position. Generous empty space everywhere. The entire left 45% of the image is completely empty paper. Minimal, precise, calm, like a figure in an engineering textbook or a patent drawing. Flat 2D, front-side view, no perspective tricks.

## Avoid (negative prompt, or add "Do not include:")

> no text, no letters, no numbers, no labels, no logos, no watermark, no signature, no robot, no humanoid, no gradients, no shadows, no 3D rendering, no photorealism, no glow, no neon, no sci-fi, no circuit patterns, no glossy surfaces, no coffee steam, no colour other than the orange-red mug outline, no busy background, no border or frame

## Settings

- **Size:** 1920×1080 (or 2400×1350), landscape 16:9.
- **Background:** exactly #f3f0e8, or a transparent PNG if the tool supports it.
- **Ask for 3–4 variations.** Pick the one with the cleanest lines and the clearest difference between the dashed "expected" position and the solid real one.

## Variant B: human and robot, the same question

Use this if you want the robot on the title slide as well.

> Same style, colours and background as above. On the right half, two hands reach for the same simple mug outlined in burnt orange-red (#c8401a): from the left, a human hand drawn in thin charcoal lines; from the right, a simple two-finger robotic gripper drawn in the same thin charcoal lines with a few clean mechanical details. Above the mug, three faint dashed curved paths fan out upward, the possible ways it might move. The left 45% of the image is completely empty paper. No text, no shading, no gradients, flat 2D engineering-drawing style.

## Checklist before we use it

- [ ] No text or stray marks anywhere. These tools often add pseudo-letters, so zoom in.
- [ ] The hand has five plausible fingers.
- [ ] The orange-red appears only on the mug.
- [ ] The background colour matches the slide (we can correct it by recolouring if not).
- [ ] The slide credit reads "Illustration generated with [tool], [month year]", so the audience knows it is not a photograph.

Put the file in `assets/collected/images/` and tell me its name; I'll crop it, place it and credit it.

---

## V2 prompts (Dec 2026): white and IEEE-blue theme

Slide 1 now uses two images:

- **Build 0 (the question):** your photo-realistic office shot.
- **Build 1 (the title):** the line drawing, recoloured to blue by `npm run photos`.

Both work as they are. Use these prompts only if you want better versions. Drop a new file into `assets/collected/images/illustrations/` under the same name, then run `npm run photos`.

### A. Photo-realistic opener (optional upgrade of `empty-cup-photo-gemini.webp`)

> Photo-realistic 16:9 photograph, eye level, natural office daylight. A person at a light-wood office desk has just lifted a plain ceramic mug much faster and higher than they meant to: their forearm is caught mid-jerk, with slight motion blur on the hand and mug only. The mug is tilted a little towards the camera so its inside is visibly empty and dry. A round coaster sits on the desk below, with a faint ring where the mug stood. The mug is matte deep blue (#00629B); everything else is in neutral greys, whites and light wood, with no other saturated colour. The top third of the frame is calm and uncluttered (plain ceiling or soft-focus wall), so a headline can sit there. Shallow depth of field and a soft-focus background. No text, no logos, no brand names on the monitor or the mug, no watermark. Five fingers, natural hand anatomy.

What this improves on the current image:

- the overshoot is visible (motion blur, arm high);
- you can see the mug is empty;
- the blue mug ties into the accent;
- the top band is kept clear for the question.

### B. Line drawing in the new palette (optional; the build-time recolour already does this)

> Minimal technical line illustration, 16:9, on a flat off-white background (#fbfbfa). The left 45% is completely empty. On the right, a hand drawn in thin graphite lines (#15191e) lifts a mug that is drawn in deep blue lines (#00629B), higher than intended. Below it, on a single horizontal table line, a dashed graphite outline shows the same hand and mug where they were expected to be, still low and heavy. A dashed curved arrow rises from the dashed mug to the blue one. Clean uniform strokes, no shading, no fills, no gradients, no text, no watermark. Blue appears only on the lifted mug. Five fingers.

### Checklist for either image

- [ ] No text, logos or watermark (crop off the generator's corner mark if there is one).
- [ ] The hand has natural anatomy.
- [ ] Only the mug is coloured.
- [ ] The space for the text is calm.
- [ ] The credit says it was AI-generated.
