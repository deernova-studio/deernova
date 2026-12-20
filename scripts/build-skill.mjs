import { chmod, cp, readdir, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT, hashTree, isMain, read, write } from './lib/files.mjs';
import { staleTokenOutputs } from './tokens.mjs';

// Each skill ships in its own npm package. Every package reuses the style package's installer CLI,
// which reads the skill name and language from the manifest written here.
export const SKILLS = [
  { name: 'deernova-style', package: 'style' },
  { name: 'deernova-page', package: 'page' },
  { name: 'deernova-material', package: 'material' }
];
const CLI_SOURCE = 'packages/style/bin/cli.mjs';

async function exists(path) {
  try { await stat(path); return true; } catch { return false; }
}

async function copySharedNonMarkdown(from, to) {
  for (const entry of await readdir(from, { withFileTypes: true })) {
    if (entry.name === '.DS_Store' || entry.name === 'references' || entry.name.endsWith('.md')) continue;
    await cp(join(from, entry.name), join(to, entry.name), { recursive: true, filter: source => !source.endsWith('.DS_Store') });
  }
}

// The npm package ships the default English skill in skill/ and the Chinese skill in skill-zh/,
// each with a manifest the installer uses for update checks and language detection.
export async function buildSkill({ root = ROOT, name = 'deernova-style' } = {}) {
  const skill = SKILLS.find(entry => entry.name === name);
  if (!skill) throw Error(`Unknown skill: ${name}`);
  const pkg = join(root, 'packages', skill.package);
  const out = join(pkg, 'skill');
  if (name === 'deernova-style') {
    const stale = await staleTokenOutputs(root);
    if (stale.length) throw Error(`Out of date, run npm run tokens: ${stale.join(', ')}`);
  }
  const { name: packageName, version } = JSON.parse(await read(join(pkg, 'package.json')));
  await rm(out, { recursive: true, force: true });
  await cp(join(root, 'skills', name), out, { recursive: true, filter: source => !source.endsWith('.DS_Store') });
  if (join(pkg, 'bin/cli.mjs') !== join(root, CLI_SOURCE)) {
    await cp(join(root, CLI_SOURCE), join(pkg, 'bin/cli.mjs'));
    await chmod(join(pkg, 'bin/cli.mjs'), 0o755);
  }
  const manifest = { name, package: packageName, version, lang: 'en', sourceHash: await hashTree(out) };
  await write(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

  const zhSource = join(root, 'skills-zh', name);
  const zhOut = join(pkg, 'skill-zh');
  await rm(zhOut, { recursive: true, force: true });
  if (await exists(zhSource)) {
    await cp(zhSource, zhOut, { recursive: true, filter: source => !source.endsWith('.DS_Store') });
    await copySharedNonMarkdown(join(root, 'skills', name), zhOut);
    const zhManifest = { name, package: packageName, version, lang: 'zh', sourceHash: await hashTree(zhOut) };
    await write(join(zhOut, 'manifest.json'), JSON.stringify(zhManifest, null, 2) + '\n');
  }
  return manifest;
}

export async function buildSkills(options = {}) {
  const manifests = [];
  for (const { name } of SKILLS) manifests.push(await buildSkill({ ...options, name }));
  return manifests;
}

if (isMain(import.meta.url)) {
  for (const manifest of await buildSkills()) console.log(`Built ${manifest.name} ${manifest.version} into packages/.`);
}
