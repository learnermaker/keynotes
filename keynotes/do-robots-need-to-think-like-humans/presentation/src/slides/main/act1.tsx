/* Act 1 — Provocation and the intelligence gap (slides 1–5). */
import { Cup, Gripper } from '../../components/Cup';
import { FixedArm, Humanoid, MobileManipulator, Specialised } from '../../components/Figures';
import { ClipChip } from '../../components/MediaSlot';
import { KeyLine, Reveal, SlideFrame, useStep } from '../../components/SlideKit';
import { mediaFor } from '../../data/media';

/* ------------------------------------------------------------------ */
/* 01 — Do Robots Need to Think Like Humans?                           */
/* ------------------------------------------------------------------ */
export function S01Title() {
  const step = useStep();
  return (
    <SlideFrame bare className="s01">
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', left: -112, top: -88, width: 1920, height: 1080 }} role="img" aria-label="A humanoid robot looks at an ordinary cup on a workbench.">
        <line x1={1100} y1={850} x2={1880} y2={850} stroke="var(--line-2)" strokeWidth={4} />
        <rect x={1500} y={850} width={380} height={18} fill="var(--ink-3)" stroke="var(--line-2)" strokeWidth={3} />
        <Humanoid x={1320} y={850} scale={1.25} />
        <Cup x={1720} y={746} scale={0.62} fill={0.5} />
        <path d="M1370 357 L1670 690" stroke="var(--predict)" strokeWidth={2.5} className="flow" fill="none" opacity={0.8} />
        <g className="pulse">
          <circle cx={1720} cy={746} r={110} fill="none" stroke="var(--predict)" strokeWidth={2} strokeDasharray="6 10" />
          <text x={1800} y={620} className="t-display" fontSize={84} fontWeight={600} fill="var(--predict)">
            ?
          </text>
        </g>
      </svg>

      <div style={{ position: 'absolute', left: 0, top: 120, width: 1020 }}>
        <div style={{ position: 'absolute', top: 160, opacity: step >= 1 ? 0 : 1, transition: 'opacity 500ms', pointerEvents: 'none' }} aria-hidden={step >= 1}>
          <p className="mono" style={{ fontSize: 24, letterSpacing: '0.16em', color: 'var(--muted)', textTransform: 'uppercase', margin: 0 }}>
            Imagine…
          </p>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: 84, lineHeight: 1.05, fontWeight: 600, margin: '24px 0 0', letterSpacing: '-0.02em' }}>
            Does looking human make a robot <span className="c-predict">intelligent?</span>
          </p>
        </div>

        <Reveal at={1}>
          <p className="mono" style={{ fontSize: 22, letterSpacing: '0.16em', color: 'var(--physical)', textTransform: 'uppercase', margin: 0 }}>
            Keynote · GSIRE 2.0 / AKRASC 4.0
          </p>
          <h1 style={{ fontFamily: 'var(--f-display)', fontSize: 104, lineHeight: 0.98, fontWeight: 600, letterSpacing: '-0.03em', margin: '28px 0 0' }}>
            Do Robots Need to <span className="c-predict">Think</span> Like Humans to Work in Our World?
          </h1>
          <p style={{ fontSize: 32, lineHeight: 1.35, color: 'var(--muted)', margin: '40px 0 0', maxWidth: 900 }}>
            Beyond Humanoid Robotics: World Models, Physical Intelligence and the Future of Autonomous Systems
          </p>
          <p className="mono" style={{ fontSize: 20, color: 'var(--dim)', margin: '56px 0 0', letterSpacing: '0.06em' }}>
            IEEE Robotics and Automation Society · Kerala Chapter
          </p>
        </Reveal>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — A Human-Shaped Body Is a Design Choice                          */
/* ------------------------------------------------------------------ */
const FORMS = [
  { name: 'Humanoid', use: 'Human-designed spaces', Fig: Humanoid, scale: 0.52, tone: 'var(--predict)' },
  { name: 'Mobile manipulator', use: 'Moving work across spaces', Fig: MobileManipulator, scale: 0.82, tone: 'var(--ok)' },
  { name: 'Fixed arm', use: 'Precise repetitive workcells', Fig: FixedArm, scale: 0.78, tone: 'var(--physical)' },
  { name: 'Specialised', use: 'Purpose-built capability', Fig: Specialised, scale: 0.8, tone: 'var(--violet)' },
];

export function S02Body() {
  const clip = mediaFor('2')[0];
  return (
    <SlideFrame note="Form follows task — original diagram after assets/diagrams/embodiment-spectrum.svg">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
        {FORMS.map(({ name, use, Fig, scale, tone }) => (
          <div key={name} className="card" style={{ padding: '18px 24px 24px', borderTop: `4px solid ${tone}` }}>
            <svg viewBox="-200 -280 400 300" style={{ width: '100%', height: 240 }} aria-hidden>
              <line x1={-180} y1={0} x2={180} y2={0} stroke="var(--line)" strokeWidth={3} />
              <Fig scale={scale} />
            </svg>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 34, fontWeight: 600 }}>{name}</div>
            <div className="muted" style={{ fontSize: 24, marginTop: 6 }}>
              {use}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 64, marginTop: 52, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Reveal at={1}>
            <p style={{ fontFamily: 'var(--f-display)', fontSize: 60, fontWeight: 600, margin: 0, letterSpacing: '-0.02em' }}>
              Form <span className="c-physical">≠</span> intelligence
            </p>
          </Reveal>
          <Reveal at={2}>
            <p style={{ fontSize: 38, margin: 0 }}>
              Human-like body <span className="c-physical">≠</span> human-like understanding
            </p>
          </Reveal>
          <Reveal at={3}>
            <p style={{ fontSize: 38, margin: 0 }}>Capability is task- and environment-dependent</p>
          </Reveal>
        </div>
        <Reveal at={3} className="card" style={{ padding: '28px 32px' }}>
          <div className="mono muted" style={{ fontSize: 18, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Three separate variables
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 18, flexWrap: 'wrap' }}>
            {['Embodiment', 'Cognition', 'Task competence'].map((v, i) => (
              <span key={v} style={{ fontSize: 30, fontFamily: 'var(--f-display)', fontWeight: 600, color: ['var(--predict)', 'var(--violet)', 'var(--ok)'][i] }}>
                {v}
                {i < 2 && <span className="muted"> ·</span>}
              </span>
            ))}
          </div>
          {clip && (
            <div style={{ marginTop: 22 }}>
              <ClipChip clip={clip} />
            </div>
          )}
        </Reveal>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — The Cup Is Not a Simple Task                                    */
/* ------------------------------------------------------------------ */
interface Callout {
  label: string;
  q: string;
  at: number;
  side: 'l' | 'r';
  y: number;
  /** Anchor on the cup (SVG coords). */
  ax: number;
  ay: number;
}
const CUP_X = 848;
const CUP_Y = 300;
const CALLOUTS: Callout[] = [
  { label: 'Pose', q: 'Upright? Which way is the handle?', at: 1, side: 'l', y: 70, ax: CUP_X - 90, ay: CUP_Y - 128 },
  { label: 'Material', q: 'Ceramic or paper?', at: 1, side: 'r', y: 70, ax: CUP_X + 84, ay: CUP_Y - 90 },
  { label: 'Fill level', q: 'Full or empty?', at: 2, side: 'l', y: 210, ax: CUP_X - 70, ay: CUP_Y - 40 },
  { label: 'Centre of mass', q: 'Where is the weight?', at: 2, side: 'r', y: 210, ax: CUP_X, ay: CUP_Y + 40 },
  { label: 'Grip', q: 'Handle or body? Is the handle strong?', at: 3, side: 'r', y: 350, ax: CUP_X + 160, ay: CUP_Y - 10 },
  { label: 'Friction', q: 'Is the surface wet?', at: 3, side: 'l', y: 350, ax: CUP_X - 84, ay: CUP_Y + 40 },
  { label: 'Contact force', q: 'How much force is enough?', at: 4, side: 'l', y: 490, ax: CUP_X - 74, ay: CUP_Y + 100 },
  { label: 'Slip', q: 'What if it starts slipping?', at: 4, side: 'r', y: 490, ax: CUP_X + 70, ay: CUP_Y + 110 },
];

export function S03Cup() {
  const step = useStep();
  return (
    <SlideFrame note="Labels are explanatory, not measured values">
      <svg viewBox="0 0 1696 560" style={{ width: '100%', height: 560 }} role="img" aria-label="A cup recognised by a detector, with hidden physical variables revealed around it: pose, material, fill level, centre of mass, grip, friction, contact force and slip.">
        <Cup x={CUP_X} y={CUP_Y} scale={1.6} fill={0.62} />
        {/* recognition: the easy part */}
        <g opacity={step >= 1 ? 0.45 : 1} style={{ transition: 'opacity 500ms' }}>
          <rect x={CUP_X - 120} y={CUP_Y - 150} width={300} height={290} fill="none" stroke="var(--predict)" strokeWidth={3} rx={6} />
          <rect x={CUP_X - 120} y={CUP_Y - 190} width={210} height={40} fill="var(--predict)" rx={6} />
          <text x={CUP_X - 106} y={CUP_Y - 162} className="t-mono" fontSize={22} fontWeight={600} fill="var(--ink)">
            CUP · recognised
          </text>
        </g>
        {CALLOUTS.map((c) => {
          const visible = step >= c.at;
          const lx = c.side === 'l' ? 470 : 1226;
          const tx = c.side === 'l' ? 440 : 1256;
          const anchor = c.side === 'l' ? 'end' : 'start';
          return (
            <g key={c.label} style={{ opacity: visible ? 1 : 0, transition: 'opacity 500ms var(--ease)' }} aria-hidden={!visible}>
              <path d={`M${c.ax} ${c.ay} L${lx} ${c.y + 18}`} stroke="var(--physical)" strokeWidth={2} fill="none" opacity={0.7} />
              <circle cx={c.ax} cy={c.ay} r={8} fill="var(--physical)" />
              <text x={tx} y={c.y + 14} textAnchor={anchor} className="t-display" fontSize={38} fontWeight={600} fill="var(--physical)">
                {c.label}
              </text>
              <text x={tx} y={c.y + 52} textAnchor={anchor} fontSize={25} fill="var(--muted)">
                {c.q}
              </text>
            </g>
          );
        })}
      </svg>
      <Reveal at={5} style={{ marginTop: 20 }}>
        <KeyLine size={58}>
          Recognising a cup is not the same as knowing how to <span className="mark">pick it up.</span>
        </KeyLine>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — The Physical World Does Not Hold Still                          */
/* ------------------------------------------------------------------ */
const CHALLENGES = ['Partial observations', 'Hidden properties', 'Contact and friction', 'Unpredictable change', 'Errors that compound'];

export function S04World() {
  const step = useStep();
  const on = (n: number) => ({ opacity: step >= n ? 1 : 0, transition: 'opacity 500ms var(--ease)' });
  return (
    <SlideFrame note="Structured automation remains highly capable — the challenge is reliable operation in less structured settings">
      <div style={{ display: 'grid', gridTemplateColumns: '600px 1fr', gap: 56, alignItems: 'center', flex: 1 }}>
        <ol className="pill-list" style={{ gap: 30 }}>
          {CHALLENGES.map((c, i) => (
            <Reveal as="li" key={c} at={i + 1} style={{ fontSize: 40 }}>
              <span>
                <span className="mono c-physical" style={{ fontSize: 22, marginRight: 14 }}>
                  0{i + 1}
                </span>
                {c}
              </span>
            </Reveal>
          ))}
        </ol>
        <svg viewBox="0 0 960 660" style={{ width: '100%', height: 660 }} role="img" aria-label="A robot workspace. Overlays show an occluded view, an unknown weight, contact and friction at the gripper, a person entering, and prediction uncertainty that widens over time.">
          <defs>
            <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="14" stroke="var(--risk)" strokeWidth="3" opacity="0.5" />
            </pattern>
          </defs>
          {/* camera frustum */}
          <path d="M60 40 L560 300 L560 470 L60 120 Z" fill="var(--predict-soft)" stroke="var(--predict)" strokeWidth={1.5} strokeDasharray="6 8" />
          <rect x={20} y={40} width={60} height={40} rx={8} fill="var(--ink-3)" stroke="var(--predict)" strokeWidth={3} />
          <text x={20} y={28} className="t-mono" fontSize={18} fill="var(--predict)">
            CAMERA VIEW
          </text>
          {/* table */}
          <line x1={140} y1={470} x2={900} y2={470} stroke="var(--line-2)" strokeWidth={5} />
          {/* cup, drifting when the world changes */}
          <g style={{ transform: step >= 4 ? 'translateX(60px)' : 'none', transition: 'transform 900ms var(--ease)' }}>
            <Cup x={560} y={396} scale={0.9} fill={0.5} />
          </g>
          {step >= 4 && <Cup x={560} y={396} scale={0.9} fill={0} ghost opacity={0.5} />}
          {/* 1 occlusion */}
          <g style={on(1)}>
            <rect x={400} y={320} width={110} height={150} fill="url(#hatch)" stroke="var(--risk)" strokeWidth={3} rx={6} />
            <text x={455} y={305} textAnchor="middle" className="t-mono" fontSize={18} fill="var(--risk)">
              OCCLUDED
            </text>
          </g>
          {/* 2 hidden properties */}
          <g style={on(2)}>
            <text x={640} y={250} className="t-display" fontSize={44} fontWeight={600} fill="var(--physical)">
              ? kg
            </text>
            <text x={640} y={282} className="t-mono" fontSize={18} fill="var(--muted)">
              mass · fill · material
            </text>
          </g>
          {/* 3 contact */}
          <g style={on(3)}>
            <Gripper x={step >= 4 ? 620 : 560} y={430} gap={150} scale={0.82} color="var(--paper)" />
            <path d="M470 400 l-38 0 m0 0 l12 -9 m-12 9 l12 9" stroke="var(--physical)" strokeWidth={4} fill="none" />
            <text x={300} y={395} className="t-mono" fontSize={18} fill="var(--physical)">
              FRICTION?
            </text>
          </g>
          {/* 4 unpredictable change: a person enters */}
          <g style={on(4)}>
            <circle cx={905} cy={300} r={26} fill="none" stroke="var(--risk)" strokeWidth={4} />
            <path d="M905 330 L905 400 M905 345 L870 385 M905 400 L888 466 M905 400 L925 466" stroke="var(--risk)" strokeWidth={6} strokeLinecap="round" fill="none" />
            <path d="M940 340 h16 M942 362 h14" stroke="var(--risk)" strokeWidth={3} />
          </g>
          {/* 5 compounding error */}
          <g style={on(5)}>
            <text x={60} y={535} className="t-mono" fontSize={18} fill="var(--muted)">
              PREDICTION UNCERTAINTY OVER STEPS
            </text>
            <path d="M60 600 C300 595 600 570 900 535 L900 650 C600 625 300 610 60 610 Z" fill="var(--predict-soft)" />
            <path d="M60 605 C300 604 600 600 900 592" stroke="var(--predict)" strokeWidth={3} fill="none" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={60 + i * 168} cy={605 - i * 2.5} r={6} fill="var(--predict)" />
            ))}
          </g>
        </svg>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 05 — Thinking Means Anticipating Consequences                        */
/* ------------------------------------------------------------------ */
function PushFrame({ mode }: { mode: 'observe' | 'consider' | 'select' }) {
  // Top-down view of a table; the drop-off edge is on the right.
  const bx = 300;
  const by = 170;
  return (
    <svg viewBox="0 0 480 330" style={{ width: '100%', height: 300 }} aria-hidden>
      <rect x={20} y={20} width={400} height={290} rx={10} fill="var(--ink-2)" stroke="var(--line-2)" strokeWidth={3} />
      <line x1={420} y1={20} x2={420} y2={310} stroke="var(--risk)" strokeWidth={5} strokeDasharray="12 8" />
      <text x={438} y={170} className="t-mono" fontSize={16} fill="var(--risk)" transform="rotate(90 438 170)" textAnchor="middle">
        EDGE
      </text>
      {mode === 'consider' && (
        <>
          {/* push A: towards the edge → falls */}
          <rect x={bx + 90} y={by - 35} width={70} height={70} rx={8} fill="none" stroke="var(--risk)" strokeWidth={3} strokeDasharray="8 6" transform={`rotate(24 ${bx + 125} ${by})`} />
          <path d={`M${bx - 110} ${by} h70`} stroke="var(--risk)" strokeWidth={5} markerEnd="url(#arrR)" />
          <text x={bx + 150} y={by + 70} textAnchor="middle" fontSize={22} fill="var(--risk)" fontWeight={600}>
            ✕ falls
          </text>
          {/* push B: along the edge → stays */}
          <rect x={bx - 35} y={by - 140} width={70} height={70} rx={8} fill="none" stroke="var(--ok)" strokeWidth={3} strokeDasharray="8 6" />
          <path d={`M${bx} ${by + 120} v-70`} stroke="var(--ok)" strokeWidth={5} markerEnd="url(#arrG)" />
          <text x={bx - 60} y={by - 150} textAnchor="end" fontSize={22} fill="var(--ok)" fontWeight={600}>
            ✓ stays
          </text>
        </>
      )}
      <defs>
        <marker id="arrR" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--risk)" />
        </marker>
        <marker id="arrG" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--ok)" />
        </marker>
      </defs>
      <rect
        x={bx - 35}
        y={(mode === 'select' ? by - 105 : by) - 35}
        width={70}
        height={70}
        rx={8}
        fill="var(--physical-soft)"
        stroke="var(--physical)"
        strokeWidth={4}
      />
      {mode === 'select' && <rect x={bx - 35} y={by - 35} width={70} height={70} rx={8} fill="none" stroke="var(--line-2)" strokeWidth={2} strokeDasharray="6 6" />}
    </svg>
  );
}

export function S05Thinking() {
  const frames: { mode: 'observe' | 'consider' | 'select'; t: string; d: string; at: number }[] = [
    { mode: 'observe', t: '1 · Observe', d: 'A block near the edge', at: 1 },
    { mode: 'consider', t: '2 · Imagine two pushes', d: 'Predict each outcome first', at: 2 },
    { mode: 'select', t: '3 · Choose the safer one', d: 'Act, then check', at: 3 },
  ];
  return (
    <SlideFrame title={<>“Thinking” means anticipating consequences</>} note="Functional analogy — not a claim that human cognition runs an explicit physics simulation">
      <div style={{ display: 'flex', gap: 56, alignItems: 'baseline', flexWrap: 'wrap' }}>
        <p style={{ fontSize: 44, margin: 0, color: 'var(--muted)' }}>Not consciousness.</p>
        <p style={{ fontSize: 44, margin: 0, color: 'var(--muted)' }}>Not a human mind.</p>
        <Reveal at={1}>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: 56, fontWeight: 600, margin: 0 }} className="c-predict">
            Useful prediction before action.
          </p>
        </Reveal>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginTop: 44 }}>
        {frames.map((f) => (
          <Reveal key={f.t} at={f.at} className="card" style={{ padding: '22px 26px' }}>
            <PushFrame mode={f.mode} />
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 32, fontWeight: 600, marginTop: 10 }}>{f.t}</div>
            <div className="muted" style={{ fontSize: 24 }}>
              {f.d}
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  );
}
