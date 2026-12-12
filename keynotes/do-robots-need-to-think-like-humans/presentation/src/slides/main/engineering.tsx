/* Engineering bridge: how physical intelligence is realised in hardware (slides 13–16). */
import { useState } from 'react';
import { Cup, CUP_BODY } from '../../components/Cup';
import { DASH, INK, INK2, INK3, InlineArrow, useArrow, useForceArrow, useHatch } from '../../components/Draw';
import { Reveal, Show, SlideFrame, useSlide, useStep } from '../../components/SlideKit';
import { PHOTOS } from '../../data/photos';
import { Checkpoint, CupNote } from '../../components/Thread';

/* ------------------------------------------------------------------ */
/* 13: The body is part of the intelligence                             */
/* ------------------------------------------------------------------ */
const CHAIN = [
  { k: 'Actuation', a: 'motor, torque', b: 'power and heat' },
  { k: 'Transmission', a: 'tendon, gear, linkage', b: 'friction and backlash' },
  { k: 'Compliance', a: 'spring, soft joint', b: 'yield and stiffness' },
  { k: 'Contact', a: 'fingertip on object', b: 'force and slip' },
];

type Stiff = 'rigid' | 'compliant' | 'adjustable';
const STIFF: Record<Stiff, { gain: string; cost: string }> = {
  rigid: { gain: 'precise, carries high load', cost: 'small contact patch; sensitive to impact and shape error' },
  compliant: { gain: 'adapts to shape, absorbs impact', cost: 'less precise, lower load, harder to model' },
  adjustable: { gain: 'stiffness tuned to each phase of the task', cost: 'more mass, complexity, hysteresis and wear' },
};

function StiffnessDemo({ mode }: { mode: Stiff }) {
  const soft = mode !== 'rigid';
  const pad = (side: -1 | 1) => {
    const x = side * 84;
    return soft ? (
      <path
        d={side < 0 ? `M${x - 34} -70 Q${x - 6} -20 ${x + 14} 0 Q${x - 6} 30 ${x - 34} 70 Z` : `M${x + 34} -70 Q${x + 6} -20 ${x - 14} 0 Q${x + 6} 30 ${x + 34} 70 Z`}
        fill="var(--fill)"
        stroke={INK}
        strokeWidth={2.5}
      />
    ) : (
      <rect x={side < 0 ? x - 46 : x + 6} y={-70} width={40} height={140} fill="var(--fill)" stroke={INK} strokeWidth={2.5} />
    );
  };
  return (
    <svg viewBox="-220 -110 440 220" style={{ width: '100%', height: 220 }} aria-hidden>
      <path d={CUP_BODY} transform="scale(0.85)" fill="var(--bg)" stroke="var(--accent)" strokeWidth={3} />
      {pad(-1)}
      {pad(1)}
      {/* contact patch, drawn heavy */}
      {soft ? (
        <>
          <path d="M-62 -34 Q-56 0 -60 34" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M62 -34 Q56 0 60 34" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-60} cy={-8} r={6} fill={INK} />
          <circle cx={60} cy={-8} r={6} fill={INK} />
        </>
      )}
      {mode === 'adjustable' && (
        <g>
          <path d="M-190 -50 V50 M-198 -40 L-190 -54 L-182 -40 M-198 40 L-190 54 L-182 40" stroke={INK} strokeWidth={2} fill="none" />
          <text x={-170} y={8} className="serif" fontStyle="italic" fontSize={26} fill={INK}>
            k
          </text>
        </g>
      )}
    </svg>
  );
}

export function S13Body() {
  const [mode, setMode] = useState<Stiff>('compliant');
  const { isStatic } = useSlide();
  return (
    <SlideFrame note="Compliance trades precision, load, control effort and durability against adaptability and impact tolerance" credits={[PHOTOS.shadowHand]}>
      <CupNote>a soft hand forgives a grasp a few millimetres off.</CupNote>
      <p className="text" style={{ fontSize: 34, maxWidth: 1500 }}>
        The model can predict the right grasp and the robot can still fail. The body is not a neutral output device.
      </p>

      <Reveal at={1} style={{ marginTop: 34 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          {CHAIN.map((c, i) => (
            <div key={c.k} style={{ display: 'flex', alignItems: 'flex-start' }}>
              {i > 0 && (
                <span style={{ padding: '14px 18px 0', color: 'var(--fg-2)' }}>
                  <InlineArrow w={44} />
                </span>
              )}
              <div style={{ width: 290 }}>
                <p className="statement" style={{ fontSize: 36 }}>
                  {c.k}
                </p>
                <p style={{ fontSize: 25, margin: '6px 0 0' }}>{c.a}</p>
                <p className="small" style={{ marginTop: 2 }}>
                  limits: {c.b}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px 520px', gap: 48, marginTop: 40, alignItems: 'start' }}>
        <Reveal at={2} style={{ borderTop: '1.5px solid var(--rule)', paddingTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 26, fontWeight: 600 }}>Stiffness is a design choice</span>
            <div role="radiogroup" aria-label="Finger stiffness" style={{ display: 'flex', gap: 8 }}>
              {(['rigid', 'compliant', 'adjustable'] as Stiff[]).map((m) => (
                <button key={m} role="radio" aria-checked={mode === m} disabled={isStatic} onClick={() => setMode(m)} className="slide-btn" style={{ fontSize: 18, padding: '5px 12px' }}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <StiffnessDemo mode={mode} />
          <p style={{ fontSize: 23, margin: 0, lineHeight: 1.4 }}>
            Gains: {STIFF[mode].gain}.
            <br />
            <span className="fg-2">Costs: {STIFF[mode].cost}.</span>
          </p>
        </Reveal>
        <Reveal at={3}>
          <img src={PHOTOS.shadowHand.src} alt={PHOTOS.shadowHand.alt} style={{ display: 'block', width: '100%', height: 380, objectFit: 'cover', objectPosition: '50% 20%' }} />
        </Reveal>
        <Reveal at={3} style={{ alignSelf: 'center' }}>
          <p className="statement" style={{ fontSize: 40 }}>
            Mechanical design decides which actions are physically possible.
          </p>
          <p className="label" style={{ marginTop: 16 }}>
            In this hand, tendons, joints, fingertips and sensing were designed together.
          </p>
        </Reveal>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 14: Contact is where mechanics meets intelligence                    */
/* ------------------------------------------------------------------ */
// Tactile map intensities (5 rows × 8 cols), conceptual only. 5 = slipping.
const MAPS = {
  first: [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 1, 2, 2, 1, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ],
  stable: [
    [0, 1, 1, 2, 2, 1, 1, 0],
    [1, 2, 3, 3, 3, 3, 2, 1],
    [1, 2, 3, 4, 4, 3, 2, 1],
    [1, 2, 3, 3, 3, 3, 2, 1],
    [0, 1, 1, 2, 2, 1, 1, 0],
  ],
  slip: [
    [0, 0, 0, 1, 1, 0, 0, 0],
    [0, 1, 1, 2, 2, 1, 1, 0],
    [1, 2, 3, 3, 3, 3, 2, 1],
    [2, 3, 4, 4, 4, 4, 3, 2],
    [5, 5, 5, 5, 5, 5, 5, 5],
  ],
};

function ContactStage({ stage }: { stage: 'first' | 'stable' | 'slip' }) {
  const [force, forceDef] = useForceArrow(INK);
  const [arrow, arrowDef] = useArrow(INK);
  const [hatch, hatchDef] = useHatch(INK, 6);
  const squeeze = stage === 'first' ? 1 : stage === 'stable' ? 2 : 3;
  const fingerX = stage === 'first' ? 78 : 70;
  return (
    <svg viewBox="-200 -170 400 400" style={{ width: '100%', height: 280 }} aria-hidden>
      <defs>
        {forceDef}
        {arrowDef}
        {hatchDef}
      </defs>
      {stage === 'slip' && <Cup y={-10} scale={0.7} fill={0} ghost />}
      <Cup y={stage === 'slip' ? 14 : 0} scale={0.7} fill={0.55} />
      {[-1, 1].map((s) => (
        <rect key={s} x={s < 0 ? -fingerX - 36 : fingerX} y={-60} width={36} height={110} fill="var(--fill)" stroke={INK} strokeWidth={2.5} />
      ))}
      {/* normal force: line weight grows with squeeze */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M${s * (fingerX + 76 + squeeze * 14)} -5 H${s * (fingerX + 42)}`} stroke={INK} strokeWidth={2 + squeeze * 1.5} markerEnd={force} />
      ))}
      {/* friction holding the weight */}
      {stage !== 'first' && [-1, 1].map((s) => <path key={s} d={`M${s * (fingerX + 18)} 70 V-20`} stroke={INK2} strokeWidth={2} strokeDasharray="6 5" markerEnd={arrow} />)}
      {stage === 'slip' && (
        <>
          <path d="M0 -160 V-108" stroke={INK} strokeWidth={2.5} markerEnd={arrow} />
          <text x={14} y={-132} fontSize={22} fill={INK}>
            slip
          </text>
        </>
      )}
      {/* tactile map: darker = more pressure; hatched = slipping */}
      <g transform="translate(-96 120)">
        {MAPS[stage].map((row, r) =>
          row.map((v, c) => (
            <rect
              key={`${r}-${c}`}
              x={c * 24}
              y={r * 18}
              width={22}
              height={16}
              fill={v === 5 ? hatch : INK}
              fillOpacity={v === 5 ? 1 : 0.06 + v * 0.2}
              stroke={v === 5 ? INK : 'none'}
              strokeWidth={1}
            />
          )),
        )}
      </g>
    </svg>
  );
}

export function S14Contact() {
  const stages = [
    { s: 'first' as const, t: 'First contact', d: 'Contact forms.', at: 1 },
    { s: 'stable' as const, t: 'Stable grasp', d: 'Squeeze and friction hold the weight.', at: 2 },
    { s: 'slip' as const, t: 'Slip, then regrip', d: 'Touch reveals the slip; squeeze harder.', at: 3 },
  ];
  return (
    <SlideFrame note="Conceptual sequence. A simple two-finger gripper can be the correct engineering answer" credits={[PHOTOS.conformalGripper]}>
      <p className="statement" style={{ fontSize: 40, fontWeight: 400 }}>
        Dexterity is not just moving fingers. It is controlling contact.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 56, marginTop: 24 }}>
        {stages.map((st, i) => (
          <Reveal key={st.s} at={st.at}>
            <ContactStage stage={st.s} />
            <p style={{ fontSize: 30, margin: '10px 0 0', fontWeight: 600 }}>
              <span className="fg-3" style={{ fontWeight: 400, marginRight: 14 }}>
                {i + 1}
              </span>
              {st.t}
            </p>
            <p className="label" style={{ marginTop: 2 }}>
              {st.d}
            </p>
          </Reveal>
        ))}
      </div>
      <Reveal at={4} style={{ marginTop: 26, display: 'grid', gridTemplateColumns: '300px 1fr', gap: 40, alignItems: 'center', borderTop: '1.5px solid var(--rule)', paddingTop: 20 }}>
        <img src={PHOTOS.conformalGripper.src} alt={PHOTOS.conformalGripper.alt} style={{ display: 'block', width: '100%', height: 150, objectFit: 'cover' }} />
        <p className="text" style={{ fontSize: 28 }}>
          Fingertip shape, tendon routing, compliance and touch sensing are designed together. This NASA gripper conforms to whatever is pressed into it.
        </p>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 15: A robot needs more than eyes                                     */
/* ------------------------------------------------------------------ */
interface Lane {
  k: string;
  d: string;
  ticks: number[];
  gap?: [number, number];
  specialised?: boolean;
}
const span = (n: number, from = 0, to = 1) => Array.from({ length: n }, (_, i) => from + ((to - from) * i) / (n - 1));
const LANES: Lane[] = [
  { k: 'Camera and depth', d: 'scene and geometry', ticks: span(7) },
  { k: 'Force and torque', d: 'loads during interaction', ticks: span(26) },
  { k: 'Touch', d: 'contact, pressure, slip', ticks: span(22).filter((t) => t < 0.52 || t > 0.66), gap: [0.53, 0.65] },
  { k: 'Encoders and IMU', d: 'the body’s own motion', ticks: span(34) },
  { k: 'Event camera', d: 'fast changes; specialised', ticks: [0.04, 0.07, 0.08, 0.22, 0.41, 0.43, 0.44, 0.46, 0.7, 0.71, 0.9, 0.93], specialised: true },
];

export function S15Sensors() {
  const step = useStep();
  const [arrow, arrowDef] = useArrow(INK);
  const [hatch, hatchDef] = useHatch(INK3, 8);
  const X0 = 380;
  const X1 = 1020;
  const laneH = 84;
  return (
    <SlideFrame note="Choose sensors for the task. Not every robot needs every one">
      <CupNote>vision finds the handle; touch feels it slip.</CupNote>
      <p className="text" style={{ fontSize: 34, maxWidth: 1500 }}>
        Vision tells a robot what it can see. Touch, force and its sense of its own body tell it what is happening during contact.
      </p>
      <svg viewBox="0 0 1700 470" style={{ width: '100%', height: 470, marginTop: 26 }} role="img" aria-label="Five sensor streams sampled at different rates, one with a dropout, aligned on a shared clock and fused into a state estimate with a confidence.">
        <defs>
          {arrowDef}
          {hatchDef}
        </defs>
        {LANES.map((l, i) => {
          const y = 20 + i * laneH;
          return (
            <g key={l.k}>
              <text x={0} y={y + 34} fontSize={30} fontWeight={600} fill={INK}>
                {l.k}
              </text>
              <text x={0} y={y + 64} fontSize={22} fill={INK2}>
                {l.d}
              </text>
              <Show at={1}>
                <line x1={X0} y1={y + 40} x2={X1} y2={y + 40} stroke="var(--rule)" strokeWidth={1.5} />
                {l.ticks.map((t, j) => (
                  <line key={j} x1={X0 + t * (X1 - X0)} y1={y + 26} x2={X0 + t * (X1 - X0)} y2={y + 54} stroke={l.specialised ? INK2 : INK} strokeWidth={2.5} />
                ))}
                {l.gap && (
                  <>
                    <rect x={X0 + l.gap[0] * (X1 - X0)} y={y + 20} width={(l.gap[1] - l.gap[0]) * (X1 - X0)} height={40} fill={hatch} stroke={INK} strokeWidth={1.25} />
                    <text x={X0 + ((l.gap[0] + l.gap[1]) / 2) * (X1 - X0)} y={y + 12} textAnchor="middle" fontSize={19} fill={INK}>
                      dropout
                    </text>
                  </>
                )}
                <path d={`M${X1 + 10} ${y + 40} C${X1 + 120} ${y + 40} ${X1 + 120} 215 ${X1 + 186} 215`} fill="none" stroke={INK3} strokeWidth={1.5} />
              </Show>
            </g>
          );
        })}
        <Show at={2}>
          {/* the shared clock sweeps across all streams */}
          <line x1={X0} y1={6} x2={X0} y2={440} stroke="var(--accent)" strokeWidth={2}>
            {step >= 2 && <animate attributeName="x1" values={`${X0};${X1};${X0}`} dur="6s" repeatCount="indefinite" />}
            {step >= 2 && <animate attributeName="x2" values={`${X0};${X1};${X0}`} dur="6s" repeatCount="indefinite" />}
          </line>
          <text x={(X0 + X1) / 2} y={462} textAnchor="middle" fontSize={21} fill={INK2}>
            one clock, different rates, events that arrive out of step
          </text>
          <rect x={X1 + 190} y={150} width={230} height={130} fill="none" stroke={INK} strokeWidth={2} />
          <text x={X1 + 305} y={208} textAnchor="middle" fontSize={28} fontWeight={600} fill={INK}>
            Time-aligned
          </text>
          <text x={X1 + 305} y={242} textAnchor="middle" fontSize={28} fontWeight={600} fill={INK}>
            fusion
          </text>
          <path d={`M${X1 + 422} 215 H${X1 + 468}`} stroke={INK} strokeWidth={2} markerEnd={arrow} />
          <rect x={X1 + 476} y={140} width={200} height={150} fill="var(--fill)" stroke={INK} strokeWidth={2.5} />
          <text x={X1 + 576} y={200} textAnchor="middle" fontSize={28} fontWeight={600} fill={INK}>
            State
          </text>
          <text x={X1 + 576} y={234} textAnchor="middle" fontSize={28} fontWeight={600} fill={INK}>
            estimate
          </text>
          <text x={X1 + 576} y={268} textAnchor="middle" fontSize={21} fill={INK2}>
            with confidence
          </text>
        </Show>
      </svg>
      <Reveal at={3} style={{ marginTop: 18 }}>
        <p style={{ fontSize: 28, margin: 0 }}>
          <b style={{ fontWeight: 600 }}>Fusion is an engineering problem: </b>
          <span className="fg-2">calibration, coordinate frames, timestamps, sampling rates, noise, drift, bandwidth and missing data.</span>
        </p>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 16: Two time scales, one physical system                             */
/* ------------------------------------------------------------------ */
function Dial({ period, stalled }: { period: number; stalled?: boolean }) {
  return (
    <svg viewBox="-40 -40 80 80" width={80} height={80} aria-hidden>
      <circle r={34} fill="none" stroke={INK} strokeWidth={2} strokeDasharray={stalled ? DASH : undefined} />
      {[0, 90, 180, 270].map((a) => (
        <line key={a} x1={0} y1={-34} x2={0} y2={-28} stroke={INK} strokeWidth={2} transform={`rotate(${a})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-26} stroke={INK} strokeWidth={3} strokeLinecap="round">
        {!stalled && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${period}s`} repeatCount="indefinite" />}
      </line>
      <circle r={4} fill={INK} />
    </svg>
  );
}

export function S16TimeScales() {
  const step = useStep();
  const { isStatic } = useSlide();
  const [toggled, setStalled] = useState(false);
  // Build 4 (clicker) stalls the model; the button does the same by mouse at build 3.
  const stalled = toggled || step >= 4;
  const tier = (at: number, title: string, verbs: string, hw: string, period: number, isStalled = false) => (
    <Reveal at={at}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '96px 1fr 340px',
          gap: 26,
          alignItems: 'center',
          borderTop: '1.5px solid var(--rule)',
          padding: '18px 0',
          opacity: isStalled ? 0.4 : 1,
          transition: 'opacity 240ms',
        }}
      >
        <Dial period={period} stalled={isStalled} />
        <div>
          <p className="statement" style={{ fontSize: 36 }}>
            {title}
          </p>
          <p style={{ fontSize: 27, margin: '4px 0 0' }}>{verbs}</p>
        </div>
        <p className="small" style={{ textAlign: 'right', margin: 0 }}>
          {hw}
        </p>
      </div>
    </Reveal>
  );
  return (
    <SlideFrame note="Conceptual layering. Exact partitioning and rates depend on the actuator, the dynamics and the safety case">
      <CupNote>the empty-cup jerk is this fast loop: it corrects before the planner knows.</CupNote>
      <Checkpoint
        act="Act 3"
        answer={<>No. Perceiving, acting and checking live in <span className="mark">the body, the sensors and the control loops,</span> not only in a model that thinks.</>}
        focus={['Perceive', 'Act', 'Check']}
        note="Physical intelligence is the whole pattern, engineered as one system."
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 56, flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {tier(1, stalled ? 'High-level model: stalled, no new plan' : 'High-level model', 'Understand, predict, plan, choose', 'Edge GPU or accelerator, depending on the system', 6, stalled)}
          {tier(2, 'Real-time control', 'Close feedback loops on motion and force', 'Real-time controller, microcontroller or drive', 0.7)}
          {tier(3, stalled ? 'Independent safety: holding a safe state' : 'Independent safety', 'Limits, watchdogs, interlocks, emergency stop', 'Does not depend on the AI model', 0.7)}
          <div style={{ borderTop: '1.5px solid var(--rule)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30 }}>
          <Reveal at={2}>
            <p className="statement" style={{ fontSize: 40 }}>
              Real-time loops cannot wait for a large model.
            </p>
          </Reveal>
          <Reveal at={3}>
            <p className="statement" style={{ fontSize: 40 }}>
              Safety has to survive the model failing.
            </p>
          </Reveal>
          {step === 3 && !isStatic && (
            <button className="slide-btn" onClick={() => setStalled((s) => !s)} aria-pressed={stalled} style={{ alignSelf: 'flex-start' }}>
              {stalled ? 'Restore the model' : 'Stall the model'}
            </button>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
