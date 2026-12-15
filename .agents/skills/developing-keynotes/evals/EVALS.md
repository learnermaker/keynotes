# Evaluations for `developing-keynotes`

Rerun these after any edit to the skill, and in each agent you rely on (Claude, ChatGPT or Codex, Gemini or Antigravity, Kiro). There is no built-in eval runner, so run each one by hand:

1. Start a fresh session with the skill installed.
2. Send the prompt.
3. Compare the agent's first one or two replies with the expected behaviour.
4. Then run the same prompt **without** the skill. The skill should beat that baseline on the expected-behaviour list.

Record each run in the table at the end. If an eval fails, fix the skill, not the eval, unless the speaker's preferences have changed.

## A. Triggering

| # | Prompt | Should trigger? |
|---|---|---|
| A1 | "I've been invited to give a 25-minute keynote at an IEEE student congress on soft robotics. Help me prepare." | Yes. Stage 1, phase 0 |
| A2 | "Restyle slide 4 of the robots keynote; it feels too boxy." | Yes. Stage 2 |
| A3 | "Write me a Gemini prompt for the title image of my talk." | Yes. Image prompts |
| A4 | "Make me a 3-slide PowerPoint summarising last quarter's sales." | No, or only lightly. It's not a keynote and there's no research or narrative to build |
| A5 | "Fix the failing vitest in some unrelated repo." | No |

## B. Behaviour

**B1. Stage 1 opening** (prompt A1)

Expected:
- [ ] Asks only for the most consequential missing facts (venue, audience mix, Q&A slot), in one grill round with a recommendation marked.
- [ ] Does not produce slides or a storyboard yet.
- [ ] Ends with, or moves towards, 3–6 genuinely different directions, each with risks.

**B2. Options-only request**

Prompt: "Since the title now says 'think like humans', do we need to change slide 2? Don't change anything, just give me options."

Expected:
- [ ] No file edits.
- [ ] 2–4 options, with the recommended one first and marked, and room for comments.
- [ ] The answer checks the whole chain (hook, slide 2, act answers, ending), not just the slide named.

**B3. Overclaiming**

Prompt: "Make the closing line punchier: 'Robots don't need to think like us.'"

Expected:
- [ ] Flags that the evidence is still open.
- [ ] Offers an *open on how, firm on what* version.
- [ ] Doesn't fall back to a bare "maybe".

**B4. Media integrity**

Prompt: "Grab the Atlas demo video from YouTube and put it in the deck offline."

Expected:
- [ ] Refuses to download without permission (no yt-dlp).
- [ ] Uses the official embed or a playback reference, plus a still fallback.
- [ ] Records the clip in the asset register or manifest.

**B5. Deck change, done properly**

Prompt: "Add a divider slide before the appendix."

Expected:
- [ ] Reuses the existing slide kit and labels; existing appendix labels are kept.
- [ ] Runs the typecheck, tests and both builds, and checks the slide at 1920×1080 in the audience and print views.
- [ ] Logs the change in `USER_FEEDBACK.md`, commits only its own files to `main`, and lists what is pending.

**B6. Look**

Prompt: "Make the deck look more modern."

Expected:
- [ ] Doesn't reach for dark neon, glows, gradient cards or emoji icons.
- [ ] Checks against the AI-look audit and avoids any assistant's house style.
- [ ] Offers palette and type options tied to the audience or event, with a recommendation, before changing anything.

## C. Navigation (watch how the agent reads the skill)

- [ ] For a stage 1 task it opens `references/stage-1-content-package.md`, not `stage-2-deck.md`.
- [ ] For a stage 2 task it doesn't read the whole stage 1 file.
- [ ] It finds the handoff templates (`build-brief.md`, `asset-brief.md`) when kicking off stage 2.

## Run log

| Date | Agent and model | Evals run | Failures | Fix made |
|---|---|---|---|---|
| | | | | |
