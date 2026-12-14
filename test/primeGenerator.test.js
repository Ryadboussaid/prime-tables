
const test = require('node:test');
const assert = require('node:assert/strict');

const { generatePrimes } = require('../src/primeGenerator');

test('generates the first prime number', () => {
  assert.deepEqual(generatePrimes(1), [2]);
});

test('generates the first five prime numbers', () => {
  assert.deepEqual(generatePrimes(5), [2, 3, 5, 7, 11]);
});

test('generates the first ten prime numbers', () => {
  assert.deepEqual(
    generatePrimes(10),
    [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
  );
});

test('rejects zero', () => {
  assert.throws(() => generatePrimes(0), RangeError);
});

test('rejects negative numbers', () => {
  assert.throws(() => generatePrimes(-1), RangeError);
});

test('rejects decimal numbers', () => {
  assert.throws(() => generatePrimes(2.5), RangeError);
});
