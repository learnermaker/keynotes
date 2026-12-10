import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import type { SlideDef } from '../deck/types';
import { SOURCES } from '../data/sources';

export interface SlideCtx {
  slide: SlideDef;
  step: number;
  /** Position in its own sequence (main: 1–17, appendix: 1–5) and that sequence's length. */
  position: number;
  count: number;
  /** Thumbnails and print: no entrance animation, no interactive media. */
  isStatic: boolean;
}

export const SlideContext = createContext<SlideCtx | null>(null);

export function useSlide(): SlideCtx {
  const ctx = useContext(SlideContext);
  if (!ctx) throw new Error('useSlide must be used inside a slide');
  return ctx;
}

/** Current build step of the enclosing slide. */
export const useStep = () => useSlide().step;

interface RevealProps {
  /** Visible from this build step onwards. */
  at: number;
  /** Optional: dim (rather than hide) once the step reaches this value. */
  dimAt?: number;
  /** Fade only, no upward motion. */
  fade?: boolean;
  as?: 'div' | 'span' | 'li' | 'g';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Reveal({ at, dimAt, fade, as = 'div', className = '', style, children }: RevealProps) {
  const step = useStep();
  const hidden = step < at;
  const dimmed = dimAt !== undefined && step >= dimAt;
  const cls = `reveal ${fade || as === 'g' ? 'fade' : ''} ${hidden ? 'is-hidden' : ''} ${dimmed ? 'dimmed' : ''} ${className}`;
  const Tag = as as 'div';
  return (
    <Tag className={cls} style={style} aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {children}
    </Tag>
  );
}

interface FrameProps {
  children: ReactNode;
  /** Hide the standard heading (e.g. the title slide). */
  bare?: boolean;
  /** Override the visible title (defaults to slide.title). */
  title?: ReactNode;
  /** Extra footer note shown before the citations. */
  note?: ReactNode;
  className?: string;
}

/** Standard slide chrome: kicker, title, body and citation footer. */
export function SlideFrame({ children, bare, title, note, className = '' }: FrameProps) {
  const { slide, count, isStatic } = useSlide();
  const cites = (slide.sources ?? []).map((id) => SOURCES[id]).filter(Boolean);
  return (
    <section
      className={`slide ${isStatic ? '' : 'animate-in'} ${className}`}
      aria-roledescription="slide"
      aria-label={`${slide.label}: ${slide.title}`}
    >
      {!bare && (
        <header className="slide-head">
          <div>
            <div className="slide-kicker">
              <span className="num">{slide.label}</span>
              <span>{slide.section === 'appendix' ? 'Student appendix' : `of ${String(count).padStart(2, '0')}`}</span>
              {slide.discipline && <span className="disc">{slide.discipline}</span>}
            </div>
            <h1 className="slide-title">{title ?? slide.title}</h1>
          </div>
        </header>
      )}
      <div className="slide-body">{children}</div>
      <footer className="slide-foot">
        <div className="cite">
          {note}
          {note && cites.length > 0 && ' · '}
          {cites.length > 0 && (
            <>
              {cites.map((c, i) => (
                <span key={c.id}>
                  {i > 0 && '; '}
                  <b>{c.short}</b> ({c.date}) [{c.id}]
                </span>
              ))}
            </>
          )}
        </div>
        <div className="brand" aria-hidden>
          GSIRE 2.0 · AKRASC 4.0
        </div>
      </footer>
    </section>
  );
}

/** One of the three signature lines, given special visual emphasis. */
export function KeyLine({ children, size = 64, style }: { children: ReactNode; size?: number; style?: CSSProperties }) {
  return (
    <p className="keyline" style={{ fontSize: size, margin: 0, ...style }}>
      {children}
    </p>
  );
}
