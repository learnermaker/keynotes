/**
 * Small original line figures of robot bodies, drawn in ink.
 * Re-drawn from assets/diagrams/embodiment-spectrum.svg.
 */

const S = { fill: 'var(--fill)', stroke: 'var(--fg)', strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const LIMB = { fill: 'none', stroke: 'var(--fg)', strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

/** Abstract humanoid. Origin at the feet centre; ~420 units tall. */
export function Humanoid({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-26,-170 L-34,-90 L-30,0" {...LIMB} strokeWidth={14} />
      <path d="M26,-170 L34,-90 L30,0" {...LIMB} strokeWidth={14} />
      <rect x={-58} y={-320} width={116} height={160} rx={24} {...S} />
      <path d="M52,-300 L120,-230 L190,-205" {...LIMB} strokeWidth={12} />
      <path d="M-52,-300 L-84,-220 L-70,-150" {...LIMB} strokeWidth={12} />
      <rect x={-44} y={-420} width={88} height={86} rx={24} {...S} />
    </g>
  );
}

export function FixedArm({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-60} y={-30} width={120} height={30} {...S} />
      <path d="M0,-30 L0,-120 L-80,-190 L-70,-260 L10,-300" {...LIMB} strokeWidth={18} />
      <circle cx={0} cy={-120} r={16} {...S} />
      <circle cx={-80} cy={-190} r={14} {...S} />
      <path d="M10,-300 L40,-286 M10,-300 L30,-322" {...LIMB} strokeWidth={8} />
    </g>
  );
}

export function MobileManipulator({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-90} y={-110} width={180} height={80} rx={10} {...S} />
      <circle cx={-55} cy={-26} r={26} {...S} />
      <circle cx={55} cy={-26} r={26} {...S} />
      <path d="M20,-110 L20,-200 L100,-240 L130,-222" {...LIMB} strokeWidth={14} />
      <path d="M130,-222 L150,-206 M130,-222 L148,-244" {...LIMB} strokeWidth={7} />
    </g>
  );
}

/** A purpose-built gantry / pick-and-place cell. */
export function Specialised({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-110,0 L-110,-260 L110,-260 L110,0" {...LIMB} strokeWidth={12} />
      <rect x={-30} y={-280} width={60} height={40} {...S} />
      <line x1={0} y1={-240} x2={0} y2={-120} {...LIMB} strokeWidth={8} />
      <path d="M-22,-120 L22,-120 M-22,-120 L-22,-94 M22,-120 L22,-94" {...LIMB} strokeWidth={7} />
      <rect x={-80} y={-40} width={160} height={40} {...S} />
    </g>
  );
}
