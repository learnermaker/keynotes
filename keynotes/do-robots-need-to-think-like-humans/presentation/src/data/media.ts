/**
 * Video plan, from assets/MEDIA_ASSET_REGISTER.md.
 *
 * Rights rule (assets/README.md): no third-party media is downloaded or stored in
 * this repository. Clips are played through the publisher's own embed (click to
 * load) or opened on the official page. Every clip has an original-diagram
 * fallback on its slide, so a failed network never costs keynote time.
 *
 * In/out points are NOT yet verified: preview each clip, set startSec/endSec,
 * then record them in assets/CAPTIONS_AND_ATTRIBUTION.md.
 */
export interface MediaClip {
  id: string;
  slideId: string;
  title: string;
  publisher: string;
  /** Official page or video URL. */
  url: string;
  /** YouTube video id when the publisher's embed can be used. */
  youtubeId?: string;
  /** The publisher's own hosted video file, played directly (no page chrome, no scrolling). */
  videoSrc?: string;
  /** Short demo loops: repeat until the speaker moves on. */
  loop?: boolean;
  startSec?: number;
  endSec?: number;
  /** Planned on-screen playback, counted against the 45–60 s budget. */
  plannedSec: number;
  optional?: boolean;
  inOutVerified: boolean;
  caution: string;
}

export const MEDIA: MediaClip[] = [
  {
    id: 'VID-03',
    slideId: '12',
    title: 'Atlas Goes Hands On',
    publisher: 'Boston Dynamics',
    url: 'https://bostondynamics.com/videos/',
    plannedSec: 10,
    optional: true,
    inOutVerified: false,
    caution: 'Company video; official page playback only. Optional — cut first if over budget.',
  },
  {
    id: 'VID-01',
    slideId: '9',
    title: 'Genie 4: A new generation of world simulation',
    publisher: 'Google DeepMind',
    url: 'https://www.youtube.com/watch?v=sFfPkUJd_Jk',
    youtubeId: 'sFfPkUJd_Jk',
    startSec: 0,
    endSec: 18,
    plannedSec: 18,
    inOutVerified: false,
    caution: 'Official channel, 27 Oct 2026. Standard embed only; no download or edit.',
  },
  {
    id: 'VID-06',
    slideId: '9',
    title: 'Cosmos 3, generated video: robot arm places an apple on a plate',
    publisher: 'NVIDIA Research',
    url: 'https://research.nvidia.com/labs/cosmos-lab/cosmos3/',
    // Generated video ("Generate worlds with sight and sound"): "The robot arm picks up the apple and places it on the plate."
    // Same kind of task as RoboWM-Bench "put on plate" on slide 10, so the two slides answer each other.
    videoSrc: 'https://research.nvidia.com/labs/cosmos-lab/cosmos3/assets/audio-visual-gen/af23426be38b7ceabe390a36fad2e5b7.mp4',
    loop: true,
    plannedSec: 12,
    inOutVerified: false,
    caution: 'Vendor demonstration, not independent evaluation.',
  },
  {
    id: 'VID-07',
    slideId: '10',
    title: 'RoboWM-Bench video presentation',
    publisher: 'Jiang et al.',
    url: 'https://robowm-bench.github.io/RoboWM-Bench/',
    videoSrc: 'https://robowm-bench.github.io/RoboWM-Bench/static/videos/5b2cd841f6cce71fa787523f08e2f56c.mp4',
    plannedSec: 15,
    inOutVerified: false,
    caution: 'Research project media; confirm licence before any local copy.',
  },
];

export const VIDEO_BUDGET = { minSec: 45, maxSec: 60 } as const;

export function plannedVideoSec(includeOptional: boolean): number {
  return MEDIA.filter((m) => includeOptional || !m.optional).reduce((a, m) => a + m.plannedSec, 0);
}

export const mediaFor = (slideId: string) => MEDIA.filter((m) => m.slideId === slideId);
