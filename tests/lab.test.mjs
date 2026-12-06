import assert from 'node:assert/strict';
import test from 'node:test';
import { forceableCss, parseCases, renderLab } from '../scripts/lib/lab.mjs';
import { SECTIONS } from '../scripts/lib/guide.mjs';

test('lab case files split into titled cases', () => {
  const cases = parseCases('<!-- case: 设置行 · 最长的名字 -->\n<div>a</div>\n<!-- case: 空 -->\n<p>b</p>');
  assert.deepEqual(cases, [{ title: '设置行 · 最长的名字', html: '<div>a</div>' }, { title: '空', html: '<p>b</p>' }]);
});

test('the lab has one module per component, each with its doc examples in both themes', async () => {
  const { labDocs, labNav } = await renderLab(process.cwd());
  const components = SECTIONS.find(section => section.id === 'components').docs;
  for (const name of components) {
    assert.match(labNav, new RegExp(`href="#${name}"`), `${name} is missing from the lab menu`);
    assert.match(labDocs, new RegExp(`<article class="lab-module" id="${name}"`), `${name} has no lab module`);
  }
  assert.equal((labDocs.match(/data-theme="light"/g) ?? []).length, (labDocs.match(/data-theme="dark"/g) ?? []).length);
});

test('states can be forced for screenshots', () => {
  assert.equal(forceableCss('.a:hover:not(:disabled)::after, .b { color: red; }'),
    '.a:hover:not(:disabled)::after, .b, .a[data-force~="hover"]:not(:disabled)::after { color: red; }');
  assert.match(forceableCss('@media (hover: hover) { .a:active { x: 1; } }'), /\.a:active, \.a\[data-force~="active"\] \{/);
  // Commas inside :is() and :has() belong to the selector, not the list.
  assert.equal(forceableCss('.a:is(:hover, :focus-within) .b { x: 1; }'), '.a:is(:hover, :focus-within) .b, .a:is([data-force~="hover"], [data-force~="focus"]) .b { x: 1; }');
  // :focus counts as focus too, and is not confused with :focus-visible.
  assert.equal(forceableCss('.a:focus { x: 1; }'), '.a:focus, .a[data-force~="focus"] { x: 1; }');
  assert.equal(forceableCss('.a:focus-visible { x: 1; }'), '.a:focus-visible, .a[data-force~="focus"] { x: 1; }');
});

test('the dark copy of a case has its own ids and radio names', async () => {
  const { labDocs } = await renderLab(process.cwd());
  const ids = [...labDocs.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  const repeated = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual([...new Set(repeated)], [], 'ids repeat between the light and dark copies');
  assert.doesNotMatch(labDocs, /<dn-loader name="[^"]+-dark"/, 'only form fields get renamed');
});
