import test from 'node:test';
import assert from 'node:assert';
import { add, isEven } from './index.js';

test('add works', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('isEven works', () => {
  assert.strictEqual(isEven(4), true);
});

test('response is fast enough', () => {
  const delay = Math.random() * 100; // stands in for a timing-dependent test
  assert.ok(delay < 70, `took ${Math.round(delay)}ms, limit is 70ms`);
});
