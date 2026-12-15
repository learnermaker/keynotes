# Design, reviews and the feedback log

## A. The AI-generated look: audit checklist

The speaker said: "One thing I definitely do not want is that this presentation has any of the most common traits of an AI-generated presentation." Audit every slide against the list below. Count the evidence in `src/slides/`, rank by how recognisable each trait is, and write the result to `review/AI_AESTHETIC_REVIEW.md` with the columns: trait | evidence | severity.

| Trait | What to look for | Fix |
|---|---|---|
| Dark theme, neon, glow | Near-black background, cyan or amber accents, radial glows, masked grids, blur | Light paper and dark ink: it projects well in lit halls |
| Stock AI font pairing | Space Grotesk with mono labels, uppercase letter-spaced labels, "01 of 17" | One plain family for headlines, a plain sans for body text, mono only for real data |
| Assistant house style | Cream paper, terracotta accent and serif headlines (reads as Claude) | Pick a palette from the audience or event (for example IEEE blue) |
| Boxes everywhere | Rounded gradient cards, coloured edge stripes, equal-weight 2×2 or 3-up grids | Space, alignment, hairline rules; make one item more important |
| A colour per item | Five accents on one slide; colour codes nobody can learn in 20 minutes | One accent, used only for the recurring object and the signature lines; greys elsewhere |
| Unicode icons | ✓ ✕ ▶ ↗ ●, typed arrows | Drawn marks at the diagram's line weight |
| Generated copy rhythm | Em dashes, " · " lists, "X + Y" joins, "Not X — it's Y" | Plain sentences; cut on-slide words by about 40% |
| One template ×17 | Label, Title-Case headline, body, footer on every slide; summary lines that repeat the speech | Headlines are claims in sentence case; mix 4–5 slide types (full-bleed image, single sentence, diagram alone, evidence, quiet divider) |
| Decorative motion | Every build drifts up 16 px; pulsing or flowing lines | Short plain fades; motion only where it *is* the argument |
| Sterile vector figures | Robots made of rounded rectangles, glowing visors, the key object as an icon | Real photos with drawn annotations; a drawing language where solid = real, dashed = predicted, hatched = unknown |
| Keynote clichés | Hero stat numbers, "Thank you / QUESTIONS", pill badges | A plain, well-set figure with its citation; the close holds the final line with the speaker's name |

**Keep:** the argument, the source discipline, honest caveats, and the interactions that are part of the argument.

## B. Fit review (`review/KEYNOTE_FIT_REVIEW.md`)

The question is: does this deck make sense for *this* talk, audience, room and time? Rank the problems, most important first, and give each a concrete fix. Mark each one "**Fixed (date)**" or "**Partly fixed**" as work lands. Check these points:

1. Can a clicker drive everything: clips, demos, builds?
2. Will the clips survive the venue network (captive portals, YouTube bot checks, cookie banners)? Is there a fallback, and has it been decided which clip gets dropped?
3. Is text density right for the seconds each slide has?
4. Does the 3D or interactive piece pay for its time and risk on unknown hardware?
5. Are photos current and honestly labelled (a 2013 robot shown as today's state of the art)?
6. Can the back row read it? Is anything the audience needs set in faint footer type?
7. Is there something real of the speaker's own (a lab photo or artefact)?
8. Is the speaker's name on the closing slide, which stays up during Q&A?
9. Are licence follow-ups (for example share-alike research figures) clear?
10. Is it "impressive" in the right way, for engineers rather than marketing?
11. Flow: does each act answer the title question? Is there a recurring object and pattern? Are there bridges between slides?

End with a "Before the event" checklist:

- clip in and out points;
- venue network test;
- rehearsal to time;
- 3D test on the venue laptop and projector;
- speaker name;
- real photo;
- offline single-file copy.

## C. Flow devices that worked

- **Recurring object.** One concrete object (the cup) appears in the hook, through the middle, and on every technical slide as a short corner note: "the empty-cup jerk is this fast loop…".
- **Named thinking pattern.** Perceive → Predict → Act → Check, shown as a small strip with the current stage in focus.
- **Act checkpoint cards.** Each act ends with "So, do robots need to …?" and a one-line answer. The answer evolves across the talk.
- **Bridge lines.** The end of one slide asks the question the next slide answers.
- **Callback ending.** The last build returns to the opening moment, then gives the final line.

## D. Grill-round format (the agent-neutral version is in the working agreement in ../SKILL.md)

- In Claude, use `AskUserQuestion`. Ask 1–4 questions per round, at most two rounds per topic.
- Give each question a short `header` (12 characters at most) and 2–4 options. Put your recommendation first, labelled "(Recommended)". Each option's description gives its trade-off in one line.
- For wording, give each option a `preview` with the exact on-slide text.
- Use `multiSelect` only for choices that aren't exclusive.
- Before asking, say in one or two lines what you found, so each question stands on its own.

## E. Feedback log format (`review/USER_FEEDBACK.md`)

```markdown
## YYYY-MM-DD: <topic>

- *Speaker:* <their point, in a few words>.
- *Options:* A (recommended) …, B …, C …
- *Chosen:* <answer> (+ the speaker's comment, verbatim if short).
- *Applied:* <what changed, where>.
```

Read the whole log before starting new work on a keynote. Decisions in it stand until the speaker changes them.
