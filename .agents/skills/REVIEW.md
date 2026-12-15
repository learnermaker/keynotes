# Skills review: 15 December 2026

**What was reviewed.** The first version of the skills system, as committed on 15 December:
- `skills/WORKING_AGREEMENT.md`;
- `skills/evidence-led-keynote-architect/` (the ChatGPT draft);
- `skills/keynote-builder/` with its references.

**What it was checked against.**
- The current official documentation (listed in Sources).
- Four further angles: functionality, results, maintainability and portability.

## Verdict

The content was sound: the workflow, the speaker's preferences and the lessons learned. The packaging was not. It would not have worked as a skill in any agent:
- It sat in a folder no agent scans.
- It depended on a file outside the skill folders.
- It broke the size and evaluation guidance.

Version 2 fixes the packaging and keeps the content.

## Findings

| # | Angle | Finding | Severity | Fix in v2 |
|--:|---|---|---|---|
| 1 | Functionality | `skills/` at the repo root is not a discovery location for any agent. Codex and Gemini scan `.agents/skills/` (repo) and `~/.agents/skills/`. Claude Code scans `.claude/skills/` and `~/.claude/skills/`, and follows symlinks. As committed, the skills never auto-loaded. | Critical | Moved to `.agents/skills/`. Codex and Gemini pick the skill up in this repo with no setup; Claude needs a one-off junction (see README). |
| 2 | Functionality | Both skills linked to `../WORKING_AGREEMENT.md`, outside their own folders. The spec resolves references from the skill root. An uploaded skill (claude.ai), an installed one (`gemini skills install`) or a linked one carries only its own folder, and Gemini grants read access only to the activated skill's directory. The speaker's rules would silently go missing. | Critical | One self-contained skill. The working agreement is now inside `SKILL.md`, so it always loads. |
| 3 | Functionality | Two skills with overlapping triggers ("preparing a keynote" and "building a keynote") make the agent guess which to load, and stage 2 depended on stage 1's files anyway. | High | Merged into one skill, `developing-keynotes`. Its `SKILL.md` routes to the right stage reference. |
| 4 | Spec | The architect `SKILL.md` was about 900 lines. The guidance is under 500 lines and under about 5,000 tokens on activation, with detail moved to references. | High | It is now `references/stage-1-content-package.md`, loaded only for stage 1, with a table of contents. `SKILL.md` is 133 lines. |
| 5 | Results | There were no evaluations. Anthropic's guidance asks for at least three, with a no-skill baseline; OpenAI's asks for prompts that should and shouldn't trigger. Without them, nothing shows the skill beats no skill. | High | Added `evals/EVALS.md`: 5 trigger cases, 6 behaviour cases, a navigation check, and a run log. **Not yet run.** |
| 6 | Spec | Naming: the guidance prefers gerund names (`processing-pdfs`) and bans "claude" and "anthropic". `keynote-builder` was fine; the new single name follows the gerund form. | Low | `developing-keynotes` |
| 7 | Spec | The descriptions were in the imperative voice ("Build…"). The guidance is third person, with specific trigger words, and at most 1,024 characters. | Medium | Rewritten in the third person (565 characters), naming keynote, conference talk, slide deck, image prompts and the keynotes repo. |
| 8 | Portability | The frontmatter must avoid agent-specific fields. The claude.ai and Skills API uploads reject any field outside `name`, `description`, `license`, `compatibility`, `metadata` and `allowed-tools`. | Medium | Only `name`, `description`, `license` and `metadata` are used. |
| 9 | Portability | The ChatGPT setup advice ("upload to a Project") was out of date. ChatGPT desktop and Codex read SKILL.md skills directly; ChatGPT web gets skills through plugins. Gemini CLI has been succeeded by Antigravity CLI (18 June 2026), which uses the same `.agents/skills/` aliases. | Medium | The README table now has one setup row per agent, with Project files kept only as the ChatGPT web fallback. |
| 10 | Results | There was no feedback loop for the most repeated check, deck overflow in print, so agents would improvise it. The guidance recommends validate → fix → repeat with exact commands for fragile steps. | Medium | Stage 2 now includes the exact overflow-check script, run until it prints nothing. |
| 11 | Results | The ChatGPT draft expects a Q&A preparation document and a delivery checklist, but the deck stage never produced them. The first keynote doesn't have them. | Medium | Stage 2's "Done means" now requires `production/QA_PREPARATION.md` and `DELIVERY_CHECKLIST.md`. |
| 12 | Results | The question style contradicted itself. The ChatGPT draft said "ask one question at a time"; the speaker's later rule is grill-me rounds. | Fixed in v1 | Kept: the working agreement wins and §2.8 explains why. |
| 13 | Maintainability | Talk-specific facts (IEEE blue, the cup, December 2026) were mixed in with general rules. Facts that change over time make a skill go stale. | Low | General rules stay in `SKILL.md`. Talk 1 specifics appear only as labelled examples in the stage 2 reference. |
| 14 | Maintainability | There was no validation step. | Low | The README names `skills-ref validate`. A link and frontmatter check was run for this review (below). |

## Checks run for this review

- Frontmatter:
  - `name` matches the folder;
  - the characters and length are valid;
  - `description` is under 1,024 characters;
  - only upload-safe fields are used.
- `SKILL.md` is under 500 lines, and every reference is linked directly from it.
- Every relative Markdown link inside `.agents/skills/` resolves.
- Not run:
  - `skills-ref validate`, because it isn't installed here;
  - the evals, which need fresh sessions in each agent.

## Still open

- Run `evals/EVALS.md` in at least Claude and one other agent, and log the results.
- Decide whether the speaker's general working style (grill-me rounds, feedback log, one branch) should become its own skill for non-keynote work too. For now it lives inside this skill.

## Sources

- Agent Skills specification: https://agentskills.io/specification
- Anthropic, skill authoring best practices: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- Claude Code skills: https://code.claude.com/docs/en/skills
- OpenAI Codex and ChatGPT, build skills: https://learn.chatgpt.com/docs/build-skills (redirected from developers.openai.com/codex/skills)
- Gemini CLI skills, creating skills and best practices: https://geminicli.com/docs/cli/skills/, https://geminicli.com/docs/cli/creating-skills/, https://geminicli.com/docs/cli/skills-best-practices/
