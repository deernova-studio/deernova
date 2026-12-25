import test from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { buildSite } from '../scripts/build-site.mjs';
import { SKILLS, buildSkill } from '../scripts/build-skill.mjs';
import { SKILL_DIR } from '../scripts/lib/design.mjs';
import { hashTree } from '../scripts/lib/files.mjs';

async function files(root) {
  const result = [];
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const path = join(root, entry.name);
    result.push(...(entry.isDirectory() ? await files(path) : [path]));
  }
  return result;
}

test('each npm package carries its skill folder byte for byte and the shared installer', async () => {
  const cli = await readFile('packages/style/bin/cli.mjs');
  for (const skill of SKILLS) {
    const pkg = `packages/${skill.package}`;
    const { name, version } = JSON.parse(await readFile(`${pkg}/package.json`, 'utf8'));
    const manifest = JSON.parse(await readFile(`${pkg}/skill/manifest.json`, 'utf8'));
    assert.deepEqual([manifest.name, manifest.package, manifest.version, manifest.lang], [skill.name, name, version, 'en']);
    assert.equal(manifest.sourceHash, await hashTree(`${pkg}/skill`));
    const dir = `skills/${skill.name}`;
    const source = await files(dir);
    for (const file of source) {
      assert.deepEqual(await readFile(join(pkg, 'skill', relative(dir, file))), await readFile(file), file);
    }
    assert.equal((await files(`${pkg}/skill`)).length, source.length + 1, 'only manifest.json is added');
    const zhManifest = JSON.parse(await readFile(`${pkg}/skill-zh/manifest.json`, 'utf8'));
    assert.deepEqual([zhManifest.name, zhManifest.package, zhManifest.version, zhManifest.lang], [skill.name, name, version, 'zh']);
    assert.equal(zhManifest.sourceHash, await hashTree(`${pkg}/skill-zh`));
    assert.deepEqual(await readFile(`${pkg}/bin/cli.mjs`), cli, `${pkg} ships the shared installer`);
  }
  const { version } = JSON.parse(await readFile('package.json', 'utf8'));
  assert.equal(JSON.parse(await readFile('packages/style/package.json', 'utf8')).version, version, 'style moves with the repository version');
});

test('builds leave sources alone, and website edits do not change the skill', async () => {
  const root = await mkdtemp(join(tmpdir(), 'deernova-build-'));
  try {
    for (const path of ['skills', 'skills-zh', 'apps', 'packages/material', 'packages/style/package.json', 'packages/page/package.json', 'package.json']) await cp(resolve(path), join(root, path), { recursive: true });
    const sources = async () => Promise.all(['skills', 'apps', 'packages/material/icons/src'].map(path => hashTree(join(root, path))));
    const before = await sources();
    const skill = await buildSkill({ root });
    await buildSite({ root });
    assert.deepEqual(await sources(), before, 'builds must not write into sources');

    const css = join(root, 'apps/website/styles/home.css');
    await writeFile(css, (await readFile(css, 'utf8')) + '\n/* website-only change */\n');
    await buildSite({ root });
    assert.equal((await buildSkill({ root })).sourceHash, skill.sourceHash, 'website changes must not invalidate installed skills');

    const guide = join(root, SKILL_DIR, 'references/review.md');
    await writeFile(guide, (await readFile(guide, 'utf8')) + '\n新增一条审查规则。\n');
    assert.notEqual((await buildSkill({ root })).sourceHash, skill.sourceHash, 'guideline changes must produce a new skill hash');
    await buildSite({ root });
    assert.match(await readFile(join(root, 'dist/guide.html'), 'utf8'), /新增一条审查规则。/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('website pages are fully rendered and only reference files that exist', async () => {
  const { SITE_FILES } = await import('../scripts/build-site.mjs');
  for (const page of SITE_FILES) {
    const file = join('dist', page);
    const html = await readFile(file, 'utf8');
    assert.doesNotMatch(html, /\{\{\w+\}\}/, `${page} has an unfilled placeholder`);
    for (const [, target] of html.matchAll(/(?:src|href)="([^"#]+)/g)) {
      if (/^(https?:|mailto:)/.test(target)) continue;
      const baseDir = dirname(file);
      const resolved = target.endsWith('/') ? join(baseDir, target, 'index.html') : join(baseDir, target);
      await stat(resolved);
    }
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.match(html, new RegExp(`id="${id}"`), `${page} links to missing #${id}`);
    assert.match(html, /<link rel="canonical" href="https:\/\/deernova\.me\//, `${page} missing canonical URL`);
    assert.match(html, /<meta property="og:image" content="https:\/\/deernova\.me\/assets\/og-image\.png">/, `${page} missing og:image`);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/, `${page} missing twitter:card`);
  }
  await stat('dist/assets/og-image.png');
  for (const file of await files('dist/scripts')) {
    const source = await readFile(file, 'utf8');
    for (const [, target] of source.matchAll(/\bfrom\s+['"](\.[^'"]+)['"]/g)) {
      await stat(join(dirname(file), target));
    }
  }
});

// The ECS serves about 320KB/s, so every image costs real seconds. Masters live in art/; the site ships sized copies.
test('images the site serves stay small', async () => {
  const limit = name => name === 'milu-walk.webp' ? 800 * 1024 : 100 * 1024;
  for (const file of await files('dist/assets')) {
    if (!/\.(png|webp|jpe?g|gif)$/.test(file)) continue;
    const name = file.split('/').pop();
    if (relative('dist/assets', file).startsWith('screens')) continue; // guide screenshots load lazily below the fold
    const { size } = await stat(file);
    assert.ok(size <= limit(name), `${relative('dist', file)} is ${Math.round(size / 1024)}KB; resize it (see art/marks/README.md)`);
  }
});

test('the deploy script accepts exactly the pages the site builds', async () => {
  const { PAGES } = await import('../scripts/build-site.mjs');
  const deploy = await readFile('scripts/deploy-site.py', 'utf8');
  const listed = deploy.match(/^PAGES = \{([^}]*)\}/m)[1].match(/'([^']+)'/g).map(name => name.slice(1, -1)).sort();
  assert.deepEqual(listed, PAGES.map(page => `${page}.html`).sort());
});
