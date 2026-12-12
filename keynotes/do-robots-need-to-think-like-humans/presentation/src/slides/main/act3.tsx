/* Act 3: reality check (slides 10–12). */
import { Cup, Gripper } from '../../components/Cup';
import { INK, INK3, InlineArrow } from '../../components/Draw';
import { ClipLink } from '../../components/MediaSlot';
import { KeyLine, Reveal, SlideFrame } from '../../components/SlideKit';
import { PHOTOS } from '../../data/photos';
import { mediaFor } from '../../data/media';
import { Checkpoint } from '../../components/Thread';

/* ------------------------------------------------------------------ */
/* 10: A convincing video can still fail in reality                     */
/* ------------------------------------------------------------------ */
const CHECKS = [
  { q: 'Does contact happen at the right point?', fail: 'spatial reasoning errors' },
  { q: 'Can the gripper actually reach that pose?', fail: 'inconsistent geometry' },
  { q: 'Does the contact hold under load?', fail: 'unstable contact' },
  { q: 'Does the object deform plausibly?', fail: 'non-physical deformation' },
];

export function S10Reality() {
  const clip = mediaFor('10')[0];
  const stages = ['generated video', 'extracted actions', 'reconstructed simulation', 'task success?'];
  return (
    <SlideFrame note="RoboWM-Bench tests in a real-to-sim reconstruction, not on a real robot. Findings apply to the models and tasks tested" credits={[PHOTOS.robowmPlate]}>
      <div style={{ display: 'grid', gridTemplateColumns: '780px 1fr', gap: 64 }}>
        <figure style={{ margin: 0 }}>
          <div style={{ display: 'flex', gap: 20 }}>
            <img src={PHOTOS.robowmPlate.src} alt={PHOTOS.robowmPlate.alt} style={{ width: 380, display: 'block' }} />
            <img src={PHOTOS.robowmBanana.src} alt={PHOTOS.robowmBanana.alt} style={{ width: 380, display: 'block' }} />
          </div>
          <figcaption className="small" style={{ marginTop: 10 }}>
            In each task, the left strip is the video a world model generated. The right strip shows the same actions executed. The marks are the authors' per-step result.
          </figcaption>
        </figure>
        <Reveal at={1}>
          <p className="label" style={{ color: 'var(--fg)', marginBottom: 14 }}>
            What a real robot has to satisfy
          </p>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <tbody>
              {CHECKS.map((c) => (
                <tr key={c.q} style={{ borderTop: '1.5px solid var(--rule)' }}>
                  <td style={{ fontSize: 28, padding: '12px 0' }}>{c.q}</td>
                  <td className="small" style={{ textAlign: 'right', padding: '12px 0 12px 20px', whiteSpace: 'nowrap' }}>
                    {c.fail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>

      <Reveal at={2} style={{ marginTop: 26 }}>
        <p style={{ fontSize: 28, margin: 0, display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, marginRight: 22 }}>RoboWM-Bench tests this:</span>
          {stages.map((s, i) => (
            <span key={s} style={{ display: 'inline-flex', alignItems: 'center' }}>
              {i > 0 && <InlineArrow w={36} />}
              {s}
            </span>
          ))}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, gap: 24 }}>
          <p className="label">The authors report that physically executable behaviour remains difficult for the models they tested.</p>
          {clip && <ClipLink clip={clip} />}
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
/* 11: Do world models actually make better robots?                     */
/* ------------------------------------------------------------------ */
/** A plain proportional bar: one hairline box per benchmark, filled for the ones counted. */
function Tally({ n, of }: { n: number; of: number }) {
  const pitch = 8;
  return (
    <svg width={of * pitch} height={34} aria-hidden style={{ display: 'block' }}>
      <rect x={0.75} y={0.75} width={of * pitch - 1.5} height={32.5} fill="none" stroke={INK3} strokeWidth={1.5} />
      <rect x={0} y={0} width={n * pitch} height={34} fill={INK} />
    </svg>
  );
}

export function S11Evidence() {
  const rows = [
    { at: 0, n: 160, label: 'evaluation benchmarks surveyed' },
    { at: 1, n: 11, label: 'explicitly compare VLAs with world models' },
    { at: 2, n: 4, label: 'connect prediction to an executed action' },
  ];
  return (
    <SlideFrame note="Counts from the benchmark taxonomy in Jena et al. Not a census of all robotics evaluation">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        {rows.map((r) => (
          <Reveal key={r.n} at={r.at} dimAt={4}>
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', alignItems: 'center', gap: 36 }}>
              <span className="statement" style={{ fontSize: 96, textAlign: 'right', fontVariantNumeric: 'lining-nums' }}>
                {r.n}
              </span>
              <div>
                <Tally n={r.n} of={160} />
                <p className="text" style={{ marginTop: 8 }}>
                  {r.label}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal at={3} dimAt={4} style={{ marginTop: 26 }}>
        <p className="statement" style={{ fontSize: 44 }}>
          The advantage is not yet settled.
        </p>
        <p className="label" style={{ marginTop: 6 }}>
          Better experiments use matched tasks and strong baselines, and measure completed tasks, recovery and safety.
        </p>
      </Reveal>
      <Reveal at={4} style={{ marginTop: 30 }}>
        <KeyLine size={54}>
          The question is not whether world models are impressive; it is whether they make robots <span className="mark">measurably better.</span>
        </KeyLine>
      </Reveal>
      <Checkpoint
        act="Act 2"
        answer={<>World models are one promising way to <span className="mark">predict.</span> Whether they make robots measurably better is not yet shown.</>}
        focus={['Predict']}
        note="Predicting is necessary. On its own, it is not enough."
      />
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 12: Physical intelligence is a systems problem                       */
/* ------------------------------------------------------------------ */
const LAYERS = [
  { k: 'Perception', d: 'The robot never sees the whole state.' },
  { k: 'Prediction', d: 'Predictions can be wrong; uncertainty must be handled.' },
  { k: 'Contact', d: 'Force, friction, compliance, touch, the shape of the body.' },
  { k: 'Recovery', d: 'Notice when reality diverges, then adapt or stop safely.' },
];

/** Moved here from slide 2: real bodies for real jobs. */
const BODIES = [
  { p: PHOTOS.optimus, cap: 'Humanoid', use: 'spaces built for people', blend: true },
  { p: PHOTOS.spot, cap: 'Legged', use: 'rough ground' },
  { p: PHOTOS.fanucWelding, cap: 'Fixed arms', use: 'the same weld, many times' },
  { p: PHOTOS.fanucPharmacy, cap: 'Enclosed cell', use: 'one specialised task' },
];

export function S12Systems() {
  return (
    <SlideFrame credits={BODIES.map((b) => b.p)}>
      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 80, alignItems: 'center' }}>
        <svg viewBox="-190 -220 380 400" style={{ width: '100%', height: 400 }} role="img" aria-label="A gripper holding a cup: the thing every layer has to get right.">
          <Cup x={0} y={20} scale={0.9} fill={0.5} />
          <Gripper x={0} y={52} gap={136} scale={0.95} />
          <line x1={-170} y1={96} x2={170} y2={96} stroke={INK} strokeWidth={2} />
        </svg>
        <div>
          {LAYERS.map((l, i) => (
            <Reveal key={l.k} at={i + 1}>
              <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 32, alignItems: 'baseline', borderTop: '1.5px solid var(--rule)', padding: '20px 0' }}>
                <span className="statement" style={{ fontSize: 40 }}>
                  {l.k}
                </span>
                <span className="text" style={{ fontSize: 30 }}>
                  {l.d}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal at={5} style={{ marginTop: 34 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40, borderTop: '1.5px solid var(--rule)', paddingTop: 20 }}>
          {BODIES.map(({ p, cap, use, blend }) => (
            <figure key={cap} style={{ margin: 0, width: blend ? 90 : 190 }}>
              <img src={p.src} alt={p.alt} style={{ display: 'block', width: '100%', height: 130, objectFit: blend ? 'contain' : 'cover', mixBlendMode: blend ? 'multiply' : undefined }} />
              <figcaption style={{ fontSize: 24, lineHeight: 1.2, marginTop: 6 }}>
                <b style={{ fontWeight: 600 }}>{cap}</b>
                <br />
                <span className="fg-2">{use}</span>
              </figcaption>
            </figure>
          ))}
          <p className="statement" style={{ fontSize: 42, marginLeft: 16 }}>
            The best body depends on the job.
          </p>
        </div>
      </Reveal>
    </SlideFrame>
  );
}
