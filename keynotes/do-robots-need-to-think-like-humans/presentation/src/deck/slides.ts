/**
 * The deck: 17 timed main slides, then an addendum divider (A0) and 5 untimed student slides (A1–A5).
 * Speaker notes are condensed from narrative/SLIDE_STORYBOARD.md (slides 1–12, 17)
 * and narrative/ENGINEERING_AND_STUDENT_ADDENDUM.md (slides 13–16, A1–A5).
 * Those documents remain the source of truth.
 */
import type { SlideDef } from './types';
import { MAIN_DURATIONS_SEC } from './timing';
import { S01Title, S02Easy, S03Cup, S04World, S05Thinking } from '../slides/main/act1';
import { S06WorldModel, S07Futures, S08Terms } from '../slides/main/act2';
import { S09Frontier } from '../slides/main/frontier';
import { S10Reality, S11Evidence, S12Systems } from '../slides/main/act3';
import { S13Body, S14Contact, S15Sensors, S16TimeScales } from '../slides/main/engineering';
import { S17Close } from '../slides/main/closing';
import { A0Divider, A1Team, A2Mechanical, A3Electronics, A4AI, A5Research } from '../slides/appendix/appendix';

type MainDef = Omit<SlideDef, 'durationSec' | 'label' | 'id'>;

const MAIN: MainDef[] = [
  {
    title: 'Do robots need to think like humans?',
    section: 'provocation',
    steps: 1,
    Component: S01Title,
    notes: {
      script: [
        'Open with no introduction or biography. Read the question on screen, then pause.',
        '“Ever lifted a cup you thought was full, and your arm shot up? Your brain had already predicted the weight. The prediction was wrong, and you corrected it before you even noticed.”',
        '“That is most of what human thinking does in the physical world: predict, act, check, correct. Constantly, silently.”',
        'Click to reveal the title. “So: does a robot need to think like us to work in our world?”',
      ],
      audience: 'Ask for a show of hands: “Who has had this happen?” Most hands go up; that is the point.',
      transition: '“Here is the strange part. The things we never notice doing are the hardest things to build.”',
      evidence: ['Everyday experience of anticipatory grip and lift forces; the illustration is conceptual.'],
      avoid: ['Do not claim the brain runs an explicit physics simulation. Say “predicts”, not “simulates”.'],
    },
  },
  {
    title: 'The hard part is what we do without noticing',
    section: 'provocation',
    steps: 3,
    Component: S02Easy,
    notes: {
      script: [
        '“AI systems now pass written exams and write working code. Chess fell decades ago. These feel hard to us.”',
        'Click. “But lifting a cup you have never seen, pouring without spilling, clearing a cluttered table: a child does these, and robots still struggle.”',
        'Click. “Roboticists have a name for this: Moravec’s paradox. The skills we never notice are the hardest to build, because they run on prediction we never feel.”',
        'Click. “So what must any robot get right? Let’s take one cup.”',
      ],
      audience: 'Optional: “Which of these would you trust a robot with in your kitchen today?”',
      transition: '“Take one cup.” Straight into slide 3.',
      evidence: ['Moravec, Mind Children (1988): the observation, stated as an observation, not a law.'],
      avoid: ['Do not claim robots cannot do any of these; say they remain hard to do reliably in unstructured settings.', 'Do not name exam scores or models; keep it general.'],
    },
  },
  {
    title: 'The cup is not a simple task',
    section: 'gap',
    steps: 5,
    Component: S03Cup,
    notes: {
      script: [
        '“Suppose I ask a robot to pick up this cup. Recognition is the easy part.”',
        'Click through the hidden variables: “Is it upright? Ceramic or paper? Full or empty? Where is its centre of mass? Is the handle strong? Is the surface wet? How much force is enough? What if it starts slipping?”',
        'A robot may need visual, depth, proprioceptive, force or tactile information — no single sensor reveals everything.',
        'Final click: deliver signature line 1 slowly.',
      ],
      audience: '“What is the first thing that could go wrong?” Take one or two quick answers, then continue.',
      transition: '“This is why the physical world is harder than a clean digital prompt.”',
      evidence: ['Labels are explanatory, not measured values.'],
      avoid: ['Do not imply every cup-picking task needs a foundation model. Conventional perception, grasp planning and control work well in many constrained settings.'],
    },
  },
  {
    title: 'The physical world does not hold still',
    section: 'gap',
    steps: 5,
    Component: S04World,
    notes: {
      script: [
        '“In a structured workcell, the robot may know where the object is, where it should go, and what trajectory to follow.”',
        '“In a less structured environment, the object may move, deform, be occluded, or behave differently than expected. The robot sees only part of the state.”',
        '“Its action changes the world — and the next observation is different because it acted.” Errors compound.',
        'Traditional automation remains highly capable; the challenge is extending reliable operation into less structured conditions.',
      ],
      transition: '“So what do we mean when we say a robot needs to ‘think’?”',
      avoid: ['Do not frame structured automation as obsolete.'],
    },
  },
  {
    title: 'Thinking means anticipating consequences',
    section: 'gap',
    steps: 4,
    checkpoint: true,
    Component: S05Thinking,
    notes: {
      script: [
        '“When I use the word ‘think’ today, I am not talking about consciousness or copying the human brain.”',
        '“I mean something much more practical: can a machine build a useful representation of its surroundings, anticipate what might happen if it acts, and adjust when reality differs from its expectation?”',
        'Walk the block-push frames: observe → imagine two pushes → choose the safer one. A system that evaluates consequences has more than recognition; it has action-relevant prediction.',
      ],
      transition: '“This brings us to one of the most interesting ideas in robotics today: the world model.”',
      avoid: ['Do not say human cognition is literally an explicit physics simulator.'],
    },
  },
  {
    title: 'What is a world model?',
    section: 'world-models',
    steps: 6,
    Component: S06WorldModel,
    sources: ['R01', 'R02', 'R03'],
    notes: {
      script: [
        'Read the definition: “an internal representation or learned model that predicts how relevant parts of an environment may evolve — including how they may change under candidate actions.”',
        'Click through the loop: Observe the scene → Estimate state and uncertainty → Predict possible outcomes under actions → Evaluate against goal and constraints → Act → Observe again and correct.',
        'Emphasise: a conceptual pattern, not one universal architecture. Prediction may be visual, spatial, dynamical or task-specific.',
      ],
      audience: '“What is missing if the robot predicts but never checks what actually happened?” → feedback and correction (reveal the loop).',
      transition: '“The important word is ‘possible’. A robot should not imagine only one future.”',
      evidence: ['Original diagram informed by world-model surveys R01–R03.'],
      avoid: ['Do not portray this as the exact architecture of Cosmos, Genie or any specific system.'],
    },
  },
  {
    title: 'One action, many possible futures',
    section: 'world-models',
    steps: 3,
    Component: S07Futures,
    notes: {
      script: [
        '“Imagine the robot wants to move this cup. It could push, lift, tilt — or let go. Each action creates a different future.”',
        '“The robot can compare those futures before committing. But predictions are not certainties.” Point at the spread of ghosts: wider spread = less certain.',
        '“A useful system must represent uncertainty, not simply produce a confident-looking answer.” Judge prediction quality by whether it improves the decision — not how beautiful the predicted image is.',
        'Tip: click a branch to highlight it.',
      ],
      transition: '“This is where several research directions meet — and where terminology can become confusing.”',
      avoid: ['Do not suggest a model can exhaustively simulate every possible future.'],
    },
  },
  {
    title: 'VLAs, world models and world-action models',
    section: 'world-models',
    steps: 3,
    Component: S08Terms,
    sources: ['R04', 'R13'],
    notes: {
      script: [
        '“Vision-Language-Action models connect what a robot sees and is asked to do with actions.”',
        '“World models focus on predicting how the environment changes, often conditioned on actions.”',
        '“A newer term, World-Action Models, describes approaches that bring world prediction and executable action generation or evaluation closer together.”',
        'Qualify: “These are useful distinctions, but the boundaries are not settled. Real systems can combine them.” Not all VLAs are simple reactive policies.',
      ],
      transition: '“This is no longer just theory. Major labs and industry teams are building systems around these ideas.”',
      evidence: ['Lu et al. WAM survey (R04, arXiv preprint); Jena et al. (R13); world-model surveys R01–R03.'],
      avoid: ['Do not imply WAM is a universally accepted successor to VLA.'],
    },
  },
  {
    title: 'The frontier: Cosmos 3 and Genie 4',
    section: 'world-models',
    steps: 2,
    // Clicker: next opens Genie 4, next closes it, next reveals the question.
    cues: { 1: 'VID-01' },
    Component: S09Frontier,
    sources: ['R07', 'R08'],
    notes: {
      script: [
        '“Two recent examples show how quickly this space is moving.”',
        '“NVIDIA presents Cosmos 3 as a Physical AI foundation model combining vision reasoning, world generation and action prediction.”',
        '“Google DeepMind presents Genie 4 as a real-time interactive world simulation model that can be steered while the scene evolves.”',
        'Cosmos 3 is shown as stills from NVIDIA’s generated video: a robot arm placing an apple on a plate. Slide 10 shows that kind of task failing when executed.',
        'Click: Genie 4 plays (~18 s). Click to close, then click for the key question.',
      ],
      audience: '“If a model can generate a convincing world, does that mean the world is physically faithful enough to train a robot?”',
      evidence: ['NVIDIA Cosmos 3 announcement, 31 May 2026 (R07) — vendor claims.', 'Google DeepMind Genie 4 announcement, 27 Oct 2026 (R08) — lab claims.', 'Verify demo clips and access status shortly before the event.'],
      avoid: ['Do not equate interactive visual simulation with a validated physics simulator, or imply these are complete robot systems.', 'If running late: shorten this slide’s footage first (saves 20–30 s).'],
    },
  },
  {
    title: 'A convincing video can still fail in reality',
    section: 'reality',
    steps: 3,
    Component: S10Reality,
    sources: ['R05', 'R06'],
    notes: {
      script: [
        '“Here is the critical distinction. A generated video may look like a robot successfully placing an object. But can that behaviour be translated into actions for a real robot?”',
        '“Will contact happen at the right point? Will the object deform correctly? Will the gripper reach the intended pose?”',
        'RoboWM-Bench: generated manipulation behaviour is translated into embodied action sequences and checked in reconstructed simulation environments. The authors report that reliable physically executable behaviour remains difficult — spatial reasoning, contact prediction and non-physical deformation are among the failure modes.',
        'Final click: signature line 2.',
      ],
      audience: '“Which should count as success — a plausible video, or a task completed by the robot?”',
      transition: '“And even after we build better predictive models, we still have to answer a harder scientific question.”',
      evidence: ['Jiang et al., RoboWM-Bench, arXiv 21 Apr 2026 (R05); project page (R06). Validation is real-to-sim reconstructed simulation.'],
      avoid: ['Do not say all world models fail. Findings apply to the tested models, tasks and protocol.', 'Do not call it a universal real-robot deployment test.', 'Never cut this slide for time.'],
    },
  },
  {
    title: 'Do world models actually make better robots?',
    section: 'reality',
    steps: 5,
    checkpoint: true,
    Component: S11Evidence,
    sources: ['R13'],
    notes: {
      script: [
        '“This is the question I find most important. We can show impressive demonstrations. We can publish world-model architectures. But do they make robots measurably better?”',
        'Jena et al.: of 160 benchmarks in their taxonomy, only 11 explicitly compare VLA and world-model approaches, and only four bridge prediction to executed action. (138 are model-agnostic.) The field cannot yet say whether world models give a measurable closed-loop advantage, or for which capabilities.',
        '“This is not an argument against world models. It is an argument for better experiments. Compare strong baselines on matched tasks. Measure completed tasks, recovery, safety, robustness and performance under change — not just prediction quality.”',
        'Final click: signature line 3.',
      ],
      transition: '“If that is the frontier, what are the engineering problems we need to solve?”',
      evidence: ['Jena et al., arXiv 2609.29669, 30 Aug 2026 (R13). Counts follow the authors’ taxonomy.'],
      avoid: ['Do not present 11/160 and 4 as field-wide counts.', 'Do not claim world models are proven superior or necessary.', 'Never cut this slide for time.'],
    },
  },
  {
    title: 'Physical intelligence is a systems problem',
    section: 'reality',
    steps: 5,
    Component: S12Systems,
    sources: ['R01', 'R02', 'R03', 'R12'],
    notes: {
      script: [
        '“Physical intelligence is not one model. It is a systems problem.” One sentence per layer:',
        'State and perception — the robot never sees the whole state. Prediction and uncertainty — predictions can be wrong; uncertainty must be handled. Contact and embodiment — force, friction, compliance, tactile sensing and morphology. Safety, feedback and recovery — notice divergence, adapt or stop, and recover.',
        'Last build (photo strip): “The best body depends on the job. Our world is built for people, so a humanoid may suit doors, stairs and shelves. A fixed arm may be better at the same weld ten thousand times; a specialised cell may be safer and cheaper.” Embodiment, cognition and task competence are separate variables.',
        'Optional 8–10 s Atlas clip (VID-03, press V); cut first if over the video budget.',
        'Optional, brief, verbal only: Figure 02 at BMW Spartanburg (2025) — a bounded sheet-metal loading task, company-reported metrics. BMW’s 2026 AEON Leipzig pilot is a separate programme. Value is evaluated task by task.',
      ],
      transition: '“So what has to be engineered in the body and its electronics for prediction to become useful action?”',
      evidence: ['Surveys R01–R03, R12. BMW / Figure: R09, R10 — company-reported; do not conflate the two deployments.'],
      avoid: ['Do not use deployment metrics as proof of general-purpose autonomy.'],
    },
  },
  {
    title: 'The body is part of the intelligence',
    section: 'engineering',
    discipline: 'Mechanical',
    steps: 3,
    Component: S13Body,
    sources: ['R15', 'R16'],
    notes: {
      script: [
        '“Imagine the robot predicts the correct grasp. But its fingers are too rigid, the transmission has backlash, the tendon path has friction, or the actuator cannot deliver the force without overheating. The model may be right and the robot may still fail.”',
        'Actuation: how energy becomes motion and force. Transmission: how it reaches joints and fingers — gears, linkages, tendons, screws. Compliance / variable stiffness: how the mechanism yields, absorbs impact or changes stiffness. Morphology: geometry that makes some tasks easier.',
        'Optionally toggle rigid / compliant / adjustable to show the trade-off.',
      ],
      transition: '“But a capable mechanism still needs to know what is happening at the point where it touches the world.”',
      evidence: ['Nguyen et al. 2026 (R15) — hand architectures; Xu et al. 2 Nov 2026 (R16) — variable-stiffness trade-offs.'],
      avoid: ['Do not imply variable stiffness is always superior or that soft robots are inherently safer in every task.'],
    },
  },
  {
    title: 'Contact is where mechanics meets intelligence',
    section: 'engineering',
    discipline: 'Mechanical',
    steps: 4,
    Component: S14Contact,
    sources: ['R14', 'R19'],
    notes: {
      script: [
        '“Picking up an object is not one motion. It is a sequence of contacts that form, hold, shift and sometimes fail.”',
        'The cup again: first contact → grip force → incipient slip → adjust grip. The control policy needs physical feedback, not only a visual target.',
        '“A hand must accommodate shape variation, detect slip, redistribute force and sometimes regrasp — so contact mechanics, fingertip design, tendon routing, compliance and tactile sensing must be designed together.”',
      ],
      transition: '“To close this loop, the robot needs more than cameras.”',
      evidence: ['Ahmed et al. 2026 (R14): friction, hysteresis and calibration drift erode repeatability in tendon-driven hands; vision–tactile fusion often improves robustness, depending on design.', 'Gu et al. 2026 (R19): deformable objects as a frontier.'],
      avoid: ['Do not claim a universal robotic hand is imminent. A simple two-finger gripper can be the correct solution.'],
    },
  },
  {
    title: 'A robot needs more than eyes',
    section: 'engineering',
    discipline: 'Electronics',
    steps: 3,
    Component: S15Sensors,
    sources: ['R17', 'R18', 'R20'],
    notes: {
      script: [
        '“Consider the cup again. A camera may estimate where the cup is. A joint encoder tells us where the finger is. A force sensor can indicate load. A tactile sensor can reveal contact distribution or slip. An IMU helps estimate motion.”',
        '“An event camera can be useful when motion is fast or lighting is difficult — but it is not a universal replacement for ordinary cameras.”',
        'Fusion is an engineering problem: calibration, coordinate frames, timestamp alignment, sampling rates, noise, drift, bandwidth and missing data (point at the dropout).',
      ],
      transition: '“Now the electronics must turn all those measurements into timely action.”',
      evidence: ['Ko 2026 (R17) — modalities, fusion, timing; Devulapally et al. 2026 (R18) — event cameras; Ge et al. 2026 (R20) — emerging tactile transduction.'],
      avoid: ['Do not state that every robot needs every sensor. Select modalities by observability, speed, environment, cost, power and robustness.'],
    },
  },
  {
    title: 'Two time scales, one physical system',
    section: 'engineering',
    discipline: 'Embedded systems',
    steps: 5,
    checkpoint: true,
    Component: S16TimeScales,
    sources: ['R17', 'R14', 'R18'],
    notes: {
      script: [
        '“A world model may help choose what to do next. But a motor controller cannot wait for a cloud round trip or a slow generative model before responding to a sudden load, collision or slip. Real robots need layered computation.”',
        'High-level compute: understanding, prediction, planning. Real-time control: current/torque, position/velocity, force feedback. Independent safety: e-stop, limits, watchdogs, interlocks and safe states that do not depend on a generative model.',
        'Optional: press “Simulate model stall” — the planner stops, the real-time loop and the safety layer carry on.',
        'Cup note: “Remember the empty cup? Your arm shot up and you corrected it in a fraction of a second. That correction is this fast loop. Your planning brain caught up later.”',
      ],
      transition: '“Physical intelligence emerges only when prediction, mechanics, sensing and control work as one system.”',
      evidence: ['Ko 2026 (R17) — latency, multi-rate fusion; Ahmed et al. 2026 (R14) — model-based/hybrid control more consistent on real hardware in the reviewed corpus.'],
      avoid: ['Do not state a specific sampling frequency or a universal hardware prescription.', 'Do not suggest the AI model itself is the safety system.'],
    },
  },
  {
    title: 'What robots need from human thinking',
    section: 'opportunity',
    steps: 6,
    Component: S17Close,
    notes: {
      script: [
        '“So, do robots need to think like humans? Honestly, we don’t know yet. Some researchers think human-like world models are the missing piece. What we do know: whatever they think like, they will need what our thinking does.”',
        '“If you are building the next generation of robots, do not ask only whether it can see, move or follow an instruction. Ask four questions.” Click each: perceive, predict, act, recover. They are the four stages from the act cards.',
        'Click (callback). “Remember the empty cup. Your prediction was wrong, and you recovered before you noticed. That is the intelligence robots need.”',
        'Click for the final line. Pause. Thank the audience, then start the Q&A timer.',
        'Timing: this version has one more build than before; rehearse to keep the slide within its time (borrow from slide 4 or 8 if needed).',
      ],
      transition: 'Q&A handoff: “I would be particularly interested in your questions about where predictive models can genuinely improve robot performance — and where conventional robotics remains the better answer.”',
      avoid: ['No last-minute list of products, companies or papers. End on the engineering challenge.', 'Keep this slide intact — never cut it for time.'],
    },
  },
];

const APPENDIX: Omit<SlideDef, 'label' | 'id'>[] = [
  {
    title: 'Addendum',
    section: 'appendix',
    steps: 0,
    Component: A0Divider,
    notes: {
      script: ['Divider: the 20-minute keynote ends on slide 17. Show this only if there is time or questions lead here; it signals that what follows is extra material for students.'],
    },
  },
  {
    title: 'Physical AI is an engineering team sport',
    section: 'appendix',
    steps: 0,
    Component: A1Team,
    notes: {
      script: ['No single discipline builds a capable physical agent. Walk the layers: mechanical, electronics, instrumentation, CS/AI, mechatronics — plus materials and manufacturing.'],
      audience: '“You do not need to build a humanoid. You need to solve one measurable physical-interaction problem.”',
    },
  },
  {
    title: 'Mechanical projects students can build',
    section: 'appendix',
    discipline: 'Mechanical',
    steps: 0,
    Component: A2Mechanical,
    notes: { script: ['A progression from accessible to ambitious. Emphasise measurement over spectacle. Partner with electronics / instrumentation students.'] },
  },
  {
    title: 'Electronics and instrumentation projects',
    section: 'appendix',
    discipline: 'Electronics',
    steps: 0,
    Component: A3Electronics,
    notes: { script: ['Low-cost sensors are fine for controlled experiments — be honest about calibration, drift, hysteresis and bandwidth. Partner with mechanical / mechatronics students.'] },
  },
  {
    title: 'AI, robotics and world-model projects',
    section: 'appendix',
    discipline: 'AI + robotics',
    steps: 0,
    Component: A4AI,
    notes: { script: ['The educational point: test whether predicting action consequences improves decisions over a defined baseline. Small models are fine.'] },
  },
  {
    title: 'How to turn a project into credible research',
    section: 'appendix',
    steps: 0,
    Component: A5Research,
    notes: { script: ['A visually impressive demo alone is not a research result. Baseline, one changed factor, held-out conditions, repeated trials, reported failures.'] },
  },

];

if (MAIN.length !== MAIN_DURATIONS_SEC.length) throw new Error('Main slide count and durations differ');

export const SLIDES: SlideDef[] = [
  ...MAIN.map((s, i) => ({ ...s, id: String(i + 1), label: String(i + 1).padStart(2, '0'), durationSec: MAIN_DURATIONS_SEC[i] })),
  // A0 is the addendum divider, so the student slides keep their A1–A5 labels.
  ...APPENDIX.map((s, i) => ({ ...s, id: `a${i}`, label: `A${i}` })),
];

export const MAIN_COUNT = MAIN.length;
export const APPENDIX_COUNT = APPENDIX.length;

export const isMain = (index: number) => index < MAIN_COUNT;
export const indexOfId = (id: string) => SLIDES.findIndex((s) => s.id === id.toLowerCase());
