import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeInput,
  detectCategory,
  measureIntensity,
  hashString,
  createSeededRandom
} from '../lib/analyzer.js';

test('hashString is deterministic and case-sensitive', () => {
  assert.equal(hashString('bitcoin'), hashString('bitcoin'));
  assert.notEqual(hashString('bitcoin'), hashString('Bitcoin'));
});

test('createSeededRandom produces reproducible sequences in [0, 1)', () => {
  const a = createSeededRandom(42);
  const b = createSeededRandom(42);
  for (let i = 0; i < 100; i++) {
    const value = a();
    assert.equal(value, b());
    assert.ok(value >= 0 && value < 1);
  }
});

test('detectCategory matches known keywords', () => {
  assert.equal(detectCategory('bitcoin to the moon'), 'crypto');
  assert.equal(detectCategory('my new AI startup'), 'tech');
  assert.equal(detectCategory('storm and rain today'), 'weather');
  assert.equal(detectCategory('stock market inflation'), 'finance');
  assert.equal(detectCategory('the meaning of life'), 'existential');
  assert.equal(detectCategory('bananas'), 'generic');
});

test('measureIntensity scales with caps and exclamation marks', () => {
  const calm = measureIntensity('hello there');
  const loud = measureIntensity('HELLO THERE!!!');
  assert.ok(loud > calm);
  assert.ok(calm >= 0 && calm <= 1);
  assert.ok(loud >= 0 && loud <= 1);
});

test('analyzeInput returns a stable seed for the same input regardless of case', () => {
  const a = analyzeInput('Bitcoin');
  const b = analyzeInput('bitcoin');
  assert.equal(a.seed, b.seed);
  assert.equal(a.category, 'crypto');
  assert.equal(a.wordCount, 1);
});
