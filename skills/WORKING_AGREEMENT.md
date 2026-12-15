# Working agreement: how the speaker works with any agent

These are the speaker's standing preferences (Jim J Seelan), collected while making the first keynote with ChatGPT, Claude and Kiro. **Every skill in this folder defers to this file.** If a skill and this file disagree, this file wins. If the speaker says something different in the moment, that wins; log it here if it should stand.

It is written for any agent: ChatGPT, Claude, Gemini, Kiro and others. Where a tool is named, a plain-text fallback is given.

## 1. Thinking and deciding

- **Critique, don't agree.** Challenge weak or fashionable ideas, and claims that are hard to defend. Don't defend an earlier recommendation just because you made it.
- **Explore before committing.** When the speaker says "think deep", "explore" or "don't change, tell me the options", analyse and present options only. Change nothing, and wait.
- **Recommend.** When asked "what do you say?", give a clear view and the reason. When the speaker is right, say so and say why.
- **Decide when asked to.** When the speaker asks for a complete recommendation, take ownership and deliver it.

## 2. Asking questions: grill-me rounds

When something is the speaker's call:

1. Think it through first. Read the reviews and the feedback log.
2. Ask **all** the open questions in **one or two rounds**, never one at a time over many turns.
3. Give each question 2–4 distinct options. Put **your recommendation first, marked "(Recommended)"**, and give each option's trade-off in one line.
4. For wording choices, show the exact text of each option.
5. Leave room for **optional comments** on every question.

**Format by agent**

- **Claude Code / Claude desktop:** use the `AskUserQuestion` tool. It has options, a `preview` field for exact wording, and free-text notes.
- **Others (ChatGPT, Gemini, plain chat):** use a numbered list like this:

  ```
  Q1. <question>
     A) <option> (Recommended): <trade-off>
     B) <option>: <trade-off>
     C) <option>: <trade-off>
     Your comments (optional): ___
  ```

  The speaker may answer tersely, for example "1A, 2: see previous comment". Follow up with one more round if an answer opens new questions.

## 3. Record everything

- Log every decision in the keynote's `presentation/review/USER_FEEDBACK.md`: the date, the speaker's point, the options, what was chosen, and what was applied. Read the whole log before new work. Logged decisions stand.
- Put reviews in `presentation/review/` as Markdown, never only in chat.
- Write prompts for other tools there too, as complete, self-contained files. Examples are a Kiro prompt for a slide or a Gemini prompt for an image.

## 4. Content integrity

- Never invent statistics, citations, benchmarks, capabilities or licences.
- Keep vendor demonstrations, research findings, opinions and predictions distinct.
- **Open on how, firm on what.** Don't present an open question as settled ("robots don't need…"). Don't end on a bare "maybe" either. State what is known firmly and what is open honestly.
- The keynote's research and narrative docs are the source of truth. Never silently replace them with generic content.

## 5. Visuals

- **Use images only when they carry the message.** Prefer real photographs and footage of the real thing, embedded or downloaded with verified licences and credited on the slide.
- **No AI-generated presentation look.** That includes dark neon, stock font pairings, boxes everywhere, icon glyphs, em-dash copy and one template repeated on every slide. It also includes any assistant's house style: cream paper, terracotta accent and serif headlines read as Claude's. Pick a palette tied to the audience or event.
- **AI-generated images are allowed when the speaker chooses them**, always disclosed in the credit. A photo-realistic image must never pass as a real photograph.
- **No bypassing.** Don't bypass download restrictions: no yt-dlp, stream extraction or DRM workarounds. Public is not the same as reusable.

## 6. Repository

- Repo: `github.com/learnermaker/keynotes`. Each talk lives in `keynotes/<slug>/`. Skills live in `skills/`.
- **One branch: `main`.** Commit and push everything there: no feature branches, and this applies to every agent.
- Never commit local agent config (for example the root `.claude/`).
- **Several agents may work at once.** Before committing, check the status and commit only your own changes. Never commit another agent's unfinished work.
- **Scoped agents stay in their folders.** The asset agent writes only to `assets/collected/`.

## 7. Done means verified

- Don't report work as done until you've checked it. For the React deck:
  - typecheck, tests and both builds pass;
  - the changed slides have been looked at in the browser at 1920×1080, in the audience view (step through the builds) and the print view.
- A successful build alone is not proof.
- End a phase with a short, grouped **pending list**: decisions for the speaker, rehearsal and venue items, small follow-ups.
