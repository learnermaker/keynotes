import type { ComponentType } from 'react';

export type SectionId = 'provocation' | 'gap' | 'world-models' | 'reality' | 'engineering' | 'opportunity' | 'appendix';

export interface SpeakerNotes {
  /** What to say — condensed from narrative/SLIDE_STORYBOARD.md or the engineering addendum. */
  script: string[];
  /** Optional question or pause for the audience. */
  audience?: string;
  /** Spoken bridge into the next slide. */
  transition?: string;
  /** Evidence and attribution to keep in mind (source register IDs). */
  evidence?: string[];
  /** Claims that must not be made on this slide. */
  avoid?: string[];
}

export interface SlideDef {
  /** Stable id, also used in the URL hash: '1'..'17' or 'a1'..'a5'. */
  id: string;
  /** Short label shown on the slide ("01", "A1"). */
  label: string;
  title: string;
  section: SectionId;
  /** Main deck only: target speaking time in seconds. Appendix slides are untimed. */
  durationSec?: number;
  /** Number of build steps after the initial state (0 = no builds). */
  steps: number;
  /** Discipline tag for the engineering slides. */
  discipline?: string;
  Component: ComponentType;
  notes: SpeakerNotes;
  /** Source register IDs cited on the slide. */
  sources?: string[];
  /** The last build is the end-of-act checkpoint card (print shows the slide before it, then the card). */
  checkpoint?: boolean;
  /** Clicker cues: arriving at this build step (with "next") opens this clip (media id) in the viewer. */
  cues?: Record<number, string>;
}
