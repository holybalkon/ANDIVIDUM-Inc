// Converts large JPG/PNG photos to resized WebP and updates references in the source files.
// Usage (from project root):  node tools/optimize-images.mjs
// - Originals are NOT deleted or changed; a .webp is written next to each one.
// - Safe to re-run: existing .webp files are skipped, references are only rewritten once.
// - og-image, favicons and app icons stay PNG (social networks and browsers need them).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SCAN_DIRS = ['img', 'products'];
const ROOT_FILES = ['hero-summer.jpg', 'hero-winter.jpg'];
const SKIP = new Set(['img/og-image.png', 'img/logo.png']);
const HERO = new Set(['hero-summer.jpg', 'hero-winter.jpg']);
const MAX_W = 1600;
const MAX_W_HERO = 1920;
const QUALITY = 78;
const PNG_MIN_BYTES = 100 * 1024; // only convert PNGs bigger than this

const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const candidates = [
  ...SCAN_DIRS.flatMap((d) => walk(path.join(ROOT, d))),
  ...ROOT_FILES.map((f) => path.join(ROOT, f)),
].filter((p) => fs.existsSync(p));

const converted = []; // [oldRel, newRel]
let before = 0;
let after = 0;

for (const file of candidates) {
  const r = rel(file);
  const ext = path.extname(r).toLowerCase();
  if (SKIP.has(r)) continue;
  const size = fs.statSync(file).size;
  const isJpg = ext === '.jpg' || ext === '.jpeg';
  const isPng = ext === '.png' && size >= PNG_MIN_BYTES;
  if (!isJpg && !isPng) continue;

  const outRel = r.slice(0, -ext.length) + '.webp';
  const outAbs = path.join(ROOT, outRel);
  if (!fs.existsSync(outAbs)) {
    const maxW = HERO.has(r) ? MAX_W_HERO : MAX_W;
    await sharp(file)
      .rotate()
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(outAbs);
  }
  before += size;
  after += fs.statSync(outAbs).size;
  converted.push([r, outRel]);
}

// ---- rewrite references ----
const textFiles = [
  ...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')),
  ...walk(path.join(ROOT, 'js')).map(rel),
  'css/site.css',
  'css/styles.css',
  'tools/build.mjs',
  'tools/partner-photos.mjs',
].filter((f) => fs.existsSync(path.join(ROOT, f)));

// Longest paths first so a path never gets partially replaced.
converted.sort((a, b) => b[0].length - a[0].length);

let changedFiles = 0;
for (const f of textFiles) {
  const abs = path.join(ROOT, f);
  let src = fs.readFileSync(abs, 'utf8');
  const orig = src;
  for (const [oldRel, newRel] of converted) {
    const variants = new Set([
      [oldRel, newRel],
      [encodeURI(oldRel), encodeURI(newRel)],
      [oldRel.replace(/ /g, '%20'), newRel.replace(/ /g, '%20')],
      [oldRel.replace(/&/g, '&amp;'), newRel.replace(/&/g, '&amp;')],
      [encodeURI(oldRel).replace(/&/g, '&amp;'), encodeURI(newRel).replace(/&/g, '&amp;')],
      [encodeURI(oldRel).replace(/&/g, '%26'), encodeURI(newRel).replace(/&/g, '%26')],
    ].map(JSON.stringify));
    for (const v of variants) {
      const [o, n] = JSON.parse(v);
      src = src.split(o).join(n);
    }
  }
  if (src !== orig) {
    fs.writeFileSync(abs, src, 'utf8');
    changedFiles++;
  }
}

const mb = (n) => (n / 1048576).toFixed(1);
console.log(`Converted ${converted.length} images: ${mb(before)} MB -> ${mb(after)} MB`);
console.log(`Updated references in ${changedFiles} files`);
