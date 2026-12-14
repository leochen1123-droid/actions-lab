import test from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../src/calculator.js';

test('正數加法', () => {
    assert.equal(add(2, 3), 5);
});

test('負數加法', () => {
    assert.equal(add(-2, 1), -1);
});