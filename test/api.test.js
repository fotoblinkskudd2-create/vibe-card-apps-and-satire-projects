import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createApp } from '../server.js';
import { CardStore } from '../lib/store.js';

let server;
let baseUrl;

before(async () => {
  const dataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cardapi-'));
  const store = await new CardStore({ dataDir }).init();
  const app = await createApp({ store });
  await new Promise(resolve => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise(resolve => server.close(resolve)));

test('GET /api/health reports ok with uptime and card count', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, 'ok');
  assert.ok(body.uptimeSeconds >= 0);
  assert.ok(body.cardsStored >= 0);
});

test('POST /api/card generates and persists a card', async () => {
  const res = await fetch(`${baseUrl}/api/card`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input: 'bitcoin' })
  });
  assert.equal(res.status, 201);
  const card = await res.json();
  assert.equal(card.input, 'bitcoin');
  assert.equal(card.category, 'crypto');
  assert.ok(card.id);

  const listRes = await fetch(`${baseUrl}/api/cards`);
  const { cards, total } = await listRes.json();
  assert.ok(total >= 1);
  assert.ok(cards.some(c => c.id === card.id));
});

test('POST /api/card rejects missing input', async () => {
  const res = await fetch(`${baseUrl}/api/card`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  assert.equal(res.status, 400);
});

test('POST /api/card rejects oversized input', async () => {
  const res = await fetch(`${baseUrl}/api/card`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input: 'x'.repeat(500) })
  });
  assert.equal(res.status, 400);
});

test('DELETE /api/cards/:id removes a card, 404s on unknown id', async () => {
  const createRes = await fetch(`${baseUrl}/api/card`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input: 'delete me' })
  });
  const card = await createRes.json();

  const deleteRes = await fetch(`${baseUrl}/api/cards/${card.id}`, { method: 'DELETE' });
  assert.equal(deleteRes.status, 204);

  const again = await fetch(`${baseUrl}/api/cards/${card.id}`, { method: 'DELETE' });
  assert.equal(again.status, 404);
});

test('GET /api/stats returns aggregates', async () => {
  const res = await fetch(`${baseUrl}/api/stats`);
  assert.equal(res.status, 200);
  const stats = await res.json();
  assert.ok(typeof stats.totalCards === 'number');
  assert.ok(stats.byRarity);
  assert.ok(stats.byCategory);
});

test('GET /api/analyze previews input analysis without exposing the seed', async () => {
  const res = await fetch(`${baseUrl}/api/analyze?input=bitcoin%20moon`);
  assert.equal(res.status, 200);
  const analysis = await res.json();
  assert.equal(analysis.category, 'crypto');
  assert.equal(analysis.seed, undefined);
});

test('unknown API routes return JSON 404', async () => {
  const res = await fetch(`${baseUrl}/api/nope`);
  assert.equal(res.status, 404);
  const body = await res.json();
  assert.ok(body.error);
});
