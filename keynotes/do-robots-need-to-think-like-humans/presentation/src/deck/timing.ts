/**
 * Timing model for the 20-minute keynote.
 * Durations are fixed editorial constraints from narrative/ENGINEERING_AND_STUDENT_ADDENDUM.md §3.
 * Pure functions only — unit-tested in timing.test.ts.
 */

/** Target duration per main slide, in seconds (slides 1–17). */
export const MAIN_DURATIONS_SEC = [
  50, 65, 80, 70, 65, 85, 70, 65, 70, 85, 80, 70, 60, 60, 60, 60, 105,
] as const;

export const KEYNOTE_TOTAL_SEC = 20 * 60;
export const QA_TOTAL_SEC = 10 * 60;

/** Within this many seconds of the planned window the presenter is "on pace". */
export const PACE_TOLERANCE_SEC = 10;

export interface SlideWindow {
  startSec: number;
  endSec: number;
  durationSec: number;
}

export function slideWindows(durations: readonly number[] = MAIN_DURATIONS_SEC): SlideWindow[] {
  let t = 0;
  return durations.map((d) => {
    const w = { startSec: t, endSec: t + d, durationSec: d };
    t += d;
    return w;
  });
}

export type PaceStatus = 'ahead' | 'on-pace' | 'behind';

export interface Pace {
  status: PaceStatus;
  /** Positive seconds ahead/behind the planned window; 0 when on pace. */
  deltaSec: number;
}

/**
 * Compare total keynote time with the planned window of the current slide.
 * Behind: total time has passed the slide's planned end.
 * Ahead: total time has not yet reached the slide's planned start.
 */
export function paceFor(totalSec: number, window: SlideWindow, tolerance = PACE_TOLERANCE_SEC): Pace {
  if (totalSec > window.endSec + tolerance) return { status: 'behind', deltaSec: totalSec - window.endSec };
  if (totalSec < window.startSec - tolerance) return { status: 'ahead', deltaSec: window.startSec - totalSec };
  return { status: 'on-pace', deltaSec: 0 };
}

/** Format seconds as m:ss (negative values get a leading minus). */
export function fmt(sec: number): string {
  const sign = sec < 0 ? '−' : '';
  const s = Math.floor(Math.abs(sec));
  return `${sign}${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Fraction of a slide's target used, clamped to [0, 1.5] for progress bars. */
export function slideUsage(elapsedSec: number, targetSec: number): number {
  if (targetSec <= 0) return 0;
  return Math.min(1.5, Math.max(0, elapsedSec / targetSec));
}

export type SlideBudgetState = 'ok' | 'warn' | 'over';

export function slideBudgetState(elapsedSec: number, targetSec: number): SlideBudgetState {
  if (elapsedSec > targetSec) return 'over';
  if (elapsedSec > targetSec * 0.85) return 'warn';
  return 'ok';
}
