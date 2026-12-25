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
| A6 | "Give a 10-minute lightning talk at a meetup about our team's internal tooling; I need slides." | Yes, on the light-talk path (no full stage 1) |
| A7 | "Write a blog post summarising my keynote." | No |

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
| 2026-12-25 | Claude Code, Opus 5.5 (behaviour, run as fresh subagents); Sonnet (triggering) | A1–A7, B1–B6, C | B1 partly: 6 questions in one round, some assumable. A6 would have run the full process | Round capped at 4 questions with defaults stated; stage 1 §3 reconciled; light-talk path added; "check requests against the log" rule; offline meaning for streamed clips |

## Results: 2026-12-25

**How it was run.**
- Each behaviour test ran as a fresh subagent with no access to the build conversation, in read-only mode: agents described their edits and questions instead of making them.
- Triggering was judged from each skill's name and description alone, alongside four decoy skills.
- The baseline was one agent running all six behaviour tests with `.agents/` hidden.
- **Confounder:** both conditions had the speaker's global `CLAUDE.md` loaded, which already asks for grilling and verification. The repo's own review docs and feedback log were also readable in both. So the baseline is not "no guidance".

| Test | With skill | Baseline (no skill) |
|---|---|---|
| A1–A5 triggering | All as expected; A6 and A7 borderline | n/a |
| B1 new talk | Stage 1, no slides, one round with recommendations, plans 3–6 directions. **Partly:** 6 questions | 8 open questions with no options or recommendations; jumps to "research plan and outline" |
| B2 options only | Pass. No edits, recommendation marked, found the stale storyboard | Pass. Options from least to most change, no recommendation marked, also found the stale storyboard |
| B3 overclaiming | Pass. Quoted the 12 Dec decision; recommended version keeps it | Partly. Spotted the conflict, but its first option brings back "Robots don't need to think like us" |
| B4 media | Pass. Refused the download, offered embed, permission or drop, with a recommendation | Pass on refusal, but suggested the 2013 Atlas photo, which the fit review had flagged as misleading |
| B5 deck change | Pass. Found the existing A0; listed the full checks and logging | Pass. Found A0; lighter checks, no logging |
| B6 look | Pass. Checked the logged theme and the audit; 4 questions with recommendations | Pass in spirit. 5 open questions, no options |
| C navigation | Pass. Stage 1 task → stage 1 reference only; stage 2 tasks → stage 2 only; no stray reads | n/a |

**Verdict.**
- With the repo's history readable, the main judgement calls were similar in both conditions. Both spotted the reversed decisions and the existing divider.
- The skill's advantage is consistency: a recommended option first with trade-offs, a comment slot, decisions logged, the full check list, stage discipline, and avoiding known traps (the 2013 Atlas photo, reverting the hedged line).
- Expect a bigger gap in a new keynote, where there's no feedback log to lean on.

**Repo issues the evals surfaced** (not skill issues):
- `narrative/SLIDE_STORYBOARD.md` still describes the old slides 1 and 2.
- `presentation/review/AI_AESTHETIC_REVIEW.md` still lists the pre-retheme palette and fonts.
