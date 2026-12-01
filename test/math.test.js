import { test } from 'node:test';
import assert from 'node:assert/strict';
import { multiply, sum } from '../math.js';

test('sum adds', () => {
    assert.equal(sum(2, 3), 5);
});

test('multiply multiplies', () => {
    assert.equal(multiply(4, 3), 12);
    assert.equal(multiply(7, 1), 7);
});
