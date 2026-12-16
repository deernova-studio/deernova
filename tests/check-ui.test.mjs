import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkUi } from '../skills/deernova-style/scripts/check-ui.mjs';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// tests/fixtures/check-ui-counter.html puts each mistake next to the same thing written correctly:
// the mistakes must be found, and nothing else.
test('check-ui finds wrong avatar sizes, icon gaps and filled buttons pressed against their neighbour', { skip: !existsSync(CHROME) && 'needs Google Chrome' }, async () => {
  const out = await mkdtemp(join(tmpdir(), 'deernova-counter-'));
  try {
    const { results } = await checkUi('tests/fixtures/check-ui-counter.html', { sizes: [[1280, 800]], out });
    const found = results[0].findings
      .filter(({ rule }) => ['avatar-size', 'icon-gap', 'button-gaps'].includes(rule))
      .map(({ rule, level, where }) => `${level} ${rule} ${where}`)
      .sort();
    assert.deepEqual(found, [
      'error avatar-size span.dn-avatar 「A」',
      'error avatar-size span.dn-mark 「B」',
      'error button-gaps button.dn-button 「分享」',
      'error icon-gap button.dn-button.bad-icon-gap 「gap 加 margin」',
      'warning avatar-size span.dn-avatar.is-lg 「C」'
    ]);
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});
