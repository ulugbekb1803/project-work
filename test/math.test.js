const test = require('node:test');
const assert = require('node:assert/strict');
const { add } = require('../src/math');

test('add() adds two positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('add() works with negative numbers', () => {
  assert.equal(add(-2, -3), -5);
});
