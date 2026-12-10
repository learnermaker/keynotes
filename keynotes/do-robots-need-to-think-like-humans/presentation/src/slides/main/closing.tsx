/* 17: The next breakthrough may not look like a humanoid. */
import { Cup, Gripper } from '../../components/Cup';
import { INK, Tick } from '../../components/Draw';
import { Reveal, SlideFrame, useStep } from '../../components/SlideKit';

/** Shown under the final line. Fill in before the talk; left empty, nothing is shown. */
export const SPEAKER = { name: '', contact: '' };

/** The cup returns: predict, act, check, cycling. */
function CupLoop() {
  return (
    <svg viewBox="0 0 640 560" style={{ width: '100%', height: 460 }} role="img" aria-label="The cup from slide three returns. The robot predicts a grasp, acts, and checks the result, in a repeating loop.">
      <line x1={40} y1={470} x2={600} y2={470} stroke={INK} strokeWidth={2} />
      <Cup x={320} y={388} scale={1} fill={0.55} />
      <g className="phase p1">
        <Gripper x={320} y={360} gap={170} ghost />
      </g>
      <g className="phase p2">
        <Gripper x={320} y={360} gap={130} />
      </g>
      <g className="phase p3">
        <Gripper x={320} y={360} gap={130} />
        <Tick x={505} y={250} s={1.8} />
      </g>
      {['Predict', 'Act', 'Check'].map((t, i) => (
        <text key={t} x={130 + i * 190} y={535} textAnchor="middle" className={`phase-label p${i + 1}`} fontSize={34} fontWeight={600}>
          {t}
        </text>
      ))}
    </svg>
  );
}

export function S17Close() {
  const step = useStep();
  const final = step >= 5;
  const qs = ['Can your robot predict?', 'Can it act?', 'Can it recover when it is wrong?'];
  return (
    <SlideFrame bare={final}>
      <div style={{ position: 'relative', height: 470, display: final ? 'none' : undefined }}>
        <div style={{ display: 'grid', gridTemplateColumns: '520px 1fr', gap: 72, alignItems: 'center', height: '100%' }}>
          <CupLoop />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <p className="label" style={{ fontSize: 28 }}>
              Not only whether it can see, move, or follow an instruction.
            </p>
            {qs.map((q, i) => (
              <Reveal key={q} at={i + 1}>
                <p className="statement" style={{ fontSize: 60 }}>
                  {q}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      {!final && (
        <Reveal at={4} style={{ marginTop: 28 }}>
          <p className="keyline" style={{ fontSize: 54 }}>
            Build machines that <span className="mark">work in the world</span>, not merely machines that look like us.
          </p>
        </Reveal>
      )}
      {final && (
        /* Held during questions: the last line, the cup, and who to ask. */
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <svg viewBox="-80 -100 200 200" width={150} height={150} aria-hidden style={{ marginBottom: 36 }}>
            <Cup scale={0.9} fill={0.55} />
          </svg>
          <p className="keyline" style={{ fontSize: 84, maxWidth: 1500 }}>
            Build machines that <span className="mark">work in the world</span>, not merely machines that look like us.
          </p>
          {SPEAKER.name && (
            <p style={{ fontSize: 30, margin: '56px 0 0' }}>
              {SPEAKER.name}
              {SPEAKER.contact && <span className="fg-2">, {SPEAKER.contact}</span>}
            </p>
          )}
        </div>
      )}
    </SlideFrame>
  );
}
