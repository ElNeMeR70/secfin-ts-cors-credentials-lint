import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-cors-credentials-lint', () => {
  assert.equal(mod.hasCorsVuln('*', true), true);
});
