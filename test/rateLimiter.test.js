import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRateLimiter } from '../lib/rateLimiter.js';

function makeRes() {
  return {
    statusCode: null,
    headers: {},
    body: null,
    set(name, value) { this.headers[name] = value; return this; },
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  };
}

test('allows requests under the limit and blocks the rest with 429', () => {
  const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 3 });
  const req = { ip: '1.2.3.4' };

  let passed = 0;
  for (let i = 0; i < 3; i++) {
    limiter(req, makeRes(), () => passed++);
  }
  assert.equal(passed, 3);

  const res = makeRes();
  let blockedNext = false;
  limiter(req, res, () => { blockedNext = true; });
  assert.equal(blockedNext, false);
  assert.equal(res.statusCode, 429);
  assert.ok(res.headers['Retry-After']);
  assert.ok(res.body.error);
});

test('tracks clients independently by ip', () => {
  const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 1 });

  let aPassed = 0;
  let bPassed = 0;
  limiter({ ip: 'a' }, makeRes(), () => aPassed++);
  limiter({ ip: 'b' }, makeRes(), () => bPassed++);
  assert.equal(aPassed, 1);
  assert.equal(bPassed, 1);

  const res = makeRes();
  limiter({ ip: 'a' }, res, () => aPassed++);
  assert.equal(aPassed, 1);
  assert.equal(res.statusCode, 429);
});
