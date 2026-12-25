# Stage 2: the deck (build, review, refine, ship)

This stage starts from a frozen content package (see [stage-1-content-package.md](stage-1-content-package.md)) and ends with a reviewed, clicker-driven, deployed deck. The working agreement in [../SKILL.md](../SKILL.md) applies throughout. The reference keynote is `keynotes/do-robots-need-to-think-like-humans/` (IEEE RAS Kerala, 20 minutes, December 2026). **Reuse it; don't rebuild:** copy its `presentation/` app and replace the content.

## Contents

1. Deck-specific working rules
2. Repo layout
3. Phases 1–11 (kick-off → ship)
4. Technical blueprint
5. Gotchas
6. Done means

## 1. Deck-specific working rules

- **Prompts for other tools.** When the speaker wants another tool to do a piece (Kiro for a slide revamp, Gemini or ChatGPT for an image), write a complete prompt into `presentation/review/`, then do your own part. Examples: `KIRO_PROMPT_SLIDE9.md`, `TITLE_IMAGE_PROMPT.md`.
- **Concurrent agents.** If another agent's half-done code breaks `tsc`, stage only your own hunks and verify your snapshot in a separate checkout. In Claude Code, add the commit trailer the harness asks for.
- **Verification in the deck:**
  1. Run `tsc -b`, `vitest`, `npm run build` and `npm run build:single`.
  2. Open the changed slides at 1920×1080 in the audience view (step every build) and in `?view=print` (no overflow; titles stay on one line).
  3. Reset the viewport afterwards.

  Overflow check: run this in the page console of `?view=print` at 1920×1080. Fix every slide it lists, then run it again until it prints nothing:
  ```js
  [...document.querySelectorAll('.print-slide .slide')].forEach((sl, i) => {
    const r = sl.getBoundingClientRect(), k = r.width / 1920;
    const over = [...sl.querySelectorAll('.slide-body *')].filter((e) => {
      const b = e.getBoundingClientRect();
      return b.width && ((b.bottom - r.top) / k > 1000 || (b.right - r.left) / k > 1800);
    });
    const t = sl.querySelector('.slide-title');
    const lines = t ? Math.round(t.getBoundingClientRect().height / k / 69) : 0;
    if (over.length || lines > 1) console.log(i, sl.getAttribute('aria-label'), { overflow: over.length, titleLines: lines });
  });
  ```
  On slides that fill the frame on purpose (for example a full-bleed image), an overflow hit can be expected.
- **Tools differ by agent.** Claude uses `AskUserQuestion` for grill rounds and its built-in browser for checks. Other agents use the text format in the working agreement and whatever browser or Playwright access they have. Where neither exists, ask the speaker to check.

---

## 2. Repo layout for a keynote

```
keynotes/<slug>/
├── research/      RESEARCH_SYNTHESIS.md, RESEARCH_QUESTIONS.md   (evidence base)
├── narrative/     NARRATIVE_BRIEF.md, SLIDE_STORYBOARD.md, *_ADDENDUM.md
├── references/    SOURCE_REGISTER.md                             (R01… ids used in slides)
├── assets/
│   ├── MEDIA_ASSET_REGISTER.md, CAPTIONS_AND_ATTRIBUTION.md, README.md
│   ├── diagrams/  original SVGs
│   └── collected/ written ONLY by the asset agent (+ illustrations/ for generated images)
└── presentation/  the React app
    └── review/    AI_AESTHETIC_REVIEW.md, KEYNOTE_FIT_REVIEW.md, USER_FEEDBACK.md, prompts
```

The research and narrative docs are the source of truth. Don't silently replace their conclusions with generic content. If they don't exist yet, write them first (thesis, arc, storyboard with timings, sources), then grill the speaker on them.

---

## 3. The workflow, phase by phase

### Phase 1: kick-off (two sessions in parallel)

1. **Build agent.** Fill in [build-brief.md](build-brief.md) and run it in the main session. Read every research, narrative, reference and asset doc and every diagram before writing code.
2. **Asset agent.** Run [asset-brief.md](asset-brief.md) in a second session. Its write scope is `assets/collected/` only. It must not use yt-dlp or bypass downloads. It records status labels per asset. The build agent can ask it for specific downloads.

### Phase 2: build the app

Start from the reference app (section 4). Deliver the following:

- **Timed main deck.** Fixed per-slide durations that sum exactly, enforced by a test.
- **Untimed appendix.** It comes after a visible **"Addendum" divider slide** (A0).
- **Presenter view** (`?view=presenter`):
  - notes as a script, audience line, evidence, what to avoid;
  - a rehearsal timer with pause;
  - ahead/behind status and per-slide target times;
  - the video budget.
- **Print/PDF view** (`?view=print`).
- **In-deck viewer** for clips and sources: a 90% overlay with a close button, Esc, and an "open in new tab" icon. Never open new browser tabs mid-talk.
- **Clicker-proof.** A presenter remote only sends next and previous, so:
  - clips and demos are build steps (`cues`);
  - `V` opens the current slide's clip;
  - with a clip open, next and previous only close it.
- **Single-file offline build** (`npm run build:single`) as the venue backup.
- **3D (R3F/Drei/Three).** Use it only where the 3D *is* the argument (for example "one action, many possible futures"). Lazy-load it and keep a 2D fallback.

Commit, push, then go straight to phase 3.

### Phase 3: review for the AI-generated look

Rigorously audit the deck against [design-and-review.md](design-and-review.md). Write the findings as a ranked table with evidence counts in `review/AI_AESTHETIC_REVIEW.md`. Then apply the fixes, **most critical first**. The speaker's default answer is "proceed with your recommendations".

### Phase 4: media and polish

- Replace drawn stand-ins with real, licensed photos where they carry meaning.
- Prepare photos through `scripts/prepare-photos.mjs` (crop, resize, optional palette recolour), register them in `src/data/photos.ts` with `credit`, and add rows to `CAPTIONS_AND_ATTRIBUTION.md`.
- Point clips at the publisher's own video file where possible: no page to scroll, muted autoplay. YouTube goes through the privacy-enhanced embed.
- "Offline" means the single-file build: a streamed clip can't be in it. Offline, every clip slot falls back to its still or drawn stand-in, and the slide must still make its point. A truly offline clip needs written permission and a local file.

### Phase 5: fit review

Write `review/KEYNOTE_FIT_REVIEW.md`. Does this deck serve *this* talk, audience, room and time? Rank the problems, give each a fix, and add a "Before the event" checklist. Mark items "Fixed (date)" as they land. Typical findings:

- the clicker can't press play;
- live pages are fragile at a venue;
- some slides are too dense for their time;
- 3D costs time;
- faint footers can't be read from the back;
- the speaker's name and artefact are missing.

### Phase 6: flow and cohesion (grill round)

Read the reviews first, then grill the speaker. Devices that made the first talk cohere:

- **One recurring object** (the cup). It appears on every engineering slide as a short corner note tying the slide back to it.
- **A named pattern** (Perceive → Predict → Act → Check). It is introduced early and reused.
- **Act checkpoint cards.** Each act's last build answers the title question in one line. Print gives these cards an extra page.
- **A bridge line** at the end of each slide into the next.
- **Speaker notes rewritten** to carry the transitions.

### Phase 7: reframe when the title or thesis shifts

When the title changes, re-check the whole chain: the hook (slide 1), slide 2, each act's answer, and the ending. In the first talk, "looks like humans" became "thinks like humans". That gave:

- the empty-cup hook (a prediction error everyone has felt);
- Moravec's paradox on slide 2;
- an ending that asks four functional questions and calls back to the hook.

Make sure "everything connects". Present the options; apply only the chosen one.

### Phase 8: title and opener images

The speaker generates images with Gemini or ChatGPT from prompts you write ([image-prompts.md](image-prompts.md)). When the files arrive:

1. Keep the lossless master (PNG) in `assets/collected/images/illustrations/` and delete the duplicate.
2. Crop off the generator's corner mark. A 94% crop from the top-left keeps 16:9.
3. Recolour line art onto the deck palette in `prepare-photos.mjs`.
4. Disclose the generator in the credit.

Pattern that worked for slide 1:

- **Build 0:** a photo-realistic moment, full bleed, with the hook question over a calm band.
- **Build 1:** crossfade to the line drawing of the same moment, with the title.

That moves the audience from the real moment to the pattern behind it.

### Phase 9: theme check

If it looks like any assistant's house style, change it. The palette chosen for the first talk:

- white paper `#fbfbfa` and graphite ink `#15191e`;
- one accent tied to the audience, IEEE blue `#00629B`, used only for the recurring object and the signature lines;
- IBM Plex Sans headlines, Source Sans 3 text, IBM Plex Mono for data.

Everything reads from CSS variables in `global.css`. The 3D scene and the photo recolour have their own constants, which must change too.

### Phase 10: claims pass

Grep the slides and notes for absolute answers ("No.", "don't need", "will"). Check each against the evidence slide. Apply *open on how, firm on what*. Speaker notes may say "honestly, we don't know yet" aloud.

### Phase 11: ship

- **Deploy.**
  - GitHub Pages runs `.github/workflows/deploy-pages.yml` on pushes under the keynote's `presentation/`: Node 22, `npm ci`, `npm test`, `npm run build`, then the Pages upload and deploy. A failing test blocks the deploy.
  - Vercel uses `presentation/vercel.json`: install and build only, with no tests.
  - Vite `base` is `/keynotes/` when `GITHUB_ACTIONS` is set and `./` otherwise.
  - **A second keynote is not just another workflow path.** Each Pages deploy replaces the whole site, and `base` is hard-coded. Give each talk a per-slug base (`/keynotes/<slug>/`) and have one job build every talk and assemble them into a single Pages artifact.
- **Before presenting.** The clock, slide position and black screen persist in localStorage across days. Reset them in the presenter view.
- **Custom domain.** One subdomain for all talks, for example `talks.<domain>/<slug>`. Set Vite `base` to match. Remember that anyone with the link can open `?view=presenter`.
- **Before the event** (keep this list in the fit review):
  - set clip in and out points;
  - test on the venue network, laptop and projector;
  - rehearse to time;
  - copy `dist-single/index.html` to the laptop and a USB stick;
  - say faint captions aloud.

---

## 4. Technical blueprint (copy from the reference app)

The stack is Vite, React and TypeScript (`tsc -b`), with Vitest for tests, `vite-plugin-singlefile`, sharp (dev only, for photos), and R3F/Drei/Three (lazy-loaded). Fonts come from `@fontsource`.

| Piece | Where (in the reference app) | Notes |
|---|---|---|
| Stage | `components/Stage.tsx` | Fixed 1920×1080, scaled to fit. Room-readable text ≥ 24 px. |
| Slide kit | `components/SlideKit.tsx` | `SlideFrame` (title, `note` footer, `credits`, `bare`), `Reveal at`, `Show at`, `useStep`. Plain short fades only. |
| Deck definition | `deck/slides.ts`, `deck/types.ts` | `SlideDef`: title (a claim, sentence case), section, steps, Component, sources, notes {script, audience, evidence, avoid}, `cues`, `checkpoint`. Main ids are `1..n`, appendix ids `a0..`. |
| Timing | `deck/timing.ts`, `timing.test.ts` | `MAIN_DURATIONS_SEC` must sum to the slot; the test enforces it. The appendix is outside the clock. |
| State sync | `deck/store.ts` | localStorage plus BroadcastChannel keep the audience and presenter windows in step. The print view has no store. |
| Touch and overlays | `views/AudienceView.tsx`, `views/Overlays.tsx` | Swipe or tap the sides to navigate. Vertical scroll, pinch and taps on buttons, links, canvas, video, viewer and overlays don't navigate. With the overview, help or sources panel open, navigation keys (clicker included) don't move the deck. Never wrap a slide thumbnail in a button or link, because slides contain their own: the overview puts an inert thumbnail under an overlay button (`.ov-hit`). |
| Views | `views/` | Audience, `?view=presenter`, `?view=print`, overlays (help, sources, overview). |
| Viewer | `components/Viewer.tsx`, `data/media.ts` | `kind: 'page' \| 'video'`. Cues are `"index:step"`. `VIDEO_BUDGET` is shown in the presenter view. |
| Photos | `scripts/prepare-photos.mjs`, `data/photos.ts` | Each entry is `[source, width, crop?, 'theme'?]`, run with `npm run photos`. The credit shows in the slide footer. |
| Drawing language | `components/Draw.tsx`, `Cup.tsx`, `Thread.tsx` | Solid = real, dashed = predicted, hatched = unknown. One accent. |
| Sources | `data/sources.ts` | Ids match `references/SOURCE_REGISTER.md`. |

To start a new keynote:

1. Copy `presentation/` to the new keynote folder. Leave out `node_modules`, `dist*` and `src/assets/photos`.
2. Empty `src/slides/*`, `src/data/*` and `deck/slides.ts`, and write new durations.
3. Keep the kit, the views, the store, the viewer and the scripts.
4. Update everything that names the first talk:
   - `package.json` `name`, and `index.html` `<title>` and description;
   - `STORAGE_KEY` and `CHANNEL` in `deck/store.ts`, or two decks on one origin share state;
   - the speaker's footer and LinkedIn link in `components/SlideKit.tsx`;
   - in `views/Overlays.tsx`: the sources snapshot date, the "Keynote · 20:00" group label and the "/ 20:00" in the rehearsal display;
   - the title in `views/PrintView.tsx`;
   - the deploy workflow (see Phase 11) and the root `README.md` table.

---

## 5. Gotchas met the first time

- **Windows line endings.** Files may be CRLF. In node edit scripts, normalise with `.replace(/\r\n/g, '\n')` before matching.
- **Dev server.** Only one Vite dev server can run (it holds a lock). Reuse the running one (in Claude: `preview_start {url}`). Check its port first: the local `.claude/launch.json` may set one other than 5173.
- **Absolute positioning.** `.slide-body` is the containing block, so corner notes are positioned relative to it, not the slide.
- **Checkpoint cards** cover the slide body. Print needs an extra page for them (`checkpoint: true`).
- **Durations are locked by tests.** Adding builds or cards doesn't change them; take the time from elsewhere in rehearsal.
- **YouTube** can show "confirm you're not a bot" at venues. Keep a still or drawn fallback on each clip slide, and decide in advance which clip to drop.
- **Vendor demo pages** are not clips. Find the direct video file or use stills. In the first talk, a "relevant" Cosmos clip turned out to be irrelevant, so it became three stills.
- **Generated images** carry a sparkle watermark in the bottom-right corner; crop it.
- **Removing a slide or clip** means also updating `media.ts`, the cues, the README clip notes, `VIDEO_BUDGET` and the attribution log.
- **Removing a font** means changing the `@fontsource` imports in `main.tsx`, the CSS variables, and any `className` used inside SVG text.

## 6. Done means

For the whole keynote, these exist and are current:

- the deck, deployed, plus `dist-single/index.html` on the venue laptop and a USB stick;
- `production/QA_PREPARATION.md`: likely and hard questions, each with a short answer, the evidence and the caveat;
- `production/DELIVERY_CHECKLIST.md`: rehearsal times, clip in and out points, the venue network, laptop and projector tests, and the fallback clip order.

For each change:

The phase's grill answers are applied and logged, and all of these hold:

- `tsc`, the tests and both builds pass;
- the changed slides are checked in the audience and print views at 1920×1080;
- every new asset is credited;
- the work is committed (only your own changes) and pushed to `main`;
- the speaker has the list of pending items.
