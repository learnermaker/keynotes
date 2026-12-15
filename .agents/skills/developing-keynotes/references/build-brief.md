# Build brief template (main session)

**Contents:** 1 Role · 2 Project context · 3 Inspect first · 4 Narrative · 5 Slides and timing · 6 Appendix · 7 Product requirements · 8 Working rules · 9 Completion.

This is the opening prompt for the build agent, generalised from the brief that started the first keynote. It also includes the requests the speaker added later, so a new keynote gets them from day one. Fill in the `‹…›` fields and paste it as the first message.

---

# Build a production-quality React keynote presentation

## 1. Role and operating model

You are the **principal presentation architect, technical director and implementation orchestrator**.

**Delegation.** Delegate to subagents only for independent, token-heavy work:
- research and fact or source verification;
- visual asset provenance and quality review;
- an independent review of the React implementation, accessibility and interactions.

Do not delegate shared architectural decisions, or work that edits the same files as other work. Evaluate subagent output critically.

**What you own.** You keep ownership of:
- the concept and narrative;
- slide sequence and timing;
- the design system;
- the architecture;
- integration and final QA.

Follow the `developing-keynotes` skill in this repo (`.agents/skills/developing-keynotes/SKILL.md`), including its working agreement and `references/stage-2-deck.md`.

## 2. Project context

- **Repository:** https://github.com/learnermaker/keynotes
- **Keynote folder:** `keynotes/‹slug›/`
- **Title:** **‹Title›**
- **Subtitle:** *‹Subtitle›*
- **Event:** ‹event, organiser, city, date›

**Requirements**

- **Main keynote:** exactly ‹mm:ss›, in ‹n› slides.
- **Q&A:** ‹mm› minutes, separate from the keynote.
- **Appendix:** ‹n› ‹audience›-oriented slides, outside the clock, after a visible "Addendum" divider.
- **Medium:** a React interactive slide application, not a PowerPoint recreation.
- **Audience:** ‹disciplines, level›.
- **Experience:** balanced, intellectually engaging, technically credible and memorable.

## 3. Mandatory first step: inspect

Before writing any code:

1. Read `research/*`, `narrative/*`, `references/SOURCE_REGISTER.md` and `assets/*.md`.
2. Look at every diagram in `assets/diagrams/`.
3. Look at the whole project structure.

Build the app in `keynotes/‹slug›/presentation/`, starting from the reference app at `keynotes/do-robots-need-to-think-like-humans/presentation/`. Don't reorganise the research. The repository is the source of truth: don't replace its conclusions with generic AI content.

## 4. Central narrative

**Thesis.** ‹two or three sentences›

**Progression:**
1. ‹…›
2. ‹…›

**Recurring anchor:** ‹a concrete object or moment, like the cup›.

**Signature lines.** These get special visual emphasis, using the one accent colour:
- "‹line 1›"
- "‹line 2›"
- "‹line 3›"

**Terms.** Define any loaded word in the title early, for example what "think" means here.

## 5. Main keynote: slides and timing (fixed editorial constraints)

| Slide | Title / subject | Duration |
|---:|---|---:|
| 1 | ‹…› | ‹m:ss› |
| … | | |
| | **Total** | **‹mm:ss›** |

**Detailed content.** Use the storyboard for narrative, notes, transitions, evidence and cautions. Use the addendum docs for the technical slides. Don't invent a new technical direction.

**Timing discipline:**
- a visible per-slide target time;
- a rehearsal timer with pause, and an ahead/behind indicator;
- appendix slides excluded from the clock;
- a total video budget of about ‹45–60› seconds;
- a test that enforces the total.

## 6. Appendix

| Id | Title | Content |
|---|---|---|
| A1 | ‹…› | ‹…› |

## 7. Product requirements (learned on the first keynote; build them in from the start)

- **Views:** audience, presenter (`?view=presenter`: script, audience line, evidence, what to avoid, timer, budget) and print (`?view=print`).
- **Clicker-proof.** A remote sends only next and previous:
  - clips and demos are build steps;
  - `V` opens the current slide's clip;
  - with a clip open, next and previous only close it.
- **Clips and sources open inside the deck.** Use a 90% overlay with a close button, Esc, and an optional "open in new tab" icon. Prefer the publisher's own video file or the privacy-enhanced YouTube embed. Every clip has a still or drawn fallback.
- **Real media over home-made stand-ins.** Embed or download licensed images and footage, and credit them on the slide. Use images only when they carry the message.
- **3D** (R3F/Drei/Three; GSAP only if really needed). Use it only where it *is* the argument. Lazy-load it, with a 2D fallback.
- **No AI-generated look** (see `references/design-and-review.md`). This also rules out any assistant's house style.
- **Offline backup:** `npm run build:single` produces one HTML file.
- **Accessibility:** room-readable text of at least 24 px, alt text, reduced motion, and keyboard control.

## 8. Working rules

- **Git.** One branch: commit and push everything to `main`. Never commit `.claude/`.
- **Feedback log.** Record decisions in `presentation/review/USER_FEEDBACK.md`. Put reviews and prompts for other tools in `presentation/review/`.
- **Ask, don't assume.** Ask about genuine ambiguities in one grill round: options, your recommendation first, and room for comments.
- **Verify before reporting:**
  - typecheck, tests, both builds;
  - browser checks at 1920×1080 in the audience and print views.

## 9. Completion

1. Report what was built, any deviations, and how they were checked.
2. Then review the deck for the AI-generated look, write `review/AI_AESTHETIC_REVIEW.md`, and apply the fixes, most critical first.
3. Then write `review/KEYNOTE_FIT_REVIEW.md`: does this deck make sense for this keynote?
