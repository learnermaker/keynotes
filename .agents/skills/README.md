# Skills

This folder holds reusable skills in the open **Agent Skills** format (`SKILL.md` with `name` and `description` frontmatter). Claude Code, ChatGPT and Codex, and Gemini CLI (now Antigravity CLI) all read this format. The folder is `.agents/skills/` because that is where Codex and Gemini look for skills in a repository.

| Skill | What it does |
|---|---|
| [developing-keynotes](developing-keynotes/SKILL.md) | Takes an evidence-led technical keynote from the invitation to a deployed interactive deck. It has two stages (content package, then deck), the speaker's working agreement, handoff templates for other agents, review checklists and image prompts. It was learned from the first keynote in this repo. |

Inside the skill:

```
developing-keynotes/
├── SKILL.md                      entry point: working agreement, stage router, checklists
├── references/
│   ├── stage-1-content-package.md   invitation → frozen content package (from the ChatGPT draft)
│   ├── stage-2-deck.md              build → review → refine → ship (from the Claude work)
│   ├── build-brief.md               handoff prompt for a coding agent
│   ├── asset-brief.md               prompt for a media-collection agent
│   ├── design-and-review.md         AI-look audit, fit review, flow devices, log format
│   └── image-prompts.md             generated title and opener images, and processing
└── evals/EVALS.md                scenarios to rerun after edits (not loaded at runtime)
```

The worked example is [keynotes/do-robots-need-to-think-like-humans](../../keynotes/do-robots-need-to-think-like-humans/). Its `presentation/review/USER_FEEDBACK.md` records every decision.

## Setting it up in each agent

Agents check these locations as of December 2026. Recheck their docs if a skill stops loading.

| Agent | How it finds the skill | What to do |
|---|---|---|
| **Codex (CLI or IDE) and the ChatGPT desktop app** | `.agents/skills/` in the repo (and in parent folders up to the repo root), or `~/.agents/skills/` | Nothing, when working in this repo. Mention it with `$` or `/skills` in Codex, or `@` in ChatGPT; it also triggers on its own. |
| **Gemini CLI / Antigravity CLI** | Workspace `.agents/skills/` (alias of `.gemini/skills/`) or `~/.agents/skills/` | Nothing in this repo. Check with `/skills list`. To use it in other repos, run `gemini skills link .agents/skills/developing-keynotes`. |
| **Claude Code** | `.claude/skills/` (project) or `~/.claude/skills/` (personal); symlinks are followed | Run the one-off link below to make it available in every project. |
| **claude.ai or Claude desktop (chat)** | Uploaded skills | Zip the `developing-keynotes` folder and upload it under Settings → Capabilities → Skills. Its frontmatter uses only upload-safe fields. |
| **ChatGPT on the web** | Skills come through plugins | Otherwise, add `SKILL.md` and `references/*` as Project files and set the instructions to: "Follow SKILL.md." |
| **Kiro, Cursor and others** | Steering or rules files | Point the rules file (for example `.kiro/steering/keynotes.md` or `AGENTS.md`) at `.agents/skills/developing-keynotes/SKILL.md`. |

To make the skill available to Claude Code in every project, run this once in PowerShell from the repo root:

```powershell
New-Item -ItemType Junction -Path "$HOME\.claude\skills\developing-keynotes" -Target "$PWD\.agents\skills\developing-keynotes"
```

## Maintaining it

- **Keep the skill self-contained.** Everything it needs lives inside `developing-keynotes/`. An upload or install copies only that folder, so never link to files outside it.
- **One home per rule.** The speaker's preferences live only in the working agreement in `SKILL.md`; the references point to it.
- **Spec limits.**
  - `name` must match the folder name: lowercase letters and hyphens, at most 64 characters.
  - `description` is at most 1,024 characters, in the third person, and says both what the skill does and when to use it.
  - Use only the standard fields: `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`. Some uploaders reject any others.
  - Keep `SKILL.md` under 500 lines, link every reference directly from it, and give reference files over 100 lines a table of contents.
- **Validate after edits.** Run `skills-ref validate .agents/skills/developing-keynotes` (from github.com/agentskills/agentskills), then rerun `evals/EVALS.md`.
- **Learn from each talk.** After a talk, move lessons that will come up again from its `USER_FEEDBACK.md` into the skill: new preferences go in the working agreement, and gotchas go in the stage references. Record the review in [REVIEW.md](REVIEW.md).
