# Review: does this deck fit this keynote?

Date: 10 December 2026. State reviewed: commit `dd36d11` on `main`.

The question here is not whether the deck looks good. It is whether it works for **this** talk: a 20-minute keynote at GSIRE 2.0 / AKRASC 4.0 (IEEE RAS Kerala Chapter), given by one speaker with a clicker, to engineering students and researchers in a hall with a projector. Its argument is that "thinking" means functional prediction, that world models are promising but unproven, and that physical intelligence is a systems and hardware problem.

## Verdict

Mostly yes. The argument is carried by what is on screen, not only by the speech. The cup thread holds the talk together, and the evidence slides (10, 11) are honest about what is and is not known. The restyle suits a technical audience.

The main risks are no longer visual. They are **operational**: live web media, mouse-only controls and dense slides inside a fixed 20:00. These need fixing or rehearsing before the event.

## What fits well

- **The cup as the through-line** (slides 1, 3, 4, 7, 12, 14, 17). An everyday object makes "physical intelligence" concrete for a mixed audience. The same accent colour every time makes it easy to follow.
- **Slide 10 now shows real evidence.** The RoboWM-Bench panels show a generated video that looks right next to an execution that fails. That is the talk's key line, shown rather than asserted, and the strongest slide in the deck.
- **Slide 11 is honest.** Plain counts (160, 11, 4) with the source, and no overclaiming. This suits an IEEE audience, who will notice hype.
- **The engineering bridge (13 to 16)** speaks to the mechanical and electronics students the conference serves. The appendix turns the talk into projects they can start.
- **Vendor claims are labelled** (slide 9) and conceptual figures are marked conceptual.
- **The photos earn their place.** They are used only where a real object makes the point: a real humanoid, real bodies for real jobs, a real tendon hand, a real conformal gripper, real benchmark frames.

## Problems, most important first

1. **Fixed (11 Dec):** slide 9 clips and the slide 16 stall are now build steps, V opens any slide's clip, and next/previous close an open clip. *Original finding:* **The clicker cannot press Play.** Every video, the slide 7 focus, the slide 13 stiffness toggle and the slide 16 stall need a mouse. A presenter remote only sends next and previous (PageDown/PageUp, arrows). Behind a lectern, the speaker will either reach for the laptop or skip the media.
   *Fix:* make each slide's media and demos a build step, or add keys (for example `V` to open the current slide's clip). Then a clicker drives the whole talk.
2. **Partly fixed (11 Dec):** Cosmos 3 and RoboWM-Bench now play the publishers' video files directly (no page, no scrolling, muted autoplay). Testing on the venue network is still to do. *Original finding:* **Live web pages are fragile at a venue.** The viewer works, but:
   - the venue network may be slow or captive;
   - YouTube can show a "sign in to confirm you're not a bot" page (seen during testing);
   - cookie banners can appear;
   - the Cosmos 3 link opens NVIDIA's whole page, not a clip, so the speaker must scroll to find the demo inside a 12-second budget.

   *Fix:* point the viewer straight at the clip. For Cosmos 3, the asset notes list NVIDIA's own video file URLs, which can be opened directly. Test on the venue network, and decide beforehand which clip is dropped if the network fails. The drawn stand-ins on each slide make that safe.
3. **Some slides carry more text than their time allows.** Slides 13, 15 and 16 each have a statement, a diagram and a labelled chain or list, at 60 seconds per slide. The audience will read instead of listening.
   *Fix:* in rehearsal, cut each to one statement plus the diagram, and move the rest to the speaker notes.
4. **The 3D scene on slide 7 helps, but costs time and adds risk.**
   - **Helps:** a fan of predicted paths makes "a prediction is a distribution, not one answer" visible. A flat drawing shows this less well.
   - **Costs:**
     - the slide has 70 seconds;
     - orbiting and clicking can easily eat 20 of them;
     - the venue laptop's graphics are unknown;
     - thin grey dashes may wash out on a weak projector;
     - while the scene rotates, the labels sometimes overlap the fans.

   *Fix:*
   - rehearse it on the actual laptop and projector;
   - consider stopping the rotation once the fans have drawn;
   - keep a key to switch to the 2D drawing (the drawing already exists for print).
5. **Fixed (11 Dec):** slides 1 and 2 now use a May 2024 Tesla Optimus photo (public domain). *Original finding:* **The title photo is a 2013 research Atlas.** It is labelled 2013, but the audience may take it as the current state of humanoids. That would undercut the frontier tone of slides 8 and 9. It works as "a human-shaped body", but the speaker should say what it is, or replace it with a current, licensed humanoid photo.
6. **Faint text will not read from the back.** On the projector, the light grey footers (citations and photo credits) and small captions will be unreadable from the back rows. That is acceptable for credits, as long as nothing the audience needs is set that small. One sentence on slide 10 is (the caption explaining the strips). Say it aloud.
7. **There is no real cup and no speaker artefact yet.** The cup is always drawn. One photo of a real cup in a real gripper, ideally from the speaker's own lab, would tie the metaphor to real work. It would also make the deck look less produced. This needs the speaker.
8. **The closing has no name yet.** The final slide is held during questions, but `SPEAKER` is empty.
9. **Licence follow-up.** The RoboWM-Bench crops rely on the project page's CC BY-SA 4.0 footer. Share-alike means the cropped files carry the same licence; that is fine here. Still, a one-line email to the authors before the event would remove any doubt.

## Is it "impressive" in the right way?

The deck now impresses through clarity and evidence rather than effects. The memorable moments are:
- the cup callouts (slide 3);
- the prediction fans (slide 7);
- the real failure frames (slide 10);
- the stall demo (slide 16);
- the held final line.

That balance suits an IEEE keynote. More 3D or animation would work against the talk's own message, that looking convincing is not the same as working. Add more effects only if they make an argument, as the fans do.

## Before the event

- [x] Make media and demos work from the clicker (problem 1).
- [x] Point Cosmos 3 and RoboWM-Bench at their clips.
- [ ] Set and verify in/out points; test on the venue network (problem 2).
- [ ] Rehearse to time; cut slides 13, 15 and 16 to one statement plus diagram (problem 3).
- [ ] Test slide 7 on the venue laptop and projector; decide whether it rotates (problem 4).
- [x] Decide on the title photo (problem 5).
- [ ] Add the speaker's name (problem 8); a real cup photo if possible (problem 7).

## Flow (added 11 Dec)

The speaker felt the talk lacked flow. Three through-lines now hold it together:
- **The question:** an end-of-act card answers the title question on slides 5, 11 and 16.
- **The human thinking pattern:** perceive, predict, act, check. Each act card shows which part of the pattern that act covered.
- **The cup:** it now appears on every engineering slide.

Details and the slide 2 decision are in `USER_FEEDBACK.md`.
