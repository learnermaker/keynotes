# Engineering Enablers and Student Addendum
## Research-backed extension to the keynote

**Purpose:** Add four concise slides to the 20-minute main deck—two mechanical engineering, two electronics—and a separate optional student addendum.  
**Research snapshot:** 10 December 2026  
**Relationship to the core story:** These slides answer what must be engineered in the robot's body and electronic nervous system for predictive intelligence to become useful in physical interaction.

---

## 1. The integration principle

The four slides must not become a disconnected catalogue of technologies. They extend the keynote's central loop:

**Predictive intelligence → physical interaction → sensing → feedback → adaptation.**

A world model may predict a grasp, but the mechanism determines whether the grasp is physically possible; sensors reveal what happened at contact; embedded control must respond within the required time and safety limits.

The 2026 literature repeatedly points to co-design across embodiment, actuation, sensing and control—not isolated advances in AI or hardware. The robotic-hand review by Ahmed et al. synthesises 115 studies and identifies friction, hysteresis, calibration drift, tactile integration, safety and long-horizon reliability as deployment issues. Ko's sensor-centric VLA review highlights modality selection, temporal alignment, sensor fusion, latency, safety and energy efficiency as under-addressed dimensions. See R14 and R17.

## 2. Four main-deck additions

Insert these after the existing Slide 12, **“Physical intelligence is a systems problem,”** and before the existing closing slide. The existing 13-slide storyboard remains the narrative foundation; the four additions create a 17-slide presentation.

### Slide 13 — The body is part of the intelligence
**Discipline:** Mechanical engineering  
**Time:** 1:00

**One-line message:** A robot's mechanics do not merely execute intelligence; they shape what the robot can sense, predict and safely do.

**On-slide text**
- Actuation and transmission
- Compliance and variable stiffness
- Mechanism and morphology
- Thermal, mass and energy limits

**Narrative**
“Imagine the robot predicts the correct grasp. But its fingers are too rigid, the transmission has backlash, the tendon path has friction, or the actuator cannot deliver the required force without overheating. The model may be right and the robot may still fail. The body is not a neutral output device.”

Briefly distinguish:
- **Actuation:** how electrical or other energy becomes motion and force.
- **Transmission:** how that output reaches joints/fingers (gears, linkages, tendons, screws).
- **Compliance / variable stiffness:** how the mechanism yields, absorbs impact or changes effective stiffness.
- **Morphology:** how the geometry and arrangement of links and contacts make some tasks easier than others.

**Visual**
Exploded or layered illustration of a robotic finger/hand: actuator → transmission → compliant joint → fingertip contact. Add a small stiffness continuum: rigid / compliant / adjustable. Use an original illustration, not a fabricated claim about one commercial hand.

**Research basis**
- Nguyen et al. (2026) review underactuated, tendon-driven, linkage, soft and fully actuated hand architectures; they identify compliance, bio-inspired mechanisms, lightweight/additive fabrication and sensor-structure integration as directions, while noting friction, hysteresis and transmission compliance. R15.
- Xu et al. (2 Nov 2026) review variable-stiffness mechanisms and their trade-offs in stiffness, load capacity, response, energy, hysteresis, lifetime and integration. R16.

**Caution**
Do not imply variable stiffness is always superior or that soft robots are inherently safer in every task. Compliance trades precision, load capacity, control complexity and durability against adaptability and impact tolerance.

**Transition**
“But a capable mechanism still needs to know what is happening at the point where it touches the world.”

### Slide 14 — Contact is where mechanics meets intelligence
**Discipline:** Mechanical engineering  
**Time:** 1:00

**One-line message:** Dexterity is not just moving fingers; it is controlling contact.

**On-slide text**
- Underactuated and tendon-driven hands
- Soft / compliant end-effectors
- Contact geometry and friction
- Slip, force and grasp stability

**Narrative**
“Picking up an object is not one motion. It is a sequence of contacts that form, hold, shift and sometimes fail. A hand must accommodate shape variation, detect slip, redistribute force and sometimes regrasp. This is why contact mechanics, fingertip design, tendon routing, compliance and tactile sensing need to be designed together.”

Use a cup example: initial contact → grip force → incipient slip → adjust grip. Emphasise that the control policy needs physical feedback, not only a visual target.

**Visual**
Three close-up stages of a finger grasp: first contact, stable grasp, slip detected and corrected. Add a simple force-vector overlay and tactile contact map. Clearly label as a conceptual sequence.

**Research basis**
- Ahmed et al. (2026): tendon-driven hands are common but friction, hysteresis and calibration drift can erode repeatability; soft/compliant end-effectors improve adaptability in some human-shared tasks but may reduce fine in-hand precision. Vision–tactile fusion is often associated with improved robustness, depending on sensing and controller design. R14.
- Gu et al. (1 Oct 2026) survey deformable-object manipulation (cables, clothing, food), highlighting high-dimensional state, occlusion and complex dynamics. This is a useful extension beyond rigid-object grasping. R19.

**Caution**
Do not claim a universal robotic hand is imminent. The design is task-dependent; a simple two-finger gripper can be the correct engineering solution.

**Transition**
“To close this loop, the robot needs more than cameras.”

### Slide 15 — A robot needs more than eyes
**Discipline:** Electronics / instrumentation  
**Time:** 1:00

**One-line message:** Vision tells a robot what it can see; touch, force and proprioception help it understand what is happening during interaction.

**On-slide text**
- RGB / depth: scene and geometry
- Force / torque: loads and interaction
- Tactile: contact, pressure and slip
- Encoders / IMU: motion and body state
- Event vision: fast changes (specialised)

**Narrative**
“Consider the cup again. A camera may estimate where the cup is. A joint encoder tells us where the finger is. A force sensor can indicate load. A tactile sensor can reveal contact distribution or slip. An IMU can help estimate motion. An event camera can be useful when motion is fast or lighting is difficult—but it is not a universal replacement for ordinary cameras.”

Explain sensor fusion as an engineering problem: calibration, coordinate frames, timestamp alignment, sampling rates, noise, drift, bandwidth and missing data.

**Visual**
A robot hand with sensor callouts, feeding a shared time-aligned state estimate. Keep the graphic uncluttered; do not show every possible sensor type.

**Research basis**
- Ko (3 June 2026) reviews RGB, depth, tactile, force/torque, proprioception, IMU, thermal and event-based sensing in VLA manipulation, with emphasis on fusion, temporal alignment, safety, latency and energy. R17.
- Devulapally et al. (2 July 2026) describe event cameras as asynchronous, sparse, low-latency sensing with high dynamic range and microsecond timestamps, while noting fusion challenges from clock, noise and representation differences. R18.
- Ge et al. (16 Aug 2026) review piezoelectric and triboelectric tactile sensors, including high-sensitivity and fast-response opportunities; these are candidate technologies, not drop-in universal solutions. R20.

**Caution**
Do not state that every robot needs every sensor. Select modalities based on observability requirements, task speed, environment, cost, power and robustness.

**Transition**
“Now the electronics must turn all those measurements into timely action.”

### Slide 16 — Two kinds of intelligence, two time scales
**Discipline:** Electronics / embedded systems / control  
**Time:** 1:00

**One-line message:** High-level prediction can be computationally expensive; safe physical control must remain timely, deterministic and locally enforceable.

**On-slide text**
- High-level: plan, predict, select
- Low-level: sense, control, protect
- Real-time loops cannot wait for a large model
- Safety must survive model failure

**Narrative**
“A world model may help choose what to do next. But a motor controller cannot wait for a cloud round trip or a slow generative model before responding to a sudden load, collision or slip. Real robots need layered computation.”

Show a simple conceptual split:
1. **High-level compute:** scene understanding, task reasoning, prediction and planning; may use an edge GPU or other accelerator.
2. **Real-time control:** motor current/torque, joint position/velocity, force feedback and coordinated motion on suitable real-time processors/controllers.
3. **Independent safety layer:** emergency stop, limits, watchdogs, interlocks and safe-state handling that do not depend solely on a generative model.

**Visual**
Three-tier architecture: AI/edge compute → real-time controller → motor drives/actuators, with sensor streams upward and safety interlocks across the stack. Add a clock icon to emphasise distinct time scales.

**Research basis**
- Ko (2026) identifies latency, energy, multi-rate representations, temporal alignment and robustness as central sensor-to-action integration issues. R17.
- Ahmed et al. (2026) note that model-based and hybrid controllers appear more consistently on real hardware under deployment-grade latency and safety constraints than pure RL pipelines in the reviewed corpus. R14.
- Event-camera fusion review R18 illustrates why asynchronous sensors require careful time alignment and system-level design.

**Caution**
This is a conceptual architecture, not a universal hardware prescription. Do not specify a single sampling frequency or claim that all motor loops must use one processor. The required rates depend on actuator, plant dynamics, control bandwidth and safety case. Do not suggest the AI model itself is the safety system.

**Transition to closing**
“Physical intelligence emerges only when prediction, mechanics, sensing and control work as one system.”

---

## 3. Revised 20-minute running order

The four technical slides are inserted after the existing systems-level challenge slide and before the closing. Total time remains exactly 20:00.

| New slide | Content | Duration | Running time |
|---:|---|---:|---:|
| 1 | Provocative title and question | 0:50 | 0:50 |
| 2 | A human-shaped body is a design choice | 1:05 | 1:55 |
| 3 | The cup is not a simple task | 1:20 | 3:15 |
| 4 | The physical world does not hold still | 1:10 | 4:25 |
| 5 | “Thinking” means anticipating consequences | 1:05 | 5:30 |
| 6 | What is a world model? | 1:25 | 6:55 |
| 7 | One action, many possible futures | 1:10 | 8:05 |
| 8 | VLA, world models and WAM | 1:05 | 9:10 |
| 9 | Cosmos 3 and Genie 4 | 1:10 | 10:20 |
| 10 | Plausible video vs executable action | 1:25 | 11:45 |
| 11 | Do world models make better robots? | 1:20 | 13:05 |
| 12 | Physical intelligence is a systems problem | 1:10 | 14:15 |
| 13 | Mechanical: the body is part of intelligence | 1:00 | 15:15 |
| 14 | Mechanical: contact is where mechanics meets intelligence | 1:00 | 16:15 |
| 15 | Electronics: a robot needs more than eyes | 1:00 | 17:15 |
| 16 | Electronics: two kinds of intelligence, two time scales | 1:00 | 18:15 |
| 17 | Closing challenge | 1:45 | 20:00 |

**Delivery note:** This is a 17-slide keynote, not 17 dense lecture slides. The four engineering slides should be visual and fast. Keep each to one engineering insight and one example. If rehearsal exceeds 20 minutes, trim the corporate demo footage first; do not remove the world-model evaluation caveat or the final engineering synthesis.

---

## 4. Optional undergraduate / student addendum

These slides are outside the 20-minute keynote timing. They can be shown after the closing if time permits, or shared as a follow-up resource. They should invite students from mechanical, electrical/electronics, mechatronics, instrumentation, computer science and related disciplines into the same problem space.

### Addendum A1 — Physical AI is an engineering team sport
**Message:** No single discipline builds a capable physical agent.

Show a layered system:
- Mechanical: structure, joints, grippers, compliance, materials.
- Electrical/electronics: sensing, power, motor drives, signal conditioning, embedded control.
- Computer science/AI: perception, state estimation, prediction, planning, learning.
- Mechatronics/robotics: integration, calibration, control, testing and safety.

**Speaker prompt:** “You do not need to build a humanoid. You need to solve one measurable physical-interaction problem.”

### Addendum A2 — Mechanical engineering projects students can actually build
Present a progression from accessible to ambitious:

1. **Two-finger compliant gripper:** build a servo-driven or tendon-driven gripper; compare rigid and compliant fingertips on objects with different shapes.
2. **Underactuated finger:** use linkages, springs or tendon routing so one actuator adapts to object geometry.
3. **Variable-compliance experiment:** compare fixed stiffness with an adjustable spring/preload mechanism; measure grasp stability and deformation.
4. **Deformable-object challenge:** manipulate a cable, cloth strip or flexible tube; study how shape changes make perception and planning harder.

**Measure:** grasp success, object damage/slip, maximum applied force, repeatability, cycle time and recovery after disturbance.

**Feasibility note:** Begin with a single finger or two-finger gripper, not a five-finger anthropomorphic hand. 3D printing is useful for prototypes, but assess layer orientation, fatigue, friction, backlash and replaceable wear parts.

### Addendum A3 — Electronics and instrumentation projects students can actually build
1. **Instrumented fingertip:** use force-sensitive resistors or a simple resistive/capacitive sensor pad; calibrate output against known loads.
2. **Slip detection:** combine fingertip signal with motor position/current or vibration; detect the onset of slip and adjust grip.
3. **Sensor-fusion logger:** time-align camera, encoder, IMU and force measurements; quantify the effect of timestamp offset and sensor dropout.
4. **Contact-aware motor controller:** implement current/force limits, watchdog and emergency stop; test what happens when the sensor fails or communication is lost.

**Measure:** calibration error, drift, noise, sampling/response latency, slip-detection precision/recall, control stability and safe-stop behaviour.

**Feasibility note:** A low-cost FSR is not a high-resolution tactile skin. It is suitable for a basic force/contact experiment, not a claim of rich tactile perception. Event cameras and high-resolution optical tactile sensors are stretch projects if the institution has access; they are not prerequisites.

### Addendum A4 — AI, robotics and world-model projects
1. **Predict before pushing:** in a simple simulator, learn or fit a model that predicts an object's motion under a push; compare predicted and observed outcomes.
2. **Reactive vs predictive baseline:** compare a direct reactive controller with a simple action-conditioned predictor on the same controlled task.
3. **Visual-tactile grasp correction:** use a camera for approach and a fingertip sensor for post-contact adjustment.
4. **Failure and recovery benchmark:** deliberately introduce object displacement, slip, occlusion or sensor dropout; evaluate whether the robot detects and recovers.

**Measure:** task completion, prediction error, number of retries, recovery success, worst-case failure, latency and safety violations.

**Feasibility note:** A student world model can be a small learned dynamics model or a structured state-transition model. It does not need to be a giant generative model. The educational point is to test whether predicting action consequences improves decisions over a defined baseline.

### Addendum A5 — How to turn a project into credible research
Use a simple experimental discipline:

1. State one hypothesis.
2. Define a task and operating envelope.
3. Establish a baseline (for example, open-loop or vision-only).
4. Change one meaningful factor (compliance, tactile feedback, prediction, sensor fusion).
5. Test on objects and conditions not used for tuning.
6. Repeat enough trials to report variability, not just the best run.
7. Report failures, safety events and recovery—not only success rate.

**Suggested common metrics**
- Task success rate and completion time.
- Grasp stability / slip rate / object damage.
- Force or torque peaks.
- Prediction error and calibration.
- Recovery rate after perturbation.
- Sensor-to-action latency.
- Energy use and thermal behaviour where relevant.
- Repeatability across objects and trials.

**Closing challenge to students**
“Do not start by asking how to build a humanoid. Start by asking: what physical uncertainty can I measure, predict, and reduce?”

---

## 5. Recommended project tracks by discipline

| Student background | Entry point | Strong interdisciplinary partner |
|---|---|---|
| Mechanical engineering | Compliant gripper, tendon mechanism, variable stiffness, contact mechanics | Electronics / instrumentation |
| Electrical / electronics | Tactile sensor, force sensing, motor drive, real-time control, sensor synchronisation | Mechanical / mechatronics |
| Instrumentation | Calibration, sensor fusion, force measurement, uncertainty and data acquisition | Robotics / AI |
| Computer science / AI | State estimation, action-conditioned prediction, failure detection, benchmark design | Mechanical / electronics |
| Mechatronics / robotics | Integrated grasp-and-adjust loop, safe manipulation, sim-to-real evaluation | All disciplines |
| Materials / manufacturing | Flexible sensor substrates, compliant materials, additive manufacture, durability | Mechanical / electronics |

---

## 6. Research sources added for this extension

- **R14 — Ahmed, Bakhy & Baqer (28 May 2026):** [A review of adaptive intelligence in tactile sensing robotic hands for human centered dexterous control](https://link.springer.com/article/10.1007/s44245-026-00275-y). Open-access review of 115 studies; supports co-design of hand embodiment, actuation, tactile/multimodal sensing and control.
- **R15 — Nguyen et al. (30 July 2026):** [Mechanical Design Strategies of Dexterous Robotic Hands for Enhanced Precision Grasping: A Review](https://www.mdpi.com/2218-6581/15/8/146). Supports underactuated, tendon-driven, linkage and soft architectures; compliant/bio-inspired mechanisms and sensor-structure integration.
- **R16 — Xu et al. (2 November 2026):** [Research Progress on Variable Stiffness Methods Based on Mechanical and Non-Mechanical Adjustments](https://www.mdpi.com/2076-0825/15/11/576). Supports variable-stiffness mechanisms and trade-offs.
- **R17 — Ko (3 June 2026):** [Sensing the Action: Rethinking Sensor Modalities and Multi-Modal Fusion in Vision–Language–Action Models for Robotic Manipulation](https://www.mdpi.com/1424-8220/26/11/3541). Supports sensor taxonomy, fusion, timing, latency, safety and efficiency.
- **R18 — Devulapally, Tumpa & Narayanan (2 July 2026):** [A review of event-based vision sensor fusion: architectures, evaluation and robustness challenges](https://iopscience.iop.org/article/10.1088/2634-4386/ae7f47). Supports event camera capabilities and asynchronous sensor-fusion challenges.
- **R19 — Gu et al. (1 October 2026):** [A survey on robotic manipulation of deformable objects: Recent advances, open challenges and new frontiers](https://www.sciencedirect.com/science/article/pii/S0925231226014566). Supports deformable-object manipulation as a challenging frontier.
- **R20 — Ge et al. (16 August 2026):** [Recent advancements in tactile sensors for robotic manipulation based on the piezoelectric and triboelectric effects: A review](https://www.sciencedirect.com/science/article/pii/S0924424726004723). Supports emerging tactile transduction approaches.

---

## 7. Editorial and factual guardrails

- The four technical slides are not a list of technologies to adopt; they are examples of coupled design choices.
- Do not imply that every robot needs a dexterous hand, event camera, variable-stiffness actuator or edge GPU.
- Distinguish a sensor's physical principle from a commercially deployable sensor product.
- Low-cost student sensors are suitable for controlled experiments but have limitations in calibration, drift, hysteresis, bandwidth and repeatability.
- A world model does not replace conventional control, actuator protection, safety interlocks or emergency-stop systems.
- A model prediction must be evaluated against executed outcomes.
- Student projects should have a baseline, controlled experiment and measurable result. A visually impressive demo alone is not a research result.
- Keep student ideas feasible: one gripper, one contact task, a few sensors, a simple model and rigorous evaluation are better than an unfinished humanoid robot.
