/**
 * S09FrontierV2: Revamped slide 9 — The frontier: Cosmos 3 and Genie 4
 * 
 * Changes from original:
 * - Real stills from Cosmos 3 video (3 frames) instead of drawn filmstrip
 * - Comparable panel structure: what it generates, what you control, the claim
 * - Cosmos 3 is stills only (no playable clip); Genie 4 plays via YouTube embed
 * - Caption under Cosmos: "Generated: robot arm places an apple on a plate."
 * - Clicker sequence: next opens Genie, next closes it, next reveals the question
 * - steps: 2, cues: { 1: 'VID-01' }
 */
import { Cup, Gripper } from '../../components/Cup';
import { DASH, INK, INK2, INK3 } from '../../components/Draw';
import { ClipButton } from '../../components/MediaSlot';
import { Reveal, SlideFrame, useSlide } from '../../components/SlideKit';
import { mediaFor } from '../../data/media';
import { PHOTOS } from '../../data/photos';

/** Three frames from the Cosmos 3 "apple on plate" generated video. */
function Cosmos3Frames() {
  const frames = [PHOTOS.cosmos3Frame1, PHOTOS.cosmos3Frame2, PHOTOS.cosmos3Frame3];
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {frames.map((f, i) => (
        <div key={i} style={{ flex: 1, position: 'relative' }}>
          <img
            src={f.src}
            alt={f.alt}
            style={{
              width: '100%',
              height: 180,
              objectFit: 'cover',
              display: 'block',
              border: `2px dashed ${INK3}`,
            }}
          />
          <span
            className="small"
            style={{
              position: 'absolute',
              bottom: 4,
              right: 6,
              background: 'rgba(243, 240, 232, 0.85)',
              padding: '2px 6px',
              fontSize: 14,
              color: INK2,
            }}
          >
            t{i + 1}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Drawn filmstrip fallback for Genie 4 (YouTube frames cannot be extracted). */
function GenieFallback() {
  return (
    <svg viewBox="0 0 540 180" style={{ width: '100%', height: 180 }} aria-hidden>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${10 + i * 180} 10)`}>
          <rect
            width={160}
            height={130}
            fill="none"
            stroke={INK3}
            strokeWidth={1.5}
            strokeDasharray={DASH}
          />
          <line x1={10} y1={100} x2={150} y2={100} stroke={INK2} strokeWidth={1.5} />
          <Cup x={50 + i * 20} y={90} scale={0.25} fill={0} ghost tilt={i * 8} />
          <Gripper x={80} y={130 - i * 6} gap={40} scale={0.25} ghost />
          <text x={80} y={155} textAnchor="middle" fontSize={14} fill={INK3}>
            t{i + 1}
          </text>
        </g>
      ))}
      <text x={270} y={175} textAnchor="middle" fontSize={13} fill={INK2}>
        interactive steering demo (YouTube embed)
      </text>
    </svg>
  );
}

interface PanelRowProps {
  label: string;
  value: string;
}

function PanelRow({ label, value }: PanelRowProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 12, alignItems: 'baseline', padding: '8px 0', borderTop: '1px solid var(--rule)' }}>
      <span className="small" style={{ color: INK2 }}>{label}</span>
      <span style={{ fontSize: 24 }}>{value}</span>
    </div>
  );
}

export function S09FrontierV2() {
  const { isStatic } = useSlide();
  const genieClip = mediaFor('9').find((m) => m.id === 'VID-01')!;

  return (
    <SlideFrame
      note="Claims as stated by each organisation, not independent evaluations"
      credits={[PHOTOS.cosmos3Frame1]}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
        {/* Cosmos 3 panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p className="statement" style={{ fontSize: 44, margin: 0 }}>Cosmos 3</p>
          <p className="small" style={{ margin: 0 }}>NVIDIA announcement, 31 May 2026</p>
          
          <div style={{ marginTop: 8 }}>
            <Cosmos3Frames />
            <p className="small" style={{ marginTop: 8, fontStyle: 'italic', color: INK }}>
              Generated: robot arm places an apple on a plate.
            </p>
          </div>

          <div style={{ marginTop: 8 }}>
            <PanelRow label="Generates" value="video, images, audio, action trajectories" />
            <PanelRow label="You control" value="observations and actions" />
            <PanelRow label="Claim" value="world foundation model for physical AI" />
          </div>
        </div>

        {/* Genie 4 panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p className="statement" style={{ fontSize: 44, margin: 0 }}>Genie 4</p>
          <p className="small" style={{ margin: 0 }}>Google DeepMind announcement, 27 Oct 2026</p>
          
          <div style={{ marginTop: 8, position: 'relative' }}>
            <GenieFallback />
            {!isStatic && genieClip && (
              <div style={{ position: 'absolute', top: 60, left: '50%', transform: 'translateX(-50%)' }}>
                <ClipButton clip={genieClip} label="Play demo" />
              </div>
            )}
          </div>

          <div style={{ marginTop: 8 }}>
            <PanelRow label="Generates" value="real-time video with native audio" />
            <PanelRow label="You control" value="interactive steering while scene evolves" />
            <PanelRow label="Claim" value="real-time interactive world simulation" />
          </div>
        </div>
      </div>

      <Reveal at={2} style={{ marginTop: 28 }}>
        <p className="statement" style={{ fontSize: 42 }}>
          A convincing world. Is it physically faithful enough to train a robot?
        </p>
      </Reveal>
    </SlideFrame>
  );
}
