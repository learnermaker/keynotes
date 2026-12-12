/**
 * Make web-sized copies of the licence-verified photographs used on slides.
 *
 * Source: ../assets/collected/images/ (provenance in ../assets/collected/ATTRIBUTION_LINES.md).
 * Output: src/assets/photos/*.jpg, resized and (where noted) cropped; no other edits.
 * Every file used here is recorded in ../assets/CAPTIONS_AND_ATTRIBUTION.md.
 *
 * Run: npm run photos
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(here, '../../assets/collected/images');
const OUT = path.resolve(here, '../src/assets/photos');
mkdirSync(OUT, { recursive: true });

/** name → [source file, max width, optional crop {left, top, width, height} as fractions] */
const PHOTOS = {
  // Speaker's generated title illustration; the 94% crop keeps 16:9 and drops the generator's corner mark.
  'title-empty-cup.jpg': ['illustrations/empty-cup-gemini.png', 1920, { left: 0, top: 0, width: 0.94, height: 0.94 }],
  'atlas.jpg': ['robotics/atlas-humanoid-darpa-2013.jpg', 900],
  // Robot only, stand included: trims most of the brick wall.
  'optimus.jpg': ['robotics/optimus-humanoid-stockholm.jpg', 900, { left: 0.2, top: 0.0, width: 0.6, height: 0.94 }],
  'spot.jpg': ['robotics/spot-quadruped-web-summit-2025.jpg', 1100, { left: 0.18, top: 0.12, width: 0.64, height: 0.8 }],
  'fanuc-welding.jpg': ['industrial/fanuc-welding-robots-line.jpg', 1100],
  'fanuc-pharmacy.jpg': ['industrial/fanuc-lr-mate-pharmacy-luke-afb.jpg', 1100],
  'shadow-hand.jpg': ['mechanical/shadow-hand-bulb.jpg', 1000],
  'conformal-gripper.jpg': ['mechanical/nasa-conformal-gripper.jpg', 1200],
  // RoboWM-Bench qualitative results, "Robot Real" column: two tasks (put on plate, pick banana).
  'robowm-plate.jpg': ['research/robowm-bench-qualitative_results.png', 900, { left: 0.338, top: 0.276, width: 0.322, height: 0.226 }],
  'robowm-banana.jpg': ['research/robowm-bench-qualitative_results.png', 900, { left: 0.338, top: 0.776, width: 0.322, height: 0.224 }],
};

for (const [name, [file, width, crop]] of Object.entries(PHOTOS)) {
  let img = sharp(path.join(SRC, file));
  if (crop) {
    const m = await img.metadata();
    img = img.extract({
      left: Math.round(crop.left * m.width),
      top: Math.round(crop.top * m.height),
      width: Math.round(crop.width * m.width),
      height: Math.round(crop.height * m.height),
    });
  }
  const info = await img.resize({ width, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, name));
  console.log(`${name}  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`);
}
