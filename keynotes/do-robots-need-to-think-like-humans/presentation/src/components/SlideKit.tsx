import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import type { SlideDef } from '../deck/types';
import { SOURCES } from '../data/sources';
import type { Photo } from '../data/photos';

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
  as?: 'div' | 'span' | 'li';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Reveal({ at, dimAt, as = 'div', className = '', style, children }: RevealProps) {
  const step = useStep();
  const hidden = step < at;
  const dimmed = dimAt !== undefined && step >= dimAt;
  const Tag = as as 'div';
  return (
    <Tag
      className={`reveal ${hidden ? 'is-hidden' : ''} ${dimmed ? 'dimmed' : ''} ${className}`}
      style={style}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      {children}
    </Tag>
  );
}

/** SVG-side equivalent of Reveal: opacity only. */
export function Show({ at, until, children }: { at: number; until?: number; children: ReactNode }) {
  const step = useStep();
  const on = step >= at && (until === undefined || step < until);
  return (
    <g style={{ opacity: on ? 1 : 0, transition: 'opacity 240ms ease-out' }} aria-hidden={!on || undefined}>
      {children}
    </g>
  );
}

const year = (d: string) => d.slice(-4);

interface FrameProps {
  children: ReactNode;
  /** No heading: the slide carries its own typography. */
  bare?: boolean;
  /** Override the visible headline (defaults to slide.title). */
  title?: ReactNode;
  /** Plain note shown before the citations. */
  note?: ReactNode;
  /** Photo credits shown in the footer (CC BY / BY-SA must stay visible). */
  credits?: Photo[];
  className?: string;
  style?: CSSProperties;
}

/** Slide chrome: optional headline, body, and a quiet footer with notes, credits, citations and page number. */
export function SlideFrame({ children, bare, title, note, credits, className = '', style }: FrameProps) {
  const { slide, position, isStatic } = useSlide();
  const cites = (slide.sources ?? []).map((id) => SOURCES[id]).filter(Boolean);
  const page = slide.section === 'appendix' ? slide.label : position > 1 ? String(position) : '';
  const parts: ReactNode[] = [];
  if (note) parts.push(note);
  if (cites.length) parts.push(cites.map((c) => `${c.short}, ${year(c.date)}`).join('; '));
  if (credits?.length) parts.push(`Photos: ${credits.map((c) => c.credit).join('; ')}`);
  return (
    <section className={`slide ${isStatic ? '' : 'animate-in'} ${className}`} style={style} aria-roledescription="slide" aria-label={`${slide.label}: ${slide.title}`}>
      {!bare && <h1 className="slide-title">{title ?? slide.title}</h1>}
      <div className="slide-body">{children}</div>
      <footer className="slide-foot">
        <div className="cite">
          {parts.map((p, i) => (
            <span key={i}>
              {i > 0 && '. '}
              {p}
            </span>
          ))}
        </div>
        <div className="page">{page}</div>
      </footer>
    </section>
  );
}

/** One of the three signature lines. */
export function KeyLine({ children, size = 64, style }: { children: ReactNode; size?: number; style?: CSSProperties }) {
  return (
    <p className="keyline" style={{ fontSize: size, ...style }}>
      {children}
    </p>
  );
}

/** A photograph with a plain caption line underneath. */
export function Figure({ photo, height, caption, fit = 'cover', position = 'center', style }: { photo: Photo; height: number; caption?: ReactNode; fit?: 'cover' | 'contain'; position?: string; style?: CSSProperties }) {
  return (
    <figure style={{ margin: 0, ...style }}>
      <img src={photo.src} alt={photo.alt} style={{ display: 'block', width: '100%', height, objectFit: fit, objectPosition: position }} />
      {caption && (
        <figcaption className="small" style={{ marginTop: 12 }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
