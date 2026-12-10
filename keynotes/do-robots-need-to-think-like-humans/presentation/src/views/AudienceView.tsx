import { useEffect, useState } from 'react';
import { Stage } from '../components/Stage';
import { ViewerContext, ViewerWindow } from '../components/Viewer';
import { SLIDES, indexOfId } from '../deck/slides';
import { useDeckState, type DeckStore } from '../deck/store';
import { HelpOverlay, OverviewOverlay, RehearsalHud, SourcesOverlay } from './Overlays';
import { SlideView, openPresenterWindow, timingView, useDeckKeys, useNow } from './shared';

type Overlay = 'none' | 'help' | 'overview' | 'sources';

export function AudienceView({ store }: { store: DeckStore }) {
  const s = useDeckState(store);
  const [overlay, setOverlay] = useState<Overlay>('none');
  const [hud, setHud] = useState(false);
  const [idle, setIdle] = useState(false);
  const [hint, setHint] = useState(true);
  const now = useNow(hud ? 250 : 5000);
  const slide = SLIDES[s.index];

  const toggle = (o: Overlay) => setOverlay((cur) => (cur === o ? 'none' : o));
  useDeckKeys(store, {
    toggleHelp: () => toggle('help'),
    toggleOverview: () => toggle('overview'),
    toggleSources: () => toggle('sources'),
    toggleHud: () => setHud((v) => !v),
    openPresenter: openPresenterWindow,
    closeOverlays: () => {
      setOverlay('none');
      return true;
    },
  });

  // Keep the URL hash in step with the slide (shareable deep links: #/7, #/a2).
  useEffect(() => {
    const h = `#/${slide.id}`;
    if (window.location.hash !== h) history.replaceState(null, '', h);
    document.title = `${slide.label} · ${slide.title}`;
  }, [slide]);

  // Follow manual hash edits (e.g. typing #/9 into the address bar).
  useEffect(() => {
    const onHash = () => {
      const idx = indexOfId(window.location.hash.replace(/^#\/?/, ''));
      if (idx >= 0 && idx !== store.get().index) store.dispatch({ type: 'goto', index: idx });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [store]);

  // Hide the cursor and first-run hint when idle.
  useEffect(() => {
    let t: number | undefined;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(t);
      t = window.setTimeout(() => setIdle(true), 2500);
    };
    wake();
    window.addEventListener('mousemove', wake);
    return () => {
      window.removeEventListener('mousemove', wake);
      window.clearTimeout(t);
    };
  }, []);
  useEffect(() => {
    const t = window.setTimeout(() => setHint(false), 6000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <ViewerContext.Provider value={(viewer) => store.dispatch({ type: 'openViewer', viewer })}>
    <main className={`audience ${idle && overlay === 'none' && !s.viewer ? 'is-idle' : ''}`}>
      <Stage>
        <SlideView key={s.index} index={s.index} step={s.step} />
      </Stage>

      <div className="sr-only" aria-live="polite">
        {`Slide ${slide.label}: ${slide.title}${slide.steps ? `, build ${s.step} of ${slide.steps}` : ''}`}
      </div>

      {s.blank && <div className="blank" aria-label="Screen blanked — press B to resume" />}
      {hud && <RehearsalHud t={timingView(s, store, now)} />}
      {hint && overlay === 'none' && (
        <div className="hint" role="note">
          → next · S presenter view · T timing · ? keys
        </div>
      )}

      {overlay === 'help' && <HelpOverlay onClose={() => setOverlay('none')} />}
      {overlay === 'sources' && <SourcesOverlay onClose={() => setOverlay('none')} />}
      {overlay === 'overview' && (
        <OverviewOverlay
          current={s.index}
          onClose={() => setOverlay('none')}
          onPick={(i) => {
            store.dispatch({ type: 'goto', index: i });
            setOverlay('none');
          }}
        />
      )}
      {s.viewer && <ViewerWindow viewer={s.viewer} onClose={() => store.dispatch({ type: 'closeViewer' })} />}
    </main>
    </ViewerContext.Provider>
  );
}
