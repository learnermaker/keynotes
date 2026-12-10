import { useState, type ReactNode } from 'react';
import type { MediaClip } from '../data/media';
import { useSlide } from './SlideKit';

/**
 * A video slot that never blocks the keynote:
 * - Shows the original-diagram fallback by default (works offline).
 * - YouTube clips load only on click, via the publisher's privacy-enhanced embed.
 * - Other clips open on the official page (no downloading or re-hosting).
 * Source and planned duration stay visible on the slide.
 */
export function MediaSlot({ clip, fallback, height = 420 }: { clip: MediaClip; fallback: ReactNode; height?: number }) {
  const { isStatic } = useSlide();
  const [playing, setPlaying] = useState(false);

  const embed =
    clip.youtubeId &&
    `https://www.youtube-nocookie.com/embed/${clip.youtubeId}?autoplay=1&rel=0&modestbranding=1` +
      (clip.startSec ? `&start=${clip.startSec}` : '') +
      (clip.endSec ? `&end=${clip.endSec}` : '');

  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        style={{
          position: 'relative',
          height,
          borderRadius: 18,
          overflow: 'hidden',
          border: '1.5px solid var(--line)',
          background: 'var(--ink-2)',
        }}
      >
        {playing && embed && !isStatic ? (
          <iframe
            src={embed}
            title={`${clip.publisher}: ${clip.title}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ width: '100%', height: '100%', border: 0 }}
          />
        ) : (
          <>
            <div style={{ position: 'absolute', inset: 0 }}>{fallback}</div>
            {!isStatic && (
              <div style={{ position: 'absolute', right: 16, bottom: 16, display: 'flex', gap: 10 }}>
                {embed ? (
                  <button className="media-btn" onClick={() => setPlaying(true)} aria-label={`Play ${clip.title} (${clip.plannedSec} seconds)`}>
                    ▶ Play {clip.plannedSec}s
                  </button>
                ) : (
                  <a className="media-btn" href={clip.url} target="_blank" rel="noreferrer noopener" aria-label={`Open ${clip.title} on the official page`}>
                    ↗ Official clip · {clip.plannedSec}s
                  </a>
                )}
              </div>
            )}
          </>
        )}
        {playing && (
          <button className="media-btn" style={{ position: 'absolute', top: 12, right: 12 }} onClick={() => setPlaying(false)} aria-label="Close video">
            ✕
          </button>
        )}
      </div>
      <figcaption className="mono" style={{ fontSize: 17, color: 'var(--dim)', display: 'flex', gap: 12, alignItems: 'baseline' }}>
        <span style={{ color: 'var(--muted)' }}>{clip.id}</span>
        <span>
          {clip.publisher} — “{clip.title}”
        </span>
      </figcaption>
    </figure>
  );
}

/** Compact link to an optional official clip, for slides where an inline slot would crowd the design. */
export function ClipChip({ clip }: { clip: MediaClip }) {
  const { isStatic } = useSlide();
  if (isStatic) return null;
  return (
    <a className="media-btn" href={clip.url} target="_blank" rel="noreferrer noopener" aria-label={`Optional clip: ${clip.publisher}, ${clip.title}`}>
      ↗ {clip.optional ? 'Optional clip' : 'Clip'} · {clip.publisher} · {clip.plannedSec}s
    </a>
  );
}
