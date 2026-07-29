/**
 * Deterministic RNG utilities.
 *
 * Every HERMES cycle is seeded so that a given (date, seed) pair reproduces
 * byte-identical output. That makes diffing two cycles meaningful: a change in
 * the report is a change in the logic or the corpus, never noise.
 */

/** mulberry32 — small, fast, good enough for content sampling. */
export function makeRng(seed) {
  let a = typeof seed === 'string' ? hashString(seed) : seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** FNV-1a. Used both for seeding and for cheap content fingerprints. */
export function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pick(rng, array) {
  if (!array || array.length === 0) return undefined;
  return array[Math.floor(rng() * array.length) % array.length];
}

/** Pick deterministically by index, wrapping. Used when we want coverage, not randomness. */
export function cycle(array, index) {
  return array[((index % array.length) + array.length) % array.length];
}

export function shuffle(rng, array) {
  const out = array.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Sample n distinct items; if n exceeds the pool, the pool repeats in shuffled blocks. */
export function sample(rng, array, n) {
  const out = [];
  while (out.length < n) {
    const block = shuffle(rng, array);
    for (const item of block) {
      out.push(item);
      if (out.length === n) break;
    }
  }
  return out;
}

/** Float in [min, max), rounded to `decimals`. */
export function range(rng, min, max, decimals = 2) {
  const v = min + rng() * (max - min);
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

export function intRange(rng, min, max) {
  return Math.floor(min + rng() * (max - min + 1));
}
