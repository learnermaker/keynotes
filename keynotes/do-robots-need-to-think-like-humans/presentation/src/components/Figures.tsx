/**
 * Small original vector figures shared across slides.
 * Re-drawn from assets/diagrams/embodiment-spectrum.svg in the keynote's visual language.
 */

const S = { fill: 'var(--ink-3)', stroke: 'var(--paper)', strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

/** Abstract humanoid in line art. Origin at the feet centre; ~420 units tall. */
export function Humanoid({ x = 0, y = 0, scale = 1, color }: { x?: number; y?: number; scale?: number; color?: string }) {
  const st = { ...S, stroke: color ?? S.stroke };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* legs */}
      <path d="M-26,-170 L-34,-90 L-30,0" {...st} fill="none" strokeWidth={16} stroke={color ?? 'var(--line-2)'} />
      <path d="M26,-170 L34,-90 L30,0" {...st} fill="none" strokeWidth={16} stroke={color ?? 'var(--line-2)'} />
      {/* torso */}
      <rect x={-58} y={-320} width={116} height={160} rx={30} {...st} />
      <rect x={-30} y={-290} width={60} height={36} rx={8} fill="none" stroke="var(--line-2)" strokeWidth={3} />
      {/* arms reaching forward */}
      <path d="M52,-300 L120,-230 L190,-205" {...st} fill="none" strokeWidth={14} stroke={color ?? 'var(--line-2)'} />
      <path d="M-52,-300 L-84,-220 L-70,-150" {...st} fill="none" strokeWidth={14} stroke={color ?? 'var(--line-2)'} />
      {/* head */}
      <rect x={-44} y={-420} width={88} height={86} rx={30} {...st} />
      <rect x={-30} y={-394} width={70} height={22} rx={11} fill="var(--predict)" opacity={0.85} />
    </g>
  );
}

export function FixedArm({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x={-60} y={-30} width={120} height={30} rx={8} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={4} />
      <path d="M0,-30 L0,-120 L-80,-190 L-70,-260 L10,-300" stroke="var(--line-2)" strokeWidth={22} />
      <circle cx={0} cy={-120} r={16} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={4} />
      <circle cx={-80} cy={-190} r={14} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={4} />
      <path d="M10,-300 L40,-286 M10,-300 L30,-322" stroke="var(--paper)" strokeWidth={8} />
    </g>
  );
}

export function MobileManipulator({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x={-90} y={-110} width={180} height={80} rx={16} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={4} />
      <circle cx={-55} cy={-26} r={26} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={4} />
      <circle cx={55} cy={-26} r={26} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={4} />
      <path d="M20,-110 L20,-200 L100,-240 L130,-222" stroke="var(--line-2)" strokeWidth={18} />
      <path d="M130,-222 L150,-206 M130,-222 L148,-244" stroke="var(--paper)" strokeWidth={7} />
    </g>
  );
}

export function Specialised({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  // A purpose-built gantry / pick-and-place cell.
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-110,0 L-110,-260 L110,-260 L110,0" stroke="var(--line-2)" strokeWidth={14} />
      <rect x={-30} y={-280} width={60} height={40} rx={8} fill="var(--ink-3)" stroke="var(--paper)" strokeWidth={4} />
      <line x1={0} y1={-240} x2={0} y2={-120} stroke="var(--paper)" strokeWidth={8} />
      <path d="M-22,-120 L22,-120 M-22,-120 L-22,-94 M22,-120 L22,-94" stroke="var(--paper)" strokeWidth={7} />
      <rect x={-80} y={-40} width={160} height={40} rx={6} fill="var(--ink-3)" stroke="var(--line-2)" strokeWidth={4} />
    </g>
  );
}
