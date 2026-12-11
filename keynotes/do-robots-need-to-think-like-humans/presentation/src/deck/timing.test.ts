import { describe, expect, it } from 'vitest';
import { KEYNOTE_TOTAL_SEC, MAIN_DURATIONS_SEC, fmt, paceFor, slideBudgetState, slideWindows } from './timing';
import { clockMs, currentSlideMs, initialState, reduce, type DeckMeta } from './store';

describe('keynote timing', () => {
  it('has 17 main slides that total exactly 20:00', () => {
    expect(MAIN_DURATIONS_SEC).toHaveLength(17);
    expect(MAIN_DURATIONS_SEC.reduce((a, b) => a + b, 0)).toBe(KEYNOTE_TOTAL_SEC);
  });

  it('matches the running times in the engineering addendum', () => {
    const ends = slideWindows().map((w) => fmt(w.endSec));
    expect(ends).toEqual([
      '0:50', '1:55', '3:15', '4:25', '5:30', '6:55', '8:05', '9:10', '10:20',
      '11:45', '13:05', '14:15', '15:15', '16:15', '17:15', '18:15', '20:00',
    ]);
  });

  it('reports pace against the current slide window', () => {
    const w = slideWindows()[2]; // slide 3: 1:55–3:15
    expect(paceFor(150, w).status).toBe('on-pace');
    expect(paceFor(230, w)).toEqual({ status: 'behind', deltaSec: 35 });
    expect(paceFor(90, w)).toEqual({ status: 'ahead', deltaSec: 25 });
  });

  it('flags slide budget states', () => {
    expect(slideBudgetState(30, 60)).toBe('ok');
    expect(slideBudgetState(55, 60)).toBe('warn');
    expect(slideBudgetState(61, 60)).toBe('over');
  });
});

describe('deck reducer', () => {
  const meta: DeckMeta = { steps: [1, 2, 0, 0], mainCount: 3 };

  it('walks build steps before slides and back again', () => {
    let s = initialState(meta);
    s = reduce(s, { type: 'next' }, meta, 0);
    expect([s.index, s.step]).toEqual([0, 1]);
    s = reduce(s, { type: 'next' }, meta, 0);
    expect([s.index, s.step]).toEqual([1, 0]);
    s = reduce(s, { type: 'prev' }, meta, 0);
    expect([s.index, s.step]).toEqual([0, 1]);
  });

  it('counts time only while running on main slides', () => {
    let s = initialState(meta);
    s = reduce(s, { type: 'toggleClock' }, meta, 1000); // start
    s = reduce(s, { type: 'goto', index: 1 }, meta, 6000); // 5 s on slide 1
    expect(s.slideMs[0]).toBe(5000);
    expect(currentSlideMs(s, meta, 9000)).toBe(3000);
    s = reduce(s, { type: 'goto', index: 3 }, meta, 10000); // appendix: 4 s on slide 2
    expect(clockMs(s.clock, 60000)).toBe(9000); // frozen in appendix
    s = reduce(s, { type: 'goto', index: 2 }, meta, 60000);
    expect(clockMs(s.clock, 62000)).toBe(11000); // resumes on main
  });

  it('opens and closes the shared viewer without moving the deck', () => {
    const v = { title: 'Clip', src: 'https://example.org/embed', url: 'https://example.org' };
    let s = reduce(initialState(meta), { type: 'goto', index: 1, step: 1 }, meta, 0);
    s = reduce(s, { type: 'openViewer', viewer: v }, meta, 10);
    expect(s.viewer).toEqual(v);
    expect([s.index, s.step]).toEqual([1, 1]);
    s = reduce(s, { type: 'closeViewer' }, meta, 20);
    expect(s.viewer).toBeNull();
  });

  it('lets the clicker open a cued clip, close it, then carry on', () => {
    const v = { title: 'Clip', src: 'x.mp4', url: 'https://example.org', kind: 'video' as const };
    const m: DeckMeta = { ...meta, cues: { '0:1': v } };
    let s = reduce(initialState(m), { type: 'next' }, m, 0);
    expect([s.index, s.step, s.viewer]).toEqual([0, 1, v]);
    s = reduce(s, { type: 'next' }, m, 1); // closes, does not move
    expect([s.index, s.step, s.viewer]).toEqual([0, 1, null]);
    s = reduce(s, { type: 'next' }, m, 2);
    expect([s.index, s.step, s.viewer]).toEqual([1, 0, null]);
  });

  it('pauses and resets', () => {
    let s = initialState(meta);
    s = reduce(s, { type: 'toggleClock' }, meta, 0);
    s = reduce(s, { type: 'toggleClock' }, meta, 2000);
    expect(clockMs(s.clock, 99999)).toBe(2000);
    s = reduce(s, { type: 'resetClock' }, meta, 3000);
    expect(clockMs(s.clock, 99999)).toBe(0);
    expect(s.slideMs).toEqual([0, 0, 0]);
  });
});
