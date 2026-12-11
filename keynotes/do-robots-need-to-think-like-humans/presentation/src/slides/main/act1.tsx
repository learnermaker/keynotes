/* Act 1: provocation and the intelligence gap (slides 1–5). */
import { Cup, Gripper } from '../../components/Cup';
import { Cross, DASH, INK, INK2, INK3, Leader, Tick, useArrow, useHatch } from '../../components/Draw';
import { KeyLine, Reveal, Show, SlideFrame, useStep } from '../../components/SlideKit';
import { PHOTOS } from '../../data/photos';
import { ClipLink } from '../../components/MediaSlot';
import { mediaFor } from '../../data/media';
import { Checkpoint, STAGES } from '../../components/Thread';

/* ------------------------------------------------------------------ */
/* 01: Do robots need to think like humans?                            */
/* ------------------------------------------------------------------ */
export function S01Title() {
  const step = useStep();
  return (
    <SlideFrame bare credits={[PHOTOS.optimus]}>
      {/* A real humanoid, and the ordinary object it has to deal with. */}
      <img src={PHOTOS.optimus.src} alt={PHOTOS.optimus.alt} style={{ position: 'absolute', right: 300, top: -40, height: 900, mixBlendMode: 'multiply' }} />
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', left: -128, top: -92, width: 1920, height: 1080, pointerEvents: 'none' }} aria-hidden>
        <line x1={1080} y1={928} x2={1860} y2={928} stroke={INK} strokeWidth={2} />
        <Cup x={1720} y={858} scale={0.42} fill={0.5} />
      </svg>

      <div style={{ position: 'absolute', left: 0, top: 70, width: 900 }}>
        <div style={{ position: 'absolute', top: 120, opacity: step >= 1 ? 0 : 1, transition: 'opacity 300ms' }} aria-hidden={step >= 1}>
          <p className="statement" style={{ fontSize: 88 }}>
            Does looking human make a robot intelligent?
          </p>
        </div>
        <Reveal at={1}>
          <h1 className="statement" style={{ fontSize: 96, lineHeight: 1.02 }}>
            Do robots need to think like humans to work in our world?
          </h1>
          <p style={{ fontSize: 34, lineHeight: 1.35, color: 'var(--fg-2)', margin: '40px 0 0', maxWidth: 820 }}>
            Beyond humanoid robotics: world models, physical intelligence and the future of autonomous systems
          </p>
          <p style={{ fontSize: 24, lineHeight: 1.45, color: 'var(--fg-2)', margin: '64px 0 0' }}>
            GSIRE 2.0 and AKRASC 4.0
            <br />
            IEEE Robotics and Automation Society, Kerala Chapter
          </p>
        </Reveal>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 02: A human-shaped body is a design choice                          */
/* ------------------------------------------------------------------ */
export function S02Body() {
  const strip = [
    { p: PHOTOS.optimus, cap: 'Humanoid', use: 'spaces built for people', w: 250, blend: true },
    { p: PHOTOS.spot, cap: 'Legged', use: 'rough or changing ground', w: 400 },
    { p: PHOTOS.fanucWelding, cap: 'Fixed arms', use: 'the same weld, thousands of times', w: 470 },
    { p: PHOTOS.fanucPharmacy, cap: 'Enclosed cell', use: 'one specialised task', w: 470 },
  ];
  return (
    <SlideFrame credits={[PHOTOS.spot, PHOTOS.fanucWelding, PHOTOS.fanucPharmacy, PHOTOS.optimus]}>
      <div style={{ display: 'flex', gap: 28, alignItems: 'flex-end' }}>
        {strip.map(({ p, cap, use, w, blend }) => (
          <figure key={cap} style={{ margin: 0, width: w }}>
            <img src={p.src} alt={p.alt} style={{ display: 'block', width: '100%', height: 340, objectFit: blend ? 'contain' : 'cover', mixBlendMode: blend ? 'multiply' : undefined }} />
            <figcaption style={{ marginTop: 12, fontSize: 25, lineHeight: 1.3 }}>
              <b style={{ fontWeight: 600 }}>{cap}</b>
              <span className="fg-2">, {use}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 520px', gap: 80, marginTop: 56 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Reveal at={1}>
            <p className="statement" style={{ fontSize: 52 }}>
              Form is not intelligence.
            </p>
          </Reveal>
          <Reveal at={2}>
            <p className="statement" style={{ fontSize: 40, fontWeight: 400 }}>
              A human-like body is not human-like understanding.
            </p>
          </Reveal>
          <Reveal at={3}>
            <p className="statement" style={{ fontSize: 40, fontWeight: 400 }}>
              Capability depends on the task and the environment.
            </p>
          </Reveal>
        </div>
        <Reveal at={3} style={{ borderLeft: '1.5px solid var(--rule)', paddingLeft: 36, alignSelf: 'end' }}>
          <p className="label">Embodiment, cognition and task competence are three separate variables.</p>
          <p className="statement" style={{ fontSize: 32, marginTop: 16 }}>
            So what must any robot get right? Take one cup.
          </p>
          <div style={{ marginTop: 18 }}>{mediaFor('2')[0] && <ClipLink clip={mediaFor('2')[0]} />}</div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 03: The cup is not a simple task                                     */
/* ------------------------------------------------------------------ */
const CX = 832;
const CY = 290;
const LEFT_X = 520;
const RIGHT_X = 1144;
const CALLOUTS: { label: string; sub: string; at: number; side: 'l' | 'r'; y: number; a: [number, number] }[] = [
  { label: 'Pose', sub: 'Upright? Where is the handle?', at: 1, side: 'l', y: 60, a: [CX - 86, CY - 128] },
  { label: 'Material', sub: 'Ceramic or paper?', at: 1, side: 'r', y: 60, a: [CX + 70, CY - 100] },
  { label: 'Fill level', sub: 'Full or empty?', at: 2, side: 'l', y: 190, a: [CX - 74, CY - 44] },
  { label: 'Centre of mass', sub: 'Where is the weight?', at: 2, side: 'r', y: 190, a: [CX + 6, CY + 40] },
  { label: 'Grip', sub: 'Handle or body? Is the handle strong?', at: 3, side: 'r', y: 320, a: [CX + 166, CY - 10] },
  { label: 'Friction', sub: 'Is the surface wet?', at: 3, side: 'l', y: 320, a: [CX - 88, CY + 40] },
  { label: 'Contact force', sub: 'How much is enough?', at: 4, side: 'l', y: 450, a: [CX - 76, CY + 104] },
  { label: 'Slip', sub: 'What if it starts to slide?', at: 4, side: 'r', y: 450, a: [CX + 66, CY + 112] },
];

export function S03Cup() {
  const step = useStep();
  return (
    <SlideFrame note="Labels are explanatory, not measured values">
      <svg viewBox="0 0 1664 560" style={{ width: '100%', height: 560 }} role="img" aria-label="A cup that a detector has recognised, with the physical properties it cannot see labelled around it: pose, material, fill level, centre of mass, grip, friction, contact force and slip.">
        <Cup x={CX} y={CY} scale={1.6} fill={0.62} />
        {/* What recognition gives you: a box and a word. */}
        <g opacity={step >= 1 ? 0.35 : 1} style={{ transition: 'opacity 300ms' }}>
          <rect x={CX - 118} y={CY - 150} width={300} height={290} fill="none" stroke={INK2} strokeWidth={1.5} strokeDasharray={DASH} />
          <text x={CX - 118} y={CY - 162} fontSize={24} fill={INK2}>
            cup (detected)
          </text>
        </g>
        {CALLOUTS.map((c) => (
          <Show key={c.label} at={c.at}>
            <Leader from={c.a} to={[c.side === 'l' ? LEFT_X : RIGHT_X, c.y]} label={c.label} sub={c.sub} anchor={c.side === 'l' ? 'end' : 'start'} size={32} />
          </Show>
        ))}
      </svg>
      <Reveal at={5} style={{ marginTop: 26 }}>
        <KeyLine size={62}>
          Recognising a cup is not the same as knowing how to <span className="mark">pick it up.</span>
        </KeyLine>
      </Reveal>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 04: The physical world does not hold still                           */
/* ------------------------------------------------------------------ */
const CHALLENGES = ['Partial observations', 'Hidden properties', 'Contact and friction', 'Unpredictable change', 'Errors that compound'];

export function S04World() {
  const step = useStep();
  const [hatch, hatchDef] = useHatch(INK3);
  const [arrow, arrowDef] = useArrow(INK);
  return (
    <SlideFrame note="Structured automation remains highly capable. The challenge is reliable operation in less structured settings">
      <div style={{ display: 'grid', gridTemplateColumns: '560px 1fr', gap: 64, alignItems: 'center', flex: 1 }}>
        <ol className="list" style={{ gap: 26 }}>
          {CHALLENGES.map((c, i) => (
            <Reveal as="li" key={c} at={i + 1} style={{ fontSize: 38 }}>
              {c}
            </Reveal>
          ))}
        </ol>
        <svg viewBox="0 0 980 660" style={{ width: '100%', height: 660 }} role="img" aria-label="A robot workspace seen by a camera. Part of the scene is hidden, the cup's mass is unknown, the gripper meets friction, a person walks in and the cup moves, and the uncertainty of each prediction grows with every step.">
          <defs>
            {hatchDef}
            {arrowDef}
          </defs>
          <rect x={20} y={40} width={64} height={40} fill="var(--fill)" stroke={INK} strokeWidth={2} />
          <path d="M84 60 L560 290 M84 60 L560 470" stroke={INK3} strokeWidth={1.25} strokeDasharray="4 6" />
          <text x={20} y={26} fontSize={22} fill={INK2}>
            camera
          </text>
          <line x1={140} y1={470} x2={920} y2={470} stroke={INK} strokeWidth={2.5} />
          {Array.from({ length: 13 }, (_, i) => (
            <line key={i} x1={150 + i * 60} y1={470} x2={130 + i * 60} y2={490} stroke={INK3} strokeWidth={1.25} />
          ))}
          <g style={{ transform: step >= 4 ? 'translateX(70px)' : 'none', transition: 'transform 500ms ease-out' }}>
            <Cup x={560} y={396} scale={0.9} fill={0.5} />
          </g>
          <Show at={4}>
            <Cup x={560} y={396} scale={0.9} fill={0} ghost />
            <path d="M560 300 H620" stroke={INK} strokeWidth={1.5} markerEnd={arrow} />
          </Show>
          <Show at={1}>
            <rect x={392} y={322} width={110} height={148} fill={hatch} stroke={INK} strokeWidth={1.5} />
            <text x={447} y={308} textAnchor="middle" fontSize={22} fill={INK2}>
              not visible
            </text>
          </Show>
          <Show at={2}>
            <text x={735} y={232} className="serif" fontSize={46} fontWeight={600} fill={INK}>
              m = ?
            </text>
            <text x={735} y={264} fontSize={22} fill={INK2}>
              mass, fill, material
            </text>
          </Show>
          <Show at={3}>
            <Gripper x={step >= 4 ? 630 : 560} y={432} gap={150} scale={0.82} />
            <text x={250} y={404} className="serif" fontSize={30} fill={INK}>
              μ = ?
            </text>
          </Show>
          <Show at={4}>
            <circle cx={900} cy={292} r={22} fill="none" stroke={INK} strokeWidth={2.5} />
            <path d="M900 316 L900 392 M900 332 L868 368 M900 392 L884 466 M900 392 L918 466" stroke={INK} strokeWidth={2.5} strokeLinecap="round" fill="none" />
          </Show>
          <Show at={5}>
            <text x={140} y={548} fontSize={22} fill={INK2}>
              uncertainty of each prediction, step by step
            </text>
            <path d="M140 606 C380 604 640 590 920 560 L920 652 C640 626 380 612 140 610 Z" fill="var(--fill)" />
            <path d="M140 608 C380 607 640 606 920 606" stroke={INK} strokeWidth={1.5} fill="none" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={140 + i * 156} y1={600} x2={140 + i * 156} y2={616} stroke={INK} strokeWidth={1.5} />
            ))}
          </Show>
        </svg>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 05: Thinking means anticipating consequences                         */
/* ------------------------------------------------------------------ */
function PushFrame({ mode }: { mode: 'observe' | 'consider' | 'select' }) {
  const [arrow, arrowDef] = useArrow(INK);
  const [hatch, hatchDef] = useHatch(INK3, 10);
  const bx = 290;
  const by = 170;
  return (
    <svg viewBox="0 0 480 350" style={{ width: '100%', height: 310 }} aria-hidden>
      <defs>
        {arrowDef}
        {hatchDef}
      </defs>
      <rect x={20} y={20} width={390} height={290} fill="none" stroke={INK} strokeWidth={2} />
      <rect x={410} y={20} width={50} height={290} fill={hatch} />
      <text x={435} y={340} textAnchor="middle" fontSize={20} fill={INK2}>
        edge
      </text>
      {mode === 'consider' && (
        <>
          <rect x={bx + 90} y={by - 35} width={70} height={70} fill="none" stroke={INK2} strokeWidth={2} strokeDasharray={DASH} transform={`rotate(24 ${bx + 125} ${by})`} />
          <path d={`M${bx - 120} ${by} H${bx - 50}`} stroke={INK} strokeWidth={2} markerEnd={arrow} />
          <Cross x={bx + 125} y={by + 72} s={0.9} />
          <rect x={bx - 35} y={by - 145} width={70} height={70} fill="none" stroke={INK2} strokeWidth={2} strokeDasharray={DASH} />
          <path d={`M${bx} ${by + 120} V${by + 50}`} stroke={INK} strokeWidth={2} markerEnd={arrow} />
          <Tick x={bx - 70} y={by - 106} s={0.9} />
        </>
      )}
      {mode === 'select' && <rect x={bx - 35} y={by - 35} width={70} height={70} fill="none" stroke={INK3} strokeWidth={1.5} strokeDasharray={DASH} />}
      <rect x={bx - 35} y={(mode === 'select' ? by - 110 : by) - 35} width={70} height={70} fill="var(--fill)" stroke={INK} strokeWidth={2.5} />
    </svg>
  );
}

export function S05Thinking() {
  const frames: { mode: 'observe' | 'consider' | 'select'; t: string; d: string; at: number }[] = [
    { mode: 'observe', t: 'Observe', d: 'A block near the edge.', at: 1 },
    { mode: 'consider', t: 'Imagine two pushes', d: 'Dashed: predicted, not yet real.', at: 2 },
    { mode: 'select', t: 'Choose the safer one', d: 'Then act, and check.', at: 3 },
  ];
  return (
    <SlideFrame title="“Thinking” means anticipating consequences" note="A functional analogy, not a claim that human cognition runs an explicit physics simulation">
      <p className="statement" style={{ fontSize: 44, color: 'var(--fg-3)', fontWeight: 400 }}>
        Not consciousness. Not a human mind.
      </p>
      <Reveal at={1}>
        <p className="statement" style={{ fontSize: 60, marginTop: 10 }}>
          Useful prediction before action.
        </p>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 72, marginTop: 44 }}>
        {frames.map((f, i) => (
          <Reveal key={f.t} at={f.at}>
            <PushFrame mode={f.mode} />
            <p style={{ fontSize: 30, margin: '14px 0 0', fontWeight: 600 }}>
              <span className="fg-3" style={{ fontWeight: 400, marginRight: 14 }}>
                {i + 1}
              </span>
              {f.t}
            </p>
            <p className="label" style={{ marginTop: 4 }}>
              {f.d}
            </p>
          </Reveal>
        ))}
      </div>
      <Checkpoint
        act="Act 1"
        answer={<>Not like humans. But a robot needs the pattern humans use: <span className="mark">predict the consequence before acting.</span></>}
        focus={STAGES}
        note="You do this all day without noticing. The rest of the talk asks how a robot can."
      />
    </SlideFrame>
  );
}
