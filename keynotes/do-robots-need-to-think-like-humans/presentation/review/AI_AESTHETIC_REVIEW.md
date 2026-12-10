# Review: Does the deck look AI-generated?

**Date:** 10 December 2026
**Scope:** the visual design and on-slide copy of the React keynote (`presentation/`), version committed as `88fb30a`.
**Question:** does the deck show the common traits of an AI-generated presentation, especially the generated-React look?

## Verdict

Yes, strongly, in version `88fb30a`. The content and argument are specific to this keynote and read as authored. The styling relied on defaults that a design-literate audience would recognise within the first few slides.

The fix is not to make the deck plainer. It is to make visible choices that only this talk would make. For a robotics audience, the natural source of those choices is engineering drawing and the real physical world.

## Findings

Ranked from most to least recognisable. Counts are from the slide source in `src/slides/`.

| # | Trait | Evidence in `88fb30a` | Severity |
|--:|---|---|---|
| 1 | **Dark theme with neon accents and glow** | Near-black background, cyan + amber accents, radial corner glows, a faint masked grid, a glowing bar on the key lines, blurred overlays | Critical |
| 2 | **Stock AI font pairing** | Space Grotesk headings with IBM Plex Mono labels. 14 uppercase, letter-spaced mono labels in the slides, plus the "01 of 17" label on every slide | Critical |
| 3 | **Boxes everywhere** | 13 rounded gradient boxes and 7 coloured edge stripes. Slides 2, 5, 9, 13, 14 and A2–A4 are equal-weight grids (4-up, 3-up, 2×2), so no item is more important than another | Critical |
| 4 | **A different colour for every item** | 4 of 6 slide files use all five accent colours. Slide 12 layers, A1 disciplines and slide 15 sensor lanes each get their own colour. The intended colour code cannot be learned in 20 minutes, so it reads as decoration | High |
| 5 | **Unicode characters as icons** | 38 occurrences of ✓ ✕ ▶ ↗ ● and typed arrows, e.g. "✕ falls", "✓ stays", "Looks successful ✓" | High |
| 6 | **Generated copy rhythm** | 101 em dashes in slide text and notes, 56 " · " separators, 24 "X + Y" joins ("Force + slip"), repeated "Not X — it is Y" constructions | High |
| 7 | **One template, seventeen times** | Every slide: small label → large Title-Case headline → body → mono footer with citations. Slides 13–16 add a summary sentence that repeats the speech | High |
| 8 | **Decorative motion** | Every slide and all 34 build steps fade in with a 16 px upward drift. Flowing dashed lines and pulsing rings on slides 1 and 6 carry no meaning | Medium |
| 9 | **Sterile vector figures, no real objects** | Robots built from rounded rectangles; a humanoid with a glowing cyan visor. The cup, the talk's central object, is an icon. No photographs at all | Medium (high for a physical-AI talk) |
| 10 | **Familiar keynote clichés** | Hero stat numbers (160 / 11 / 4), "Thank you." with spaced "QUESTIONS", pill badges such as "VENDOR ANNOUNCEMENT" | Medium |

## What to keep

These parts are specific to this talk and do not read as templated:

- The argument and its order, the cup as a recurring thread, and the claim discipline: vendor claims attributed, benchmark counts caveated, pilots kept separate.
- Visual ideas tied to the argument. Their drawing style should change; the ideas should stay:
  - the uncertainty spread of predicted outcomes (slide 7)
  - the sensor timeline with a dropout (slide 15)
  - the model-stall demonstration (slide 16)
  - the slip sequence (slide 14)
- The presenter tooling (clock, pace, notes, sync). The audience never sees it.

## Recommendations

### Direction: engineering drawing / lab notebook

- **Background and ink:** off-white paper with near-black ink. It projects well and clearly departs from the dark-neon look.
- **One accent:** signal red-orange, reserved for the cup and the three signature lines. Everything else is ink and greys.
- **Drawing conventions instead of colour codes.** Solid lines are physical reality. Dashed lines are predicted or imagined (as hidden lines are dashed in drawings). Diagrams use proper line weights, leader lines with plain labels, dimension lines and hatching.
- **Typography:** a scholarly serif for headlines, a plain sans for labels and text. No uppercase mono labels on slides; mono only for genuine data such as timers.

### Changes, in priority order

1. **Theme.** Replace the dark theme and remove the decoration layer: glows, gradients, grid, blur, pulsing and flowing lines, coloured edge stripes and pill badges.
2. **Typography.** Swap the font pairing. Remove the uppercase mono labels and the "01 of 17" label.
3. **Template.** Write headlines as claims in sentence case. Mix 4–5 slide types: full-bleed image, single sentence, diagram alone, evidence slide, quiet divider. Drop summary sentences that repeat the speech.
4. **Boxes.** Remove most of them. Separate items with space, alignment and hairline rules.
5. **Colour.** Accent only for the cup and the key lines; greys for everything else.
6. **Copy.** Cut on-slide words by about 40%. Remove most em dashes, " · " lists and "+" joins; use plain phrases.
7. **Icons.** Replace Unicode glyphs with drawn marks in the diagram line weight.
8. **Motion.** Builds appear with a short plain fade and no drift. Remove decorative loops. Keep motion only where it is the argument: the slide 15 clock sweep and the slide 16 stall.
9. **Clichés.** Slide 11 counts become a plain, well-set figure with the citation. The close holds the final line with the speaker's name instead of "Thank you. QUESTIONS".
10. **Real photographs.** Use real photographs where the talk is about real objects (slides 1, 2, 3, 14, 17), with drawn annotations over them. This needs licensed images, or photos the speaker takes. See below.

### Only the speaker can supply

- A photograph of an actual cup on an actual bench, and of a real gripper or student rig if available. Shoot side-on in daylight against a plain background.
- One personal artefact: a lab photo, an observed failure, a student prototype. A single real object on screen counters the "generated" impression more than any styling change.

## Caution

There is no single "human" style. A restrained deck can still look generated if it is restrained in the default way. What separates authored work is visible choices that belong to this subject: here, the cup and the language of technical drawing.

## Status

- [x] Findings recorded (this document).
- [x] Recommendations 1–9 applied: paper and ink theme, Source Serif 4 and Source Sans 3, sentence-case headlines, no cards, badges or colour codes, accent only on the cup and key lines, shorter copy, drawn marks instead of Unicode icons, plain fades, slide 11 as a plain figure, closing holds the final line.
- [x] Recommendation 10, in part: six openly licensed photographs (Wikimedia Commons, licences checked per file) on slides 1, 2, 13 and 14, credited in the footer.
- [ ] Still open, speaker only: a photograph of a real cup on a bench (no suitable licensed one was found), a personal lab or student artefact, and the speaker's name in `SPEAKER` (`src/slides/main/closing.tsx`).
- [ ] Not yet done: drawn annotations over photographs; the template is still mostly "headline plus body" rather than a wider mix of slide types.
