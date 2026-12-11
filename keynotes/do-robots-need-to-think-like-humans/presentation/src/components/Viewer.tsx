import { createContext, useContext, useEffect, useRef } from 'react';
import type { Viewer } from '../deck/store';

/**
 * In-deck viewer: videos and web pages open in a window over the slide (90% of the
 * screen) instead of a new browser tab. The open viewer is part of the synced deck
 * state, so opening media from the presenter window shows it on the audience screen.
 */
export const ViewerContext = createContext<((v: Viewer) => void) | null>(null);

/** Returns a function that opens the viewer, or null where there is no deck (print view). */
export const useOpenViewer = () => useContext(ViewerContext);

export function NewTabIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <path d="M8 4H4v12h12v-4 M11 3h6v6 M17 3l-8 8" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The viewer window itself (audience screen). */
export function ViewerWindow({ viewer, onClose }: { viewer: Viewer; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), [viewer.src]);
  return (
    <div className="viewer-backdrop" onClick={onClose}>
      <div className="viewer" role="dialog" aria-modal="true" aria-label={viewer.title} onClick={(e) => e.stopPropagation()}>
        <div className="viewer-bar">
          <span className="viewer-title">{viewer.title}</span>
          <a className="viewer-btn" href={viewer.url} target="_blank" rel="noreferrer noopener" title="Open in a new tab" aria-label="Open in a new tab">
            <NewTabIcon />
          </a>
          <button ref={closeRef} className="viewer-btn" onClick={onClose} title="Close (Esc)" aria-label="Close">
            <svg width={18} height={18} viewBox="0 0 20 20" aria-hidden>
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {viewer.kind === 'video' ? (
          <video key={viewer.src} src={viewer.src} autoPlay muted playsInline controls loop={viewer.loop} style={{ flex: 1, width: '100%', minHeight: 0, background: '#000' }} />
        ) : (
        <iframe
          key={viewer.src}
          src={viewer.src}
          title={viewer.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
        )}
        <p className="viewer-note">
          {viewer.kind === 'video' ? 'Muted; use the player controls for sound. Next or Esc closes.' : 'If the page stays blank, the site does not allow embedding: use the new-tab button. Next or Esc closes.'}
        </p>
      </div>
    </div>
  );
}

/** Presenter screen: a small bar instead of a second player (no double audio). */
export function ViewerBar({ viewer, onClose }: { viewer: Viewer; onClose: () => void }) {
  return (
    <div className="viewer-presenter" role="status">
      <span>On screen: {viewer.title}</span>
      <a className="viewer-btn" href={viewer.url} target="_blank" rel="noreferrer noopener" title="Open in a new tab" aria-label="Open in a new tab">
        <NewTabIcon />
      </a>
      <button className="viewer-btn" onClick={onClose}>
        Close
      </button>
    </div>
  );
}
