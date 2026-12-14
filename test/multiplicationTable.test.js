
const test = require('node:test');
const assert = require('node:assert/strict');

const {
  createMultiplicationTable
} = require('../src/multiplicationTable');

test('creates the correct multiplication table', () => {
  const result = createMultiplicationTable([2, 3, 5]);

  assert.deepEqual(result, [
    [4, 6, 10],
    [6, 9, 15],
    [10, 15, 25]
  ]);
});

test('creates a table for one prime number', () => {
  const result = createMultiplicationTable([2]);

  assert.deepEqual(result, [[4]]);
});
