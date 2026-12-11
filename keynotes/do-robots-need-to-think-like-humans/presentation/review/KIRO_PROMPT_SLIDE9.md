# Prompt for Kiro: revamp slide 9

Copy everything below the line into Kiro.

---

Revamp slide 9 ("The frontier: Cosmos 3 and Genie 4") of the keynote app in `keynotes/do-robots-need-to-think-like-humans/presentation/` (Vite + React 19 + TypeScript). Work on `main` only. Do not create branches.

## Context

- **The talk:** "Do Robots Need to Think Like Humans to Work in Our World?". A 20-minute IEEE RAS keynote for engineering students and researchers, run from a clicker.
- **Slide 9's job (70 s):**
  - show that frontier world models now generate convincing, steerable worlds;
  - set up slide 10, "A convincing video can still fail in reality", which shows RoboWM-Bench frames where a generated "put on plate" video looks right but the executed actions fail.
- **Slide 9 must end on its question:** "A convincing world. Is it physically faithful enough to train a robot?"
- **The current slide is weak.** Two text panels, each with a generic drawn filmstrip (`FilmstripFallback` in `src/components/Figures.tsx`) that says nothing about either model.

## What to build

1. **Replace the drawn filmstrips with real stills from the actual clips.** Take 3 evenly spaced frames per clip, with ffmpeg or a node script, added next to `scripts/prepare-photos.mjs` (`npm run photos`). Save them under `src/assets/photos/` and register them in `src/data/photos.ts`, with credits.
   - **Cosmos 3:** NVIDIA's generated video "The robot arm picks up the apple and places it on the plate": `https://research.nvidia.com/labs/cosmos-lab/cosmos3/assets/audio-visual-gen/af23426be38b7ceabe390a36fad2e5b7.mp4`. Credit: "NVIDIA Research, Cosmos 3 project page".
   - **Genie 4:** YouTube `sFfPkUJd_Jk` (Google DeepMind). If frames cannot be extracted legally or technically, keep one drawn panel for Genie and say so in the commit message.
   - Before committing any frame, check the licence or terms of use of the source. Record it in `assets/CAPTIONS_AND_ATTRIBUTION.md` (same table format as the IMG-robowm row). If use is unclear, stop and report instead of committing.
2. **Make the two panels comparable**, using the same three rows for each model:
   - what it generates;
   - what you control (Cosmos: observations and actions; Genie: interactive steering);
   - the claim, as stated by the vendor.

   Keep the existing source labels: "NVIDIA announcement, 31 May 2026" and "Google DeepMind announcement, 27 Oct 2026".
3. **Bridge to slide 10.** Under the Cosmos stills, add a one-line caption: "Generated: robot arm places an apple on a plate." Slide 10 then shows the same kind of task failing when executed. Do not claim Cosmos itself was tested in RoboWM-Bench unless the RoboWM-Bench paper says so; check `research/` and the source register `src/data/sources.ts`.
4. **Cosmos 3 gets stills only, with no playable clip** (speaker's decision). Only Genie 4 plays.
   - In `src/deck/slides.ts`, change slide 9 to `steps: 2` and `cues: { 1: 'VID-01' }`. The clicker sequence becomes: next opens Genie in the viewer, next closes it, next reveals the question.
   - Change the question's `Reveal at={3}` to `Reveal at={2}` in `S09Frontier` (`src/slides/main/act2.tsx`).
   - Remove VID-06 from slide 9's media in `src/data/media.ts`, or mark it unused. Keep its source and credit for the stills.
   - Update `VIDEO_BUDGET` if the timing test depends on it.
   - Update the clicker test in `src/deck/timing.test.ts` only if it breaks.
5. **Keep the `ClipButton` play button for Genie.** Mouse users still need it, and it is hidden in print and thumbnails automatically.

## Design rules (must follow)

- **Engineering-drawing style.** See `src/styles/global.css`, `src/components/SlideKit.tsx` and `src/components/Draw.tsx`.
- **Colours:**
  - paper `#f3f0e8`, ink `#1b1d20`, greys;
  - one accent, `#c8401a`, used only for the cup and the key line;
  - in drawings: solid line = real, dashed = predicted or generated, hatched = unknown. Mark generated frames as generated (for example a dashed frame border or a small "generated" label).
- **Type:** Source Serif 4 for headlines, Source Sans 3 for text. No new fonts, no gradients, no shadows, no glassmorphism, no emoji, no icons for decoration.
- **Fixed 1920×1080 stage.** Nothing may overflow. The footer note "Claims as stated by each organisation, not independent evaluations" stays.
- **Photo credits** go in the slide's `credits` prop. Look at how slide 10 (`S10Reality` in `src/slides/main/act3.tsx`) uses `credits={[PHOTOS.robowmPlate]}`.
- **Text that is read in the room must be at least 24 px at stage size.**
- **No hype words** ("revolutionary", "game-changing"). State claims as the vendor's claims.

## Done when

- `npx tsc -b`, `npx vitest run`, `npm run build` and `npm run build:single` all pass.
- `?view=print` shows slide 9 with real stills, no overflow and credits visible.
- In the audience view, the new clicker sequence (Genie opens, closes, question) works.
- `presentation/README.md` and `assets/CAPTIONS_AND_ATTRIBUTION.md` list the new stills and their licences.
- One commit on `main` with a clear message, ending with your usual co-author line, then push.
