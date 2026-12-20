import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { MATERIAL_SKILL_DIR, SKILL_DIR } from '../scripts/lib/design.mjs';
import { SKILLS } from '../scripts/build-skill.mjs';
import { PACKAGES } from '../scripts/publish.mjs';
import { readIcons } from '../scripts/icons.mjs';
import { readLogoFiles } from '../scripts/logos.mjs';

const markdownFiles = async () => [join(MATERIAL_SKILL_DIR, 'SKILL.md'),
  ...(await readdir(join(MATERIAL_SKILL_DIR, 'references'))).map(name => join(MATERIAL_SKILL_DIR, 'references', name))];

test('the material skill has the frontmatter agents use to find it and defers to style', async () => {
  for (const dir of [MATERIAL_SKILL_DIR, 'skills-zh/deernova-material']) {
    const text = await readFile(join(dir, 'SKILL.md'), 'utf8');
    const frontmatter = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1];
    assert.ok(frontmatter, `${dir}: missing frontmatter`);
    assert.match(frontmatter, /^name: deernova-material$/m);
    const description = frontmatter.match(/^description: (.+)$/m)?.[1] ?? '';
    assert.ok(description.length > 40 && description.length <= 1024, `${dir}: description length`);
    for (const pkg of ['@deernova/material/icons', '@deernova/material/loaders', '@deernova/material/logos', 'deernova-style']) assert.ok(description.includes(pkg), `${dir}: description names ${pkg}`);
  }
});

test('the material skill is Markdown only, links every reference, and its links resolve', async () => {
  for (const dir of [MATERIAL_SKILL_DIR, 'skills-zh/deernova-material']) {
    assert.deepEqual((await readdir(dir)).sort(), ['SKILL.md', 'references']);
    const skill = await readFile(join(dir, 'SKILL.md'), 'utf8');
    const files = [join(dir, 'SKILL.md')];
    for (const name of await readdir(join(dir, 'references'))) {
      assert.match(name, /\.md$/);
      assert.ok(skill.includes(`](references/${name})`), `${dir}/SKILL.md links ${name}`);
      files.push(join(dir, 'references', name));
    }
    for (const file of files) {
      const text = await readFile(file, 'utf8');
      assert.doesNotMatch(text, /^\s*--[a-z-]+\s*:/m, `${file} declares a CSS variable; tokens belong to deernova-style`);
      for (const [, target] of text.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
        if (/^https?:/.test(target)) continue;
        await stat(join(dirname(file), target));
      }
    }
  }
});

test('the material skill lists every icon and every logo, and only names files that exist', async () => {
  const icons = await readFile(join(MATERIAL_SKILL_DIR, 'references/icons.md'), 'utf8');
  for (const icon of (await readIcons()).icons) assert.ok(icons.includes(`| \`${icon.name}\` |`), `icons.md lists ${icon.name}`);
  const logosDoc = await readFile(join(MATERIAL_SKILL_DIR, 'references/logos.md'), 'utf8');
  const { logos } = await readLogoFiles();
  const ids = new Set(logos.map(logo => `${logo.set}/${logo.id}`));
  for (const logo of logos) assert.ok(logosDoc.includes(`| \`${logo.id}\` |`), `logos.md lists ${logo.id}`);
  for (const [, set, id] of logosDoc.matchAll(/logos\/(ai|app|file)\/([\w-]+?)(?:-light|-dark)?\.svg/g)) assert.ok(ids.has(`${set}/${id}`), `logos.md names unknown logo ${set}/${id}`);
});

test('no skill points at the old @deernova/icons or @deernova/logos packages', async () => {
  for (const dir of ['skills/deernova-style', 'skills/deernova-page', MATERIAL_SKILL_DIR]) {
    for (const file of (await readdir(dir, { recursive: true })).filter(name => name.endsWith('.md'))) {
      assert.doesNotMatch(await readFile(join(dir, file), 'utf8'), /@deernova\/(icons|logos)\b/, `${dir}/${file}`);
    }
  }
});

test('style keeps sizes and colors and hands the asset lists to the material skill', async () => {
  const iconography = await readFile(join(SKILL_DIR, 'references/foundations/iconography.md'), 'utf8');
  assert.doesNotMatch(iconography, /<!-- tokens:icons -->/, 'the icon name list lives in deernova-material');
  assert.match(iconography, /<!-- tokens:icon -->/, 'icon sizes stay in deernova-style');
  for (const file of ['SKILL.md', 'references/foundations/iconography.md', 'references/components/skeleton.md']) {
    assert.match(await readFile(join(SKILL_DIR, file), 'utf8'), /deernova-material/, `${file} points at deernova-material`);
  }
});

test('the material skill ships as @deernova/material and is published with the others', async () => {
  assert.ok(SKILLS.some(skill => skill.name === 'deernova-material' && skill.package === 'material'));
  assert.ok(PACKAGES.includes('material'));
  const pkg = JSON.parse(await readFile('packages/material/package.json', 'utf8'));
  assert.equal(pkg.name, '@deernova/material');
  assert.deepEqual(pkg.bin, { 'deernova-material': 'bin/cli.mjs' });
  const workspaces = JSON.parse(await readFile('package.json', 'utf8')).workspaces;
  assert.ok(workspaces.includes('packages/material'));
});

test('the Material page shows the skill overview and its install commands', async () => {
  const material = await readFile('dist/material.html', 'utf8');
  assert.match(material, /id="resources"/);
  assert.match(material, /npx @deernova\/material@latest install/);
  assert.match(material, /Division with Style/);
  const materialZh = await readFile('dist/zh/material.html', 'utf8');
  assert.match(materialZh, /和 Style 的分工/);
  const guide = await readFile('dist/guide.html', 'utf8');
  assert.match(guide, /href="material.html#package-icons"/, 'the style guide links icons to the Material page');
  assert.match(guide, /href="material.html#package-loaders"/, 'the style guide links loaders to the Material page');
});
