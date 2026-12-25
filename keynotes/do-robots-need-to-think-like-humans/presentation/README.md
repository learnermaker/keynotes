# Presentation app — Do Robots Need to Think Like Humans?

An interactive React keynote for GSIRE 2.0 / AKRASC 4.0 (IEEE RAS Kerala Chapter):
**17 timed slides (exactly 20:00)** plus an untimed appendix: a divider (A0) and **5 student slides** (A1–A5).

The research, narrative and source documents in the parent folder are the source of truth. This app
presents them and does not replace them. Speaker notes are condensed from
[`../narrative/SLIDE_STORYBOARD.md`](../narrative/SLIDE_STORYBOARD.md) and
[`../narrative/ENGINEERING_AND_STUDENT_ADDENDUM.md`](../narrative/ENGINEERING_AND_STUDENT_ADDENDUM.md).

## Run it

```powershell
npm install
npm run dev          # http://localhost:5173
```

| Command | Result |
|---|---|
| `npm run build` | `dist/` — static site (serve with `npm run preview`) |
| `npm run build:single` | `dist-single/index.html` — **one self-contained file** (JS, CSS and fonts inlined; Three.js makes it ~2.6 MB). Copy it to the venue laptop and USB stick as the offline fallback. |
| `npm test` | Timing and navigation unit tests (checks the 17 durations sum to 20:00) |
| `npm run typecheck` | TypeScript check |

## Presenting

1. Open the deck on the projector screen and press **F** for full screen.
2. Press **S** to open the **presenter view** in a second window on your laptop screen. Both windows stay in sync, and either one can drive the deck.
3. Press **P** (or *Start keynote clock*) when you begin speaking.

| Key | Action |
|---|---|
| → ↓ Space PgDn | Next build / slide (works with standard clickers) |
| ← ↑ PgUp | Previous build / slide |
| Shift + ← → | Skip builds |
| `7` Enter · `a2` Enter | Jump to slide 7 · appendix A2 |
| P | Start / pause the keynote clock |
| Q | Start / pause the 10-minute Q&A timer |
| T | Rehearsal timing overlay on the audience screen |
| O | Overview of all slides |
| R | Sources (reference register) |
| V | Open / close the current slide's clip in the viewer |
| B or . | Black screen |
| ? | Keyboard help |

**Presenter view** shows:
- the current and next build
- speaker notes, including audience prompts, transitions, evidence and claims to avoid
- the total clock against 20:00, and a per-slide timer against its target
- an **ahead / on pace / behind** badge, measured against each slide's planned window (±10 s tolerance)
- a clickable timeline of all 17 slides, showing time spent per slide
- the Q&A countdown and video budget

The keynote clock **only runs on main slides**. Moving into the appendix freezes it. Clock state persists in `localStorage`, so a reload does not lose your time. *Reset* clears it.

**Print / PDF fallback:** open `?view=print` and use the browser's Print → Save as PDF; every slide prints fully built. `?view=print&notes=1` adds speaker notes for a paper copy at the lectern.

URLs deep-link to slides: `#/9`, `#/a3`.

## Timing (fixed editorial constraints)

| # | Slide | Target | Ends |
|--:|---|--:|--:|
| 1 | Do robots need to think like humans? | 0:50 | 0:50 |
| 2 | The hard part is what we do without noticing | 1:05 | 1:55 |
| 3 | The cup is not a simple task | 1:20 | 3:15 |
| 4 | The physical world does not hold still | 1:10 | 4:25 |
| 5 | Thinking means anticipating consequences | 1:05 | 5:30 |
| 6 | What is a world model? | 1:25 | 6:55 |
| 7 | One action, many possible futures | 1:10 | 8:05 |
| 8 | VLAs, world models and world-action models | 1:05 | 9:10 |
| 9 | The frontier: Cosmos 3 and Genie 4 | 1:10 | 10:20 |
| 10 | A convincing video can still fail in reality | 1:25 | 11:45 |
| 11 | Do world models actually make better robots? | 1:20 | 13:05 |
| 12 | Physical intelligence is a systems problem | 1:10 | 14:15 |
| 13 | The body is part of the intelligence | 1:00 | 15:15 |
| 14 | Contact is where mechanics meets intelligence | 1:00 | 16:15 |
| 15 | A robot needs more than eyes | 1:00 | 17:15 |
| 16 | Two time scales, one physical system | 1:00 | 18:15 |
| 17 | What robots need from human thinking | 1:45 | 20:00 |

The three signature lines appear on the slide where each one lands, with a key-line treatment:
slide 3 (recognising a cup is not knowing how to pick it up), slide 10 (visual plausibility is not
physical executability) and slide 11 (whether world models make robots measurably better).

## Media and rights

No third-party video is stored in this repository (see [`../assets/README.md`](../assets/README.md)).

Six photographs with verified open licences (public domain, CC BY, CC BY-SA) are used on slides 12 (the body-types strip), 13 and 14, and two panels of the RoboWM-Bench results figure on slide 10 (CC BY-SA 4.0 as stated on the project page). Three frames from the Cosmos 3 "apple on plate" generated video are used on slide 9 (NVIDIA Open Model License — commercial use permitted with attribution). Images are used only where they carry the slide's point. Web-sized copies live in `src/assets/photos/`, made with `npm run photos` from the originals in `../assets/collected/images/`. Cosmos 3 frames are extracted separately with `node scripts/extract-cosmos-frames.mjs`. Each credit is shown in the slide footer and logged in [`../assets/CAPTIONS_AND_ATTRIBUTION.md`](../assets/CAPTIONS_AND_ATTRIBUTION.md). The registry is [`src/data/photos.ts`](src/data/photos.ts).

- **Clips and sources open in a viewer window over the slide** (90% of the screen, close button or Esc, and an icon to open the page in a new tab instead). RoboWM-Bench (VID-07, slide 10) plays the authors' own video file directly, so there is no page to scroll; Cosmos 3 appears on slide 9 as three stills from NVIDIA's generated video, with no clip; Genie 4 (VID-01) plays through YouTube's privacy-enhanced embed; the optional Atlas clip (VID-03, slide 12) loads the publisher's page. Videos start muted so the browser never blocks autoplay; unmute in the player if you want sound.
- **The whole talk runs from a clicker.** On slide 9, *next* opens Genie 4, *next* closes it, *next* reveals the closing question. On slide 16, the last build stalls the model. Any other slide's clip opens with **V**. While a clip is open, *next* or *previous* only closes it.
- The open viewer is part of the synced deck state: press the play button in the presenter window and the clip opens on the audience screen, while the presenter screen shows a small "On screen" bar (no second player, no double audio). Deck keys are paused while it is open.
- Every video slot shows an **original illustration by default**, so a dead network never costs keynote time.
- Planned playback is **33 s core + 10 s optional = 43 s**, within the 30–60 s budget. The presenter view tracks this.

**Before the event:**
- [ ] Preview each clip and set the real `startSec` / `endSec` in [`src/data/media.ts`](src/data/media.ts). In/out points are placeholders until verified; set `inOutVerified: true` once done. The presenter view flags any clip still unverified.
- [ ] Record each clip you play in [`../assets/CAPTIONS_AND_ATTRIBUTION.md`](../assets/CAPTIONS_AND_ATTRIBUTION.md).
- [ ] Test playback on the event laptop and network, and re-check Cosmos 3 / Genie 4 access shortly before 12 December 2026.

## Design system

The look is an engineering drawing or lab notebook: ink on off-white paper. Why it changed from the first version is in [`review/AI_AESTHETIC_REVIEW.md`](review/AI_AESTHETIC_REVIEW.md).

- **One accent.** IEEE blue (`--accent`) is used only for the cup and the three signature lines. Everything else is ink and greys.
- **Drawing conventions instead of colour codes.** Solid line: physical reality. Dashed line: predicted or imagined, as hidden lines are dashed in a drawing. Hatching: unknown or missing. Drawing primitives are in `src/components/Draw.tsx`.
- **Type.** IBM Plex Sans for headlines and statements, Source Sans 3 for text and labels. IBM Plex Mono only on the presenter's screen (timers). Fonts are bundled locally, Latin subset only.
- **Headlines** are sentence case. No boxes or badges; items are separated by space and hairlines.
- **Motion.** Builds are a short plain fade. Motion is kept only where it is the argument: the predict, act, check loop on slide 17, the clock sweep on slide 15 and the stall on slide 16.
- **Closing.** The last build holds the final line during questions. Put the speaker's name in `SPEAKER` in `src/slides/main/closing.tsx` to show it there.

The presenter view and overlays keep a dark theme (`src/styles/chrome.css`), which suits the speaker's screen in a dim hall.

Every slide is a fixed 1920×1080 canvas, scaled to fit any screen. Builds (step reveals) are declared per slide. Animations respect `prefers-reduced-motion`.

All diagrams are **original React/SVG**. Six of them re-draw the repository diagrams in
[`../assets/diagrams/`](../assets/diagrams/) in the keynote's visual language, so they can animate in stages:

| Repository diagram | Slides |
|---|---|
| `embodiment-spectrum` | 12 |
| `world-model-loop` | 6 |
| `multiple-futures` | 7 |
| `mechanical-body-intelligence` | 13 |
| `sensor-fusion-robot` | 15 |
| `two-time-scale-control` | 16 |

The original SVGs are unchanged. The recurring cup (`src/components/Cup.tsx`) is the narrative anchor on slides 1, 3, 4, 7, 9, 10, 12, 14 and 17.

Interactive moments, all optional, so the talk works without them:
- **Slide 7 (3D, Three.js via React Three Fiber):** the cup and four candidate actions; each action fans out into sampled predicted trajectories, so the width of a fan is the uncertainty. It rotates slowly; drag to turn it, click an action to focus it. Three.js loads only when slide 7 is first shown. Print, thumbnails and machines without WebGL get the 2D drawing.
- **Slide 13:** switch finger stiffness between rigid, compliant and adjustable to show the trade-off.
- **Slide 16:** *Stall the model* (the next build does it from a clicker). The planner freezes while real-time control and the safety layer carry on.

## Code map

```
src/
  deck/        slides.ts (registry + speaker notes), timing.ts, store.ts (synced state), tests
  data/        sources.ts (mirror of SOURCE_REGISTER), media.ts (clip plan + budget)
  components/  SlideKit (frame, Reveal, KeyLine), Stage, Cup, Draw, Figures, Futures3D, Thread, MediaSlot, Viewer
  slides/      main/act1–act3, frontier, engineering, closing · appendix/
  views/       AudienceView, PresenterView, PrintView, Overlays, shared (keys, timing view)
  styles/      global.css (design tokens, slides), chrome.css (presenter, overlays, print)
```

To change slide content, edit the slide component and its notes in `src/deck/slides.ts`. Change durations in
`src/deck/timing.ts` **only** if the editorial timing changes; the tests enforce exactly 20:00.
