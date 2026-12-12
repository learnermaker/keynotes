/* 17: What robots need from human thinking. */
import { Cup, Gripper } from '../../components/Cup';
import { INK, Tick } from '../../components/Draw';
import { Reveal, SlideFrame, useStep } from '../../components/SlideKit';

/** Shown under the final line. Fill in before the talk; left empty, nothing is shown. */
export const SPEAKER = { name: 'Jim J Seelan', contact: 'linkedin.com/in/jimseelan' };

/** The cup returns: perceive and predict, act, check, cycling (three animated phases, four stage labels). */
function CupLoop() {
  return (
    <svg viewBox="0 0 640 560" style={{ width: '100%', height: 460 }} role="img" aria-label="The cup from slide three returns. The robot perceives the cup and predicts a grasp, acts, and checks the result, in a repeating loop.">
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
      {([['Perceive', 1], ['Predict', 1], ['Act', 2], ['Check', 3]] as const).map(([t, p], i) => (
        <text key={t} x={90 + i * 153} y={535} textAnchor="middle" className={`phase-label p${p}`} fontSize={30} fontWeight={600}>
          {t}
        </text>
      ))}
    </svg>
  );
}

export function S17Close() {
  const step = useStep();
  const final = step >= 6;
  // The four stages of the pattern on the act cards, as questions.
  const qs = ['Can it perceive what matters?', 'Can it predict what happens next?', 'Can it act on the real object?', 'Can it notice when it is wrong, and recover?'];
  return (
    <SlideFrame bare={final}>
      <div style={{ position: 'relative', height: 470, display: final ? 'none' : undefined }}>
        <div style={{ display: 'grid', gridTemplateColumns: '520px 1fr', gap: 72, alignItems: 'center', height: '100%' }}>
          <CupLoop />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p className="label" style={{ fontSize: 28 }}>
              Not only whether it can see, move, or follow an instruction.
            </p>
            {qs.map((q, i) => (
              <Reveal key={q} at={i + 1}>
                <p className="statement" style={{ fontSize: 50 }}>
                  {q}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      {!final && (
        <Reveal at={5} style={{ marginTop: 28 }}>
          <p className="keyline" style={{ fontSize: 48 }}>
            Remember the empty cup. Your prediction was wrong, and you <span className="mark">recovered before you noticed.</span>
          </p>
        </Reveal>
      )}
      {final && (
        /* Held during questions: the last line, the cup, and who to ask. */
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <svg viewBox="-80 -100 200 200" width={150} height={150} aria-hidden style={{ marginBottom: 36 }}>
            <Cup scale={0.9} fill={0.55} />
          </svg>
          <p className="keyline" style={{ fontSize: 72, maxWidth: 1600 }}>
            Whether or not robots think like us, they will need what our thinking does: <span className="mark">predict, act, and recover when the world disagrees.</span>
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
