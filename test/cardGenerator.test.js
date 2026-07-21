import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fetchFromMultipleSystems,
  generateCard,
  createCardFromInput,
  rollRarity
} from '../lib/cardGenerator.js';
import { fallbackData } from '../lib/databases.js';

test('fetchFromMultipleSystems returns data for all four systems', async () => {
  const { data, failures } = await fetchFromMultipleSystems('test input');
  assert.deepEqual(failures, []);
  for (const system of ['weather', 'news', 'crypto', 'joke']) {
    assert.ok(data[system], `missing ${system}`);
    assert.ok(data[system].source, `missing ${system}.source`);
  }
});

test('generateCard produces a complete card object', async () => {
  const { data } = await fetchFromMultipleSystems('bitcoin');
  const card = generateCard('bitcoin', data);

  assert.ok(card.id);
  assert.equal(card.input, 'bitcoin');
  assert.equal(card.category, 'crypto');
  assert.ok(card.card.length > 0);
  assert.ok(['common', 'rare', 'epic', 'legendary'].includes(card.rarity));
  assert.ok(card.timestamp);
  assert.deepEqual(card.degraded, []);
  assert.equal(Object.keys(card.sources).length, 4);
});

test('generateCard interpolates the user input into the card text', async () => {
  const { data } = await fetchFromMultipleSystems('UniqueTestPhrase');
  const card = generateCard('UniqueTestPhrase', data);
  assert.ok(card.card.includes('UniqueTestPhrase'));
});

test('createCardFromInput runs the full pipeline', async () => {
  const card = await createCardFromInput('the meaning of life');
  assert.equal(card.category, 'existential');
  assert.ok(card.card.length > 0);
});

test('rollRarity respects configured probabilities', () => {
  assert.equal(rollRarity(() => 0.01).name, 'legendary');
  assert.equal(rollRarity(() => 0.10).name, 'epic');
  assert.equal(rollRarity(() => 0.30).name, 'rare');
  assert.equal(rollRarity(() => 0.90).name, 'common');
});

test('fallbackData covers every system with a source', () => {
  for (const system of ['weather', 'news', 'crypto', 'joke']) {
    assert.ok(fallbackData[system].source.includes('offline'));
  }
});
