/**
 * Slide 7 in 3D: one cup, four candidate actions, and for each action a fan of
 * sampled predicted trajectories. The width of each fan is the uncertainty.
 * Drawing conventions carry over: the real cup is solid (accent), predictions are dashed.
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import * as THREE from 'three';

const INK = '#1b1d20';
const GREY = '#8b8f93';
const ACCENT = '#c8401a';
const PAPER = '#f3f0e8';

type Verdict = 'ok' | 'no' | 'unsure';
interface Branch {
  act: string;
  out: string;
  v: Verdict;
  end: [number, number, number];
  spread: number;
  lift: number;
  tilt: number;
  tiltSpread: number;
}
const BRANCHES: Branch[] = [
  { act: 'Push', out: 'slides, may topple', v: 'no', end: [2.7, 0, 0.3], spread: 0.45, lift: 0.1, tilt: 25, tiltSpread: 60 },
  { act: 'Lift', out: 'stable grasp', v: 'ok', end: [-2.5, 0, -0.7], spread: 0.07, lift: 2.4, tilt: 0, tiltSpread: 3 },
  { act: 'Tilt', out: 'may spill; look again', v: 'unsure', end: [0.3, 0.5, 2.5], spread: 0.3, lift: 0.9, tilt: 45, tiltSpread: 25 },
  { act: 'Release', out: 'drops, hard to undo', v: 'no', end: [0.3, 0, -2.6], spread: 0.7, lift: 1.8, tilt: 80, tiltSpread: 70 },
];
const LABEL_OFFSET = new THREE.Vector3(0, 1.5, 0);
const SAMPLES = 16;
const SEG = 28;
// Paths leave from just above the rim (cup is scaled 1.6), so they never cut through its walls.
const START = new THREE.Vector3(0, 1.25, 0);

/** Small seeded RNG so the picture is the same at every rehearsal. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296 - 0.5;
  };
}

const CUP_PROFILE = [new THREE.Vector2(0, 0), new THREE.Vector2(0.24, 0), new THREE.Vector2(0.27, 0.04), new THREE.Vector2(0.31, 0.62), new THREE.Vector2(0.31, 0.64)];

/** Cup drawn as a flat paper-coloured body with an outline (back-face hull), like a line drawing. */
function CupMesh({ ghost, color }: { ghost?: boolean; color: string }) {
  const op = ghost ? 0.22 : 1;
  return (
    <group>
      <mesh>
        <latheGeometry args={[CUP_PROFILE, 40]} />
        <meshBasicMaterial color={PAPER} transparent={ghost} opacity={ghost ? 0 : 1} depthWrite={!ghost} />
      </mesh>
      {/* Inside wall a shade darker than the outside, so the opening reads as depth. */}
      <mesh>
        <latheGeometry args={[CUP_PROFILE, 40]} />
        <meshBasicMaterial color="#dcd5c6" side={THREE.BackSide} />
      </mesh>
      <mesh scale={[1.06, 1.03, 1.06]} position={[0, -0.01, 0]}>
        <latheGeometry args={[CUP_PROFILE, 40]} />
        <meshBasicMaterial color={color} side={THREE.BackSide} transparent opacity={op} depthWrite={!ghost} />
      </mesh>
      {!ghost && (
        <>
          {/* Liquid surface and a drawn rim, so the open top reads as a cup from above. */}
          <mesh position={[0, 0.46, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.297, 40]} />
            <meshBasicMaterial color="#e6d6bf" side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.64, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.315, 0.02, 8, 48]} />
            <meshBasicMaterial color={color} />
          </mesh>
        </>
      )}
      <mesh position={[0.32, 0.33, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.15, ghost ? 0.012 : 0.03, 8, 24, Math.PI]} />
        <meshBasicMaterial color={color} transparent opacity={ghost ? 0.4 : 1} />
      </mesh>
    </group>
  );
}

/** A predicted cup: dashed outline only (rim, base, two sides, handle), as in the 2D drawings. */
const GHOST = (() => {
  const pts: number[] = [];
  const ring = (r: number, y: number) => {
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const b = ((i + 1) / 32) * Math.PI * 2;
      pts.push(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(b) * r, y, Math.sin(b) * r);
    }
  };
  ring(0.31, 0.64);
  ring(0.24, 0);
  pts.push(-0.31, 0.64, 0, -0.24, 0, 0, 0.31, 0.64, 0, 0.24, 0, 0);
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI / 2 + (i / 12) * Math.PI;
    const b = -Math.PI / 2 + ((i + 1) / 12) * Math.PI;
    pts.push(0.3 + Math.cos(a) * 0.15, 0.33 + Math.sin(a) * 0.15, 0, 0.3 + Math.cos(b) * 0.15, 0.33 + Math.sin(b) * 0.15, 0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return g;
})();

function GhostCup() {
  const line = useMemo(() => {
    const l = new THREE.LineSegments(GHOST, new THREE.LineDashedMaterial({ color: GREY, dashSize: 0.05, gapSize: 0.04 }));
    l.computeLineDistances();
    return l;
  }, []);
  return <primitive object={line} />;
}

function makeFan(b: Branch, seed: number) {
  const r = rng(seed);
  const curves = Array.from({ length: SAMPLES }, (_, i) => {
    const k = i === 0 ? 0 : 1; // sample 0 is the most likely prediction
    const end = new THREE.Vector3(b.end[0] + r() * b.spread * 2 * k, b.end[1] + Math.abs(r()) * b.spread * 0.3 * k, b.end[2] + r() * b.spread * 2 * k);
    const mid = START.clone().lerp(end, 0.5).add(new THREE.Vector3(r() * b.spread * k, b.lift + r() * b.spread * k, r() * b.spread * k));
    return { curve: new THREE.QuadraticBezierCurve3(START, mid, end), end, tilt: b.tilt + r() * b.tiltSpread * k, yaw: r() * Math.PI * k };
  });
  // Segments ordered by time, so one drawRange grows every sample together.
  const pos: number[] = [];
  for (let t = 0; t < SEG; t++) {
    for (const { curve } of curves) {
      const a = curve.getPoint(t / SEG);
      const c = curve.getPoint((t + 1) / SEG);
      pos.push(a.x, a.y, a.z, c.x, c.y, c.z);
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const fan = new THREE.LineSegments(geom, new THREE.LineDashedMaterial({ color: INK, dashSize: 0.09, gapSize: 0.07, transparent: true, opacity: 0.55 }));
  fan.computeLineDistances();
  const mean = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curves[0].curve.getPoints(48)), new THREE.LineBasicMaterial({ color: INK, transparent: true }));
  return { fan, mean, curves };
}

function BranchView({ b, i, phase, dim }: { b: Branch; i: number; phase: number; dim: boolean }) {
  const f = useMemo(() => makeFan(b, 7 + i * 101), [b, i]);
  const grow = useRef(0);
  const ghosts = useRef<THREE.Group>(null);
  useEffect(() => {
    grow.current = 0;
  }, [phase]);
  // phase 1: the single most likely prediction; phase 2: the whole fan grows out.
  useFrame((_, dt) => {
    grow.current = Math.min(1, grow.current + dt / 1.6);
    f.fan.geometry.setDrawRange(0, phase >= 2 ? Math.floor(grow.current * SEG) * SAMPLES * 2 : 0);
    (f.fan.material as THREE.LineDashedMaterial).opacity = dim ? 0.06 : 0.55;
    f.mean.visible = phase >= 1;
    f.mean.geometry.setDrawRange(0, phase === 1 ? Math.ceil(grow.current * 48) : 48);
    (f.mean.material as THREE.LineBasicMaterial).opacity = dim ? 0.12 : 0.95;
    if (ghosts.current) ghosts.current.visible = phase >= 2 && grow.current > 0.95 && !dim;
  });
  return (
    <group>
      <primitive object={f.mean} />
      <primitive object={f.fan} />
      <group ref={ghosts} visible={false}>
        {f.curves.slice(0, 4).map((c, k) => (
          <group key={k} position={c.end} rotation={[0, c.yaw, THREE.MathUtils.degToRad(-c.tilt)]} scale={1.2}>
            <GhostCup />
          </group>
        ))}
      </group>
    </group>
  );
}

/** Moves the HTML labels to their projected screen positions every frame. */
function LabelProjector({ refs }: { refs: RefObject<(HTMLElement | null)[]> }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    BRANCHES.forEach((b, i) => {
      const el = refs.current?.[i];
      if (!el) return;
      v.set(...b.end).add(LABEL_OFFSET).project(camera);
      el.style.transform = `translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px) translate(-50%, -50%)`;
    });
  });
  return null;
}

function Table() {
  const grid = useMemo(() => {
    const pts: number[] = [];
    for (let x = -4; x <= 4; x += 0.5) pts.push(x, 0, -3.5, x, 0, 3.5);
    for (let z = -3.5; z <= 3.5; z += 0.5) pts.push(-4, 0, z, 4, 0, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <lineSegments geometry={grid}>
      <lineBasicMaterial color="#d9d4c9" />
    </lineSegments>
  );
}

function Mark({ v }: { v: Verdict }) {
  if (v === 'unsure') return <span style={{ fontFamily: 'var(--f-serif)', fontWeight: 600, fontSize: 30 }}>?</span>;
  return (
    <svg width={24} height={24} viewBox="-14 -14 28 28" aria-hidden>
      {v === 'ok' ? (
        <path d="M-10 0 l7 8 l14 -17" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M-9 -9 L9 9 M9 -9 L-9 9" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      )}
    </svg>
  );
}

export default function Futures3D({ step, height }: { step: number; height: number }) {
  const [sel, setSel] = useState<number | null>(null);
  const labels = useRef<(HTMLElement | null)[]>([]);
  return (
    <div style={{ height, position: 'relative', overflow: 'hidden' }} role="img" aria-label="A cup on a table with four candidate actions. Each action fans out into many predicted trajectories; wider fans mean more uncertainty. Drag to rotate.">
      <Canvas resize={{ offsetSize: true }} dpr={[1, 2]} flat gl={{ antialias: true, alpha: true }} camera={{ position: [4.1, 3.5, 5.0], fov: 36 }} onPointerMissed={() => setSel(null)}>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} minPolarAngle={0.55} maxPolarAngle={1.3} target={[0, 0.9, 0]} />
        <Table />
        <group scale={1.6}>
          <CupMesh color={ACCENT} />
        </group>
        {BRANCHES.map((b, i) => (
          <BranchView key={b.act} b={b} i={i} phase={step} dim={sel !== null && sel !== i} />
        ))}
        <LabelProjector refs={labels} />
      </Canvas>
      {BRANCHES.map((b, i) => (
        <button
          key={b.act}
          ref={(el) => {
            labels.current[i] = el;
          }}
          onClick={() => setSel(sel === i ? null : i)}
          aria-pressed={sel === i}
          tabIndex={step >= 1 ? 0 : -1}
          style={{
            all: 'unset',
            position: 'absolute',
            left: 0,
            top: 0,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '2px 10px',
            background: 'rgba(243,240,232,0.9)',
            color: INK,
            fontFamily: 'var(--f-sans)',
            visibility: step >= 1 ? 'visible' : 'hidden',
            opacity: sel !== null && sel !== i ? 0.25 : 1,
            transition: 'opacity 240ms',
          }}
        >
          <span style={{ fontFamily: 'var(--f-serif)', fontWeight: 600, fontSize: 34 }}>{b.act}</span>
          {step >= 2 && (
            <>
              <span style={{ fontSize: 24, color: '#4d5258' }}>{b.out}</span>
              <Mark v={b.v} />
            </>
          )}
        </button>
      ))}
      <p className="small" style={{ position: 'absolute', right: 0, bottom: 0, margin: 0 }}>
        Drag to rotate. Click an action to focus it.
      </p>
    </div>
  );
}
