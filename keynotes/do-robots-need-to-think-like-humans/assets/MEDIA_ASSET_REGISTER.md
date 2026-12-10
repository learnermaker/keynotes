# Media Asset Register
## Keynote: Do Robots Need to Think Like Humans to Work in Our World?

**Purpose:** A curated list of visual and video sources, with intended slide use and rights cautions.  
**Status:** Research and selection register. External media is linked, not redistributed. The presenter must verify access, current content, reuse terms and playback on the event laptop before the keynote.

## Asset selection rules

1. Prefer official research project pages, official company channels and official press material for documentary footage.
2. A public YouTube video is not automatically licensed for download, editing, redistribution or embedding in a presentation. Use the platform's normal playback/embed method unless permission or a suitable licence allows more.
3. Keep source attribution visible on evidence slides. Put full URL, title, publisher, publication date and access date in the speaker notes.
4. Never remove watermarks, logos or source marks from evidence footage.
5. Generated images are conceptual illustrations, not documentary evidence. Label them accordingly when there is any risk of confusion.
6. For a live event, keep local offline backups only where the rights permit downloading. Otherwise have a reliable online playback fallback and still-image alternative.
7. Avoid using copyrighted media as a decorative background. Every clip should prove or explain a point.

## Recommended image / visual sources

| ID | Asset / source | URL | Intended slide | Use and caveat |
|---|---|---|---|---|
| IMG-01 | Boston Dynamics Atlas official product and video gallery | https://bostondynamics.com/videos/ | 1, 2, 12 | Documentary robot footage. Company-owned; playback/embedding preferred unless separate reuse permission is obtained. |
| IMG-02 | Boston Dynamics Atlas product page | https://bostondynamics.com/atlas/ | 1, 2 | Official product imagery and video; not an open licence. |
| IMG-03 | RoboWM-Bench teaser, pipeline and qualitative results | https://robowm-bench.github.io/RoboWM-Bench/ | 10 | Research project page contains benchmark teaser, pipeline, qualitative result visuals and execution comparisons. Attribute Jiang et al.; check the paper/project licence before copying images into the deck. |
| IMG-04 | NVIDIA Cosmos 3 research lab page | https://research.nvidia.com/labs/cosmos-lab/cosmos3/ | 9 | Official model examples spanning vision reasoning, image/video/audio generation, robot policy and dynamics. Treat as NVIDIA demonstrations, not independent evaluation. |
| IMG-05 | Google DeepMind Genie 4 page | https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/ | 9 | Official world-simulation demos and recordings. Lab announcement; distinguish simulation from validated robot physics. |
| IMG-06 | BMW Figure 02 Spartanburg media page | https://www.visit-bmwgroup.com/en/test-deployment-of-humanoid-robots-at-bmw-group-plant-spartanburg/ | 12 | Official BMW factory imagery/video from the 2024 test deployment. This is an earlier test phase; do not conflate with later 2025 reported metrics. |
| IMG-07 | BMW Group AEON Leipzig announcement | https://www.bmwgroup.com/en/news/general/2026/humanoid-robot-in-leipzig.html | 12 | Official AEON Leipzig imagery. Separate programme from Figure 02 Spartanburg. |
| IMG-08 | Wikimedia Commons robot arms category | https://commons.wikimedia.org/wiki/Category:Robot_arms | 2, 12 | Candidate open-licence images. Open each file page and verify the exact licence, creator, attribution and any share-alike requirements before use. Category-level access is not a licence. |

## Recommended video clips

**Do not play full videos.** Target 45–60 seconds total across the talk. The clips below are candidate sources; exact in/out points must be selected after previewing the full media.

| ID | Video | URL | Suggested use | Suggested duration | Rights / editorial notes |
|---|---|---|---|---:|---|
| VID-01 | Google DeepMind — “Genie 4: A new generation of world simulation” | https://www.youtube.com/watch?v=sFfPkUJd_Jk | Slide 9: real-time interactive world changes | 12–18 sec | Official Google DeepMind channel, published 27 Oct 2026. Use standard playback/embed; no download/edit without permission. |
| VID-02 | Google for Developers — “Introducing Genie 4” | https://www.youtube.com/watch?v=LOP8ul3KqQI | Slide 9: interview/demo context; chapter at 19:01 discusses Genie 4 and robotics; 45:36 evaluation | 8–12 sec | Official channel. Better source for explanatory context than a long demo. Check clip context and exact timestamps before trimming. |
| VID-03 | Boston Dynamics — “Atlas Goes Hands On” | https://bostondynamics.com/videos/ | Slide 2 or 12: manipulation in an industrial setting | 8–12 sec | Official video gallery. Page lists Atlas autonomously moving engine covers between supplier containers and a mobile sequencing dolly. Verify selected clip and reuse terms. |
| VID-04 | Boston Dynamics — “How does Atlas learn? | Inside the Lab” | https://bostondynamics.com/videos/ | Slide 5 or 8: learning and adaptation context | 8–12 sec | Official company explainer; do not imply its specific method represents all robotics learning. |
| VID-05 | BMW Group — Figure 02 Spartanburg test deployment | https://www.visit-bmwgroup.com/en/test-deployment-of-humanoid-robots-at-bmw-group-plant-spartanburg/ | Slide 12: real production task | 8–12 sec | Official BMW video from the earlier test run; use only with attribution and normal site playback. Do not attach later Figure AI operating metrics to this 2024 video without explaining the chronology. |
| VID-06 | NVIDIA Cosmos 3 official video / demos | https://www.nvidia.com/en-us/ai/cosmos/ | Slide 9: generated worlds and physical-AI workflow | 8–12 sec | Official NVIDIA material; vendor demonstration. Use as an example of the research direction, not proof of independent performance. |
| VID-07 | RoboWM-Bench video presentation / qualitative results | https://robowm-bench.github.io/RoboWM-Bench/ | Slide 10: generated behaviour converted to embodied execution | 10–15 sec | Research project media. The page has a Video Presentation section and execution visualisations. Confirm clip availability and licence before use. |

### Suggested clip budget

- Slide 2: 8–10 sec Atlas or another embodiment example.
- Slide 9: 20–25 sec combined Genie 4 and Cosmos 3.
- Slide 10: 12–15 sec RoboWM-Bench.
- Slide 12: optional 8–10 sec BMW only if the overall total remains below 60 sec.

If any video fails to load, replace it with a still from the same official page plus the original explanatory diagram. Do not waste keynote time troubleshooting.

## Original diagrams — created for this keynote

These SVG files are original explanatory visuals and can be used directly in the presentation after visual QA:

- `diagrams/world-model-loop.svg` — observe / estimate / predict / evaluate / act / observe loop.
- `diagrams/multiple-futures.svg` — candidate actions and possible outcomes.
- `diagrams/embodiment-spectrum.svg` — task-led comparison of robot forms.

They are conceptual diagrams, not reproductions of a paper figure or a vendor architecture.

## Proposed image list for the slide deck

| Slide | Primary visual | Backup |
|---|---|---|
| 1 | Original conceptual humanoid facing an unfamiliar object | Minimal title slide with silhouette |
| 2 | Four embodiment types | Original embodiment spectrum diagram |
| 3 | Cup close-up with progressive callouts | Simple vector cup illustration |
| 4 | Physical-world uncertainty scene | Four challenge icons and short labels |
| 5 | Block with two candidate pushes | Multiple-futures diagram |
| 6 | World-model loop SVG | Simplified six-step horizontal loop |
| 7 | Branching futures SVG | Three-panel static illustration |
| 8 | VLA / WM / WAM capability map | Three-column text diagram |
| 9 | Genie 4 and Cosmos 3 official demos | Two labelled stills from official pages |
| 10 | RoboWM-Bench pipeline / execution comparison | Original “plausible vs executable” contrast |
| 11 | Jena benchmark-count funnel | Three large numbers: 160 / 11 / 4 |
| 12 | Four physical-intelligence challenges + one deployment example | Embodiment spectrum |
| 13 | Return to cup; successful physical interaction | Clean original closing illustration |

### Engineering extension slides — original visuals

The four mechanical/electronics insertions should use original vector diagrams rather than copied paper figures:

- `diagrams/mechanical-body-intelligence.svg` — actuator → transmission → compliance → contact; Slide 13.
- `diagrams/embodiment-spectrum.svg` and `diagrams/multiple-futures.svg` — support the contact/embodiment story; Slide 14.
- `diagrams/sensor-fusion-robot.svg` — sensor modalities feeding a time-aligned state estimate; Slide 15.
- `diagrams/two-time-scale-control.svg` — high-level AI, real-time control, actuators and independent safety; Slide 16.

Research image candidates for further inspection (do not copy without checking figure-level reuse terms):
- Robotic-hand mechanical design review: https://www.mdpi.com/2218-6581/15/8/146
- Tactile robotic hands review: https://link.springer.com/article/10.1007/s44245-026-00275-y
- Sensor-fusion/VLA review: https://www.mdpi.com/1424-8220/26/11/3541
- Event-camera fusion review: https://iopscience.iop.org/article/10.1088/2634-4386/ae7f47

For the student addendum, prefer original project schematics and photographs of student-built prototypes (with consent) over generic stock robotics imagery.

## Attribution and permissions checklist

Before final deck export:

- [ ] Confirm the exact source page and title for every image.
- [ ] Confirm the exact licence or written permission for every copied image.
- [ ] Confirm whether each video may be embedded, played publicly, downloaded or edited.
- [ ] Add attribution to the slide or speaker notes as required.
- [ ] Record creator, publisher, licence, source URL, date accessed and any modifications.
- [ ] Label synthetic/AI-generated visuals as “conceptual illustration” when appropriate.
- [ ] Confirm no third-party image is being represented as an actual robot deployment.
- [ ] Test all links and video playback on the actual event laptop and network.
- [ ] Keep a still-image fallback for every video.
- [ ] Re-check time-sensitive pages and demos immediately before 12 December 2026.

## Attribution template

For each copied or adapted visual, record:

- **Asset ID:**
- **Slide:**
- **Title / description:**
- **Creator / publisher:**
- **Source URL:**
- **Licence / permission:**
- **Required attribution text:**
- **Modifications made:**
- **Date accessed:**
- **Local filename (if permitted):**
