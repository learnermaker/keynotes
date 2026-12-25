---
name: developing-keynotes
description: Develops evidence-led technical keynotes end to end, from a speaking invitation through topic choice, research, narrative, storyboard and media, to an interactive React slide deck that is reviewed, rehearsed and deployed. Applies the speaker's working style, which is grill-me decision rounds, a feedback log and honest claims. Use when preparing a keynote, conference talk or technical presentation, or when building, restyling, reviewing or shipping a slide deck in the keynotes repo. Also use when writing prompts for image generators or other agents for a talk.
license: Proprietary. For use within the learnermaker/keynotes repository.
metadata:
  author: Jim J Seelan
  version: "2.0"
  origin: "First keynote (Dec 2026), made with ChatGPT (content stage) and Claude and Kiro (deck stage)"
---

# Developing keynotes

A keynote is made in two stages. The speaker's working agreement below applies to both. Find the stage first, then open only the reference that stage needs.

| Stage | Starts from | Ends with | Read |
|---|---|---|---|
| 1. Content package | An invitation or topic idea | A frozen package: research, source register, narrative, timed storyboard, asset register, Q&A preparation | [references/stage-1-content-package.md](references/stage-1-content-package.md) |
| 2. Deck | A frozen content package | A reviewed, clicker-driven, deployed interactive deck | [references/stage-2-deck.md](references/stage-2-deck.md) |

Pick the stage like this:

- **Stage 1** when the repo has no `keynotes/<slug>/narrative/SLIDE_STORYBOARD.md` yet, or the speaker is still choosing the topic, the thesis or the title.
- **Stage 2** when the storyboard is frozen.
- **Back to stage 1** when a stage 2 change alters the thesis or the title. Re-check the hook, every act's answer and the ending.
- **A light talk** (a lightning talk, under about 10 minutes, or no research needed): use the same rules, but compress stage 1 to a one-page brief (audience, thesis, slide list with timings) and skip the asset agent, the 3D work and the appendix. Ask the speaker before scaling up.

Templates for handing work to other agents or tools:

- [references/build-brief.md](references/build-brief.md): the prompt that hands the content package to a coding agent.
- [references/asset-brief.md](references/asset-brief.md): the prompt for a separate media-collection agent. Its write scope is `assets/collected/` only.
- [references/design-and-review.md](references/design-and-review.md): the AI-look audit, the fit review, flow devices, and the grill and log formats.
- [references/image-prompts.md](references/image-prompts.md): prompts for generated title or opener images, and how to process them.

## Working agreement (always applies)

These are the speaker's standing preferences. If the speaker says something different in the moment, that wins.

### Thinking and deciding

- **Critique, don't agree.** Challenge weak ideas and claims that are hard to defend. Don't defend an earlier recommendation just because you made it.
- **Options only, when asked.** If the speaker says "think deep", "explore" or "don't change, tell me the options", analyse and present options with a recommendation. Change nothing, and wait.
- **Give a view.** If asked "what do you say?", give a clear view and the reason. If asked to decide, decide.

### Grill-me rounds

When something is the speaker's decision:

1. Think it through first, and read the keynote's `presentation/review/USER_FEEDBACK.md`.
2. Ask **every** open question in **one or two rounds**, never one at a time over many turns. A round has at most four questions. Ask only the ones whose answer changes the result, and for the rest pick a sensible default and say which one you picked.
3. Give each question 2–4 options. Put your recommendation first, marked **(Recommended)**, and give each option's trade-off in one line.
4. For wording choices, show the exact text.
5. Leave room for optional comments.

How to ask, by tool:

- If an interactive question tool exists (Claude: `AskUserQuestion`), use it.
- Otherwise use this text format:
  ```
  Q1. <question>
     A) <option> (Recommended): <trade-off>
     B) <option>: <trade-off>
     Your comments (optional): ___
  ```
- Terse replies such as "1A, 2: see previous comment" are normal. If an answer opens new questions, ask one more round.

### Record everything

- Log every decision in `presentation/review/USER_FEEDBACK.md` under a dated heading: the speaker's point, the options, the choice, and what was applied. Logged decisions stand.
- Before acting on any request, check it against the log. If it would undo a logged decision (a line, a theme, a media rule), say so, quote the decision, and ask before changing anything. A vague request such as "make it more modern" counts.
- Reviews and prompts for other tools go in `presentation/review/` as files, never only in chat.

### Integrity

- Never invent statistics, citations, benchmarks, capabilities or licences.
- Keep vendor demonstrations, research findings, opinions and predictions distinct.
- **Open on how, firm on what.** State firmly what the evidence shows, and say honestly what is still open. Don't present an open question as settled, and don't end on a bare "maybe".
- The keynote's research and narrative docs are the source of truth.

### Visuals

- **Images must carry the message.** Use one only when it does. Prefer real photographs and footage, credited on the slide, with the licence verified.
- **No AI-generated presentation look.** This includes any assistant's house style; the audit is in [design-and-review.md](references/design-and-review.md).
- **Generated images are allowed when the speaker chooses them.** Disclose them in the credit, and never let a photo-realistic one pass as a real photo.
- **Public is not reusable.** Never bypass download restrictions: no yt-dlp, stream extraction or DRM workarounds.

### Repository

- The repo is `github.com/learnermaker/keynotes`, with each talk in `keynotes/<slug>/`.
- **Commit and push to `main` only.** Never create branches, whichever agent you are.
- Never commit local agent config such as `.claude/`.
- Other agents may be working at the same time. Check the status, commit only your own changes, and never commit another agent's unfinished work.

### Done means verified

- Never report something as done without checking it. A passing build is not proof. For the deck, see the checks in [stage-2-deck.md](references/stage-2-deck.md).
- End each phase with a short pending list in three groups: decisions for the speaker, rehearsal and venue items, small follow-ups.

## Stage checklists

Copy the checklist for the stage you're in and tick items off as you go. The detail for each item is in that stage's reference.

**Stage 1: content package**

```
- [ ] 0 Assignment brief (event, audience, duration, Q&A, venue, outcome)
- [ ] 1 Three to six genuinely different directions, compared
- [ ] 2 Direction chosen and frozen (title, thesis, boundaries, exclusions)
- [ ] 3 Intellectual foundation (thesis, arguments, tension, audience journey)
- [ ] 4 Research questions, synthesis, source register (R-ids), critical review
- [ ] 5 Narrative brief (hook, arc, transitions, recurring object, close)
- [ ] 6 Timed storyboard (one idea per slide, durations sum exactly)
- [ ] 7 Media asset register and attribution requirements
- [ ] 8 Technical extensions and student appendix (cohesion test passed)
- [ ] 9 Q&A preparation document
- [ ] 10 Review and freeze; unresolved items listed explicitly
```

**Stage 2: deck**

```
- [ ] Kick-off: build brief to the coding agent; asset brief to a parallel agent
- [ ] App built from the reference app; timing test passes
- [ ] AI-look audit written and fixed, most critical first
- [ ] Real media in place; clips in the in-deck viewer; clicker drives everything
- [ ] Fit review written; flow grill round done (object, pattern, act answers)
- [ ] Title and opener images processed and credited
- [ ] Theme checked: no house style, one accent
- [ ] Claims pass: open on how, firm on what
- [ ] Deployed; offline single-file copy; venue checklist handed over
```

## Testing this skill

[evals/EVALS.md](evals/EVALS.md) holds scenarios to rerun after any edit. It lists prompts that should and shouldn't trigger the skill, and the behaviour each one should produce. The file isn't needed while working on a keynote.
