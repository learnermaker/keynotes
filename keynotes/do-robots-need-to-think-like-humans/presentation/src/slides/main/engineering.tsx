/* Engineering bridge — how physical intelligence is realised in hardware (slides 13–16). */
import { useState } from 'react';
import { Cup, CUP_BODY } from '../../components/Cup';
import { Reveal, SlideFrame, useSlide, useStep } from '../../components/SlideKit';

const Arrow = ({ id, color }: { id: string; color: string }) => (
  <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0 0 L10 5 L0 10 z" fill={color} />
  </marker>
);

/* ------------------------------------------------------------------ */
/* 13 — The Body Is Part of the Intelligence                            */
/* ------------------------------------------------------------------ */
const CHAIN = [
  { k: 'Actuation', a: 'Motor / torque', b: 'Power + heat' },
  { k: 'Transmission', a: 'Tendon / gear / linkage', b: 'Friction + backlash' },
  { k: 'Compliance', a: 'Spring / soft joint', b: 'Yield + stiffness' },
  { k: 'Contact', a: 'Fingertip / object', b: 'Force + slip' },
];

type Stiff = 'rigid' | 'compliant' | 'adjustable';
const STIFF: Record<Stiff, { gain: string; cost: string }> = {
  rigid: { gain: 'Precise, high load', cost: 'Small contact patch; sensitive to impact and shape error' },
  compliant: { gain: 'Adapts to shape; absorbs impact', cost: 'Less precise; lower load; harder to model and control' },
  adjustable: { gain: 'Tune stiffness to the task phase', cost: 'Adds mass, complexity, hysteresis and wear' },
};

function StiffnessDemo({ mode }: { mode: Stiff }) {
  const soft = mode !== 'rigid';
  const pad = (side: -1 | 1) => {
    const x = side * 84;
    return soft ? (
      <path
        d={side < 0 ? `M${x - 34} -70 Q${x - 6} -20 ${x + 14} 0 Q${x - 6} 30 ${x - 34} 70 Z` : `M${x + 34} -70 Q${x + 6} -20 ${x - 14} 0 Q${x + 6} 30 ${x + 34} 70 Z`}
        fill="var(--physical-soft)"
        stroke="var(--physical)"
        strokeWidth={3}
      />
    ) : (
      <rect x={side < 0 ? x - 46 : x + 6} y={-70} width={40} height={140} rx={6} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={3} />
    );
  };
  return (
    <svg viewBox="-220 -120 440 240" style={{ width: '100%', height: 230 }} aria-hidden>
      <path d={CUP_BODY} transform="scale(0.85)" fill="var(--ink-2)" stroke="var(--paper)" strokeWidth={3} />
      {pad(-1)}
      {pad(1)}
      {/* contact patches */}
      {soft ? (
        <>
          <path d="M-62 -34 Q-56 0 -60 34" stroke="var(--ok)" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M62 -34 Q56 0 60 34" stroke="var(--ok)" strokeWidth={8} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-60} cy={-8} r={7} fill="var(--ok)" />
          <circle cx={60} cy={-8} r={7} fill="var(--ok)" />
        </>
      )}
      {mode === 'adjustable' && (
        <g className="pulse">
          <path d="M-190 -60 l20 0 l-10 -14 z M-190 60 l20 0 l-10 14 z" fill="var(--predict)" />
          <text x={-180} y={6} textAnchor="middle" className="t-mono" fontSize={18} fill="var(--predict)">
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
    <SlideFrame note="Compliance trades precision, load capacity, control complexity and durability against adaptability and impact tolerance">
      <p className="lede" style={{ margin: 0, fontSize: 34 }}>
        The model may predict the right grasp — <span className="c-physical">and the robot may still fail.</span> The body is not a neutral output device.
      </p>

      <Reveal at={1} style={{ marginTop: 34 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, alignItems: 'stretch' }}>
          {CHAIN.map((c, i) => (
            <div key={c.k} style={{ display: 'flex', alignItems: 'center' }}>
              <div className="card" style={{ flex: 1, padding: '24px 26px', borderTop: '4px solid var(--physical)' }}>
                <div style={{ fontFamily: 'var(--f-display)', fontSize: 38, fontWeight: 600 }}>{c.k}</div>
                <div style={{ fontSize: 25, marginTop: 6 }}>{c.a}</div>
                <div className="mono c-physical" style={{ fontSize: 19, marginTop: 6 }}>
                  {c.b}
                </div>
              </div>
              {i < 3 && (
                <span className="muted" style={{ fontSize: 40, padding: '0 10px' }} aria-hidden>
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </Reveal>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 34 }}>
        <Reveal at={2} className="card" style={{ padding: '20px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="mono muted" style={{ fontSize: 18, letterSpacing: '0.12em' }}>
              STIFFNESS IS A DESIGN VARIABLE
            </span>
            <div role="radiogroup" aria-label="Finger stiffness" style={{ display: 'flex', gap: 8 }}>
              {(['rigid', 'compliant', 'adjustable'] as Stiff[]).map((m) => (
                <button
                  key={m}
                  role="radio"
                  aria-checked={mode === m}
                  disabled={isStatic}
                  onClick={() => setMode(m)}
                  className="media-btn"
                  style={{ fontSize: 17, padding: '6px 14px', borderColor: mode === m ? 'var(--physical)' : undefined, color: mode === m ? 'var(--physical)' : undefined }}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <StiffnessDemo mode={mode} />
          <div style={{ fontSize: 24 }}>
            <span className="c-ok">+ {STIFF[mode].gain}</span>
            <span className="muted"> · − {STIFF[mode].cost}</span>
          </div>
        </Reveal>
        <Reveal at={3} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22 }}>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: 42, fontWeight: 600, margin: 0, lineHeight: 1.15 }}>
            Mechanical design sets the actions that are <span className="c-physical">physically possible.</span>
          </p>
          <ul className="pill-list" style={{ gap: 12 }}>
            <li style={{ fontSize: 28 }}>Mechanism and morphology: geometry makes some tasks easy</li>
            <li style={{ fontSize: 28 }}>Thermal, mass and energy limits bound every action</li>
          </ul>
        </Reveal>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 14 — Contact Is Where Mechanics Meets Intelligence                   */
/* ------------------------------------------------------------------ */
// Tactile map intensities (5 rows × 8 cols), conceptual only.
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
const heat = (v: number) => (v === 5 ? 'var(--risk)' : `rgba(255,179,71,${0.08 + v * 0.22})`);

function ContactStage({ stage }: { stage: 'first' | 'stable' | 'slip' }) {
  const squeeze = stage === 'first' ? 1 : stage === 'stable' ? 2 : 3;
  const fingerX = stage === 'first' ? 78 : 70;
  return (
    <svg viewBox="-200 -170 400 400" style={{ width: '100%', height: 270 }} aria-hidden>
      <defs>
        <Arrow id={`fa-${stage}`} color="var(--physical)" />
        <Arrow id={`fg-${stage}`} color="var(--ok)" />
        <Arrow id={`fr-${stage}`} color="var(--risk)" />
      </defs>
      {stage === 'slip' && <Cup y={-10} scale={0.7} fill={0} ghost opacity={0.5} />}
      <Cup y={stage === 'slip' ? 14 : 0} scale={0.7} fill={0.55} />
      {[-1, 1].map((s) => (
        <rect key={s} x={s < 0 ? -fingerX - 36 : fingerX} y={-60} width={36} height={110} rx={10} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={3} />
      ))}
      {/* normal forces */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M${s * (fingerX + 70 + squeeze * 14)} -5 H${s * (fingerX + 44)}`} stroke="var(--physical)" strokeWidth={4 + squeeze * 2} markerEnd={`url(#fa-${stage})`} />
      ))}
      {/* friction holding the weight */}
      {stage !== 'first' &&
        [-1, 1].map((s) => <path key={s} d={`M${s * (fingerX + 18)} 70 V${-20}`} stroke="var(--ok)" strokeWidth={4} markerEnd={`url(#fg-${stage})`} opacity={0.9} />)}
      {stage === 'slip' && <path d="M0 -160 V-104" stroke="var(--risk)" strokeWidth={5} markerEnd={`url(#fr-${stage})`} />}
      {/* tactile map */}
      <g transform="translate(-96 120)">
        {MAPS[stage].map((row, r) =>
          row.map((v, c) => <rect key={`${r}-${c}`} x={c * 24} y={r * 18} width={21} height={15} rx={3} fill={heat(v)} />),
        )}
      </g>
    </svg>
  );
}

export function S14Contact() {
  const stages = [
    { s: 'first' as const, t: 'First contact', d: 'Contact forms', at: 1 },
    { s: 'stable' as const, t: 'Stable grasp', d: 'Normal force + friction hold the load', at: 2 },
    { s: 'slip' as const, t: 'Slip detected → regrip', d: 'Touch reveals slip; squeeze harder', at: 3 },
  ];
  return (
    <SlideFrame note="Conceptual sequence · a simple two-finger gripper can be the correct engineering solution">
      <p className="lede" style={{ margin: 0, fontSize: 36 }}>
        Dexterity is not just moving fingers — <span className="c-physical">it is controlling contact.</span>
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, marginTop: 28 }}>
        {stages.map((st) => (
          <Reveal key={st.s} at={st.at} className="card" style={{ padding: '16px 24px 22px', borderColor: st.s === 'slip' ? 'rgba(255,122,102,0.55)' : undefined }}>
            <ContactStage stage={st.s} />
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 34, fontWeight: 600, color: st.s === 'slip' ? 'var(--risk)' : undefined }}>{st.t}</div>
            <div className="muted" style={{ fontSize: 24 }}>
              {st.d}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal at={4} style={{ marginTop: 26, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        {['Underactuated + tendon-driven hands', 'Soft / compliant end-effectors', 'Contact geometry + friction', 'Slip, force + grasp stability'].map((t) => (
          <span key={t} className="tag" style={{ fontSize: 20, color: 'var(--paper)', textTransform: 'none', letterSpacing: 0 }}>
            {t}
          </span>
        ))}
        <span className="muted" style={{ fontSize: 22, alignSelf: 'center', marginLeft: 8 }}>
          Fingertips, tendon routing, compliance and touch — designed together.
        </span>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 15 — A Robot Needs More Than Eyes                                    */
/* ------------------------------------------------------------------ */
interface Lane {
  k: string;
  d: string;
  col: string;
  ticks: number[];
  gap?: [number, number];
  specialised?: boolean;
}
const span = (n: number, from = 0, to = 1) => Array.from({ length: n }, (_, i) => from + ((to - from) * i) / (n - 1));
const LANES: Lane[] = [
  { k: 'RGB / depth', d: 'Scene + geometry', col: 'var(--predict)', ticks: span(7) },
  { k: 'Force / torque', d: 'Loads + interaction', col: 'var(--ok)', ticks: span(26) },
  { k: 'Tactile', d: 'Contact, pressure + slip', col: 'var(--physical)', ticks: span(22).filter((t) => t < 0.52 || t > 0.66), gap: [0.53, 0.65] },
  { k: 'Encoders / IMU', d: 'Motion + body state', col: 'var(--violet)', ticks: span(34) },
  { k: 'Event vision', d: 'Fast changes (specialised)', col: 'var(--muted)', ticks: [0.04, 0.07, 0.08, 0.22, 0.41, 0.43, 0.44, 0.46, 0.7, 0.71, 0.9, 0.93], specialised: true },
];

export function S15Sensors() {
  const step = useStep();
  const X0 = 360;
  const X1 = 1020;
  const laneH = 84;
  return (
    <SlideFrame note="Choose sensors for the task — not every robot needs every modality">
      <p className="lede" style={{ margin: 0, fontSize: 34 }}>
        Vision tells a robot what it can see. <span className="c-physical">Touch, force and proprioception</span> tell it what is happening during interaction.
      </p>
      <svg viewBox="0 0 1700 470" style={{ width: '100%', height: 470, marginTop: 26 }} role="img" aria-label="Five sensor streams with different, partly asynchronous sampling, one with a dropout, aligned on a shared clock and fused into a state estimate with confidence.">
        <defs>
          <Arrow id="s15a" color="var(--muted)" />
        </defs>
        {LANES.map((l, i) => {
          const y = 20 + i * laneH;
          return (
            <g key={l.k}>
              <text x={0} y={y + 32} className="t-display" fontSize={30} fontWeight={600} fill={l.col}>
                {l.k}
              </text>
              <text x={0} y={y + 62} fontSize={21} fill="var(--muted)">
                {l.d}
              </text>
              <g style={{ opacity: step >= 1 ? 1 : 0, transition: 'opacity 500ms' }}>
                <line x1={X0} y1={y + 40} x2={X1} y2={y + 40} stroke="var(--line)" strokeWidth={2} />
                {l.ticks.map((t, j) => (
                  <line key={j} x1={X0 + t * (X1 - X0)} y1={y + 24} x2={X0 + t * (X1 - X0)} y2={y + 56} stroke={l.col} strokeWidth={l.specialised ? 2.5 : 3.5} strokeDasharray={l.specialised ? '4 3' : undefined} />
                ))}
                {l.gap && (
                  <g>
                    <rect x={X0 + l.gap[0] * (X1 - X0)} y={y + 18} width={(l.gap[1] - l.gap[0]) * (X1 - X0)} height={44} fill="var(--risk-soft)" stroke="var(--risk)" strokeDasharray="5 5" />
                    <text x={X0 + ((l.gap[0] + l.gap[1]) / 2) * (X1 - X0)} y={y + 12} textAnchor="middle" className="t-mono" fontSize={15} fill="var(--risk)">
                      DROPOUT
                    </text>
                  </g>
                )}
                <path d={`M${X1 + 10} ${y + 40} C${X1 + 120} ${y + 40} ${X1 + 120} 215 ${X1 + 190} 215`} fill="none" stroke={l.col} strokeWidth={2.5} opacity={0.6} />
              </g>
            </g>
          );
        })}
        {/* shared clock cursor */}
        <g style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 500ms' }}>
          <line x1={X0} y1={6} x2={X0} y2={440} stroke="var(--paper)" strokeWidth={2.5}>
            {step >= 2 && <animate attributeName="x1" values={`${X0};${X1};${X0}`} dur="6s" repeatCount="indefinite" />}
            {step >= 2 && <animate attributeName="x2" values={`${X0};${X1};${X0}`} dur="6s" repeatCount="indefinite" />}
          </line>
          <text x={(X0 + X1) / 2} y={458} textAnchor="middle" className="t-mono" fontSize={17} fill="var(--muted)">
            SHARED CLOCK · DIFFERENT RATES · ASYNCHRONOUS EVENTS
          </text>
          <rect x={X1 + 190} y={140} width={240} height={150} rx={20} fill="var(--ink-3)" stroke="var(--line-2)" strokeWidth={3} />
          <text x={X1 + 310} y={202} textAnchor="middle" className="t-display" fontSize={28} fontWeight={600} fill="var(--paper)">
            Time-aligned
          </text>
          <text x={X1 + 310} y={238} textAnchor="middle" className="t-display" fontSize={28} fontWeight={600} fill="var(--paper)">
            fusion
          </text>
          <path d={`M${X1 + 432} 215 H${X1 + 470}`} stroke="var(--muted)" strokeWidth={4} markerEnd="url(#s15a)" />
          <rect x={X1 + 478} y={130} width={200} height={170} rx={20} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth={3} />
          <text x={X1 + 578} y={192} textAnchor="middle" className="t-display" fontSize={28} fontWeight={600} fill="var(--ok)">
            State
          </text>
          <text x={X1 + 578} y={226} textAnchor="middle" className="t-display" fontSize={28} fontWeight={600} fill="var(--ok)">
            estimate
          </text>
          <text x={X1 + 578} y={264} textAnchor="middle" fontSize={19} fill="var(--muted)">
            + confidence
          </text>
        </g>
      </svg>
      <Reveal at={3} style={{ marginTop: 18 }}>
        <p style={{ fontSize: 27, margin: 0 }}>
          <span className="c-physical" style={{ fontFamily: 'var(--f-display)', fontWeight: 600 }}>
            Fusion is an engineering problem:{' '}
          </span>
          <span className="muted">calibration · coordinate frames · timestamps · sampling rates · noise · drift · bandwidth · missing data</span>
        </p>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 16 — Two Time Scales. One Physical System.                           */
/* ------------------------------------------------------------------ */
function Dial({ period, stalled, color }: { period: number; stalled?: boolean; color: string }) {
  return (
    <svg viewBox="-40 -40 80 80" width={84} height={84} aria-hidden>
      <circle r={34} fill="none" stroke={color} strokeWidth={4} opacity={stalled ? 0.3 : 1} />
      <line x1={0} y1={0} x2={0} y2={-26} stroke={stalled ? 'var(--dim)' : color} strokeWidth={5} strokeLinecap="round">
        {!stalled && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${period}s`} repeatCount="indefinite" />}
      </line>
      <circle r={5} fill={color} />
    </svg>
  );
}

export function S16TimeScales() {
  const step = useStep();
  const { isStatic } = useSlide();
  const [stalled, setStalled] = useState(false);
  const tier = (at: number, title: string, verbs: string, hw: string, color: string, period: number, isStalled = false) => (
    <Reveal at={at}>
      <div
        className="card"
        style={{
          display: 'grid',
          gridTemplateColumns: '96px 1fr auto',
          gap: 26,
          alignItems: 'center',
          padding: '22px 30px',
          borderLeft: `6px solid ${color}`,
          opacity: isStalled ? 0.45 : 1,
          transition: 'opacity 400ms',
        }}
      >
        <Dial period={period} color={color} stalled={isStalled} />
        <div>
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 38, fontWeight: 600, color }}>
            {title}
            {isStalled && <span className="mono c-risk" style={{ fontSize: 20, marginLeft: 18 }}>● MODEL STALLED — NO NEW PLAN</span>}
          </div>
          <div style={{ fontSize: 28, marginTop: 4 }}>{verbs}</div>
        </div>
        <div className="mono muted" style={{ fontSize: 18, textAlign: 'right', maxWidth: 360 }}>
          {hw}
        </div>
      </div>
    </Reveal>
  );
  return (
    <SlideFrame note="Conceptual layered architecture — exact partitioning and rates depend on the actuator, plant dynamics and safety case">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 36, flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {tier(1, 'High-level intelligence', 'Understand · predict · plan · select', 'Edge GPU / accelerator (implementation-dependent)', 'var(--predict)', 6, stalled)}
          <Reveal at={1} fade>
            <div className="mono muted" style={{ fontSize: 18, textAlign: 'center' }}>
              ↓ goals and setpoints · state estimates ↑
            </div>
          </Reveal>
          {tier(2, 'Real-time control', 'Sense · close feedback loops · regulate motion and force', 'Real-time controller / MCU / drive as appropriate', 'var(--ok)', 0.7)}
          {tier(
            3,
            stalled ? 'Actuators + independent safety · holding safe state' : 'Actuators + independent safety',
            'Limits · watchdogs · interlocks · emergency stop · safe-state handling',
            'Does not depend on the AI model',
            'var(--risk)',
            0.7,
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30 }}>
          <Reveal at={2}>
            <p style={{ fontFamily: 'var(--f-display)', fontSize: 38, fontWeight: 600, margin: 0, lineHeight: 1.15 }}>
              Real-time loops <span className="c-ok">cannot wait</span> for a large model.
            </p>
          </Reveal>
          <Reveal at={3}>
            <p style={{ fontFamily: 'var(--f-display)', fontSize: 38, fontWeight: 600, margin: 0, lineHeight: 1.15 }}>
              Safety must <span className="c-risk">survive model failure.</span>
            </p>
          </Reveal>
          {step >= 3 && !isStatic && (
            <button className="media-btn" onClick={() => setStalled((s) => !s)} aria-pressed={stalled} style={{ alignSelf: 'flex-start' }}>
              {stalled ? '↺ Restore model' : '⏸ Simulate model stall'}
            </button>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
