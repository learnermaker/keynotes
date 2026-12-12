/**
 * Extract 3 evenly spaced frames from the Cosmos 3 "robot arm places apple on plate" video.
 * 
 * Source: NVIDIA Cosmos 3 project page demo video
 * URL: https://research.nvidia.com/labs/cosmos-lab/cosmos3/assets/audio-visual-gen/af23426be38b7ceabe390a36fad2e5b7.mp4
 * Licence: NVIDIA Open Model License (commercial use permitted with attribution "Built on NVIDIA Cosmos")
 * 
 * Run: node scripts/extract-cosmos-frames.mjs
 * Requires: ffmpeg in PATH
 */
import { execSync } from 'node:child_process';
import { mkdirSync, existsSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const COLLECTED = path.resolve(here, '../../assets/collected/images/cosmos');
const OUT = path.resolve(here, '../src/assets/photos');

const VIDEO_URL = 'https://research.nvidia.com/labs/cosmos-lab/cosmos3/assets/audio-visual-gen/af23426be38b7ceabe390a36fad2e5b7.mp4';
const TEMP_VIDEO = path.join(COLLECTED, 'cosmos3-apple-plate.mp4');

mkdirSync(COLLECTED, { recursive: true });
mkdirSync(OUT, { recursive: true });

// Download the video if not already present
if (!existsSync(TEMP_VIDEO)) {
  console.log('Downloading Cosmos 3 demo video...');
  execSync(`curl.exe -L -o "${TEMP_VIDEO}" "${VIDEO_URL}"`, { stdio: 'inherit' });
}

// Get video duration
const probeCmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${TEMP_VIDEO}"`;
const duration = parseFloat(execSync(probeCmd, { encoding: 'utf8' }).trim());
console.log(`Video duration: ${duration.toFixed(2)}s`);

// Extract 3 evenly spaced frames (at 15%, 50%, 85% of duration)
const timestamps = [0.15, 0.5, 0.85].map(p => (p * duration).toFixed(2));
const frameFiles = [];

for (let i = 0; i < 3; i++) {
  const outFile = path.join(OUT, `cosmos3-frame${i + 1}.jpg`);
  const ts = timestamps[i];
  console.log(`Extracting frame ${i + 1} at ${ts}s...`);
  
  // Extract frame with ffmpeg, resize to reasonable width, convert to JPEG
  execSync(
    `ffmpeg -y -ss ${ts} -i "${TEMP_VIDEO}" -vframes 1 -vf "scale=600:-1" -q:v 2 "${outFile}"`,
    { stdio: 'inherit' }
  );
  frameFiles.push(outFile);
}

console.log('\nExtracted frames:');
frameFiles.forEach(f => console.log(`  ${path.basename(f)}`));
console.log('\nDone. Remember to update:');
console.log('  - src/data/photos.ts');
console.log('  - assets/CAPTIONS_AND_ATTRIBUTION.md');
