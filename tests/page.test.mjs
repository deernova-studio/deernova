import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const LOCALES = [
  {
    lang: 'en',
    dir: 'skills/deernova-page',
    styleDir: 'skills/deernova-style',
    pagesHeading: '## Pages\n',
    sharedHeading: '## Shared Classes',
    sections: ['Sections', 'Web', 'Mac App', 'iPhone App', 'States', "Don'ts"],
    webOnly: ['Sections', 'Web', 'States', "Don'ts"]
  },
  {
    lang: 'zh',
    dir: 'skills-zh/deernova-page',
    styleDir: 'skills-zh/deernova-style',
    pagesHeading: '## 页面\n',
    sharedHeading: '## 几页共用的写法',
    sections: ['区块', '网页', 'Mac 应用', 'iPhone 应用', '状态', '不要'],
    webOnly: ['区块', '网页', '状态', '不要']
  }
];

async function exists(path) {
  try { await stat(path); return true; } catch { return false; }
}

async function markdownFiles(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await markdownFiles(path));
    else result.push(path);
  }
  return result;
}

test('the page skill has the frontmatter agents use to find it and defers to style', async () => {
  for (const { dir } of LOCALES) {
    const text = await readFile(join(dir, 'SKILL.md'), 'utf8');
    const frontmatter = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1];
    assert.ok(frontmatter, `${dir}: missing frontmatter`);
    assert.match(frontmatter, /^name: deernova-page$/m);
    const description = frontmatter.match(/^description: (.+)$/m)?.[1] ?? '';
    assert.ok(description.length > 40 && description.length <= 1024, `${dir}: description length`);
    assert.match(description, /deernova-style/, `${dir}: description must point at deernova-style`);
  }
});

test('the page skill is Markdown only and defines no tokens of its own', async () => {
  for (const { dir } of LOCALES) {
    const top = (await readdir(dir)).sort();
    assert.ok(top.every(name => ['SKILL.md', 'references'].includes(name)), `${dir}: unexpected entries: ${top}`);
    for (const file of await markdownFiles(dir)) {
      assert.match(file, /\.md$/);
      const text = await readFile(file, 'utf8');
      assert.doesNotMatch(text, /^\s*--[a-z-]+\s*:/m, `${file} declares a CSS variable; tokens belong to deernova-style`);
      for (const [, target] of text.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
        if (/^https?:/.test(target)) continue;
        await stat(join(dirname(file), target));
      }
    }
  }
});

test('the page table lists every page doc and each doc keeps the shared section order', async () => {
  for (const { dir, pagesHeading, sections, webOnly } of LOCALES) {
    const pagesDir = join(dir, 'references/pages');
    const skill = await readFile(join(dir, 'SKILL.md'), 'utf8');
    const table = skill.split(pagesHeading)[1].split('\n## ')[0];
    const linked = [...table.matchAll(/\]\(references\/pages\/([^)]+\.md)\)/g)].map(match => match[1]).sort();
    const docs = (await exists(pagesDir)) ? (await readdir(pagesDir)).filter(name => name.endsWith('.md')).sort() : [];
    assert.deepEqual(linked, docs, `${dir}/SKILL.md must list each page doc once`);
    for (const name of docs) {
      const text = await readFile(join(pagesDir, name), 'utf8');
      const headings = [...text.matchAll(/^## (.+)$/gm)].map(match => match[1]);
      assert.ok([sections, webOnly].some(order => order.join() === headings.join()), `${dir}/${name} sections: ${headings.join(', ')}`);
      assert.match(text.split('\n## ')[0], /^# .+\n\n\S/, `${dir}/${name} opens with a title and one paragraph`);
    }
  }
});

test('page example CSS only uses variables that deernova-style defines', async () => {
  const tokensCss = await readFile('skills/deernova-style/assets/tokens.css', 'utf8');
  const defined = new Set([...tokensCss.matchAll(/(--[a-z0-9-]+)\s*:/g)].map(match => match[1]));
  for (const { dir } of LOCALES) {
    const pagesDir = join(dir, 'references/pages');
    const docs = (await exists(pagesDir)) ? (await readdir(pagesDir)).filter(name => name.endsWith('.md')) : [];
    for (const name of docs) {
      const text = await readFile(join(pagesDir, name), 'utf8');
      for (const [, css] of text.matchAll(/```css\n([\s\S]*?)```/g)) {
        for (const [, variable] of css.matchAll(/var\((--[a-z0-9-]+)/g)) assert.ok(defined.has(variable), `${dir}/${name} uses undefined ${variable}`);
      }
    }
  }
});

test('the display serif subset covers every Chinese character the website examples use', async () => {
  const covered = new Set(await readFile('apps/website/assets/fonts/noto-serif-sc-600.txt', 'utf8'));
  await stat('apps/website/assets/fonts/noto-serif-sc-600.woff2');
  const sources = [];
  for (const { dir, styleDir } of LOCALES) {
    const pagesDir = join(dir, 'references/pages');
    if (await exists(pagesDir)) {
      for (const name of (await readdir(pagesDir)).filter(f => f.endsWith('.md'))) sources.push(join(pagesDir, name));
    }
    for (const name of (await readdir(join(styleDir, 'references'), { recursive: true })).filter(f => f.endsWith('.md'))) {
      sources.push(join(styleDir, 'references', name));
    }
  }
  const cjk = /[　-〿㐀-䶿一-鿿＀-￯]/gu;
  for (const file of sources) {
    const text = await readFile(file, 'utf8');
    for (const [, html] of text.matchAll(/```html\n([\s\S]*?)```/g)) {
      const missing = [...new Set(html.match(cjk) ?? [])].filter(char => !covered.has(char));
      assert.deepEqual(missing, [], `${file} uses characters the font subset lacks; run scripts/subset-display-font.py`);
    }
  }
});

test('the page table groups every page under a category heading', async () => {
  for (const { dir, pagesHeading } of LOCALES) {
    const skill = await readFile(join(dir, 'SKILL.md'), 'utf8');
    const table = skill.split(pagesHeading)[1].split('\n## ')[0];
    const groups = table.split(/^### /m).slice(1);
    assert.ok(groups.length >= 2, `${dir}: pages are grouped with ### headings`);
    for (const group of groups) assert.match(group, /\]\(references\/pages\/[\w-]+\.md\)/, `${dir}: group ${group.split('\n')[0]} lists pages`);
  }
});

test('page examples only borrow classes from pages the skill lists as shared', async () => {
  const classesIn = (text, fence) => new Set([...text.matchAll(new RegExp('```' + fence + '\\n([\\s\\S]*?)```', 'g'))]
    .flatMap(([, block]) => fence === 'css' ? [...block.matchAll(/\.(dn-[a-z0-9-]+)/g)].map(m => m[1])
      : [...block.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)).filter(name => name.startsWith('dn-'))));

  for (const { dir, styleDir, sharedHeading } of LOCALES) {
    const pagesDir = join(dir, 'references/pages');
    const skill = await readFile(join(dir, 'SKILL.md'), 'utf8');
    const sharedSection = skill.split(sharedHeading)[1]?.split('\n## ')[0] ?? '';
    const shared = new Set([...sharedSection.matchAll(/references\/pages\/([\w-]+)\.md/g)].map(match => match[1]));
    const styleClasses = new Set();
    for (const name of await readdir(join(styleDir, 'references'), { recursive: true })) {
      if (name.endsWith('.md')) for (const c of classesIn(await readFile(join(styleDir, 'references', name), 'utf8'), 'css')) styleClasses.add(c);
    }
    const pages = new Map();
    for (const name of (await readdir(pagesDir)).filter(file => file.endsWith('.md'))) {
      const text = await readFile(join(pagesDir, name), 'utf8');
      pages.set(name.replace('.md', ''), { css: classesIn(text, 'css'), html: classesIn(text, 'html') });
    }
    const loose = [];
    for (const [page, { css, html }] of pages) {
      for (const name of html) {
        if (styleClasses.has(name) || css.has(name) || name === 'dn-choice-label') continue;
        const owners = [...pages].filter(([, other]) => other.css.has(name)).map(([owner]) => owner);
        if (!owners.some(owner => shared.has(owner))) loose.push(`${dir}/${page}: ${name} (${owners.join(', ') || 'no CSS anywhere'})`);
      }
    }
    assert.deepEqual(loose, [], `${dir}: classes borrowed from unlisted pages`);
  }
});

test('page columns capped at content-max or wide-max are centered, not left with the space piled on the right', async () => {
  const offenders = [];
  for (const { dir } of LOCALES) {
    const pagesDir = join(dir, 'references/pages');
    for (const name of (await readdir(pagesDir)).filter(file => file.endsWith('.md'))) {
      const text = await readFile(join(pagesDir, name), 'utf8');
      for (const [, css] of text.matchAll(/```css\n([\s\S]*?)```/g)) {
        for (const [rule] of css.matchAll(/[^{}\n]+\{[^{}]*max-width: var\(--(?:content|wide)-max\)[^{}]*\}/g)) {
          if (!/margin-inline: (?:0 )?auto/.test(rule)) offenders.push(`${dir}/${name}: ${rule.trim()}`);
        }
      }
    }
  }
  assert.deepEqual(offenders, [], 'add margin-inline: auto');
});
