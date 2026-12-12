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
