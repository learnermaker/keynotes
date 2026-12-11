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
