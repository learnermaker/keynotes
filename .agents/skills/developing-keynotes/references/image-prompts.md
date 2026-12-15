# Generated images: prompts and processing

The speaker generates key images (the title or the opener) with Gemini or ChatGPT. Your job is to:

1. write a prompt that fits the deck's palette, layout and message;
2. process the files the speaker returns;
3. credit them honestly.

The full prompts used for the first keynote are in `keynotes/do-robots-need-to-think-like-humans/presentation/review/TITLE_IMAGE_PROMPT.md`.

## Decide the image's job first

- **What single moment does it show?** In the first talk it was the hook: lifting a cup you thought was full, and your arm shooting up.
- **Where does the text go?** Reserve that area and say it in the prompt: "the left 45% is empty" or "the top third is calm".
- **Which build does it belong to?** A pattern that worked on slide 1:
  - *Build 0:* a **photo-realistic** moment, full bleed, with the hook question over the calm band.
  - *Build 1:* crossfade to a **line drawing** of the same moment, with the title.

## Prompt skeleton: line drawing

> Minimal technical line illustration, 16:9, on a flat background (‹paper hex›). The ‹left 45%› is completely empty. ‹Subject and action›, drawn in thin ‹ink hex› lines. ‹The key object› is drawn in ‹accent hex› lines, and it is the only coloured element. ‹The expected or predicted state› is shown as a dashed outline. Clean, uniform strokes; no shading, fills, gradients, text or watermark. Natural anatomy (five fingers).

## Prompt skeleton: photo-realistic

> Photo-realistic 16:9 photograph, eye level, natural light, in ‹a setting the audience knows›. ‹The moment, caught mid-action; motion blur only on the moving part›. ‹Detail that makes the point visible (for example, the mug tilted so its inside is visibly empty)›. ‹The key object› is ‹accent colour›; everything else is neutral. The ‹top third› is calm and uncluttered for a headline. Shallow depth of field. No text, no logos, no brand names, no watermark. Natural hand anatomy.

## Checklist before accepting an image

- [ ] No text, logos or stray marks. Crop off the generator's sparkle in the bottom-right corner.
- [ ] Natural anatomy.
- [ ] Only the key object carries the accent colour.
- [ ] The text area is calm.
- [ ] It shows the moment the talk needs, not just a nice picture.

## Processing (in the presentation app)

1. **Master.** Keep the lossless file (PNG) in `assets/collected/images/illustrations/<name>-gemini.png`. Delete duplicate formats the speaker no longer needs.
2. **Entry in `scripts/prepare-photos.mjs`:**
   ```js
   'title-x.jpg': ['illustrations/x-gemini.png', 1920, { left: 0, top: 0, width: 0.94, height: 0.94 }, 'theme'],
   ```
   - The 94% crop from the top-left keeps 16:9 and drops the corner mark.
   - `'theme'` recolours line art onto the palette: warm strokes become the accent, other strokes become ink, the paper becomes the background. Leave it off for photos.
3. **Register** the image in `src/data/photos.ts` with `alt` and a credit such as "Illustration generated with Gemini for this talk, ‹Month YYYY›". Add ", recoloured" if it was recoloured. A photo-realistic image says "Photo-realistic image generated with …".
4. **Log it** with a row in `assets/CAPTIONS_AND_ATTRIBUTION.md` (id, slide, source, path, basis, credit, modifications, date) and a section in `USER_FEEDBACK.md`.
5. **Run `npm run photos`**, then check both builds of the slide at 1920×1080.

If the palette changes later, re-run `npm run photos`: the recolour follows the constants at the top of `prepare-photos.mjs`, which must match `global.css`.
