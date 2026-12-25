import { useEffect, useRef, useState } from 'react';
import { SlideContext } from '../components/SlideKit';
import { clipViewer } from '../components/MediaSlot';
import { mediaFor } from '../data/media';
import { APPENDIX_COUNT, MAIN_COUNT, SLIDES, isMain } from '../deck/slides';
import type { DeckStore } from '../deck/store';
import { clockMs, currentSlideMs, type DeckState } from '../deck/store';
import { MAIN_DURATIONS_SEC, paceFor, slideWindows, type Pace } from '../deck/timing';

/** Render slide `index` at build `step`. */
export function SlideView({ index, step, isStatic = false }: { index: number; step: number; isStatic?: boolean }) {
  const slide = SLIDES[index];
  const main = isMain(index);
  const ctx = {
    slide,
    step,
    position: main ? index + 1 : index - MAIN_COUNT + 1,
    count: main ? MAIN_COUNT : APPENDIX_COUNT,
    isStatic,
  };
  const C = slide.Component;
  return (
    <SlideContext.Provider value={ctx}>
      <div className={isStatic ? 'is-static' : undefined} style={{ position: 'absolute', inset: 0 }}>
        <C />
      </div>
    </SlideContext.Provider>
  );
}

/** Re-render on an interval (for live clocks). */
export function useNow(ms = 250): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), ms);
    return () => window.clearInterval(t);
  }, [ms]);
  return now;
}

const WINDOWS = slideWindows();

export interface TimingView {
  totalSec: number;
  slideSec: number;
  targetSec: number | null;
  pace: Pace | null;
  qaSec: number;
  running: boolean;
  started: boolean;
  onMain: boolean;
}

export function timingView(s: DeckState, store: DeckStore, now: number): TimingView {
  const onMain = isMain(s.index);
  const totalSec = clockMs(s.clock, now) / 1000;
  return {
    totalSec,
    slideSec: currentSlideMs(s, store.meta, now) / 1000,
    targetSec: onMain ? MAIN_DURATIONS_SEC[s.index] : null,
    pace: onMain && (s.clock.running || totalSec > 0) ? paceFor(totalSec, WINDOWS[s.index]) : null,
    qaSec: clockMs(s.qa, now) / 1000,
    running: s.clock.running,
    started: totalSec > 0 || s.clock.running,
    onMain,
  };
}

export { WINDOWS };

/* ------------------------------------------------------------------ */
/* Keyboard                                                             */
/* ------------------------------------------------------------------ */
export interface KeyHandlers {
  toggleOverview?: () => void;
  toggleHelp?: () => void;
  toggleHud?: () => void;
  toggleSources?: () => void;
  openPresenter?: () => void;
  closeOverlays?: () => boolean;
}

const isInteractive = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.closest('button, a, input, textarea, select, [role="button"], [contenteditable="true"]') !== null);

const NAV_KEYS = ['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter', 'ArrowLeft', 'ArrowUp', 'PageUp'];

/**
 * Presentation keys. Works with standard presentation clickers (PageUp/PageDown, arrows, B / period).
 * Type a slide number (or "a2") then Enter to jump.
 */
export function useDeckKeys(store: DeckStore, h: KeyHandlers) {
  const buffer = useRef('');
  const bufferTimer = useRef<number | undefined>(undefined);
  const handlers = useRef(h);
  handlers.current = h;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const d = store.dispatch;
      const k = e.key;
      const hh = handlers.current;

      // While the viewer is open: Escape or V close it; next/previous (clicker) close it via the reducer.
      if (store.get().viewer) {
        if (k === 'Escape' || k.toLowerCase() === 'v') {
          d({ type: 'closeViewer' });
          return;
        }
        if (!NAV_KEYS.includes(k)) return;
      }
      // Under an open overlay the deck stays put; the keys scroll or press the panel instead.
      else if (document.querySelector('.overlay') && [...NAV_KEYS, 'Backspace', 'Home', 'End'].includes(k)) return;
      // V opens the current slide's first clip.
      if (k.toLowerCase() === 'v') {
        const clip = mediaFor(SLIDES[store.get().index].id)[0];
        if (clip) d({ type: 'openViewer', viewer: clipViewer(clip) });
        return;
      }

      // slide-number jump buffer
      if (/^[0-9]$/.test(k) || (k.toLowerCase() === 'a' && buffer.current === '')) {
        buffer.current += k.toLowerCase();
        window.clearTimeout(bufferTimer.current);
        bufferTimer.current = window.setTimeout(() => (buffer.current = ''), 1800);
        return;
      }
      if (k === 'Enter' && buffer.current) {
        e.preventDefault();
        const id = buffer.current;
        buffer.current = '';
        const idx = SLIDES.findIndex((s) => s.id === id || (id === 'a' && s.id === 'a1'));
        if (idx >= 0) d({ type: 'goto', index: idx });
        return;
      }
      if ((k === ' ' || k === 'Enter') && isInteractive(e.target)) return;

      switch (k) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
        case 'Enter':
          e.preventDefault();
          d({ type: e.shiftKey ? 'nextSlide' : 'next' });
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
        case 'Backspace':
          e.preventDefault();
          d({ type: e.shiftKey ? 'prevSlide' : 'prev' });
          break;
        case 'Home':
          d({ type: 'goto', index: 0 });
          break;
        case 'End':
          d({ type: 'goto', index: MAIN_COUNT - 1 });
          break;
        case 'b':
        case 'B':
        case '.':
          d({ type: 'toggleBlank' });
          break;
        case 'p':
        case 'P':
          d({ type: 'toggleClock' });
          break;
        case 'q':
        case 'Q':
          d({ type: 'toggleQa' });
          break;
        case 'f':
        case 'F':
          if (document.fullscreenElement) void document.exitFullscreen();
          else void document.documentElement.requestFullscreen?.();
          break;
        case 'o':
        case 'O':
          hh.toggleOverview?.();
          break;
        case 't':
        case 'T':
          hh.toggleHud?.();
          break;
        case 'r':
        case 'R':
          hh.toggleSources?.();
          break;
        case 's':
        case 'S':
          hh.openPresenter?.();
          break;
        case '?':
        case 'h':
        case 'H':
          hh.toggleHelp?.();
          break;
        case 'Escape':
          hh.closeOverlays?.();
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [store]);
}

export const KEYMAP: [string, string][] = [
  ['→ ↓ Space PgDn', 'Next build / slide'],
  ['← ↑ PgUp', 'Previous build / slide'],
  ['Shift + ← →', 'Skip builds: previous / next slide'],
  ['7 Enter · a2 Enter', 'Go to slide 7 · appendix A2'],
  ['Home / End', 'First slide / closing slide'],
  ['P', 'Start / pause keynote clock'],
  ['Q', 'Start / pause Q&A timer'],
  ['S', 'Open presenter view (second window)'],
  ['T', 'Rehearsal timing overlay'],
  ['O', 'Slide overview'],
  ['R', 'Sources (reference register)'],
  ['V', "Open or close this slide's clip"],
  ['B or .', 'Black screen'],
  ['F', 'Full screen'],
  ['? or H', 'This help'],
];

export function openPresenterWindow() {
  const url = new URL(window.location.href);
  url.searchParams.set('view', 'presenter');
  url.hash = '';
  window.open(url.toString(), 'keynote-presenter', 'width=1440,height=900');
}
