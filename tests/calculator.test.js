import test from 'node:test';
import assert from 'node:assert/strict';
import { add, sub, mul, div } from '../src/calculator.js';

test('正數加法', () => {
    assert.equal(add(2, 3), 5);
});

test('負數加法', () => {
    assert.equal(add(-2, 1), -1);
});

test('正數減法', () => {
    assert.equal(sub(5, 3), 2);
});

test('負數減法', () => {
    assert.equal(sub(-5, -3), -2);
});

test('正數乘法', () => {
    assert.equal(mul(3, 4), 12);
});

test('負數乘法', () => {
    assert.equal(mul(-3, 4), -12);
});

test('正數除法', () => {
    assert.equal(div(10, 2), 5);
});

test('負數除法', () => {
    assert.equal(div(-10, 2), -5);
});

test('除以零', () => {
    assert.throws(() => div(10, 0));
});