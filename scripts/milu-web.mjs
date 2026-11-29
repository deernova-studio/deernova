// Makes the homepage deer from the full-size bake in art/milu/baked (see art/milu/README.md):
// every other frame, scaled to the halftone's resolution, packed into one WebP.
//   npm run milu
// The bake samples 160 frames per stride at 120 px per scene unit. The page blends neighbouring frames, so 80 frames
// still move smoothly at 60 Hz, and the halftone prints at most ~80 px per unit, so finer pixels never reach the screen.
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PNG } from 'pngjs';
import { ROOT } from './lib/files.mjs';

const STEP = 2;          // keep every second frame
const UNIT = 80;         // shipped pixels per scene unit
const COLUMNS = 8;
const FILE = 'milu-walk.webp';
const QUALITY = ['-q', '82', '-alpha_q', '90', '-m', '6'];

const BAKED = join(ROOT, 'art/milu/baked');
const SITE = join(ROOT, 'apps/website');

// Area-average one axis: destination pixel d covers source [d / scale, (d + 1) / scale). Outside the source is transparent.
function weights(from, to, scale) {
  return Array.from({ length: to }, (_, d) => {
    const a = d / scale, b = (d + 1) / scale, taps = [];
    for (let s = Math.floor(a); s < Math.min(Math.ceil(b), from); s++) {
      const w = Math.min(s + 1, b) - Math.max(s, a);
      if (w > 0) taps.push([s, w * scale]);
    }
    return taps;
  });
}

// Resample premultiplied gray and alpha so edges don't pick up dark fringes.
function resample(gray, alpha, width, height, scale) {
  const w = Math.ceil(width * scale), h = Math.ceil(height * scale);
  const xs = weights(width, w, scale), ys = weights(height, h, scale);
  const rowP = new Float64Array(w * height), rowA = new Float64Array(w * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < w; x++) {
    let p = 0, q = 0;
    for (const [s, k] of xs[x]) { const i = y * width + s; p += k * gray[i] * alpha[i] / 255; q += k * alpha[i]; }
    rowP[y * w + x] = p; rowA[y * w + x] = q;
  }
  const g = new Uint8Array(w * h), a = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let p = 0, q = 0;
    for (const [s, k] of ys[y]) { p += k * rowP[s * w + x]; q += k * rowA[s * w + x]; }
    const alphaOut = Math.round(Math.min(255, q));
    a[y * w + x] = alphaOut;
    g[y * w + x] = alphaOut ? Math.round(Math.min(255, p / q * 255)) : 0;
  }
  return { gray: g, alpha: a, width: w, height: h };
}

async function main() {
  const meta = JSON.parse(await readFile(join(BAKED, 'stride.json'), 'utf8'));
  const sheets = await Promise.all(meta.atlases.map(async atlas => PNG.sync.read(await readFile(join(BAKED, atlas.file)))));
  const [fw0, fh0] = meta.size, scale = UNIT / meta.unit, count = meta.phases.length;
  const keep = [...Array(count).keys()].filter(i => i % STEP === 0);

  const frames = keep.map(i => {
    const sheet = sheets[Math.floor(i / meta.perAtlas)], cell = i % meta.perAtlas;
    const left = (cell % meta.columns) * fw0, top = Math.floor(cell / meta.columns) * fh0;
    const gray = new Uint8Array(fw0 * fh0), alpha = new Uint8Array(fw0 * fh0);
    for (let y = 0; y < fh0; y++) for (let x = 0; x < fw0; x++) {
      const o = ((top + y) * sheet.width + left + x) * 4;
      gray[y * fw0 + x] = sheet.data[o];
      alpha[y * fw0 + x] = sheet.data[o + 3];
    }
    return resample(gray, alpha, fw0, fh0, scale);
  });

  const { width: fw, height: fh } = frames[0];
  const rows = Math.ceil(frames.length / COLUMNS);
  const out = new PNG({ width: COLUMNS * fw, height: rows * fh });
  const bounds = frames.map((frame, k) => {
    const left = (k % COLUMNS) * fw, top = Math.floor(k / COLUMNS) * fh;
    let x0 = fw, y0 = fh, x1 = -1, y1 = -1;
    for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
      const i = y * fw + x, o = ((top + y) * out.width + left + x) * 4, v = frame.gray[i];
      out.data[o] = out.data[o + 1] = out.data[o + 2] = v;
      out.data[o + 3] = frame.alpha[i];
      if (frame.alpha[i] > 128) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    }
    return [x0, y0, x1, y1];
  });

  const temp = await mkdtemp(join(tmpdir(), 'milu-'));
  try {
    const png = join(temp, 'atlas.png');
    await writeFile(png, PNG.sync.write(out));
    try {
      execFileSync('cwebp', ['-quiet', ...QUALITY, png, '-o', join(SITE, 'assets', FILE)]);
    } catch (error) {
      throw Error(`cwebp failed (install it with: brew install webp): ${error.message}`);
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }

  // Per-frame lists keep the kept frames; pixel measurements follow the new scale.
  const site = { ...meta };
  for (const [key, value] of Object.entries(meta)) if (Array.isArray(value) && value.length === count) site[key] = keep.map(i => value[i]);
  Object.assign(site, {
    size: [fw, fh], unit: UNIT, columns: COLUMNS, perAtlas: frames.length,
    origin: meta.origin.map(v => Math.round(v * scale * 100) / 100),
    atlases: [{ file: FILE, width: out.width, height: out.height }],
    bounds, offsetX: site.offsetX.map(v => Math.round(v * scale * 1e4) / 1e4)
  });
  const module = '// Generated by scripts/milu-web.mjs from art/milu/baked (made by art/milu/bake.py). Do not edit by hand.\n'
    + '// Baked stride frames: size and origin in frame pixels, unit = frame pixels per scene unit,\n'
    + '// phases = where each frame sits in the stride; sources = the leg-pose drawing at this phase, or null for an in-between;\n'
    + '// keys = where each source drawing sits in the stride; rate = strides per second;\n'
    + '// groundSpeed = how fast the planted hooves move back (scene units per second), which the ground matches;\n'
    + '// alert = the leg pose the stag stops on; bodyMotion = the connected upper-body motion.\n'
    + `export const STRIDE = ${JSON.stringify(site)};\n`;
  await writeFile(join(SITE, 'scripts/meadow/stride.js'), module);
  console.log(`${frames.length} frames, ${fw}x${fh} px, ${out.width}x${out.height} atlas -> apps/website/assets/${FILE}`);
}

await main();
