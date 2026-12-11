import type { ReactNode } from 'react';
import type { MediaClip } from '../data/media';
import type { Viewer } from '../deck/store';
import { useSlide } from './SlideKit';
import { NewTabIcon, useOpenViewer } from './Viewer';

/** What the viewer window should load for a clip: the privacy-enhanced embed for YouTube, else the official page. */
export function clipViewer(clip: MediaClip): Viewer {
  const title = `${clip.publisher}: ${clip.title}`;
  if (clip.videoSrc) {
    const t = clip.startSec || clip.endSec ? `#t=${clip.startSec ?? 0}${clip.endSec ? `,${clip.endSec}` : ''}` : '';
    return { title, src: clip.videoSrc + t, url: clip.url, kind: 'video', loop: clip.loop };
  }
  const src = clip.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${clip.youtubeId}?autoplay=1&mute=1&rel=0` + (clip.startSec ? `&start=${clip.startSec}` : '') + (clip.endSec ? `&end=${clip.endSec}` : '')
    : clip.url;
  return { title, src, url: clip.url };
}

/** Play button plus a small new-tab icon. Hidden in print and thumbnails. */
export function ClipButton({ clip, label }: { clip: MediaClip; label?: string }) {
  const { isStatic } = useSlide();
  const open = useOpenViewer();
  if (isStatic || !open) return null;
  return (
    <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
      <button className="slide-btn" onClick={() => open(clipViewer(clip))}>
        {label ?? `Play clip, ${clip.plannedSec} s`}
      </button>
      <a className="slide-btn" href={clip.url} target="_blank" rel="noreferrer noopener" title="Open in a new tab" aria-label={`Open ${clip.title} in a new tab`} style={{ display: 'inline-flex', padding: '8px 10px' }}>
        <NewTabIcon />
      </a>
    </span>
  );
}

/**
 * A video slot that never blocks the keynote: it shows an original drawing; the clip
 * itself opens in the viewer window over the slide (publisher's embed or official page).
 */
export function MediaSlot({ clip, fallback, height = 420 }: { clip: MediaClip; fallback: ReactNode; height?: number }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ position: 'relative', height, border: '1.5px solid var(--rule)', background: 'var(--bg)' }}>
        <div style={{ position: 'absolute', inset: 0 }}>{fallback}</div>
      </div>
      <figcaption className="small" style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', gap: 20, alignItems: 'center' }}>
        <span>
          {clip.publisher}, “{clip.title}”
        </span>
        <ClipButton clip={clip} />
      </figcaption>
    </figure>
  );
}

/** Link to an optional or supporting clip. */
export function ClipLink({ clip }: { clip: MediaClip }) {
  return <ClipButton clip={clip} label={`${clip.optional ? 'Optional clip' : 'Clip'}: ${clip.publisher}, ${clip.plannedSec} s`} />;
}
