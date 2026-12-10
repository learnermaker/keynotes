/**
 * Technical-drawing primitives: arrowheads, leader labels, drawn marks and hatching.
 * Everything is ink on paper; the accent is used only where a caller passes it.
 */
import { useId, type ReactNode } from 'react';

export const INK = 'var(--fg)';
export const INK2 = 'var(--fg-2)';
export const INK3 = 'var(--fg-3)';
export const DASH = '9 7';

/** Defines an open, drawing-style arrowhead marker. Returns its url(). */
export function useArrow(color = INK): [string, ReactNode] {
  const id = `arr-${useId().replace(/:/g, '')}`;
  const def = (
    <marker id={id} viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto">
      <path d="M1 1 L11 6 L1 11" fill="none" stroke={color} strokeWidth={1.6} />
    </marker>
  );
  return [`url(#${id})`, def];
}

/** A filled triangular arrowhead, for force vectors. */
export function useForceArrow(color = INK): [string, ReactNode] {
  const id = `farr-${useId().replace(/:/g, '')}`;
  const def = (
    <marker id={id} viewBox="0 0 12 12" refX="11" refY="6" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 0 L12 6 L0 12 z" fill={color} />
    </marker>
  );
  return [`url(#${id})`, def];
}

/** Hatch pattern for unknown / unobservable regions. Returns its url(). */
export function useHatch(color = INK3, gap = 12): [string, ReactNode] {
  const id = `hatch-${useId().replace(/:/g, '')}`;
  const def = (
    <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1={0} y1={0} x2={0} y2={gap} stroke={color} strokeWidth={1.5} />
    </pattern>
  );
  return [`url(#${id})`, def];
}

/** Leader line from an anchor point to a text label, drawing-style (dot + elbow). */
export function Leader({
  from,
  to,
  label,
  sub,
  anchor = 'start',
  color = INK,
  size = 30,
}: {
  from: [number, number];
  to: [number, number];
  label: string;
  sub?: string;
  anchor?: 'start' | 'end';
  color?: string;
  size?: number;
}) {
  const [x0, y0] = from;
  const [x1, y1] = to;
  const shelf = anchor === 'start' ? x1 + 20 : x1 - 20;
  const tx = anchor === 'start' ? shelf + 10 : shelf - 10;
  return (
    <g>
      <circle cx={x0} cy={y0} r={4.5} fill={color} />
      <path d={`M${x0} ${y0} L${x1} ${y1} H${shelf}`} fill="none" stroke={color} strokeWidth={1.4} />
      <text x={tx} y={y1 + size * 0.33} textAnchor={anchor} fontSize={size} fontWeight={600} fill={INK}>
        {label}
      </text>
      {sub && (
        <text x={tx} y={y1 + size * 0.33 + size * 1.05} textAnchor={anchor} fontSize={size * 0.78} fill={INK2}>
          {sub}
        </text>
      )}
    </g>
  );
}

/** Hand-drawn style tick. */
export function Tick({ x, y, s = 1, color = INK }: { x: number; y: number; s?: number; color?: string }) {
  return <path d={`M${x - 12 * s} ${y} l${9 * s} ${10 * s} l${18 * s} ${-22 * s}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />;
}

/** Hand-drawn style cross. */
export function Cross({ x, y, s = 1, color = INK }: { x: number; y: number; s?: number; color?: string }) {
  const d = 10 * s;
  return <path d={`M${x - d} ${y - d} L${x + d} ${y + d} M${x + d} ${y - d} L${x - d} ${y + d}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />;
}

/** Drawn right-pointing arrow for use inline in HTML text. */
export function InlineArrow({ w = 40 }: { w?: number }) {
  return (
    <svg width={w} height={18} viewBox={`0 0 ${w} 18`} style={{ verticalAlign: 'middle', margin: '0 10px' }} aria-hidden>
      <path d={`M0 9 H${w - 3} M${w - 12} 2 L${w - 2} 9 L${w - 12} 16`} fill="none" stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}
