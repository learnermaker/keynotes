# Slide-by-Slide Storyboard
## Do Robots Need to Think Like Humans to Work in Our World?
**Subtitle:** Beyond Humanoid Robotics: World Models, Physical Intelligence and the Future of Autonomous Systems  
**Format:** 20-minute keynote; 10-minute Q&A follows separately  
**Audience:** Robotics / automation / engineering community; balanced conceptual and technical depth  
**Target:** 13 slides; 20:00 total

---

## Editorial design rules

- One claim per slide. The slide is a visual stage, not a transcript.
- Use short phrases, large typography, and visuals readable from the back of a lecture hall.
- Keep the talk robotics-first. AI concepts explain physical capability; they do not replace robotics engineering.
- Use one recurring object—the cup—to make abstract concepts concrete.
- Distinguish a research result, a vendor announcement, a pilot deployment, and an established capability.
- Keep all demo footage short. Total moving footage should be about 45–60 seconds.
- Use the original diagrams in `../assets/diagrams/` where indicated. Do not use AI-generated visuals as evidence.
- The word “think” means functional prediction and adaptation, not consciousness or a claim that robots must reproduce human cognition.

## Run of show

| Slide | Time | Duration | Purpose |
|---|---:|---:|---|
| 1 | 0:00–0:50 | 0:50 | Provocative title and question |
| 2 | 0:50–2:10 | 1:20 | Separate humanoid form from intelligence |
| 3 | 2:10–3:40 | 1:30 | Introduce the cup: recognition is not manipulation |
| 4 | 3:40–5:00 | 1:20 | Explain why the physical world is difficult |
| 5 | 5:00–6:15 | 1:15 | Define what “thinking” means in this talk |
| 6 | 6:15–7:50 | 1:35 | Explain world models |
| 7 | 7:50–9:20 | 1:30 | Show action-conditioned multiple futures |
| 8 | 9:20–10:45 | 1:25 | Position VLA, world models, WAM |
| 9 | 10:45–12:15 | 1:30 | Show frontier examples: Cosmos 3 and Genie 4 |
| 10 | 12:15–14:00 | 1:45 | Reality check: plausible video vs executable action |
| 11 | 14:00–15:40 | 1:40 | Evaluation gap: what is not yet proven |
| 12 | 15:40–17:40 | 2:00 | Physical intelligence challenges and form follows task |
| 13 | 17:40–20:00 | 2:20 | Engineering opportunity and memorable close |
| **Total** | **0:00–20:00** | **20:00** | |

---

## Slide 1 — Do robots need to think like humans?
**Time:** 0:00–0:50

**On-slide text**
- Do Robots Need to Think Like Humans to Work in Our World?
- *Beyond Humanoid Robotics: World Models, Physical Intelligence and the Future of Autonomous Systems*

**Visual**
A dramatic, uncluttered full-bleed image: a humanoid robot facing an ordinary unfamiliar object on a workbench. The object should be visually prominent. Avoid a generic robot collage or science-fiction city.

**Speaker narrative**
Open without introduction or biography:
“Imagine a robot that looks exactly like a human. Two arms, two legs, cameras for eyes, sophisticated AI. Now put an unfamiliar object in front of it. Ask it to pick it up, understand how it behaves, and adapt when something unexpected happens. Does looking human make it intelligent? And does a robot need to think like us to work in our world?”

Pause, then reveal the title.

**Audience moment**
Let the question sit for two seconds. Do not ask for a show of hands yet.

**Transition**
“To answer that, we need to separate the body of a robot from the intelligence of a robot.”

**Evidence / attribution**
Conceptual visual only. If sourced from a stock or manufacturer image, record exact rights and attribution. Better: original commissioned/AI-generated conceptual illustration, explicitly not documentary evidence.

**Avoid**
Do not imply that humanoid robots are unintelligent or that human form has no practical value.

---

## Slide 2 — A human-shaped body is a design choice
**Time:** 0:50–2:10

**On-slide text**
- **Form ≠ intelligence**
- **Human-like body ≠ human-like understanding**
- **Capability is task- and environment-dependent**

**Visual**
A clean visual comparison of four embodiments: humanoid, fixed industrial arm, wheeled mobile manipulator, specialised mobile robot. Keep scale and photographic style consistent.

**Speaker narrative**
“We are fascinated by humanoids because our world is built around human dimensions: doors, stairs, tools, shelves, workstations. A human-like body may be useful in those spaces. But a body is an engineering choice. A robot arm may be better at welding. A wheeled manipulator may be better at moving through a factory. A specialised machine may be safer, cheaper and more reliable.”

Make the distinction explicit: embodiment, cognition and task competence are separate variables.

**Audience moment**
Ask: “If the task is welding the same seam ten thousand times, would you choose a humanoid?”

**Transition**
“The more interesting question is not what shape the robot has. It is what the robot must know before it acts.”

**Evidence / attribution**
Use manufacturer media for each embodiment only after rights review. An original comparison diagram is preferable.

**Avoid**
Do not turn this into a humanoid-versus-non-humanoid debate. The point is fit-for-purpose design.

---

## Slide 3 — The cup is not a simple task
**Time:** 2:10–3:40

**On-slide text**
- **Recognising a cup is not knowing how to pick it up.**

**Visual**
One large photograph of a cup, then reveal small callouts one by one: pose, material, fill level, centre of mass, grip, friction, contact force, slip.

**Speaker narrative**
“Suppose I ask a robot to pick up this cup. Recognition is the easy part. Is it full or empty? Is it ceramic or paper? Is the handle strong? Is the surface wet? Where is its centre of mass? How much force is enough? What if it starts slipping?”

Keep it conversational. Let the audience discover the hidden complexity. A robot may need visual, depth, proprioceptive, force or tactile information; no single sensor reveals everything.

**Audience moment**
Ask: “What is the first thing that could go wrong?” Take one or two quick responses, then continue.

**Transition**
“This is why the physical world is harder than a clean digital prompt.”

**Evidence / attribution**
Use an original cup photograph or a properly licensed still-life image. The labels are explanatory, not measured values.

**Avoid**
Do not imply every cup-picking task needs a foundation model. Conventional perception, grasp planning and control remain effective in many constrained settings.

---

## Slide 4 — The physical world does not hold still
**Time:** 3:40–5:00

**On-slide text**
- Partial observations
- Hidden properties
- Contact and friction
- Unpredictable change
- Errors that compound

**Visual**
A single scene with subtle overlays: occlusion, object motion, uncertain weight, changing contact, a human entering the workspace. Avoid a dense bullet slide.

**Speaker narrative**
“In a structured workcell, the robot may know where the object is, where it should go, and what trajectory to follow. In a less structured environment, the object may move, deform, be occluded, or behave differently than expected. The robot sees only part of the state. Its action changes the world, and the next observation is different because it acted.”

Clarify that traditional automation remains highly capable; the challenge is expanding reliable operation into less structured conditions.

**Transition**
“So what do we mean when we say a robot needs to ‘think’?”

**Evidence / attribution**
Original diagram or composite conceptual illustration. No external performance claim.

**Avoid**
Do not frame structured automation as obsolete.

---

## Slide 5 — “Thinking” means anticipating consequences
**Time:** 5:00–6:15

**On-slide text**
- Not consciousness.
- Not a human mind.
- **Useful prediction before action.**

**Visual**
Three simple frames: robot observes a block; considers two pushes; selects the safer one. Keep the visual almost diagrammatic.

**Speaker narrative**
“When I use the word ‘think’ today, I am not talking about consciousness or copying the human brain. I mean something much more practical: can a machine build a useful representation of its surroundings, anticipate what might happen if it acts, and adjust when reality differs from its expectation?”

Use the block-push example. A system that can evaluate consequences has more than object recognition; it has action-relevant prediction.

**Transition**
“This brings us to one of the most interesting ideas in robotics today: the world model.”

**Evidence / attribution**
Conceptual example; label as illustration if rendered photorealistically.

**Avoid**
Do not say human cognition is literally an explicit physics simulator.

---

## Slide 6 — A world model: an internal model of what may happen
**Time:** 6:15–7:50

**On-slide text**
- Observe → Estimate → Predict → Evaluate → Act → Observe again

**Visual**
Use `../assets/diagrams/world-model-loop.svg`. Show the external world on the left and an internal predictive model on the right. Animate or reveal the loop in stages if the presentation tool supports it.

**Speaker narrative**
“A world model is an internal representation or learned model that predicts how relevant parts of an environment may evolve—including how they may change under candidate actions.”

Walk the audience around the loop:
1. Observe the scene.
2. Estimate the state and uncertainty.
3. Predict possible outcomes under actions.
4. Evaluate those outcomes against the goal and constraints.
5. Act.
6. Observe again and correct the model.

Emphasise that this is a conceptual pattern, not one universal architecture. Prediction may be visual, spatial, dynamical or task-specific.

**Audience moment**
Ask: “What is missing if the robot predicts but never checks what actually happened?” Answer: feedback and correction.

**Transition**
“The important word is ‘possible’. A robot should not imagine only one future.”

**Evidence / attribution**
Original diagram informed by the world-model surveys R01–R03. Cite the surveys in small but legible footer text.

**Avoid**
Do not portray the diagram as the exact architecture of Cosmos, Genie, or every world-model system.

---

## Slide 7 — One action. Many possible futures.
**Time:** 7:50–9:20

**On-slide text**
- **What happens if I…?**
- Push
- Lift
- Tilt
- Release

**Visual**
Use `../assets/diagrams/multiple-futures.svg`. Start with one observed cup/block scene; branch into three candidate actions and three predicted outcomes. Include one risky outcome and one successful outcome.

**Speaker narrative**
“Imagine the robot wants to move this object. It could push, lift, or tilt it. Each action creates a different future. The robot can compare those futures before committing. But predictions are not certainties. A useful system must represent uncertainty, not simply produce a confident-looking answer.”

Explain that prediction quality must be judged by whether it improves the action decision, not by how beautiful the predicted image is.

**Transition**
“This is where several research directions meet—and where terminology can become confusing.”

**Evidence / attribution**
Original conceptual diagram. No quantitative claims.

**Avoid**
Do not suggest a model can exhaustively simulate every possible future.

---

## Slide 8 — VLA, world models, and World-Action Models
**Time:** 9:20–10:45

**On-slide text**
- **VLA:** connect vision, language and action
- **World model:** predict how the world may change
- **WAM:** couple world prediction with action

**Visual**
Three overlapping circles or three adjacent capability blocks. Add a small note: “Overlapping approaches—not mutually exclusive categories.”

**Speaker narrative**
“Vision-Language-Action models connect what a robot sees and is asked to do with actions. World models focus on predicting how the environment changes, often conditioned on actions. A newer term, World-Action Models, describes approaches that bring world prediction and executable action generation or evaluation closer together.”

Then qualify: “These are useful distinctions, but the boundaries are not settled. Real systems can combine them.”

**Transition**
“This is no longer just a theoretical discussion. Major labs and industry teams are building systems around these ideas.”

**Evidence / attribution**
Lu et al. WAM survey (R04), Jena et al. evaluation survey (R13), and world-model surveys R01–R03.

**Avoid**
Do not imply WAM is a universally accepted successor to VLA.

---

## Slide 9 — The frontier: generating and interacting with worlds
**Time:** 10:45–12:15

**On-slide text**
- **Cosmos 3** — world foundation model for Physical AI
- **Genie 4** — real-time interactive world simulation

**Visual**
Split-screen, with a short clip from the official Genie 4 video and a selected Cosmos 3 demonstration. Use no more than 30 seconds combined. Keep source labels on screen.

**Speaker narrative**
“Two recent examples show how quickly this space is moving. NVIDIA presents Cosmos 3 as a Physical AI foundation model combining vision reasoning, world generation and action prediction. Google DeepMind presents Genie 4 as an interactive real-time world simulation model that can be steered while the scene evolves.”

Then ask the key question: “If a model can generate a convincing world, does that mean the world is physically faithful enough to train a robot?”

**Evidence / attribution**
- NVIDIA Cosmos 3 announcement, 31 May 2026 (R07); official model page and research lab demo.
- Google DeepMind Genie 4 announcement, 27 October 2026 (R08); official video and blog.
- Vendor/lab claims. Attribute them on the slide.

**Avoid**
Do not equate interactive visual simulation with a validated physics simulator, or imply these models are complete robot systems. Verify the exact demo clips and access status shortly before the event.

---

## Slide 10 — A convincing video can still fail in reality
**Time:** 12:15–14:00

**On-slide text**
- **Visual plausibility ≠ physical executability**

**Visual**
Use RoboWM-Bench project-page visuals: predicted manipulation video alongside the converted action/execution result. If the video presentation is available and permitted for classroom/conference use, use a very short excerpt. Otherwise use the benchmark's published pipeline figure and one failure/success comparison with attribution.

**Speaker narrative**
“Here is the critical distinction. A generated video may look like a robot successfully placing an object. But can that behaviour be translated into actions for a real robot? Will contact happen at the right point? Will the object deform correctly? Will the gripper reach the intended pose?”

Introduce RoboWM-Bench: generated manipulation behaviour is translated into embodied action sequences and checked in reconstructed simulation environments. The authors report that reliable physically executable behaviour remains difficult, with spatial reasoning, contact prediction and non-physical deformation among the failure modes.

**Audience moment**
Ask: “Which should count as success—a plausible video, or a task completed by the robot?”

**Transition**
“And even after we build better predictive models, we still have to answer a harder scientific question.”

**Evidence / attribution**
Jiang et al., RoboWM-Bench, arXiv April 2026; official project page R05–R06. The benchmark validates through real-to-sim reconstructed simulation; do not call it a universal real-robot deployment test.

**Avoid**
Do not say all world models fail. Findings apply to the tested models, tasks and protocol.

---

## Slide 11 — Do world models actually make better robots?
**Time:** 14:00–15:40

**On-slide text**
- 160 benchmarks surveyed
- 11 explicitly compare VLA vs world models
- 4 connect prediction to executed action
- **The advantage is not yet settled.**

**Visual**
A simple funnel or 160 small dots narrowing to 11 highlighted comparisons and 4 executed-action evaluations. Add footnote: “Counts from Jena et al.'s benchmark taxonomy; not a census of all robotics evaluations.”

**Speaker narrative**
“This is the question I find most important. We can show impressive demonstrations. We can publish world-model architectures. But do they make robots measurably better?”

Summarise Jena et al.'s survey: of 160 benchmarks in their taxonomy, only 11 explicitly compare VLA and world-model approaches, and only four bridge prediction to executed action. The paper argues the field cannot yet answer whether world models provide a measurable closed-loop advantage, or for which capabilities.

“This is not an argument against world models. It is an argument for better experiments. Compare strong baselines on matched tasks. Measure completed tasks, recovery, safety, robustness and performance under change—not just prediction quality.”

**Transition**
“If that is the frontier, what are the engineering problems we need to solve?”

**Evidence / attribution**
Jena et al., arXiv 2609.29669 (R13). The exact counts follow the authors' taxonomy. Cite visibly.

**Avoid**
Do not present 11/160 and 4 as universal field-wide counts. Do not claim world models are proven superior or necessary.

---

## Slide 12 — Physical intelligence is a systems problem
**Time:** 15:40–17:40

**On-slide text**
- State and perception
- Prediction and uncertainty
- Contact and embodiment
- Safety, feedback and recovery

**Visual**
Four interlocking layers around a robot interacting with an object. Add a small strip of different robot forms: humanoid, fixed arm, mobile manipulator, specialised robot.

**Speaker narrative**
“Physical intelligence is not one model. It is a system problem.”
Explain each layer in one sentence:
- The robot never sees the whole state.
- Prediction can be wrong and uncertainty must be handled.
- Contact depends on force, friction, compliance, tactile sensing and morphology.
- A safe robot must notice when reality diverges, adapt or stop, and recover.

Return to embodiment: “The best body depends on the job. A humanoid may navigate human-designed spaces; a specialised arm may be the better solution for a fixed repetitive operation.”

Use BMW as a grounded case only briefly: Figure 02's 2025 Spartanburg pilot involved a bounded sheet-metal handling task, with company-reported operating metrics. BMW's 2026 AEON Leipzig pilot is a separate programme. Do not conflate them. The point is not that a humanoid has solved general factory work; it is that practical value is evaluated task by task.

**Evidence / attribution**
World-model surveys R01–R03; Figure AI R09; BMW R10. Label company-reported pilot metrics and distinguish the two deployments. If the slide becomes crowded, remove the BMW statistics and keep the task-specific embodiment point.

**Avoid**
Do not use deployment metrics as proof of general-purpose autonomy. Do not overfill the slide with all engineering challenges.

---

## Slide 13 — The next breakthrough may not look like a humanoid
**Time:** 17:40–20:00

**On-slide text**
- **Can your robot predict?**
- **Can it act?**
- **Can it recover when it is wrong?**

Final line, revealed last:
**Build machines that work in the world—not merely machines that look like us.**

**Visual**
Return to the cup from Slide 3. Show the robot pausing, predicting, acting, and checking the result. End on a clean, optimistic image of a robot interacting successfully with a real object—not a humanoid hero pose.

**Speaker narrative**
“Perhaps the future of robotics is not about creating machines that look like us. It is about creating machines that can build useful models of the world, anticipate before acting, learn from physical experience, and adapt when reality does not match their expectations.”

Challenge the audience:
“If you are building the next generation of robots, do not ask only: can it see? Can it move? Can it follow an instruction? Ask: can it predict the consequences of an action? Can it act safely? And when it is wrong, can it recover?”

Close:
“The next breakthrough may not come from someone building another humanoid robot. It may come from someone solving one of the fundamental problems that makes intelligent interaction with the physical world possible.”

Pause. Thank the audience. Invite questions.

**Evidence / attribution**
Synthesis of the keynote argument; no new factual claim.

**Avoid**
Do not add a last-minute list of products, companies or research papers. End on the engineering challenge.

---

## Speaker preparation notes

### Three lines to memorise
1. “Recognising a cup is not the same as knowing how to pick it up.”
2. “A convincing video is not proof of physically executable behaviour.”
3. “The question is not whether world models are impressive; it is whether they make robots measurably better.”

### Three claims to defend carefully
- World models are a family of approaches, not one architecture.
- Current benchmark evidence does not establish broad superiority over strong VLA baselines.
- Humanoid pilots demonstrate bounded task capability, not general-purpose factory autonomy.

### Timing discipline
- If running late, shorten Slide 9 demo footage first (save 20–30 seconds).
- Do not cut Slide 10 or Slide 11; the reality check and evaluation gap make the talk credible.
- Keep Slide 13 intact. The closing challenge is the emotional and intellectual payoff.
- Rehearse to 19:15–19:30, leaving a small margin for pauses and audience reaction.

### Q&A handoff
“Thank you. I would be particularly interested in your questions about where predictive models can genuinely improve robot performance—and where conventional robotics remains the better answer.”
