/* Student appendix A1–A5: outside the 20-minute keynote clock.
 * Content from narrative/ENGINEERING_AND_STUDENT_ADDENDUM.md §4–5. */
import { SlideFrame } from '../../components/SlideKit';

const rowStyle = { borderTop: '1.5px solid var(--rule)', padding: '16px 0' } as const;

/* ------------------------------------------------------------------ */
/* A0: Divider between the keynote and the student addendum             */
/* ------------------------------------------------------------------ */
export function A0Divider() {
  return (
    <SlideFrame bare>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', borderLeft: '6px solid var(--accent)', paddingLeft: 64 }}>
        <p className="label" style={{ fontSize: 28, margin: 0 }}>
          End of the keynote
        </p>
        <p className="statement" style={{ fontSize: 128, margin: '16px 0 0', lineHeight: 1 }}>
          Addendum
        </p>
        <p style={{ fontSize: 40, lineHeight: 1.35, color: 'var(--fg-2)', margin: '40px 0 0', maxWidth: 1300 }}>
          For students: projects you can build, and how to make them research.
        </p>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* A1: Physical AI is an engineering team sport                         */
/* ------------------------------------------------------------------ */
const DISCIPLINES = [
  { k: 'Mechanical', d: 'structure, joints, grippers, compliance, materials' },
  { k: 'Electronics', d: 'sensing, power, motor drives, signal conditioning, embedded control' },
  { k: 'Instrumentation', d: 'calibration, force measurement, uncertainty, data acquisition' },
  { k: 'Computer science and AI', d: 'perception, state estimation, prediction, planning, learning' },
  { k: 'Mechatronics', d: 'integration, control, testing and safety' },
];

export function A1Team() {
  return (
    <SlideFrame note="Materials and manufacturing matter too: flexible sensor substrates, compliant materials, additive manufacture, durability">
      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 80, alignItems: 'center', flex: 1 }}>
        <div>
          {DISCIPLINES.map((d) => (
            <div key={d.k} style={rowStyle}>
              <p style={{ fontSize: 30, fontWeight: 600, margin: 0 }}>{d.k}</p>
              <p className="label" style={{ fontSize: 24, marginTop: 2 }}>
                {d.d}
              </p>
            </div>
          ))}
        </div>
        <div>
          <p className="label">No single discipline builds a capable physical agent.</p>
          <p className="statement" style={{ fontSize: 56, marginTop: 28 }}>
            You do not need to build a humanoid.
          </p>
          <p className="statement" style={{ fontSize: 56, marginTop: 18 }}>
            You need to solve one measurable physical-interaction problem.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* A2–A4: project slides                                                */
/* ------------------------------------------------------------------ */
interface Project {
  name: string;
  d: string;
}
function ProjectSlide({ projects, measure, feasibility }: { projects: Project[]; measure: string; feasibility: string }) {
  return (
    <SlideFrame>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', columnGap: 64 }}>
        {projects.map((p, i) => (
          <div key={p.name} style={{ ...rowStyle, display: 'grid', gridTemplateColumns: '48px 1fr', gap: 12, padding: '22px 0' }}>
            <span className="fg-3" style={{ fontSize: 32, lineHeight: 1.2 }}>
              {i + 1}
            </span>
            <div>
              <p className="statement" style={{ fontSize: 34 }}>
                {p.name}
              </p>
              <p className="label" style={{ fontSize: 25, marginTop: 8 }}>
                {p.d}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginTop: 24, borderTop: '1.5px solid var(--fg)', paddingTop: 22 }}>
        <div>
          <p style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>What to measure</p>
          <p style={{ fontSize: 26, lineHeight: 1.4, margin: '6px 0 0' }}>{measure}</p>
        </div>
        <div>
          <p style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>Keep it feasible</p>
          <p className="label" style={{ fontSize: 24, lineHeight: 1.4, marginTop: 6 }}>
            {feasibility}
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

export function A2Mechanical() {
  return (
    <ProjectSlide
      projects={[
        { name: 'Two-finger compliant gripper', d: 'Servo or tendon driven; compare rigid and compliant fingertips on objects of different shapes.' },
        { name: 'Underactuated finger', d: 'Linkages, springs or tendon routing so that one actuator adapts to the object’s shape.' },
        { name: 'Variable-compliance experiment', d: 'Fixed stiffness against an adjustable spring or preload; measure grasp stability and deformation.' },
        { name: 'Deformable objects', d: 'A cable, cloth strip or flexible tube: see how changing shape makes perception and planning harder.' },
      ]}
      measure="Grasp success, slip and damage, peak force, repeatability, cycle time, and recovery after a disturbance."
      feasibility="Start with one finger or a two-finger gripper, not a five-finger hand. 3D printing helps, but check layer orientation, fatigue, friction, backlash and replaceable wear parts."
    />
  );
}

export function A3Electronics() {
  return (
    <ProjectSlide
      projects={[
        { name: 'Instrumented fingertip', d: 'A force-sensitive resistor or a simple resistive or capacitive pad, calibrated against known loads.' },
        { name: 'Slip detection', d: 'Combine the fingertip signal with motor position, current or vibration; detect slip and adjust the grip.' },
        { name: 'Sensor-fusion logger', d: 'Time-align camera, encoder, IMU and force data; measure what timestamp offset and dropout do.' },
        { name: 'Contact-aware motor control', d: 'Current and force limits, a watchdog and an emergency stop; test sensor failure and lost communication.' },
      ]}
      measure="Calibration error, drift, noise, latency, slip-detection precision and recall, control stability, and safe-stop behaviour."
      feasibility="A low-cost FSR is not a high-resolution tactile skin, but it is enough for basic force and contact experiments. Event cameras and optical tactile sensors are stretch goals."
    />
  );
}

export function A4AI() {
  return (
    <ProjectSlide
      projects={[
        { name: 'Predict before pushing', d: 'In a simple simulator, fit a model of how an object moves when pushed; compare prediction with observation.' },
        { name: 'Reactive or predictive?', d: 'A reactive controller against a simple action-conditioned predictor, on the same task.' },
        { name: 'Visual-tactile grasp correction', d: 'The camera guides the approach; a fingertip sensor corrects the grasp after contact.' },
        { name: 'Failure and recovery benchmark', d: 'Introduce displacement, slip, occlusion or sensor dropout. Does the robot notice and recover?' },
      ]}
      measure="Task completion, prediction error, retries, recovery success, worst-case failure, latency and safety violations."
      feasibility="A student world model can be a small learned dynamics model or a structured state-transition model. The question is whether predicting consequences beats a defined baseline."
    />
  );
}

/* ------------------------------------------------------------------ */
/* A5: How to turn a project into credible research                     */
/* ------------------------------------------------------------------ */
const METHOD = [
  'State one hypothesis.',
  'Define the task and its operating envelope.',
  'Set a baseline, for example open-loop or vision-only.',
  'Change one meaningful factor: compliance, touch, prediction or fusion.',
  'Test on objects and conditions not used for tuning.',
  'Repeat enough trials to report variability, not the best run.',
  'Report failures, safety events and recovery, not only success.',
];
const METRICS = [
  'task success rate and completion time',
  'grasp stability, slip rate, object damage',
  'peak force and torque',
  'prediction error and calibration',
  'recovery rate after a perturbation',
  'sensor-to-action latency',
  'energy use and heat',
  'repeatability across objects and trials',
];

export function A5Research() {
  return (
    <SlideFrame>
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 80 }}>
        <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {METHOD.map((m, i) => (
            <li key={m} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', fontSize: 30, lineHeight: 1.3 }}>
              <span className="fg-3">{i + 1}</span>
              <span>{m}</span>
            </li>
          ))}
        </ol>
        <div style={{ borderLeft: '1.5px solid var(--rule)', paddingLeft: 48 }}>
          <p style={{ fontSize: 26, fontWeight: 600, margin: 0 }}>Common measures</p>
          <ul className="list" style={{ gap: 10, marginTop: 16 }}>
            {METRICS.map((m) => (
              <li key={m} style={{ fontSize: 25 }}>
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="keyline" style={{ fontSize: 44, marginTop: 44 }}>
        Do not start by asking how to build a humanoid. Ask what physical uncertainty you can <span className="mark">measure, predict and reduce.</span>
      </p>
    </SlideFrame>
  );
}
