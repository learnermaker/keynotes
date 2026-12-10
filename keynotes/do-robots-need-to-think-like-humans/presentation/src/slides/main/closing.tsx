/* 17 — The Next Breakthrough May Not Look Like a Humanoid. */
import { Cup, Gripper } from '../../components/Cup';
import { Reveal, SlideFrame, useStep } from '../../components/SlideKit';

/** The cup returns: predict → act → check, cycling. */
function CupLoop() {
  return (
    <svg viewBox="0 0 640 560" style={{ width: '100%', height: 460 }} role="img" aria-label="The cup from slide three returns. The robot predicts a grasp, acts, and checks the result, in a repeating loop.">
      <line x1={40} y1={470} x2={600} y2={470} stroke="var(--line-2)" strokeWidth={4} />
      <Cup x={320} y={388} scale={1} fill={0.55} />
      <g className="phase p1">
        <Gripper x={320} y={360} gap={170} ghost />
      </g>
      <g className="phase p2">
        <Gripper x={320} y={360} gap={130} color="var(--paper)" />
      </g>
      <g className="phase p3">
        <Gripper x={320} y={360} gap={130} color="var(--paper)" />
        <circle cx={500} cy={250} r={40} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth={4} />
        <path d="M482 250 l12 13 l24 -28" stroke="var(--ok)" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      {['Predict', 'Act', 'Check'].map((t, i) => (
        <text key={t} x={130 + i * 190} y={535} textAnchor="middle" className={`t-display phase-label p${i + 1}`} fontSize={34} fontWeight={600}>
          {t}
        </text>
      ))}
    </svg>
  );
}

export function S17Close() {
  const step = useStep();
  const thanks = step >= 5;
  const qs = [
    { q: 'Can your robot predict?', col: 'var(--predict)' },
    { q: 'Can it act?', col: 'var(--physical)' },
    { q: 'Can it recover when it is wrong?', col: 'var(--ok)' },
  ];
  return (
    <SlideFrame>
      <div style={{ position: 'relative', height: 470 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '520px 1fr',
            gap: 72,
            alignItems: 'center',
            height: '100%',
            opacity: thanks ? 0 : 1,
            transition: 'opacity 600ms',
          }}
          aria-hidden={thanks}
        >
          <CupLoop />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <p className="muted" style={{ fontSize: 28, margin: 0 }}>
              Not only: can it see? can it move? can it follow an instruction?
            </p>
            {qs.map((q, i) => (
              <Reveal key={q.q} at={i + 1}>
                <p style={{ fontFamily: 'var(--f-display)', fontSize: 60, fontWeight: 600, margin: 0, color: q.col, letterSpacing: '-0.02em' }}>{q.q}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal at={5} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: 140, fontWeight: 600, margin: 0, letterSpacing: '-0.03em' }}>Thank you.</p>
          <p className="mono muted" style={{ fontSize: 28, margin: '18px 0 0', letterSpacing: '0.14em' }}>
            QUESTIONS
          </p>
        </Reveal>
      </div>
      <Reveal at={4} style={{ marginTop: 28 }}>
        <p className="keyline" style={{ fontSize: 54, margin: 0 }}>
          Build machines that <span className="mark">work in the world</span> — not merely machines that look like us.
        </p>
      </Reveal>
    </SlideFrame>
  );
}
