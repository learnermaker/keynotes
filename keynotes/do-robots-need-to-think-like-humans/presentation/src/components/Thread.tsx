/* The talk's through-lines: the human thinking pattern, the act checkpoints, and the cup. */
import type { ReactNode } from 'react';
import { Cup } from './Cup';
import { useSlide } from './SlideKit';

export const STAGES = ['Perceive', 'Predict', 'Act', 'Check'] as const;
export type Stage = (typeof STAGES)[number];

/** Perceive → Predict → Act → Check, looping back. Stages in `focus` are ink; the rest are grey. */
export function ThinkingPattern({ focus = STAGES, size = 40 }: { focus?: readonly Stage[]; size?: number }) {
  return (
    <p className="statement" style={{ fontSize: size, display: 'flex', alignItems: 'baseline', gap: '0.5em', margin: 0 }} aria-label={`The pattern: ${STAGES.join(', ')}, and repeat`}>
      {STAGES.map((s, i) => (
        <span key={s} style={{ color: focus.includes(s) ? 'var(--fg)' : 'var(--fg-3)', fontWeight: focus.includes(s) ? 600 : 400 }}>
          {s}
          {i < STAGES.length - 1 && <span style={{ color: 'var(--fg-3)', fontWeight: 400, marginLeft: '0.5em' }}>→</span>}
        </span>
      ))}
      <span style={{ color: 'var(--fg-3)', fontWeight: 400 }} aria-hidden>
        ↺
      </span>
    </p>
  );
}

/** End-of-act card: the title question, this act's answer, and which part of the pattern it covered. Covers the slide at its last build. */
export function Checkpoint({ act, answer, focus, note }: { act: string; answer: ReactNode; focus: readonly Stage[]; note?: ReactNode }) {
  const { step, slide } = useSlide();
  const on = step >= slide.steps;
  return (
    <div
      aria-hidden={!on}
      style={{
        position: 'absolute',
        inset: 0,
        padding: '150px 128px 100px',
        background: 'var(--bg)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 40,
        opacity: on ? 1 : 0,
        pointerEvents: on ? 'auto' : 'none',
        transition: 'opacity 320ms',
        zIndex: 2,
      }}
    >
      <p className="label" style={{ margin: 0 }}>
        {act}: so, do robots need to think like humans?
      </p>
      <p className="statement" style={{ fontSize: 64, lineHeight: 1.12, maxWidth: 1500, margin: 0 }}>
        {answer}
      </p>
      <div style={{ borderTop: '1.5px solid var(--rule)', paddingTop: 30 }}>
        <ThinkingPattern focus={focus} />
        {note && (
          <p className="text" style={{ marginTop: 14, color: 'var(--fg-2)' }}>
            {note}
          </p>
        )}
      </div>
    </div>
  );
}

/** "The cup:" a short reminder in the title row (top right) that ties an engineering slide back to the same task. Keep it to two lines. */
export function CupNote({ children }: { children: ReactNode }) {
  return (
    // Positioned against .slide-body, which starts below the one-line title: -112 puts it beside the title.
    <div style={{ position: 'absolute', top: -112, right: 0, width: 520, display: 'flex', gap: 16, alignItems: 'center' }}>
      <svg viewBox="-95 -95 220 185" style={{ width: 50, flex: 'none' }} aria-hidden>
        <Cup scale={1} fill={0.5} />
      </svg>
      <p style={{ fontSize: 24, lineHeight: 1.3, margin: 0 }}>
        <b style={{ fontWeight: 600 }}>The cup: </b>
        <span className="fg-2">{children}</span>
      </p>
    </div>
  );
}
