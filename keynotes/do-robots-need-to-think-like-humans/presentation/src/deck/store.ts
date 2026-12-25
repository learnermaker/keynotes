/**
 * Deck state shared between the audience window and the presenter window.
 *
 * - The reducer is pure (see timing.test.ts).
 * - Clocks are timestamp-based, so two windows never drift apart.
 * - Every change is persisted to localStorage (a reload keeps the timer) and
 *   broadcast over BroadcastChannel; the newest revision wins.
 * - The keynote clock only runs while a MAIN slide is showing. Appendix time is
 *   never counted in the 20-minute keynote.
 */
import { useSyncExternalStore } from 'react';

export interface Clock {
  running: boolean;
  accumulatedMs: number;
  /** Timestamp the current running segment started, or null when not accumulating. */
  since: number | null;
}

/** A web page or video shown in the in-deck viewer window. */
export interface Viewer {
  title: string;
  /** Page shown in the viewer (an embed URL for videos). */
  src: string;
  /** Page opened by "open in new tab". */
  url: string;
  /** 'video': src is a video file played in a <video> element (muted autoplay, so it never gets blocked). */
  kind?: 'page' | 'video';
  loop?: boolean;
}

export interface DeckState {
  index: number;
  step: number;
  /** Keynote clock (main slides only). */
  clock: Clock;
  /** Time spent on each main slide (ms), accumulated across visits. */
  slideMs: number[];
  /** Separate 10-minute Q&A countdown. */
  qa: Clock;
  blank: boolean;
  /** Open viewer window, shared so the presenter can open media on the audience screen. */
  viewer: Viewer | null;
  rev: number;
  origin: string;
}

export interface DeckMeta {
  /** Build steps per slide, main slides first then appendix. */
  steps: number[];
  mainCount: number;
  /** Clicker cues, keyed "index:step": reaching that build with "next" opens the viewer. */
  cues?: Record<string, Viewer>;
}

export type Action =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'nextSlide' }
  | { type: 'prevSlide' }
  | { type: 'goto'; index: number; step?: number }
  | { type: 'toggleClock' }
  | { type: 'resetClock' }
  | { type: 'toggleQa' }
  | { type: 'resetQa' }
  | { type: 'toggleBlank' }
  | { type: 'openViewer'; viewer: Viewer }
  | { type: 'closeViewer' };

export const newClock = (): Clock => ({ running: false, accumulatedMs: 0, since: null });

export function initialState(meta: DeckMeta, origin = 'init'): DeckState {
  return {
    index: 0,
    step: 0,
    clock: newClock(),
    slideMs: Array(meta.mainCount).fill(0),
    qa: newClock(),
    blank: false,
    viewer: null,
    rev: 0,
    origin,
  };
}

export function clockMs(c: Clock, now: number): number {
  return c.accumulatedMs + (c.since !== null ? Math.max(0, now - c.since) : 0);
}

/** Time on the current main slide including the live segment. */
export function currentSlideMs(s: DeckState, meta: DeckMeta, now: number): number {
  if (s.index >= meta.mainCount) return 0;
  const live = s.clock.since !== null ? Math.max(0, now - s.clock.since) : 0;
  return s.slideMs[s.index] + live;
}

/** Fold the live segment into the accumulated totals. */
function settle(s: DeckState, now: number): DeckState {
  const out = { ...s, clock: { ...s.clock }, slideMs: [...s.slideMs], qa: { ...s.qa } };
  if (out.clock.since !== null) {
    const d = Math.max(0, now - out.clock.since);
    out.clock.accumulatedMs += d;
    if (out.index < out.slideMs.length) out.slideMs[out.index] += d;
    out.clock.since = null;
  }
  if (out.qa.since !== null) {
    out.qa.accumulatedMs += Math.max(0, now - out.qa.since);
    out.qa.since = null;
  }
  return out;
}

/** Re-open live segments for whichever clocks should be running now. */
function resume(s: DeckState, meta: DeckMeta, now: number): DeckState {
  const onMain = s.index < meta.mainCount;
  return {
    ...s,
    clock: { ...s.clock, since: s.clock.running && onMain ? now : null },
    qa: { ...s.qa, since: s.qa.running ? now : null },
  };
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function reduce(prev: DeckState, action: Action, meta: DeckMeta, now: number): DeckState {
  const last = meta.steps.length - 1;
  let s = settle(prev, now);
  // With the viewer open, next/previous (the clicker) first close it, without moving.
  if (s.viewer && (action.type === 'next' || action.type === 'prev' || action.type === 'nextSlide' || action.type === 'prevSlide')) {
    return resume({ ...s, viewer: null }, meta, now);
  }
  switch (action.type) {
    case 'next':
      if (s.step < meta.steps[s.index]) s.step += 1;
      else if (s.index < last) s = { ...s, index: s.index + 1, step: 0 };
      s.viewer = meta.cues?.[`${s.index}:${s.step}`] ?? null;
      break;
    case 'prev':
      if (s.step > 0) s.step -= 1;
      else if (s.index > 0) s = { ...s, index: s.index - 1, step: meta.steps[s.index - 1] };
      break;
    case 'nextSlide':
      if (s.index < last) s = { ...s, index: s.index + 1, step: 0 };
      else s.step = meta.steps[s.index];
      break;
    case 'prevSlide':
      if (s.index > 0) s = { ...s, index: s.index - 1, step: 0 };
      else s.step = 0;
      break;
    case 'goto': {
      const index = clamp(action.index, 0, last);
      s = { ...s, index, step: clamp(action.step ?? 0, 0, meta.steps[index]) };
      break;
    }
    case 'toggleClock':
      s.clock.running = !s.clock.running;
      break;
    case 'resetClock':
      s.clock = newClock();
      s.slideMs = Array(meta.mainCount).fill(0);
      break;
    case 'toggleQa':
      s.qa.running = !s.qa.running;
      break;
    case 'resetQa':
      s.qa = newClock();
      break;
    case 'toggleBlank':
      s.blank = !s.blank;
      break;
    case 'openViewer':
      s.viewer = action.viewer;
      break;
    case 'closeViewer':
      s.viewer = null;
      break;
  }
  return resume(s, meta, now);
}

/* ------------------------------------------------------------------ */
/* Synchronised store                                                  */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = 'drntlh-keynote-deck-v1';
const CHANNEL = 'drntlh-keynote-deck';

function isValid(x: unknown, meta: DeckMeta): x is DeckState {
  if (!x || typeof x !== 'object') return false;
  const s = x as DeckState;
  return (
    typeof s.index === 'number' &&
    s.index >= 0 &&
    s.index < meta.steps.length &&
    typeof s.step === 'number' &&
    Array.isArray(s.slideMs) &&
    s.slideMs.length === meta.mainCount &&
    !!s.clock &&
    !!s.qa &&
    typeof s.rev === 'number'
  );
}

export interface DeckStore {
  get: () => DeckState;
  subscribe: (fn: () => void) => () => void;
  dispatch: (a: Action) => void;
  meta: DeckMeta;
}

export function createDeckStore(meta: DeckMeta, initialIndex?: number): DeckStore {
  const origin = Math.random().toString(36).slice(2);
  let state = initialState(meta, origin);
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (isValid(saved, meta)) state = { ...saved, viewer: null, step: Math.min(saved.step, meta.steps[saved.index]) };
  } catch {
    /* ignore corrupt storage */
  }
  if (initialIndex !== undefined && initialIndex !== state.index) {
    state = reduce(state, { type: 'goto', index: initialIndex }, meta, Date.now());
  }

  const listeners = new Set<() => void>();
  const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL) : null;

  const publish = (next: DeckState, broadcast: boolean) => {
    state = next;
    listeners.forEach((fn) => fn());
    if (broadcast) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        /* storage may be unavailable (private mode) — sync still works via channel */
      }
      channel?.postMessage(state);
    }
  };

  const accept = (incoming: unknown) => {
    if (!isValid(incoming, meta)) return;
    const newer = incoming.rev > state.rev || (incoming.rev === state.rev && incoming.origin > state.origin);
    if (newer) publish({ ...incoming, viewer: incoming.viewer ?? null }, false);
  };

  channel?.addEventListener('message', (e) => accept(e.data));
  // Fallback for browsers without BroadcastChannel, and for windows opened later.
  window.addEventListener('storage', (e) => {
    if (e.key !== STORAGE_KEY || !e.newValue) return;
    try {
      accept(JSON.parse(e.newValue));
    } catch {
      /* ignore */
    }
  });

  return {
    meta,
    get: () => state,
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    dispatch: (a) => {
      const next = reduce(state, a, meta, Date.now());
      publish({ ...next, rev: state.rev + 1, origin }, true);
    },
  };
}

export function useDeckState(store: DeckStore): DeckState {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}
