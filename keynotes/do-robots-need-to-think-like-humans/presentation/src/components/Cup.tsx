import { useId } from 'react';
import { DASH } from './Draw';

/**
 * The recurring cup: the keynote's narrative anchor and the only object drawn in the accent.
 * Drawn as an orthographic side view. Local origin is the cup's centre; body ~124 × 162 units.
 */
interface CupProps {
  x?: number;
  y?: number;
  scale?: number;
  /** Degrees, about the base centre. */
  tilt?: number;
  /** 0–1 liquid level. */
  fill?: number;
  /** Dashed outline: a predicted / imagined cup. */
  ghost?: boolean;
  /** Override stroke (defaults to the accent, or grey for ghosts). */
  stroke?: string;
  opacity?: number;
  /** Line weight in screen units, independent of scale. */
  weight?: number;
}

export const CUP_BODY = 'M-62,-80 L62,-80 L50,72 Q48,82 38,82 L-38,82 Q-48,82 -50,72 Z';
const HANDLE = 'M58,-46 C112,-50 116,28 52,30';

export function Cup({ x = 0, y = 0, scale = 1, tilt = 0, fill = 0.55, ghost, stroke, opacity = 1, weight }: CupProps) {
  const id = useId().replace(/:/g, '');
  const col = stroke ?? (ghost ? 'var(--fg-2)' : 'var(--accent)');
  const sw = (weight ?? (ghost ? 2 : 3.2)) / scale;
  const dash = ghost ? DASH.split(' ').map((n) => Number(n) / scale).join(' ') : undefined;
  const level = 82 - fill * 158;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt} 0 82)`} opacity={opacity}>
      <defs>
        <clipPath id={`cup-${id}`}>
          <path d={CUP_BODY} />
        </clipPath>
      </defs>
      {!ghost && <path d={CUP_BODY} fill="var(--bg)" />}
      {fill > 0 && !ghost && (
        <g clipPath={`url(#cup-${id})`}>
          <rect x={-90} y={level} width={180} height={200} fill="var(--accent-soft)" transform={`rotate(${-tilt} 0 ${level})`} />
          <line x1={-90} y1={level} x2={90} y2={level} stroke={col} strokeWidth={sw * 0.5} transform={`rotate(${-tilt} 0 ${level})`} />
        </g>
      )}
      <path d={CUP_BODY} fill="none" stroke={col} strokeWidth={sw} strokeDasharray={dash} strokeLinejoin="round" />
      <path d={HANDLE} fill="none" stroke={col} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" />
    </g>
  );
}

/** Two-finger parallel gripper, side view. `gap` is the opening between the fingers. */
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
  const c = color ?? (ghost ? 'var(--fg-2)' : 'var(--fg)');
  const sw = (ghost ? 2 : 2.6) / scale;
  const dash = ghost ? DASH.split(' ').map((n) => Number(n) / scale).join(' ') : undefined;
  const half = gap / 2;
  const body = ghost ? 'none' : 'var(--fill)';
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-12} y={-240} width={24} height={112} fill={body} stroke={c} strokeWidth={sw} strokeDasharray={dash} />
      <rect x={-half - 24} y={-130} width={gap + 48} height={28} fill={body} stroke={c} strokeWidth={sw} strokeDasharray={dash} />
      <rect x={-half - 22} y={-102} width={20} height={118} fill={body} stroke={c} strokeWidth={sw} strokeDasharray={dash} />
      <rect x={half + 2} y={-102} width={20} height={118} fill={body} stroke={c} strokeWidth={sw} strokeDasharray={dash} />
    </g>
  );
}
