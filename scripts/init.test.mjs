import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const cwd = mkdtempSync(join(tmpdir(), 'rkr-init-'));
function create(...args) {
    execFileSync(process.execPath, [join(import.meta.dirname, 'init.mjs'), ...args], { cwd, stdio: 'pipe' });
}
test('creates a clean app and refuses an existing target', () => {
    create('sample', '--title', 'Sample UI');
    const file = join(cwd, 'sample', 'package.json');
    const before = readFileSync(file, 'utf8');
    assert.equal(JSON.parse(before).name, 'sample');
    assert.equal(existsSync(join(cwd, 'sample', 'src/modules/Home/Search.tsx')), false);
    assert.throws(() => create('sample'));
    assert.equal(readFileSync(file, 'utf8'), before);
    assert.throws(() => create('../escape'));
});
test('includes selected integrations', () => {
    create('complete', '--demo', '--auth', '--pages', '--api', 'https://example.org/api/');
    for (const f of ['src/modules/Home/Search.tsx', 'src/services/auth/session.ts', '.github/workflows/deploy.yml'])
        assert.ok(existsSync(join(cwd, 'complete', f)));
    assert.throws(() => create('invalid', '--api', '//example.org'));
});
