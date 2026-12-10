import { useId } from 'react';

/**
 * The recurring cup — the keynote's narrative anchor (slides 1, 3, 5, 7, 10, 14, 15, 17).
 * Original vector drawing. Local origin is the cup's centre; body is ~120 × 160 units.
 */
interface CupProps {
  x?: number;
  y?: number;
  scale?: number;
  /** Degrees, about the base centre. */
  tilt?: number;
  /** 0–1 liquid level. */
  fill?: number;
  /** Dashed cyan "predicted" rendering. */
  ghost?: boolean;
  stroke?: string;
  opacity?: number;
  className?: string;
}

export const CUP_BODY = 'M-62,-80 L62,-80 L50,72 Q48,82 38,82 L-38,82 Q-48,82 -50,72 Z';
const HANDLE = 'M58,-46 C112,-50 116,28 52,30';

export function Cup({ x = 0, y = 0, scale = 1, tilt = 0, fill = 0.55, ghost, stroke, opacity = 1, className }: CupProps) {
  const id = useId().replace(/:/g, '');
  const col = stroke ?? (ghost ? 'var(--predict)' : 'var(--paper)');
  const level = 82 - fill * 158;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt} 0 82)`}
      opacity={opacity}
      className={className}
      style={{ transition: 'transform 700ms var(--ease), opacity 500ms var(--ease)' }}
    >
      <defs>
        <clipPath id={`cup-${id}`}>
          <path d={CUP_BODY} />
        </clipPath>
      </defs>
      {!ghost && <path d={CUP_BODY} fill="var(--ink-3)" />}
      {fill > 0 && (
        <g clipPath={`url(#cup-${id})`}>
          <rect
            x={-90}
            y={level}
            width={180}
            height={200}
            fill={ghost ? 'var(--predict-soft)' : 'rgba(255,179,71,0.28)'}
            transform={`rotate(${-tilt} 0 ${level})`}
          />
        </g>
      )}
      <path
        d={CUP_BODY}
        fill="none"
        stroke={col}
        strokeWidth={ghost ? 3 : 4}
        strokeDasharray={ghost ? '10 8' : undefined}
        strokeLinejoin="round"
      />
      <path d={HANDLE} fill="none" stroke={col} strokeWidth={ghost ? 3 : 4} strokeDasharray={ghost ? '10 8' : undefined} strokeLinecap="round" />
      {!ghost && <ellipse cx={0} cy={-80} rx={62} ry={9} fill="none" stroke={col} strokeWidth={2} opacity={0.5} />}
    </g>
  );
}

/** Simple two-finger gripper drawn around a point; `gap` is the opening between fingers. */
export function Gripper({
  x = 0,
  y = 0,
  gap = 150,
  scale = 1,
  ghost,
  color,
}: {
  x?: number;
  y?: number;
  gap?: number;
  scale?: number;
  ghost?: boolean;
  color?: string;
}) {
  const c = color ?? (ghost ? 'var(--predict)' : 'var(--muted)');
  const dash = ghost ? '10 8' : undefined;
  const half = gap / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} style={{ transition: 'transform 700ms var(--ease)' }}>
      <line x1={0} y1={-230} x2={0} y2={-120} stroke={c} strokeWidth={14} strokeLinecap="round" strokeDasharray={dash} />
      <rect x={-half - 22} y={-130} width={gap + 44} height={28} rx={10} fill={ghost ? 'none' : 'var(--ink-3)'} stroke={c} strokeWidth={4} strokeDasharray={dash} />
      <rect x={-half - 22} y={-104} width={20} height={120} rx={8} fill={ghost ? 'none' : 'var(--ink-3)'} stroke={c} strokeWidth={4} strokeDasharray={dash} style={{ transition: 'x 600ms var(--ease)' }} />
      <rect x={half + 2} y={-104} width={20} height={120} rx={8} fill={ghost ? 'none' : 'var(--ink-3)'} stroke={c} strokeWidth={4} strokeDasharray={dash} style={{ transition: 'x 600ms var(--ease)' }} />
    </g>
  );
}
