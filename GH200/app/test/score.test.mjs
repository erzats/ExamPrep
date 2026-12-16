import { test } from 'node:test';
import assert from 'node:assert/strict';
import { percentage } from '../src/score.mjs';

test('scores a typical checkpoint', () => assert.equal(percentage(8, 10), 80));
test('rounds fractional percentages', () => assert.equal(percentage(2, 3), 67));
test('handles the boundaries', () => {
  assert.equal(percentage(0, 10), 0);
  assert.equal(percentage(10, 10), 100);
});
test('rejects invalid counts', () => {
  for (const pair of [[1, 0], [-1, 10], [11, 10], [1.5, 10]]) {
    assert.throws(() => percentage(...pair), RangeError);
  }
});
