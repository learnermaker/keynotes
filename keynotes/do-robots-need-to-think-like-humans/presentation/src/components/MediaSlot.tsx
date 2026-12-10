import { useState, type ReactNode } from 'react';
import type { MediaClip } from '../data/media';
import { useSlide } from './SlideKit';

/**
 * A video slot that never blocks the keynote:
 * - shows an original drawing by default (works offline);
 * - YouTube clips load only on click, via the publisher's privacy-enhanced embed;
 * - other clips open on the official page (no downloading or re-hosting).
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
    <figure style={{ margin: 0 }}>
      <div style={{ position: 'relative', height, border: '1.5px solid var(--rule)', background: 'var(--bg)' }}>
        {playing && embed && !isStatic ? (
          <iframe
            src={embed}
            title={`${clip.publisher}: ${clip.title}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ width: '100%', height: '100%', border: 0, background: '#000' }}
          />
        ) : (
          <div style={{ position: 'absolute', inset: 0 }}>{fallback}</div>
        )}
      </div>
      <figcaption className="small" style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', gap: 20, alignItems: 'baseline' }}>
        <span>
          {clip.publisher}, “{clip.title}”
        </span>
        {!isStatic &&
          (embed ? (
            <button className="slide-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Close video' : `Play ${clip.title}, about ${clip.plannedSec} seconds`}>
              {playing ? 'Close video' : `Play clip, ${clip.plannedSec} s`}
            </button>
          ) : (
            <a className="slide-btn" href={clip.url} target="_blank" rel="noreferrer noopener">
              Open official clip, {clip.plannedSec} s
            </a>
          ))}
      </figcaption>
    </figure>
  );
}

/** Plain link to an optional official clip. */
export function ClipLink({ clip }: { clip: MediaClip }) {
  const { isStatic } = useSlide();
  if (isStatic) return null;
  return (
    <a className="slide-btn" href={clip.url} target="_blank" rel="noreferrer noopener">
      {clip.optional ? 'Optional clip' : 'Clip'}: {clip.publisher}, {clip.plannedSec} s
    </a>
  );
}
