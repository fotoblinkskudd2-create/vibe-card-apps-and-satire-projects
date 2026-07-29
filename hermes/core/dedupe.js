/**
 * Duplikatfjerning på tvers av agentresultater.
 *
 * Master Agent har ansvar for å fjerne duplikater. To ideer som er formulert
 * ulikt men sier det samme skal telle som én — derfor shingles og Jaccard,
 * ikke streng likhet.
 */

import { hashString } from './rng.js';

const STOPWORDS = new Set([
  'og', 'i', 'på', 'som', 'til', 'av', 'for', 'med', 'en', 'et', 'den', 'det', 'de',
  'er', 'kan', 'skal', 'har', 'ikke', 'å', 'om', 'ved', 'fra', 'du', 'vi', 'blir',
  'the', 'a', 'an', 'of', 'to', 'and', 'in', 'for', 'with', 'is', 'are', 'that', 'on'
]);

export function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/[«»"'“”’]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(text) {
  return normalize(text)
    .split(' ')
    .filter((t) => t.length > 2 && !STOPWORDS.has(t));
}

/** Ordshingles gir bedre signal enn enkeltord for «samme idé, andre ord». */
export function shingles(text, n = 3) {
  const tokens = tokenize(text);
  if (tokens.length === 0) return new Set();
  if (tokens.length < n) return new Set([tokens.join(' ')]);
  const out = new Set();
  for (let i = 0; i <= tokens.length - n; i++) {
    out.add(tokens.slice(i, i + n).join(' '));
  }
  return out;
}

export function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  for (const s of small) if (large.has(s)) shared++;
  return shared / (a.size + b.size - shared);
}

/**
 * Fjerner duplikater. Beholder eksemplaret med høyest `rankFn` — er ingen
 * rangering gitt, beholdes det første (agentene leverer i tiltenkt rekkefølge).
 *
 * Returnerer også hvilke som ble slått sammen, slik at rapporten kan vise
 * hvor mye støy Master Agent faktisk fjernet.
 */
export function dedupe(items, { textFn, rankFn = null, threshold = 0.6, shingleSize = 3 } = {}) {
  const enriched = items.map((item, index) => ({
    item,
    index,
    sh: shingles(textFn(item), shingleSize),
    rank: rankFn ? rankFn(item) : -index
  }));

  // Invertert indeks: kandidater må dele minst én shingle for å vurderes.
  const index = new Map();
  const kept = [];
  const removed = [];

  const order = enriched.slice().sort((a, b) => b.rank - a.rank);

  for (const entry of order) {
    const candidates = new Set();
    for (const s of entry.sh) {
      const bucket = index.get(s);
      if (bucket) for (const id of bucket) candidates.add(id);
    }

    let duplicateOf = null;
    let bestSim = 0;
    for (const id of candidates) {
      const sim = jaccard(entry.sh, kept[id].sh);
      if (sim >= threshold && sim > bestSim) {
        bestSim = sim;
        duplicateOf = id;
      }
    }

    if (duplicateOf !== null) {
      removed.push({
        item: entry.item,
        duplicateOf: kept[duplicateOf].item,
        similarity: Number(bestSim.toFixed(3))
      });
      continue;
    }

    const id = kept.length;
    kept.push(entry);
    for (const s of entry.sh) {
      if (!index.has(s)) index.set(s, []);
      index.get(s).push(id);
    }
  }

  // Tilbake til opprinnelig rekkefølge for stabil utskrift.
  kept.sort((a, b) => a.index - b.index);

  return {
    kept: kept.map((e) => e.item),
    removed,
    removedCount: removed.length
  };
}

/** Stabil id fra innhold — samme idé får samme id på tvers av sykluser. */
export function contentId(prefix, text) {
  return `${prefix}-${hashString(normalize(text)).toString(36)}`;
}
