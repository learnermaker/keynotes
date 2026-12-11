/* Act 2: world models (slides 6–9). */
import { lazy, Suspense, useState } from 'react';
import { Cup, Gripper } from '../../components/Cup';
import { Cross, DASH, INK, INK2, INK3, Tick, useArrow } from '../../components/Draw';
import { MediaSlot } from '../../components/MediaSlot';
import { Reveal, Show, SlideFrame, useSlide, useStep } from '../../components/SlideKit';
import { mediaFor } from '../../data/media';

/* ------------------------------------------------------------------ */
/* 06: What is a world model?                                           */
/* ------------------------------------------------------------------ */
const LOOP = [
  { k: 'Observe', d: 'sensors', world: true },
  { k: 'Estimate', d: 'state and uncertainty', world: false },
  { k: 'Predict', d: 'possible futures', world: false },
  { k: 'Evaluate', d: 'goal and risk', world: false },
  { k: 'Act', d: 'controller and robot', world: true },
];

export function S06WorldModel() {
  const [arrow, arrowDef] = useArrow(INK);
  const W = 260;
  const gap = 84;
  const x0 = 40;
  const y = 150;
  const H = 130;
  const nodeX = (i: number) => x0 + i * (W + gap);
  const loopPath = `M${nodeX(4) + W / 2} ${y + H} V${y + H + 100} H${nodeX(0) + W / 2} V${y + H + 8}`;
  return (
    <SlideFrame note="A conceptual pattern, not a universal architecture">
      <p className="text" style={{ fontSize: 36, maxWidth: 1500 }}>
        A learned model that predicts how the relevant parts of the world may change, including under actions the robot is considering.
      </p>
      <svg viewBox="0 0 1700 520" style={{ width: '100%', height: 520, marginTop: 30 }} role="img" aria-label="The world-model loop: observe, estimate, predict, evaluate, act, then observe again and compare what happened with what was predicted.">
        <defs>{arrowDef}</defs>
        <Show at={2}>
          <path d={`M${nodeX(1)} ${y - 26} V${y - 44} H${nodeX(3) + W} V${y - 26}`} fill="none" stroke={INK2} strokeWidth={1.5} />
          <text x={(nodeX(1) + nodeX(3) + W) / 2} y={y - 60} textAnchor="middle" fontSize={26} fill={INK2}>
            inside the robot: the model
          </text>
        </Show>
        {LOOP.map((n, i) => (
          <Show key={n.k} at={i + 1}>
            {i > 0 && <path d={`M${nodeX(i - 1) + W + 6} ${y + H / 2} H${nodeX(i) - 8}`} stroke={INK} strokeWidth={2} markerEnd={arrow} />}
            {/* solid boxes touch the real world; dashed boxes are internal predictions */}
            <rect x={nodeX(i)} y={y} width={W} height={H} fill={n.world ? 'var(--fill)' : 'none'} stroke={INK} strokeWidth={n.world ? 2.5 : 2} strokeDasharray={n.world ? undefined : DASH} />
            <text x={nodeX(i) + W / 2} y={y + 60} textAnchor="middle" className="serif" fontSize={40} fontWeight={600} fill={INK}>
              {n.k}
            </text>
            <text x={nodeX(i) + W / 2} y={y + 98} textAnchor="middle" fontSize={24} fill={INK2}>
              {n.d}
            </text>
          </Show>
        ))}
        <Show at={6}>
          <path d={loopPath} fill="none" stroke={INK} strokeWidth={2} markerEnd={arrow} />
          <text x={850} y={y + H + 150} textAnchor="middle" className="serif" fontSize={36} fontWeight={600} fill={INK}>
            Then observe again.
          </text>
          <text x={850} y={y + H + 192} textAnchor="middle" fontSize={27} fill={INK2}>
            Compare what happened with what was predicted, and update.
          </text>
        </Show>
      </svg>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 07: One action, many possible futures                                */
/* ------------------------------------------------------------------ */
type Verdict = 'ok' | 'no' | 'unsure';
const BRANCHES: { act: string; out: string; v: Verdict; spread: number; ghost: { dx: number; dy: number; tilt: number } }[] = [
  { act: 'Push', out: 'Slides, may topple', v: 'no', spread: 9, ghost: { dx: 40, dy: 0, tilt: 14 } },
  { act: 'Lift', out: 'Stable grasp', v: 'ok', spread: 2, ghost: { dx: 0, dy: -26, tilt: 0 } },
  { act: 'Tilt', out: 'May spill; look again', v: 'unsure', spread: 12, ghost: { dx: 6, dy: 0, tilt: 38 } },
  { act: 'Release', out: 'Drops, hard to undo', v: 'no', spread: 7, ghost: { dx: 20, dy: 40, tilt: 85 } },
];

// Three.js is loaded only when slide 7 is first shown.
const Futures3D = lazy(() => import('../../components/Futures3D'));

function webglAvailable() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

export function S07Futures() {
  const { isStatic } = useSlide();
  if (isStatic || !webglAvailable()) return <S07Drawing />;
  return <S07Live />;
}

function S07Live() {
  const step = useStep();
  return (
    <SlideFrame note="Conceptual model; no quantitative claims. Each fan is a set of sampled predictions; its width is the uncertainty">
      <Suspense fallback={<div style={{ height: 640 }} />}>
        <Futures3D step={step} height={640} />
      </Suspense>
      <Reveal at={3} style={{ marginTop: -20 }}>
        <p className="statement" style={{ fontSize: 42 }}>
          Predictions are hypotheses about outcomes, not guarantees.
        </p>
        <p className="label" style={{ marginTop: 8 }}>
          Judge a prediction by whether it improves the decision, not by how convincing it looks.
        </p>
      </Reveal>
    </SlideFrame>
  );
}

/** Print, thumbnails and machines without WebGL. */
function S07Drawing() {
  const step = useStep();
  const [sel, setSel] = useState<number | null>(null);
  const rowY = (i: number) => 70 + i * 135;
  return (
    <SlideFrame note="Conceptual diagram; no quantitative claims. Width of the dashed spread shows uncertainty">
      <svg viewBox="0 0 1700 600" style={{ width: '100%', height: 580 }} role="img" aria-label="An observed cup branches into four candidate actions, push, lift, tilt and release, each with a predicted outcome drawn dashed. Wider spreads show more uncertainty.">
        <Cup x={170} y={300} scale={0.95} fill={0.55} />
        <line x1={60} y1={384} x2={290} y2={384} stroke={INK} strokeWidth={2} />
        <text x={170} y={440} textAnchor="middle" className="serif" fontSize={32} fontWeight={600} fill={INK}>
          What if I…
        </text>
        {BRANCHES.map((b, i) => {
          const y = rowY(i);
          const dim = sel !== null && sel !== i;
          return (
            <g
              key={b.act}
              style={{ opacity: dim ? 0.3 : 1, transition: 'opacity 240ms', cursor: 'pointer' }}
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
              <Show at={1}>
                <path d={`M320 300 C420 300 420 ${y + 45} 520 ${y + 45}`} fill="none" stroke={INK} strokeWidth={1.75} />
                <text x={540} y={y + 58} className="serif" fontSize={40} fontWeight={600} fill={INK}>
                  {b.act}
                </text>
              </Show>
              <Show at={2}>
                <path d={`M720 ${y + 45} H820`} stroke={INK3} strokeWidth={1.5} strokeDasharray={DASH} />
                {[-1, 0, 1].map((k) => (
                  <Cup key={k} x={900 + b.ghost.dx * 0.5 + k * b.spread} y={y + 45 + b.ghost.dy * 0.5} scale={0.34} tilt={b.ghost.tilt + k * b.spread} fill={0} ghost opacity={k === 0 ? 1 : 0.5} />
                ))}
                <text x={1010} y={y + 56} fontSize={32} fill={INK}>
                  {b.out}
                </text>
                {b.v === 'ok' && <Tick x={1600} y={y + 46} s={1.2} />}
                {b.v === 'no' && <Cross x={1600} y={y + 46} s={1.1} />}
                {b.v === 'unsure' && (
                  <text x={1600} y={y + 60} textAnchor="middle" className="serif" fontSize={44} fontWeight={600} fill={INK}>
                    ?
                  </text>
                )}
              </Show>
            </g>
          );
        })}
      </svg>
      <Reveal at={3}>
        <p className="statement" style={{ fontSize: 42 }}>
          Predictions are hypotheses about outcomes, not guarantees.
        </p>
        <p className="label" style={{ marginTop: 8 }}>
          Judge a prediction by whether it improves the decision, not by how convincing it looks.
        </p>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 08: VLA, world models and world-action models                        */
/* ------------------------------------------------------------------ */
export function S08Terms() {
  const step = useStep();
  const items = [
    { at: 1, k: 'VLA', name: 'vision-language-action', d: 'Connects what the robot sees and is asked to do with actions.' },
    { at: 2, k: 'World model', name: '', d: 'Predicts how the world may change, often under candidate actions.' },
    { at: 3, k: 'WAM', name: 'world-action model', d: 'Couples prediction of the future with choosing actions. An emerging term.' },
  ];
  const circ = (on: boolean) => ({ opacity: on ? 1 : 0.15, transition: 'opacity 240ms' });
  return (
    <SlideFrame note="Overlapping approaches, not separate categories">
      <div style={{ display: 'grid', gridTemplateColumns: '820px 1fr', gap: 64, alignItems: 'center', flex: 1 }}>
        <svg viewBox="0 0 820 600" style={{ width: '100%', height: 600 }} role="img" aria-label="Two overlapping circles, VLA and world model; world-action models sit in the overlap.">
          <g style={circ(step >= 1)}>
            <circle cx={290} cy={300} r={240} fill="none" stroke={INK} strokeWidth={2.5} />
            <text x={170} y={312} textAnchor="middle" className="serif" fontSize={52} fontWeight={600} fill={INK}>
              VLA
            </text>
          </g>
          <g style={circ(step >= 2)}>
            <circle cx={530} cy={300} r={240} fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray={DASH} />
            <text x={655} y={290} textAnchor="middle" className="serif" fontSize={44} fontWeight={600} fill={INK}>
              World
            </text>
            <text x={655} y={336} textAnchor="middle" className="serif" fontSize={44} fontWeight={600} fill={INK}>
              model
            </text>
          </g>
          <Show at={3}>
            <path d="M410 108 A240 240 0 0 1 410 492 A240 240 0 0 1 410 108 Z" fill="var(--fill)" />
            <text x={410} y={314} textAnchor="middle" className="serif" fontSize={48} fontWeight={600} fill={INK}>
              WAM
            </text>
          </Show>
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {items.map((it) => (
            <Reveal key={it.k} at={it.at}>
              <p className="statement" style={{ fontSize: 44 }}>
                {it.k}
                {it.name && <span style={{ fontFamily: 'var(--f-sans)', fontWeight: 400, fontSize: 28, color: 'var(--fg-2)', marginLeft: 16 }}>{it.name}</span>}
              </p>
              <p className="text" style={{ marginTop: 6 }}>
                {it.d}
              </p>
            </Reveal>
          ))}
          <Reveal at={3}>
            <p className="label">The boundaries are not settled. Real systems combine them.</p>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 09: The frontier: Cosmos 3 and Genie 4                               */
/* ------------------------------------------------------------------ */
function FilmstripFallback({ variant }: { variant: 'genie' | 'cosmos' }) {
  return (
    <svg viewBox="0 0 800 400" style={{ width: '100%', height: '100%' }} aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${30 + i * 190} 60)`}>
          <rect width={170} height={220} fill="none" stroke={INK3} strokeWidth={1.5} />
          <line x1={10} y1={180} x2={160} y2={180} stroke={INK2} strokeWidth={1.5} />
          {variant === 'genie' ? (
            <Cup x={50 + i * 24} y={148} scale={0.3} fill={0} ghost tilt={i * 6} />
          ) : (
            <>
              <Cup x={85} y={148} scale={0.3} fill={0} ghost />
              <Gripper x={85} y={190 - i * 8} gap={60} scale={0.35} ghost />
            </>
          )}
          <text x={85} y={250} textAnchor="middle" fontSize={18} fill={INK3}>
            t{i}
          </text>
        </g>
      ))}
      <text x={400} y={370} textAnchor="middle" fontSize={20} fill={INK2}>
        Drawn stand-in, used if the official clip is unavailable
      </text>
    </svg>
  );
}

export function S09Frontier() {
  const [genie, cosmos] = [mediaFor('9').find((m) => m.id === 'VID-01')!, mediaFor('9').find((m) => m.id === 'VID-06')!];
  const panels = [
    {
      name: 'Cosmos 3',
      by: 'NVIDIA announcement, 31 May 2026',
      says: 'Described as a world foundation model for physical AI that combines visual reasoning, world generation and action prediction.',
      clip: cosmos,
      fb: <FilmstripFallback variant="cosmos" />,
    },
    {
      name: 'Genie 4',
      by: 'Google DeepMind announcement, 27 Oct 2026',
      says: 'Described as real-time interactive world simulation: a scene you can steer while it evolves.',
      clip: genie,
      fb: <FilmstripFallback variant="genie" />,
    },
  ];
  return (
    <SlideFrame note="Claims as stated by each organisation, not independent evaluations">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}>
        {panels.map((p) => (
          <div key={p.name} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p className="statement" style={{ fontSize: 48 }}>
              {p.name}
            </p>
            <p className="small">{p.by}</p>
            <p className="text" style={{ fontSize: 27, minHeight: 76 }}>
              {p.says}
            </p>
            <MediaSlot clip={p.clip} fallback={p.fb} height={350} />
          </div>
        ))}
      </div>
      <Reveal at={3} style={{ marginTop: 32 }}>
        <p className="statement" style={{ fontSize: 42 }}>
          A convincing world. Is it physically faithful enough to train a robot?
        </p>
      </Reveal>
    </SlideFrame>
  );
}
