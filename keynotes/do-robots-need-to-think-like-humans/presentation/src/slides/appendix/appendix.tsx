/* Student appendix A1–A5 — outside the 20-minute keynote clock.
 * Content from narrative/ENGINEERING_AND_STUDENT_ADDENDUM.md §4–5. */
import { SlideFrame } from '../../components/SlideKit';

/* ------------------------------------------------------------------ */
/* A1 — Physical AI Is an Engineering Team Sport                        */
/* ------------------------------------------------------------------ */
const DISCIPLINES = [
  { k: 'Mechanical', d: 'Structure, joints, grippers, compliance, materials', col: 'var(--physical)' },
  { k: 'Electrical / electronics', d: 'Sensing, power, motor drives, signal conditioning, embedded control', col: 'var(--ok)' },
  { k: 'Instrumentation', d: 'Calibration, force measurement, uncertainty, data acquisition', col: 'var(--violet)' },
  { k: 'Computer science / AI', d: 'Perception, state estimation, prediction, planning, learning', col: 'var(--predict)' },
  { k: 'Mechatronics / robotics', d: 'Integration, calibration, control, testing and safety', col: 'var(--paper)' },
];

export function A1Team() {
  return (
    <SlideFrame note="Also: materials and manufacturing — flexible sensor substrates, compliant materials, additive manufacture, durability">
      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 64, alignItems: 'center', flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {DISCIPLINES.map((d) => (
            <div key={d.k} className="card" style={{ padding: '18px 28px', borderLeft: `6px solid ${d.col}` }}>
              <div style={{ fontFamily: 'var(--f-display)', fontSize: 32, fontWeight: 600, color: d.col }}>{d.k}</div>
              <div style={{ fontSize: 24, marginTop: 4 }}>{d.d}</div>
            </div>
          ))}
          <div className="mono muted" style={{ fontSize: 20, textAlign: 'center', marginTop: 6, letterSpacing: '0.12em' }}>
            ↓ ONE PHYSICAL INTELLIGENCE SYSTEM ↓
          </div>
        </div>
        <div>
          <p className="mono c-physical" style={{ fontSize: 22, letterSpacing: '0.14em', margin: 0 }}>
            NO SINGLE DISCIPLINE BUILDS A CAPABLE PHYSICAL AGENT
          </p>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: 58, fontWeight: 600, lineHeight: 1.1, margin: '24px 0 0', letterSpacing: '-0.02em' }}>
            You do not need to build a humanoid.
          </p>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: 58, fontWeight: 600, lineHeight: 1.1, margin: '18px 0 0', letterSpacing: '-0.02em' }}>
            You need to solve <span className="c-physical">one measurable</span> physical-interaction problem.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* A2–A4 — Project slides                                               */
/* ------------------------------------------------------------------ */
interface Project {
  name: string;
  d: string;
}
function ProjectSlide({ projects, measure, feasibility, tone }: { projects: Project[]; measure: string; feasibility: string; tone: string }) {
  return (
    <SlideFrame>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
        {projects.map((p, i) => (
          <div key={p.name} className="card" style={{ padding: '24px 30px', display: 'grid', gridTemplateColumns: '64px 1fr', gap: 18 }}>
            <span className="mono" style={{ fontSize: 40, color: tone, lineHeight: 1 }}>
              {i + 1}
            </span>
            <div>
              <div style={{ fontFamily: 'var(--f-display)', fontSize: 34, fontWeight: 600 }}>{p.name}</div>
              <div style={{ fontSize: 25, lineHeight: 1.35, marginTop: 8, color: 'var(--muted)' }}>{p.d}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 30 }}>
        <div>
          <div className="mono" style={{ fontSize: 20, letterSpacing: '0.14em', color: tone }}>
            MEASURE
          </div>
          <p style={{ fontSize: 27, lineHeight: 1.4, margin: '8px 0 0' }}>{measure}</p>
        </div>
        <div style={{ borderLeft: '3px solid var(--line-2)', paddingLeft: 28 }}>
          <div className="mono muted" style={{ fontSize: 20, letterSpacing: '0.14em' }}>
            FEASIBILITY NOTE
          </div>
          <p style={{ fontSize: 24, lineHeight: 1.4, margin: '8px 0 0', color: 'var(--muted)' }}>{feasibility}</p>
        </div>
      </div>
    </SlideFrame>
  );
}

export function A2Mechanical() {
  return (
    <ProjectSlide
      tone="var(--physical)"
      projects={[
        { name: 'Two-finger compliant gripper', d: 'Servo- or tendon-driven; compare rigid and compliant fingertips on objects of different shapes.' },
        { name: 'Underactuated finger', d: 'Linkages, springs or tendon routing so one actuator adapts to object geometry.' },
        { name: 'Variable-compliance experiment', d: 'Fixed stiffness vs an adjustable spring/preload mechanism; measure grasp stability and deformation.' },
        { name: 'Deformable-object manipulation', d: 'A cable, cloth strip or flexible tube: see how shape change makes perception and planning harder.' },
      ]}
      measure="Grasp success · object damage / slip · maximum applied force · repeatability · cycle time · recovery after disturbance"
      feasibility="Begin with one finger or a two-finger gripper, not a five-finger hand. 3D printing helps prototyping — assess layer orientation, fatigue, friction, backlash and replaceable wear parts."
    />
  );
}

export function A3Electronics() {
  return (
    <ProjectSlide
      tone="var(--ok)"
      projects={[
        { name: 'Instrumented fingertip', d: 'Force-sensitive resistor or a simple resistive/capacitive pad; calibrate against known loads.' },
        { name: 'Slip detection', d: 'Combine the fingertip signal with motor position/current or vibration; detect slip onset and adjust grip.' },
        { name: 'Sensor-fusion logger', d: 'Time-align camera, encoder, IMU and force data; quantify the effect of timestamp offset and dropout.' },
        { name: 'Contact-aware motor controller', d: 'Current/force limits, watchdog and emergency stop; test sensor failure and lost communication.' },
      ]}
      measure="Calibration error · drift · noise · sampling and response latency · slip-detection precision/recall · control stability · safe-stop behaviour"
      feasibility="A low-cost FSR is not a high-resolution tactile skin — good for basic force/contact experiments. Event cameras and optical tactile sensors are stretch goals, not prerequisites."
    />
  );
}

export function A4AI() {
  return (
    <ProjectSlide
      tone="var(--predict)"
      projects={[
        { name: 'Predict before pushing', d: 'In a simple simulator, learn or fit a model of an object’s motion under a push; compare predicted vs observed.' },
        { name: 'Reactive vs predictive', d: 'A direct reactive controller vs a simple action-conditioned predictor on the same controlled task.' },
        { name: 'Visual-tactile grasp correction', d: 'Camera for the approach, fingertip sensor for post-contact adjustment.' },
        { name: 'Failure and recovery benchmark', d: 'Introduce displacement, slip, occlusion or sensor dropout; does the robot detect it and recover?' },
      ]}
      measure="Task completion · prediction error · retries · recovery success · worst-case failure · latency · safety violations"
      feasibility="A student world model can be a small learned dynamics model or a structured state-transition model — not a giant generative model. The point: does predicting consequences beat a defined baseline?"
    />
  );
}

/* ------------------------------------------------------------------ */
/* A5 — How to Turn a Project into Credible Research                    */
/* ------------------------------------------------------------------ */
const METHOD = [
  'State one hypothesis.',
  'Define a task and operating envelope.',
  'Establish a baseline (e.g. open-loop or vision-only).',
  'Change one meaningful factor — compliance, touch, prediction, fusion.',
  'Test on objects and conditions not used for tuning.',
  'Repeat enough trials to report variability, not the best run.',
  'Report failures, safety events and recovery — not only success.',
];
const METRICS = [
  'Task success rate + completion time',
  'Grasp stability · slip rate · object damage',
  'Force / torque peaks',
  'Prediction error + calibration',
  'Recovery rate after perturbation',
  'Sensor-to-action latency',
  'Energy use + thermal behaviour',
  'Repeatability across objects and trials',
];

export function A5Research() {
  return (
    <SlideFrame>
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 56 }}>
        <ol style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14, counterReset: 'm' }}>
          {METHOD.map((m, i) => (
            <li key={m} style={{ display: 'grid', gridTemplateColumns: '56px 1fr', fontSize: 30, lineHeight: 1.3 }}>
              <span className="mono c-physical">{i + 1}</span>
              <span>{m}</span>
            </li>
          ))}
        </ol>
        <div className="card" style={{ padding: '24px 30px' }}>
          <div className="mono muted" style={{ fontSize: 20, letterSpacing: '0.14em' }}>
            COMMON METRICS
          </div>
          <ul className="pill-list" style={{ gap: 10, marginTop: 14 }}>
            {METRICS.map((m) => (
              <li key={m} style={{ fontSize: 24, ['--bullet' as string]: 'var(--predict)' }}>
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="keyline" style={{ fontSize: 44, margin: '40px 0 0' }}>
        Do not start by asking how to build a humanoid. Start by asking: what physical uncertainty can I <span className="mark">measure, predict and reduce?</span>
      </p>
    </SlideFrame>
  );
}
