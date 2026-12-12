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

/** name → [source file, max width, optional crop {left, top, width, height} as fractions, optional 'theme' recolour] */
const PHOTOS = {
  // Speaker's generated title illustration; the 94% crop keeps 16:9 and drops the generator's corner mark.
  'title-empty-cup.jpg': ['illustrations/empty-cup-gemini.png', 1920, { left: 0, top: 0, width: 0.94, height: 0.94 }, 'theme'],
  // Speaker's generated photo-realistic opener; 94% crop drops the corner mark.
  'title-empty-cup-photo.jpg': ['illustrations/empty-cup-photo-gemini.webp', 1920, { left: 0, top: 0, width: 0.94, height: 0.94 }],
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

// Deck palette (src/styles/global.css). A line drawing on paper is remapped onto it:
// warm/orange strokes -> accent, every other stroke -> ink, the paper -> --bg.
const BG = [0xfb, 0xfb, 0xfa];
const INK = [0x15, 0x19, 0x1e];
const ACCENT = [0x00, 0x62, 0x9b];

async function toTheme(img) {
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const n = info.channels;
  // Paper colour: average of the top-left 40×40 corner, which is empty in a drawing.
  let paper = [0, 0, 0];
  for (let y = 0; y < 40; y++) for (let x = 0; x < 40; x++) for (let c = 0; c < 3; c++) paper[c] += data[(y * info.width + x) * n + c] / 1600;
  const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;
  const paperL = lum(...paper);
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0, o = 0; i < data.length; i += n, o += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const warm = r - b > 45 && r - g > 25; // the orange mug strokes
    // Stroke strength 0..1: how far this pixel is from the paper.
    const a = warm ? Math.min(1, (r - b - 20) / 140) : Math.min(1, Math.max(0, (paperL - lum(r, g, b)) / (paperL - 30)));
    const to = warm ? ACCENT : INK;
    for (let c = 0; c < 3; c++) out[o + c] = Math.round(BG[c] + (to[c] - BG[c]) * a);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } });
}

for (const [name, [file, width, crop, mode]] of Object.entries(PHOTOS)) {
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
  if (mode === 'theme') img = await toTheme(img);
  const info = await img.resize({ width, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, name));
  console.log(`${name}  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`);
}
