/* Act 3 — Reality check (slides 10–12). */
import { Cup, Gripper } from '../../components/Cup';
import { FixedArm, Humanoid, MobileManipulator, Specialised } from '../../components/Figures';
import { ClipChip } from '../../components/MediaSlot';
import { KeyLine, Reveal, SlideFrame, useStep } from '../../components/SlideKit';
import { mediaFor } from '../../data/media';

/* ------------------------------------------------------------------ */
/* 10 — A Convincing Video Can Still Fail in Reality                    */
/* ------------------------------------------------------------------ */
function PlausibleVideo() {
  // Generated "video": ghost frames of a smooth, successful pick-and-place.
  const frames = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 760 300" style={{ width: '100%', height: 300 }} aria-hidden>
      <line x1={20} y1={262} x2={740} y2={262} stroke="var(--line-2)" strokeWidth={3} />
      <rect x={560} y={170} width={170} height={14} fill="var(--line-2)" />
      {frames.map((i) => {
        const t = i / 4;
        const x = 130 + t * 510;
        const y = 205 - Math.sin(t * Math.PI) * 120 - t * 52;
        return (
          <g key={i} opacity={0.35 + t * 0.65}>
            <Cup x={x} y={y} scale={0.36} fill={0.4} ghost />
            <Gripper x={x} y={y + 18} gap={70} scale={0.42} ghost />
          </g>
        );
      })}
      <text x={20} y={34} className="t-mono" fontSize={18} fill="var(--predict)">
        ● GENERATED
      </text>
      <text x={740} y={34} textAnchor="end" className="t-display" fontSize={26} fontWeight={600} fill="var(--ok)">
        Looks successful ✓
      </text>
    </svg>
  );
}

function ExecutionReality() {
  const checks = [
    { q: 'Contact at the right point?', fail: 'Spatial-reasoning error' },
    { q: 'Gripper reaches the pose?', fail: 'Unreachable / inconsistent geometry' },
    { q: 'Contact holds under load?', fail: 'Unstable contact prediction' },
    { q: 'Object deforms plausibly?', fail: 'Non-physical deformation' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '6px 4px' }}>
      {checks.map((c) => (
        <div key={c.q} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'baseline', borderBottom: '1px solid var(--line)', paddingBottom: 12 }}>
          <span style={{ fontSize: 29 }}>{c.q}</span>
          <span className="mono c-risk" style={{ fontSize: 19 }}>
            {c.fail}
          </span>
        </div>
      ))}
    </div>
  );
}

export function S10Reality() {
  const clip = mediaFor('10')[0];
  const stages = ['Generated video', 'Extract action sequence', 'Execute in reconstructed simulation', 'Did the task succeed?'];
  return (
    <SlideFrame note="RoboWM-Bench validates via real-to-sim reconstructed simulation — not a universal real-robot test; findings apply to the tested models and tasks">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        <div className="card" style={{ padding: '20px 26px', borderColor: 'rgba(95,208,255,0.45)' }}>
          <div className="mono c-predict" style={{ fontSize: 20, letterSpacing: '0.12em' }}>
            WHAT THE VIDEO SHOWS
          </div>
          <PlausibleVideo />
        </div>
        <Reveal at={1} className="card" style={{ padding: '20px 26px', borderColor: 'rgba(255,179,71,0.5)' }}>
          <div className="mono c-physical" style={{ fontSize: 20, letterSpacing: '0.12em', marginBottom: 12 }}>
            WHAT A REAL ROBOT MUST SATISFY
          </div>
          <ExecutionReality />
        </Reveal>
      </div>

      <Reveal at={2} style={{ marginTop: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="tag research">RoboWM-Bench</span>
          {stages.map((s, i) => (
            <span key={s} style={{ display: 'contents' }}>
              {i > 0 && <span className="muted" style={{ fontSize: 30 }}>→</span>}
              <span style={{ fontSize: 26, padding: '10px 18px', borderRadius: 12, background: 'var(--ink-3)', border: '1.5px solid var(--line-2)', color: i === 3 ? 'var(--physical)' : undefined }}>
                {s}
              </span>
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, gap: 24 }}>
          <p style={{ fontSize: 27, margin: 0, color: 'var(--muted)' }}>
            The authors report that reliable, physically executable behaviour <span style={{ color: 'var(--paper)' }}>remains difficult</span> for the tested models and tasks.
          </p>
          {clip && <ClipChip clip={clip} />}
        </div>
      </Reveal>

      <Reveal at={3} style={{ marginTop: 34 }}>
        <KeyLine size={66}>
          Visual plausibility is not <span className="mark">physical executability.</span>
        </KeyLine>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 11 — Do World Models Actually Make Better Robots?                    */
/* ------------------------------------------------------------------ */
function Dots({ n, cols, color, size = 18, gap = 9 }: { n: number; cols: number; color: string; size?: number; gap?: number }) {
  const rows = Math.ceil(n / cols);
  const pitch = size + gap;
  return (
    <svg width={cols * pitch} height={rows * pitch} aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={(i % cols) * pitch + size / 2} cy={Math.floor(i / cols) * pitch + size / 2} r={size / 2} fill={color} />
      ))}
    </svg>
  );
}

export function S11Evidence() {
  const rows = [
    { at: 0, n: 160, label: 'evaluation benchmarks surveyed', col: 'var(--line-2)', num: 'var(--paper)' },
    { at: 1, n: 11, label: 'explicitly compare VLA vs world models', col: 'var(--violet)', num: 'var(--violet)' },
    { at: 2, n: 4, label: 'connect prediction to executed action', col: 'var(--physical)', num: 'var(--physical)' },
  ];
  return (
    <SlideFrame note="Counts from Jena et al.'s benchmark taxonomy — not a census of all robotics evaluations">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {rows.map((r) => (
          <Reveal key={r.n} at={r.at} dimAt={4}>
            <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', alignItems: 'center', gap: 32 }}>
              <span style={{ fontFamily: 'var(--f-display)', fontSize: r.n === 160 ? 120 : 96, fontWeight: 600, color: r.num, lineHeight: 1, textAlign: 'right' }}>{r.n}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Dots n={r.n} cols={40} color={r.col} />
                <span style={{ fontSize: 32 }}>{r.label}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal at={3} dimAt={4} style={{ marginTop: 22 }}>
        <p style={{ fontFamily: 'var(--f-display)', fontSize: 46, fontWeight: 600, margin: 0 }}>
          The advantage is <span className="c-physical">not yet settled.</span>
        </p>
        <p className="muted" style={{ fontSize: 25, margin: '6px 0 0' }}>
          Better experiments: matched tasks, strong baselines. Measure completed tasks, recovery, safety and robustness — not just prediction quality.
        </p>
      </Reveal>
      <Reveal at={4} style={{ marginTop: 30 }}>
        <KeyLine size={54}>
          The question is not whether world models are impressive; it is whether they make robots <span className="mark">measurably better.</span>
        </KeyLine>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 12 — Physical Intelligence Is a Systems Problem                      */
/* ------------------------------------------------------------------ */
const LAYERS = [
  { k: 'State and perception', d: 'The robot never sees the whole state.', col: 'var(--predict)' },
  { k: 'Prediction and uncertainty', d: 'Predictions can be wrong; uncertainty must be handled.', col: 'var(--violet)' },
  { k: 'Contact and embodiment', d: 'Force, friction, compliance, touch and morphology.', col: 'var(--physical)' },
  { k: 'Safety, feedback and recovery', d: 'Notice divergence, adapt or stop — and recover.', col: 'var(--risk)' },
];

export function S12Systems() {
  const step = useStep();
  const card = (i: number) => {
    const l = LAYERS[i];
    return (
      <Reveal at={i + 1} className="card" style={{ borderLeft: `6px solid ${l.col}`, padding: '26px 30px' }}>
        <div style={{ fontFamily: 'var(--f-display)', fontSize: 36, fontWeight: 600, color: l.col }}>{l.k}</div>
        <div style={{ fontSize: 27, marginTop: 8, lineHeight: 1.3 }}>{l.d}</div>
      </Reveal>
    );
  };
  return (
    <SlideFrame>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px 1fr', gap: 36, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {card(0)}
          {card(2)}
        </div>
        <svg viewBox="-210 -230 420 440" style={{ width: '100%', height: 440 }} role="img" aria-label="A gripper holding a cup, surrounded by four interlocking rings for perception, prediction, contact and safety.">
          {LAYERS.map((l, i) => (
            <circle
              key={l.k}
              cx={[-50, 50, -50, 50][i]}
              cy={[-50, -50, 50, 50][i]}
              r={150}
              fill="none"
              stroke={l.col}
              strokeWidth={4}
              opacity={step >= i + 1 ? 0.85 : 0.08}
              style={{ transition: 'opacity 500ms' }}
            />
          ))}
          <Cup x={0} y={20} scale={0.55} fill={0.5} />
          <Gripper x={0} y={40} gap={84} scale={0.6} color="var(--paper)" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {card(1)}
          {card(3)}
        </div>
      </div>
      <Reveal at={5} style={{ marginTop: 30 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40, borderTop: '1.5px solid var(--line)', paddingTop: 22 }}>
          <svg viewBox="0 0 900 130" style={{ width: 640, height: 92 }} aria-hidden>
            <Humanoid x={110} y={125} scale={0.27} />
            <MobileManipulator x={330} y={125} scale={0.42} />
            <FixedArm x={560} y={125} scale={0.38} />
            <Specialised x={780} y={125} scale={0.42} />
          </svg>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: 40, fontWeight: 600, margin: 0 }}>
            The best body <span className="c-physical">depends on the job.</span>
          </p>
        </div>
      </Reveal>
    </SlideFrame>
  );
}
