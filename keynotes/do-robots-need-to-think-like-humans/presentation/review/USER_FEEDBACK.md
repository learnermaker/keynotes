# Speaker feedback log

A record of the speaker's direction on this deck, newest last, with what was done about each point. Decisions from question rounds are added under their date.

## 2026-12-09: Initial build and review

- Build the keynote as a production React app: 17 timed slides (20:00) plus an appendix.
- The deck must not have the common traits of an AI-generated presentation, or the feel of AI-generated React. *Done:* see `AI_AESTHETIC_REVIEW.md`; the deck was restyled as an engineering drawing.
- Capture review findings in a review folder, then apply the most critical fixes first.

## 2026-12-10: Media, 3D, branches, fit review

- Links and videos should open inside the presentation: a 90% sub-window with a close button at the top and an optional new-tab icon. *Done:* in-deck viewer.
- Use R3F/Drei or Three.js/GSAP where it makes parts of the talk impressive. Aim for a balance of impressive and self-explaining. *Done:* 3D prediction fans on slide 7; GSAP was not needed.
- Keep only one branch, `main`, for all work, including the assets session's work. *Done.*
- Review whether the deck makes sense for this particular keynote, as findings only. *Done:* `KEYNOTE_FIT_REVIEW.md`.
- Prefer real images (embedded or downloaded) with references over home-made drawings, but use an image only if it is really useful and conveys the message, never for its own sake. *Done:* RoboWM-Bench frames on slide 10; other candidate images were rejected.

## 2026-12-11: Clicker and clips

- Fix the review's top two problems: clicker control and direct clip links. *Done:* clicker cues on slides 9 and 16, the V key, publisher video files.

## 2026-12-11: Slide 9, cup and flow

- **The Cosmos 3 video on slide 9 is not relevant at all.**
  - *Cause:* the chosen file was a forward-dynamics rollout of a person's hands unboxing a drill. It is meaningless without the camera-path and hand-pose insets it is conditioned on.
  - *Done:* switched to NVIDIA's generated clip "The robot arm picks up the apple and places it on the plate". This is the same kind of task as RoboWM-Bench "put on plate" on slide 10.
- **Slide 9's illustrations need a revamp.** *Done:* wrote a prompt for Kiro (`KIRO_PROMPT_SLIDE9.md`).
- **The 3D cup on slide 7 is not clear.**
  - *Cause:* the predicted paths started inside the cup and cut through its walls, and the open top was the same colour as the outside.
  - *Done:* paths now start above the rim, and the cup has a drawn rim and a liquid surface.
- **There is some lack of flow and cohesiveness.** Raised as questions (below).
- Way of working: clarify through "grill me" questions, all in one or two rounds, with options, a recommendation, and room for comments on each.

### Answers to the 2026-12-11 questions

**Slide 9**
- Cosmos clip: drop the playable clip.
- Slide 9 shape: real stills on both panels, comparable rows.
- So the Cosmos side shows real frames with no play button, and only Genie 4 plays. The Kiro prompt is updated to match.

**Media**
- Keep streaming all clips; no downloads. Test on the venue network; the drawn fallbacks cover a failure.

**Slide 7, 3D**
- "The 3D is really good." Keep it as is, including the rotation.
- Improve the cup's top. *Done:* thicker rim, shaded inside wall, lower liquid surface.

**Flow and cohesion** (speaker's words, then interpretation)
- "Slide 8 is needed": keep the terms slide where it is.
- Add answer checkpoints: a one-line answer to the title question at the end of each act (around slides 5, 11 and 16).
- Show the cup in every engineering slide (13 to 16), so they read as one task rather than a list of topics.
- Moving or changing slide 2 can be explored. Its candidate position is after slide 5, opening act 3.
- "The way humans think... that pattern should come." The talk should make the human thinking pattern visible (for example perceive → predict → act → check and correct) and come back to it. The robot slides then show which parts of that pattern a robot needs, and which it does not.

**Dense engineering slides (13, 15, 16)**
- Keep as is.

**Title slide**
- "Latest humanoid, as well as cup": use a recent, openly licensed humanoid photo together with the cup, replacing the 2013 Atlas.

### Done on 2026-12-11 (after the answers)

- **Human thinking pattern:** Perceive → Predict → Act → Check, then repeat. It appears on each end-of-act card. The stages that act covered are shown in ink; the others are grey.
- **Act checkpoints:** a full-slide card as the last build of slides 5, 11 and 16 ("Act N: so, do robots need to think like humans?" plus that act's answer). Print view prints the slide, then the card on its own page.
  - Act 1: not like humans, but a robot needs the pattern humans use, namely predicting the consequence before acting.
  - Act 2: world models are one promising way to predict; whether they make robots better is not yet shown.
  - Act 3: perceiving, acting and checking live in the body, the sensors and the control loops, not only in a model that thinks.
- **The cup in every engineering slide:** a short "The cup: …" note beside the title on slides 13, 15 and 16. Slide 14 already shows the cup.
- **Slide 2, explored and changed rather than moved:**
  - *Why not moved:* slide 1's opening build asks "Does looking human make a robot intelligent?", and slide 2 answers it.
  - Placed after slide 5, it would split act 1's answer from the world-model slides it leads into.
  - Placed before slide 12, it would repeat slide 12's "the best body depends on the job".
  - *Changed:* slide 2 now ends with a bridge, "So what must any robot get right? Take one cup.", which leads into slide 3.
  - It can still be moved if you prefer.
- **Title slide:** a Tesla Optimus photo (May 2024, public domain) beside the drawn cup. The same photo replaces Atlas as "Humanoid" on slide 2.
- **Unchanged as decided:** slide 8, the density of slides 13, 15 and 16, the slide 7 rotation, and streaming for the clips.

## 2026-12-12: Reframe around thinking, not looks

The speaker asked whether, since the talk is about *thinking* like humans, slide 1's image, slide 2's header or other slides should change. Options only; no changes to the deck.

**Answers**
- **Opening, slide 1:** "Does looking human…" is not significant, because everyone knows the answer; reframe it. *Chosen:* the empty-cup surprise on slide 1, then Moravec's paradox as slide 2's point.
- **Slide 2's role:** "What we do without thinking" (recommended). The body-types strip moves to slide 12.
- **Title image:** the speaker will generate it with Gemini or ChatGPT. *Done:* prompt in `TITLE_IMAGE_PROMPT.md`.
- **Slide 2 header:** "Looks OK… anyway rethink"; superseded by the new slide 2 role above.
- **Ending:** "please think carefully… and ensure everything connects". *Done:* connected storyline and recommended ending in `REFRAME_PROPOSAL.md`, awaiting the speaker's choice.

**Applied (12 Dec), with the recommended ending chosen**
- **Slide 1:** the opening build asks "Ever lifted a cup you thought was full, and your arm shot up?". It uses a drawn stand-in showing a dashed expected cup, low and full, and the real, empty cup higher up, until the generated illustration arrives.
- **Slide 2:** "The hard part is what we do without noticing" (Moravec's paradox). It ends with the existing bridge, "Take one cup".
- **Slide 12:** the last build now uses the body-types photo strip, with Optimus, moved from slide 2. The optional Atlas clip moved with it (press V).
- **Slide 16:** the cup note now says the empty-cup jerk is the fast loop.
- **Act 1 card:** "Your empty-cup moment, as a pattern."
- **Slide 17:** retitled "What robots need from human thinking".
  - Four questions, one per stage, with the loop drawing labelled with all four.
  - A callback build: "Remember the empty cup…".
  - Final line: "Robots don't need to think like us. They need what our thinking does: predict, act, and recover when the world disagrees."
- **Speaker notes** rewritten for slides 1, 2, 12, 16 and 17.
- **Timing:** slide 17 gains one build. The durations are unchanged; rehearse it, and borrow time from slide 4 or 8 if needed.

## 2026-12-12: Title illustration

- The speaker supplied the generated image in PNG and WebP. *Kept:* the PNG, which is lossless and serves as the master, at `assets/collected/images/illustrations/empty-cup-gemini.png`. The WebP was deleted.
- On slide 1, the image fills the whole slide, replacing the drawn stand-in. The 94% crop keeps 16:9 and removes the generator's corner mark; the credit discloses AI generation.

## 2026-12-12: Slide 9, licence, speaker

- **Slide 9:** the revamped version (Cosmos 3 stills; only Genie 4 plays) replaces the old slide. The Cosmos clip entry is removed and the video budget's lower bound is now 30 s.
- **Cosmos stills licence:** the speaker is fine with it, since the stills are credited.
- **Speaker:** Jim J Seelan, linkedin.com/in/jimseelan. Shown under the final line on slide 17.
- **Real cup photo:** the speaker will share one when available.
- **Colour theme:** the speaker feels it looks very "Claude"-like. Options were raised as a question.

## 2026-12-12: Retheme

- *Speaker:* the cream and terracotta theme looked very "Claude"-like.
- *Chosen:* white paper (#fbfbfa), graphite ink, IEEE blue (#00629B) as the single accent; IBM Plex Sans headlines (Source Serif 4 removed).
- The title illustration is recoloured at build time by `npm run photos`; the Gemini master PNG is unchanged. The 3D slide and the clip viewer use the new palette too. The presenter screen stays dark.

## 2026-12-12: Divider and photo-realistic opener

- **Divider:** an "Addendum" slide (A0) now separates the keynote from the student slides A1–A5, which keep their labels.
- **Slide 1:** build 0 shows the speaker's photo-realistic Gemini image (office, hand lifting an empty mug) full-bleed, with the question over the calm top band. Build 1 crossfades to the blue line drawing and the title, moving from the real moment to the pattern. The credit discloses that the photo-realistic image is AI-generated.
- **Prompts:** V2 prompts (blue mug, visible overshoot, empty interior, clear top band) are added to `review/TITLE_IMAGE_PROMPT.md`. They are optional; the current images work.

## 2026-12-12: How certain the answer should be

- *Speaker:* the talk said "robots don't" and "No" with too much confidence. Can we be that sure?
- *Chosen:* open on *how* robots think, firm on *what* they must do. No bare "maybe".
  - Slide 17: "Whether or not robots think like us, they will need what our thinking does: predict, act, and recover when the world disagrees."
  - Act 1 card: "Not necessarily like humans. But a robot does need the pattern…"
  - Act 3 card: "Not only in a model that thinks. Perceiving, acting and checking also live in the body, the sensors and the control loops."
  - Slide 17 notes: say aloud that we don't know yet, and that some researchers think human-like world models are the missing piece.
