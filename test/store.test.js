import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { CardStore } from '../lib/store.js';

async function makeStore(options = {}) {
  const dataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cardstore-'));
  const store = await new CardStore({ dataDir, ...options }).init();
  return { store, dataDir };
}

function makeCard(overrides = {}) {
  return {
    id: crypto.randomUUID(),
    input: 'test',
    card: 'a card',
    rarity: 'common',
    category: 'generic',
    timestamp: new Date().toISOString(),
    ...overrides
  };
}

test('add and list cards, newest first', async () => {
  const { store } = await makeStore();
  const first = await store.add(makeCard({ input: 'first' }));
  const second = await store.add(makeCard({ input: 'second' }));

  const listed = store.list();
  assert.equal(listed.length, 2);
  assert.equal(listed[0].id, second.id);
  assert.equal(listed[1].id, first.id);
});

test('cards persist across store instances', async () => {
  const { store, dataDir } = await makeStore();
  const card = await store.add(makeCard());
  await store.writeQueue;

  const reopened = await new CardStore({ dataDir }).init();
  assert.equal(reopened.list().length, 1);
  assert.equal(reopened.list()[0].id, card.id);
});

test('delete removes a card and returns false for unknown ids', async () => {
  const { store } = await makeStore();
  const card = await store.add(makeCard());

  assert.equal(await store.delete(card.id), true);
  assert.equal(await store.delete(card.id), false);
  assert.equal(store.list().length, 0);
});

test('store enforces maxCards cap', async () => {
  const { store } = await makeStore({ maxCards: 3 });
  for (let i = 0; i < 5; i++) {
    await store.add(makeCard({ input: `card-${i}` }));
  }
  assert.equal(store.list().length, 3);
  assert.equal(store.list()[0].input, 'card-4');
});

test('stats aggregates rarity and category counts', async () => {
  const { store } = await makeStore();
  await store.add(makeCard({ rarity: 'rare', category: 'crypto' }));
  await store.add(makeCard({ rarity: 'rare', category: 'tech' }));
  await store.add(makeCard({ rarity: 'common', category: 'crypto' }));

  const stats = store.stats();
  assert.equal(stats.totalCards, 3);
  assert.equal(stats.byRarity.rare, 2);
  assert.equal(stats.byRarity.common, 1);
  assert.equal(stats.byCategory.crypto, 2);
  assert.ok(stats.newestCard);
});

test('init survives a corrupt data file', async () => {
  const dataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cardstore-'));
  await fs.writeFile(path.join(dataDir, 'cards.json'), 'not json{{{');
  const store = await new CardStore({ dataDir }).init();
  assert.equal(store.list().length, 0);
});
