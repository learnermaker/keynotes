# Keynote skills

This folder holds reusable, agent-neutral instructions for making evidence-led, interactive keynotes. They work with Claude, ChatGPT, Gemini, Kiro or any other agent that can read Markdown. They were built from the first keynote in this repo, which was made with ChatGPT (upstream) and then Claude and Kiro (the deck).

## The pipeline

```
WORKING_AGREEMENT.md  ← how the speaker works; every skill defers to it
        │
        ▼
1. evidence-led-keynote-architect   assignment → topic → thesis → research →
   (content package, "frozen")      narrative → storyboard → asset register →
                                    technical extensions → timing + Q&A → freeze
        │  handoff: build-brief.md + asset-brief.md
        ▼
2. keynote-builder                  React deck (copy the reference app) →
   (deck, reviewed and shipped)     AI-look review → media → fit review →
                                    flow grill → reframe → images → theme →
                                    claims pass → deploy + venue checklist
```

| File | What it's for |
|---|---|
| [WORKING_AGREEMENT.md](WORKING_AGREEMENT.md) | The speaker's standing preferences: grill-me rounds, feedback log, integrity, visuals, one branch, verification. **Read it first, in every agent.** |
| [evidence-led-keynote-architect/SKILL.md](evidence-led-keynote-architect/SKILL.md) | Stage 1: from the speaking invitation to a frozen content package. |
| [keynote-builder/SKILL.md](keynote-builder/SKILL.md) | Stage 2: build, review, refine and ship the interactive deck. |
| [keynote-builder/references/build-brief.md](keynote-builder/references/build-brief.md) | A fill-in prompt that hands the content package to a coding agent. |
| [keynote-builder/references/asset-brief.md](keynote-builder/references/asset-brief.md) | A fill-in prompt for a separate media-collection agent. |
| [keynote-builder/references/design-and-review.md](keynote-builder/references/design-and-review.md) | The AI-look audit, the fit review, flow devices, and grill and log formats. |
| [keynote-builder/references/image-prompts.md](keynote-builder/references/image-prompts.md) | Prompts for generated title or opener images, and how to process them. |

The worked example is [keynotes/do-robots-need-to-think-like-humans](../keynotes/do-robots-need-to-think-like-humans/). Its `presentation/review/USER_FEEDBACK.md` shows every decision the speaker made, and why.

## Using the skills in each agent

**Claude Code (CLI, desktop or web).** Skills are discovered in `.claude/skills/` or `~/.claude/skills/`. Link this folder once (PowerShell, from the repo root):

```powershell
New-Item -ItemType Junction -Path "$HOME\.claude\skills\keynote-builder" -Target "$PWD\skills\keynote-builder"
```

```powershell
New-Item -ItemType Junction -Path "$HOME\.claude\skills\evidence-led-keynote-architect" -Target "$PWD\skills\evidence-led-keynote-architect"
```

Or start with: "Read skills/WORKING_AGREEMENT.md and follow skills/<skill>/SKILL.md."

**ChatGPT.** In a Project (or a custom GPT), upload `WORKING_AGREEMENT.md` and the skill you need as project files. Set the project instructions to:

> Follow WORKING_AGREEMENT.md in every reply, then the uploaded SKILL.md for the current stage.

For stage 2, also upload the `references/` files.

**Gemini.** Create a Gem and paste `WORKING_AGREEMENT.md` and the stage's `SKILL.md` into its instructions, or attach them as files in the chat. In Gemini Code Assist or the Gemini CLI, add this to `GEMINI.md` at the repo root:

> Read skills/WORKING_AGREEMENT.md, then the relevant skills/*/SKILL.md.

**Kiro, Cursor, Copilot and other coding agents.** Point their steering or rules file (for example `.kiro/steering/`, `.cursor/rules`, `AGENTS.md`) at `skills/WORKING_AGREEMENT.md` and `skills/keynote-builder/SKILL.md`. For a scoped job, give them a filled-in prompt from `references/` instead.

**Any plain chat.** Paste `WORKING_AGREEMENT.md`, then the skill. The YAML header at the top of each skill is harmless for agents that don't use it.

## Keeping it robust

- **One home per rule.** The speaker's preferences live only in `WORKING_AGREEMENT.md`; the skills link to it instead of repeating it. Change a preference there, once.
- **Tools named with a fallback.** A skill may name an agent's tool (for example Claude's `AskUserQuestion`), but always next to a plain-text alternative.
- **Learn per keynote.** After each talk, move lessons that will repeat from that talk's `USER_FEEDBACK.md` into the right skill (gotchas, devices that worked). Add new standing preferences to the working agreement.
- **Templates, not copies.** The briefs use `‹placeholders›`. Fill them in per talk; don't edit the templates for one talk.
