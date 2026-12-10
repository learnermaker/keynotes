/* Act 2 — World models (slides 6–9). */
import { useState } from 'react';
import { Cup, Gripper } from '../../components/Cup';
import { MediaSlot } from '../../components/MediaSlot';
import { Reveal, SlideFrame, useStep } from '../../components/SlideKit';
import { mediaFor } from '../../data/media';

/* ------------------------------------------------------------------ */
/* 06 — What Is a World Model?                                          */
/* ------------------------------------------------------------------ */
const LOOP = [
  { k: 'Observe', d: 'Sensors', world: true },
  { k: 'Estimate', d: 'State + uncertainty', world: false },
  { k: 'Predict', d: 'Possible futures', world: false },
  { k: 'Evaluate', d: 'Goal + risk', world: false },
  { k: 'Act', d: 'Controller + robot', world: true },
];

export function S06WorldModel() {
  const step = useStep();
  const W = 260;
  const gap = 84;
  const x0 = 40;
  const y = 150;
  const H = 150;
  const nodeX = (i: number) => x0 + i * (W + gap);
  const loopPath = `M${nodeX(4) + W / 2} ${y + H} V${y + H + 110} H${nodeX(0) + W / 2} V${y + H}`;
  return (
    <SlideFrame note="Conceptual pattern — not a universal system architecture">
      <p className="lede" style={{ margin: 0, fontSize: 36 }}>
        An internal representation or learned model that <span className="c-predict">predicts how relevant parts of an environment may evolve</span> — including
        how they may change <span className="c-predict">under candidate actions</span>.
      </p>
      <svg viewBox="0 0 1700 520" style={{ width: '100%', height: 520, marginTop: 30 }} role="img" aria-label="The world-model loop: observe, estimate, predict, evaluate, act, then observe again and compare what happened with what was predicted.">
        <defs>
          <marker id="wm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
          </marker>
        </defs>
        {/* internal model bracket */}
        <g style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 500ms' }}>
          <path d={`M${nodeX(1)} ${y - 30} V${y - 50} H${nodeX(3) + W} V${y - 30}`} fill="none" stroke="var(--predict)" strokeWidth={2.5} />
          <text x={(nodeX(1) + nodeX(3) + W) / 2} y={y - 66} textAnchor="middle" className="t-mono" fontSize={20} fill="var(--predict)" letterSpacing="0.12em">
            INSIDE THE ROBOT · PREDICTIVE MODEL
          </text>
        </g>
        {LOOP.map((n, i) => {
          const vis = step >= i + 1;
          const tone = n.world ? 'var(--physical)' : 'var(--predict)';
          return (
            <g key={n.k} style={{ opacity: vis ? 1 : 0, transition: 'opacity 500ms var(--ease)' }}>
              {i > 0 && <path d={`M${nodeX(i - 1) + W + 8} ${y + H / 2} H${nodeX(i) - 10}`} stroke="var(--muted)" strokeWidth={4} markerEnd="url(#wm-arr)" />}
              <rect x={nodeX(i)} y={y} width={W} height={H} rx={22} fill="var(--ink-3)" stroke={tone} strokeWidth={3.5} />
              <text x={nodeX(i) + W / 2} y={y + 66} textAnchor="middle" className="t-display" fontSize={40} fontWeight={600} fill={tone}>
                {n.k}
              </text>
              <text x={nodeX(i) + W / 2} y={y + 108} textAnchor="middle" fontSize={24} fill="var(--muted)">
                {n.d}
              </text>
            </g>
          );
        })}
        <g style={{ opacity: step >= 6 ? 1 : 0, transition: 'opacity 600ms' }}>
          <path id="wm-loop" d={loopPath} fill="none" stroke="var(--physical)" strokeWidth={4} markerEnd="url(#wm-arr)" />
          <path d={loopPath} fill="none" stroke="var(--physical)" strokeWidth={4} className="flow" opacity={0.5} />
          {step >= 6 && (
            <circle r={10} fill="var(--physical)">
              <animateMotion dur="3s" repeatCount="indefinite" path={loopPath} />
            </circle>
          )}
          <text x={850} y={y + H + 160} textAnchor="middle" className="t-display" fontSize={34} fontWeight={600} fill="var(--physical)">
            Observe again — reality feedback
          </text>
          <text x={850} y={y + H + 200} textAnchor="middle" fontSize={26} fill="var(--muted)">
            Compare what happened with what was predicted. Update, and try again.
          </text>
        </g>
      </svg>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 07 — One Action. Many Possible Futures.                              */
/* ------------------------------------------------------------------ */
type Tone = 'ok' | 'risk' | 'physical';
const BRANCHES: { act: string; out: string; sub: string; tone: Tone; spread: number; ghost: { dx: number; dy: number; tilt: number } }[] = [
  { act: 'Push', out: 'Slides — may topple', sub: 'Check stability and collision', tone: 'risk', spread: 9, ghost: { dx: 40, dy: 0, tilt: 14 } },
  { act: 'Lift', out: 'Stable grasp — goal achieved', sub: 'Choose, if the prediction is trusted', tone: 'ok', spread: 2, ghost: { dx: 0, dy: -26, tilt: 0 } },
  { act: 'Tilt', out: 'Spill — loss of balance', sub: 'Uncertain: may need another look', tone: 'physical', spread: 12, ghost: { dx: 6, dy: 0, tilt: 38 } },
  { act: 'Release', out: 'Drops — hard to undo', sub: 'Reject: irreversible outcome', tone: 'risk', spread: 7, ghost: { dx: 20, dy: 40, tilt: 85 } },
];

export function S07Futures() {
  const step = useStep();
  const [sel, setSel] = useState<number | null>(null);
  const rowY = (i: number) => 70 + i * 140;
  return (
    <SlideFrame note="Original conceptual diagram after assets/diagrams/multiple-futures.svg — no quantitative claims">
      <svg viewBox="0 0 1700 600" style={{ width: '100%', height: 600 }} role="img" aria-label="An observed cup branches into four candidate actions — push, lift, tilt, release — each with a predicted outcome. Wider ghost spreads show more uncertainty.">
        {/* observed */}
        <rect x={0} y={150} width={320} height={300} rx={22} fill="var(--ink-3)" stroke="var(--line-2)" strokeWidth={3} />
        <Cup x={160} y={300} scale={0.8} fill={0.55} />
        <text x={160} y={200} textAnchor="middle" className="t-mono" fontSize={20} fill="var(--muted)" letterSpacing="0.12em">
          OBSERVED
        </text>
        <text x={160} y={430} textAnchor="middle" className="t-display" fontSize={30} fontWeight={600} fill="var(--paper)">
          What happens if I…?
        </text>
        {BRANCHES.map((b, i) => {
          const y = rowY(i);
          const col = `var(--${b.tone})`;
          const dim = sel !== null && sel !== i;
          return (
            <g
              key={b.act}
              style={{ opacity: dim ? 0.3 : 1, transition: 'opacity 300ms', cursor: 'pointer' }}
              onClick={() => setSel(sel === i ? null : i)}
              role="button"
              tabIndex={step >= 1 ? 0 : -1}
              aria-label={`${b.act}: ${b.out}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.stopPropagation();
                  setSel(sel === i ? null : i);
                }
              }}
            >
              <g style={{ opacity: step >= 1 ? 1 : 0, transition: 'opacity 500ms' }}>
                <path d={`M320 300 C420 300 400 ${y + 45} 500 ${y + 45}`} fill="none" stroke="var(--line-2)" strokeWidth={4} />
                <rect x={500} y={y} width={220} height={90} rx={18} fill="var(--predict-soft)" stroke="var(--predict)" strokeWidth={3} />
                <text x={610} y={y + 58} textAnchor="middle" className="t-display" fontSize={38} fontWeight={600} fill="var(--predict)">
                  {b.act}
                </text>
              </g>
              <g style={{ opacity: step >= 2 ? 1 : 0, transition: 'opacity 500ms' }}>
                <path d={`M720 ${y + 45} H800`} stroke="var(--line-2)" strokeWidth={4} />
                <rect x={800} y={y} width={900} height={90} rx={18} fill="var(--ink-3)" stroke={col} strokeWidth={3} />
                {/* uncertainty shown as a spread of predicted ghosts */}
                {[-1, 0, 1].map((k) => (
                  <Cup
                    key={k}
                    x={880 + b.ghost.dx * 0.5 + k * b.spread}
                    y={y + 45 + b.ghost.dy * 0.5}
                    scale={0.34}
                    tilt={b.ghost.tilt + k * b.spread}
                    fill={0}
                    ghost
                    opacity={k === 0 ? 1 : 0.45}
                  />
                ))}
                <text x={990} y={y + 42} className="t-display" fontSize={32} fontWeight={600} fill={col}>
                  {b.out}
                </text>
                <text x={990} y={y + 74} fontSize={22} fill="var(--muted)">
                  {b.sub}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
      <Reveal at={3} style={{ marginTop: 4 }}>
        <p style={{ fontFamily: 'var(--f-display)', fontSize: 40, fontWeight: 600, margin: 0 }}>
          Predictions are <span className="c-predict">hypotheses</span> about outcomes — not guarantees.
        </p>
        <p className="muted" style={{ fontSize: 26, margin: '6px 0 0' }}>
          Judge a prediction by whether it improves the decision — not by how convincing it looks.
        </p>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 08 — VLA, World Models and World-Action Models                       */
/* ------------------------------------------------------------------ */
export function S08Terms() {
  const step = useStep();
  const items = [
    { at: 1, k: 'VLA', name: 'Vision-Language-Action', d: 'Connect what the robot sees and is asked to do with actions.', col: 'var(--violet)' },
    { at: 2, k: 'World model', name: '', d: 'Predict how the world may change — often under candidate actions.', col: 'var(--predict)' },
    { at: 3, k: 'WAM', name: 'World-Action Model', d: 'Couple future-world prediction with action generation or evaluation. An emerging term.', col: 'var(--physical)' },
  ];
  return (
    <SlideFrame note="Overlapping approaches — not mutually exclusive categories">
      <div style={{ display: 'grid', gridTemplateColumns: '820px 1fr', gap: 64, alignItems: 'center', flex: 1 }}>
        <svg viewBox="0 0 820 600" style={{ width: '100%', height: 600 }} role="img" aria-label="Two overlapping circles, VLA and world model; World-Action Models sit in the overlap.">
          <g style={{ opacity: step >= 1 ? 1 : 0.12, transition: 'opacity 500ms' }}>
            <circle cx={290} cy={300} r={240} fill="var(--violet-soft)" stroke="var(--violet)" strokeWidth={4} />
            <text x={170} y={290} textAnchor="middle" className="t-display" fontSize={52} fontWeight={600} fill="var(--violet)">
              VLA
            </text>
            <text x={170} y={330} textAnchor="middle" className="t-mono" fontSize={18} fill="var(--muted)">
              see · instruct · act
            </text>
          </g>
          <g style={{ opacity: step >= 2 ? 1 : 0.12, transition: 'opacity 500ms' }}>
            <circle cx={530} cy={300} r={240} fill="var(--predict-soft)" stroke="var(--predict)" strokeWidth={4} />
            <text x={655} y={290} textAnchor="middle" className="t-display" fontSize={44} fontWeight={600} fill="var(--predict)">
              World
            </text>
            <text x={655} y={336} textAnchor="middle" className="t-display" fontSize={44} fontWeight={600} fill="var(--predict)">
              model
            </text>
          </g>
          <g style={{ opacity: step >= 3 ? 1 : 0, transition: 'opacity 500ms' }}>
            <ellipse cx={410} cy={300} rx={100} ry={170} fill="rgba(255,179,71,0.2)" stroke="var(--physical)" strokeWidth={4} strokeDasharray="12 8" />
            <text x={410} y={312} textAnchor="middle" className="t-display" fontSize={50} fontWeight={600} fill="var(--physical)">
              WAM
            </text>
          </g>
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {items.map((it) => (
            <Reveal key={it.k} at={it.at}>
              <div style={{ borderLeft: `6px solid ${it.col}`, paddingLeft: 28 }}>
                <div style={{ fontFamily: 'var(--f-display)', fontSize: 44, fontWeight: 600, color: it.col }}>
                  {it.k} {it.name && <span className="muted" style={{ fontSize: 26, fontWeight: 400 }}>· {it.name}</span>}
                </div>
                <div style={{ fontSize: 32, lineHeight: 1.3, marginTop: 6 }}>{it.d}</div>
              </div>
            </Reveal>
          ))}
          <Reveal at={3}>
            <p className="muted" style={{ fontSize: 26, margin: 0, fontStyle: 'italic' }}>
              Useful distinctions — but the boundaries are not settled. Real systems combine them.
            </p>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 09 — The Frontier: Cosmos 3 and Genie 4                              */
/* ------------------------------------------------------------------ */
function FilmstripFallback({ label, variant }: { label: string; variant: 'genie' | 'cosmos' }) {
  return (
    <svg viewBox="0 0 800 420" style={{ width: '100%', height: '100%' }} aria-hidden>
      <rect width={800} height={420} fill="var(--ink-2)" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${30 + i * 190} 70)`}>
          <rect width={170} height={200} rx={10} fill="var(--ink-3)" stroke="var(--line-2)" strokeWidth={2} />
          <line x1={10} y1={160} x2={160} y2={160} stroke="var(--line-2)" strokeWidth={3} />
          {variant === 'genie' ? (
            <Cup x={50 + i * 24} y={128} scale={0.3} fill={0.4} ghost tilt={i * 6} />
          ) : (
            <>
              <Cup x={85} y={128} scale={0.3} fill={0.4} ghost />
              <Gripper x={85} y={170 - i * 8} gap={60} scale={0.35} ghost />
            </>
          )}
        </g>
      ))}
      <text x={400} y={330} textAnchor="middle" className="t-mono" fontSize={20} fill="var(--muted)">
        {label}
      </text>
      <text x={400} y={362} textAnchor="middle" className="t-mono" fontSize={16} fill="var(--dim)">
        Original illustration · stand-in if the official clip is unavailable
      </text>
    </svg>
  );
}

export function S09Frontier() {
  const [genie, cosmos] = [mediaFor('9').find((m) => m.id === 'VID-01')!, mediaFor('9').find((m) => m.id === 'VID-06')!];
  const panels = [
    {
      name: 'Cosmos 3',
      org: 'NVIDIA',
      date: '31 May 2026',
      kind: 'Vendor announcement',
      says: 'A world foundation model for Physical AI — combining vision reasoning, world generation and action prediction.',
      clip: cosmos,
      fb: <FilmstripFallback label="Generate · reason · predict action" variant="cosmos" />,
    },
    {
      name: 'Genie 4',
      org: 'Google DeepMind',
      date: '27 Oct 2026',
      kind: 'Lab announcement',
      says: 'Real-time interactive world simulation — a scene that can be steered while it evolves.',
      clip: genie,
      fb: <FilmstripFallback label="Steer the world as it evolves" variant="genie" />,
    },
  ];
  return (
    <SlideFrame note="Claims as stated by each organisation — not independent evaluations">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44 }}>
        {panels.map((p) => (
          <div key={p.name} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--f-display)', fontSize: 52, fontWeight: 600 }}>{p.name}</span>
              <span className="muted" style={{ fontSize: 26 }}>
                {p.org} · {p.date}
              </span>
              <span className="tag vendor">{p.kind}</span>
            </div>
            <p style={{ fontSize: 28, lineHeight: 1.35, margin: 0, minHeight: 76 }}>
              <span className="muted">{p.org} describes: </span>
              {p.says}
            </p>
            <MediaSlot clip={p.clip} fallback={p.fb} height={360} />
          </div>
        ))}
      </div>
      <Reveal at={1} style={{ marginTop: 28 }}>
        <p style={{ fontFamily: 'var(--f-display)', fontSize: 42, fontWeight: 600, margin: 0, textAlign: 'center' }}>
          A convincing world — but is it <span className="c-physical">physically faithful enough</span> to train a robot?
        </p>
      </Reveal>
    </SlideFrame>
  );
}
