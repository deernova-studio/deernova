import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { LETTERS, LOGOS_DIR, fileBadge, fixedColors, problems, readLogoFiles, renderLogo, renderLogos } from '../scripts/logos.mjs';
import { PACKAGES } from '../scripts/publish.mjs';

const require = createRequire(import.meta.url);

test('every listed logo has a one-color, a light and a dark SVG in its set folder, and nothing else is in the set folders', async () => {
  const set = await readLogoFiles();
  assert.deepEqual(problems(set, set.files), []);
  assert.equal(set.files.length, set.logos.length * 3);
  for (const logo of set.logos) for (const [name, svg] of Object.entries(logo.files)) {
    assert.ok(svg, `${name} is missing; run npm run logos`);
    assert.match(svg, new RegExp(`<title>${logo.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</title>`), `${name} is named for screen readers`);
  }
});

test('the committed logos are exactly what the sources produce', async () => {
  const { logos } = await renderLogos();
  const committed = await readLogoFiles();
  for (const logo of logos) {
    const files = committed.logos.find(item => item.set === logo.set && item.id === logo.id).files;
    for (const [name, svg] of Object.entries(logo.files)) assert.equal(files[name], svg, `${name} is out of date; run npm run logos`);
  }
});

test('themed files only keep brand colors that stay visible on that theme', async () => {
  const { logos } = await renderLogos();
  for (const logo of logos) {
    for (const mode of ['light', 'dark']) {
      const svg = logo.files[`${logo.id}-${mode}.svg`];
      if (logo.modes[mode] === 'mono') assert.equal(fixedColors(svg).length, 1, `${logo.id}-${mode}.svg is drawn in the ink color only`);
    }
  }
  assert.deepEqual([...new Set(logos.map(logo => logo.set))], ['ai', 'app', 'file']);
  const openai = logos.find(logo => logo.set === 'ai' && logo.id === 'openai');
  assert.match(openai.files['openai-light.svg'], /fill="#171717"/);
  assert.match(openai.files['openai-dark.svg'], /fill="#ededed"/);
});

test('a logo without an SVG is traced from its PNG', async () => {
  const root = await mkdtemp(join(tmpdir(), 'deernova-logos-'));
  try {
    await mkdir(join(root, 'skills/deernova-style/assets'), { recursive: true });
    await cp('skills/deernova-style/assets/tokens.json', join(root, 'skills/deernova-style/assets/tokens.json'));
    await mkdir(join(root, 'art/logos/app'), { recursive: true });
    const { PNG } = require('pngjs');
    const png = new PNG({ width: 64, height: 64 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const d = (x - 32) ** 2 + (y - 32) ** 2;
      png.data.set(d < 400 && d > 100 ? [20, 20, 20, 255] : [0, 0, 0, 0], (y * 64 + x) * 4);
    }
    await writeFile(join(root, 'art/logos/app/ring.png'), PNG.sync.write(png));
    const { files, modes } = await renderLogo({ id: 'ring', name: 'Ring', png: true }, { root, set: { id: 'app', source: 'simple' } });
    assert.deepEqual(modes, { light: 'color', dark: 'mono' }, 'the near-black ring keeps its color on light paper only');
    assert.match(files['ring.svg'], /viewBox="0 0 64 64"[^>]*fill="currentColor"[^>]*fill-rule="evenodd"/);
    assert.match(files['ring.svg'], /<path d="M [\d.]+ [\d.]+ [^"]*Z M /, 'the hole is kept as a second subpath');
    assert.match(files['ring-dark.svg'], /fill="#ededed"/);
    const manifest = { sources: { simple: { license: 'CC0-1.0' } }, sets: [{ id: 'app', source: 'simple' }] };
    assert.deepEqual(problems({ manifest, logos: [{ id: 'ring', name: 'Ring', set: 'app', files }] }, Object.keys(files).map(name => `app/${name}`)), []);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('the material package ships the logos and the LobeHub license, and is published with the others', async () => {
  const pkg = JSON.parse(await readFile(join(LOGOS_DIR, '../package.json'), 'utf8'));
  assert.equal(pkg.name, '@deernova/material');
  for (const file of ['logos', 'LICENSE', 'LICENSE-LOBEHUB']) assert.ok(pkg.files.includes(file), `ships ${file}`);
  assert.equal(pkg.exports['./logos/*'], './logos/*', 'the import path and the file path are the same');
  assert.equal(pkg.exports['./logos.json'], './logos/logos.json');
  assert.match(await readFile(join(LOGOS_DIR, '../LICENSE-LOBEHUB'), 'utf8'), /Copyright \(c\) \d{4} LobeHub/);
  assert.ok(PACKAGES.includes('material'));
});

test('the Material page shows icons, loaders and every logo; the Style guide no longer does', async () => {
  const material = await readFile('dist/material.html', 'utf8');
  const guide = await readFile('dist/guide.html', 'utf8');
  for (const id of ['package-icons', 'package-loaders', 'package-logos']) {
    assert.match(material, new RegExp(`id="${id}"`));
    assert.doesNotMatch(guide, new RegExp(`id="${id}"`));
  }
  const { logos } = await readLogoFiles();
  for (const logo of logos) for (const mode of ['light', 'dark']) {
    const path = `${logo.set}/${logo.id}-${mode}.svg`;
    assert.ok(material.includes(`src="assets/logos/${path}"`), `${path} is on the page`);
    await readFile(join('dist/assets/logos', path));
  }
  for (const id of ['package-logos-ai', 'package-logos-app', 'package-logos-file']) assert.match(material, new RegExp(`id="${id}"`));
  assert.match(await readFile('dist/index.html', 'utf8'), /href="material.html"/);
});

test('file-type logos keep their label inside the page and name their extensions', async () => {
  const { manifest } = await readLogoFiles();
  const set = manifest.sets.find(item => item.id === 'file');
  assert.equal(set.source, 'deernova');
  // Horizontal coordinates of a path: every other number, except H takes one x and V none.
  const xs = d => [...d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)].flatMap(([, cmd, args]) => {
    const numbers = [...args.matchAll(/-?(?:\d+\.?\d*|\.\d+)/g)].map(match => Number(match[0]));
    return cmd === 'H' ? numbers : cmd === 'V' ? [] : numbers.filter((_, i) => i % 2 === 0);
  });
  for (const logo of set.groups.flatMap(group => group.logos)) {
    const { mono, color } = fileBadge(logo);
    if (!logo.label && !logo.glyph) { assert.equal(color, null, `file/${logo.id} without a label is the plain page`); continue; }
    assert.match(logo.for, /\.\w+/, `file/${logo.id} lists its extensions in "for"`);
    if (logo.label) {
      assert.ok(logo.label.length <= 5, `file/${logo.id}: at most five letters`);
      for (const char of logo.label) assert.ok(LETTERS[char], `file/${logo.id}: no letter ${char}`);
    }
    // The one-color label sits inside the page outline (4.25–19.75) with room for its stroke.
    const label = [...mono.matchAll(/<path d="([^"]+)"/g)].slice(1).flatMap(match => xs(match[1]));
    assert.ok(Math.min(...label) >= 5.5 && Math.max(...label) <= 18.5, `file/${logo.id}: one-color label fits on the page`);
    assert.match(color, /<rect [^>]*fill="#[0-9a-f]{6}"/, `file/${logo.id}: color drawing has its plate`);
  }
});
