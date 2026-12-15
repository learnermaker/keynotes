---
name: keynote-builder
description: Build, review and refine an interactive React keynote in the learnermaker/keynotes repo, from research and narrative docs to a rehearsed, deployed, clicker-driven deck. Use when starting a new keynote, collecting its media, building or restyling its slides, reviewing it (AI-generated look, fit to the talk, flow), "grilling" the speaker on decisions, writing image or agent prompts for it, or preparing it for the venue.
---

# Keynote builder

This skill captures how the first keynote in this repo was made: *Do Robots Need to Think Like Humans to Work in Our World?* (IEEE RAS Kerala, 20 minutes, December 2026). It covers the steps, the speaker's rules, how the speaker steers the work, and the technical blueprint. Every lesson here was learned once, the hard way.

The reference keynote is `keynotes/do-robots-need-to-think-like-humans/`. **Reuse it; don't rebuild.** Copy its `presentation/` app and replace the content.

References in this folder:

- [references/build-brief.md](references/build-brief.md): the opening brief for the build agent, as a template.
- [references/asset-brief.md](references/asset-brief.md): the brief for a parallel media-collection agent.
- [references/design-and-review.md](references/design-and-review.md): the anti-AI-look checklist, the fit and flow review, and the feedback-log format.
- [references/image-prompts.md](references/image-prompts.md): prompts for generated title and opener images, and how to process them.

---

## 1. How the speaker works (read first)

**Read [`../WORKING_AGREEMENT.md`](../WORKING_AGREEMENT.md) before anything else.** It holds the speaker's standing rules for every agent:
- grill-me question rounds;
- the feedback log;
- integrity, including *open on how, firm on what*;
- visuals: no AI look, credited real media, disclosed generated images;
- one branch, `main`, and committing only your own changes;
- verifying before reporting.

What follows adds only what is specific to building the deck.

- **Upstream comes first.** Research, narrative, storyboard and asset register come from [`evidence-led-keynote-architect`](../evidence-led-keynote-architect/SKILL.md). If they are missing or not frozen, do that skill first.
- **Prompts for other tools.** When the speaker wants another tool to do a piece (Kiro for a slide revamp, Gemini or ChatGPT for an image), write a complete prompt into `presentation/review/`, then do your own part. Examples: `KIRO_PROMPT_SLIDE9.md`, `TITLE_IMAGE_PROMPT.md`.
- **Concurrent agents.** If another agent's half-done code breaks `tsc`, stage only your own hunks and verify your snapshot in a separate checkout. In Claude Code, add the commit trailer the harness asks for.
- **Verification in the deck:**
  1. Run `tsc -b`, `vitest`, `npm run build` and `npm run build:single`.
  2. Open the changed slides at 1920×1080 in the audience view (step every build) and in `?view=print` (no overflow; titles stay on one line).
  3. Reset the viewport afterwards.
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

1. **Build agent.** Fill in [build-brief.md](references/build-brief.md) and run it in the main session. Read every research, narrative, reference and asset doc and every diagram before writing code.
2. **Asset agent.** Run [asset-brief.md](references/asset-brief.md) in a second session. Its write scope is `assets/collected/` only. It must not use yt-dlp or bypass downloads. It records status labels per asset. The build agent can ask it for specific downloads.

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

Rigorously audit the deck against [design-and-review.md](references/design-and-review.md). Write the findings as a ranked table with evidence counts in `review/AI_AESTHETIC_REVIEW.md`. Then apply the fixes, **most critical first**. The speaker's default answer is "proceed with your recommendations".

### Phase 4: media and polish

- Replace drawn stand-ins with real, licensed photos where they carry meaning.
- Prepare photos through `scripts/prepare-photos.mjs` (crop, resize, optional palette recolour), register them in `src/data/photos.ts` with `credit`, and add rows to `CAPTIONS_AND_ATTRIBUTION.md`.
- Point clips at the publisher's own video file where possible: no page to scroll, muted autoplay. YouTube goes through the privacy-enhanced embed.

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

The speaker generates images with Gemini or ChatGPT from prompts you write ([image-prompts.md](references/image-prompts.md)). When the files arrive:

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

- **Deploy.** GitHub Pages runs `.github/workflows/deploy-pages.yml`, triggered by paths under the keynote's `presentation/`. Add a workflow path, or a matrix, for each new keynote. Vercel uses `presentation/vercel.json`. Vite `base` is `/keynotes/` on GitHub Actions and `./` otherwise.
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
| State sync | `deck/store.ts` | localStorage plus BroadcastChannel keep the audience, presenter and print windows in step. |
| Views | `views/` | Audience, `?view=presenter`, `?view=print`, overlays (help, sources, overview). |
| Viewer | `components/Viewer.tsx`, `data/media.ts` | `kind: 'page' \| 'video'`. Cues are `"index:step"`. `VIDEO_BUDGET` is shown in the presenter view. |
| Photos | `scripts/prepare-photos.mjs`, `data/photos.ts` | Each entry is `[source, width, crop?, 'theme'?]`, run with `npm run photos`. The credit shows in the slide footer. |
| Drawing language | `components/Draw.tsx`, `Cup.tsx`, `Thread.tsx` | Solid = real, dashed = predicted, hatched = unknown. One accent. |
| Sources | `data/sources.ts` | Ids match `references/SOURCE_REGISTER.md`. |

To start a new keynote:

1. Copy `presentation/` to the new keynote folder. Leave out `node_modules`, `dist*` and `src/assets/photos`.
2. Empty `src/slides/*`, `src/data/*` and `deck/slides.ts`, and write new durations.
3. Keep the kit, the views, the store, the viewer and the scripts.
4. Update `package.json` `name`, `index.html` `<title>`, the workflow paths and the root `README.md` table.

---

## 5. Gotchas met the first time

- **Windows line endings.** Files may be CRLF. In node edit scripts, normalise with `.replace(/\r\n/g, '\n')` before matching.
- **Dev server.** Only one Vite dev server can run (it holds a lock). Reuse the running one on `localhost:5173` (in Claude: `preview_start {url}`).
- **Absolute positioning.** `.slide-body` is the containing block, so corner notes are positioned relative to it, not the slide.
- **Checkpoint cards** cover the slide body. Print needs an extra page for them (`checkpoint: true`).
- **Durations are locked by tests.** Adding builds or cards doesn't change them; take the time from elsewhere in rehearsal.
- **YouTube** can show "confirm you're not a bot" at venues. Keep a still or drawn fallback on each clip slide, and decide in advance which clip to drop.
- **Vendor demo pages** are not clips. Find the direct video file or use stills. In the first talk, a "relevant" Cosmos clip turned out to be irrelevant, so it became three stills.
- **Generated images** carry a sparkle watermark in the bottom-right corner; crop it.
- **Removing a slide or clip** means also updating `media.ts`, the cues, the README clip notes, `VIDEO_BUDGET` and the attribution log.
- **Removing a font** means changing the `@fontsource` imports in `main.tsx`, the CSS variables, and any `className` used inside SVG text.

## 6. Done means

The phase's grill answers are applied and logged, and all of these hold:

- `tsc`, the tests and both builds pass;
- the changed slides are checked in the audience and print views at 1920×1080;
- every new asset is credited;
- the work is committed (only your own changes) and pushed to `main`;
- the speaker has the list of pending items.
