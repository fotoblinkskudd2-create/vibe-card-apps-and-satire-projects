// Mines a raw corpus for the things worth learning: the words that carry the
// text, the phrases that repeat, and the sentences that show them in use.

import { isStopword } from './lang.js';

const ABBREVIATIONS = /\b(f\.eks|bl\.a|dvs|osv|jf|nr|dr|mr|mrs|ms|prof|st|vs|etc|e\.g|i\.e|ca)\.$/i;

export function splitSentences(text) {
  const out = [];
  let buffer = '';

  // Split on terminators, then re-join anything that was actually an
  // abbreviation or a decimal number.
  for (const chunk of text.split(/(?<=[.!?…])\s+|\n+/)) {
    buffer = buffer ? `${buffer} ${chunk}` : chunk;
    const trimmed = buffer.trim();
    if (!trimmed) continue;
    if (ABBREVIATIONS.test(trimmed) || /\b\d+\.$/.test(trimmed)) continue;
    out.push(trimmed);
    buffer = '';
  }
  if (buffer.trim()) out.push(buffer.trim());

  return out
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter((s) => s.length > 1);
}

export function tokenize(text) {
  return (text.toLowerCase().match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu) || []);
}

function titleCaseRatio(word, occurrences) {
  return occurrences.filter((form) => /^\p{Lu}/u.test(form)).length / occurrences.length;
}

/**
 * Score every content word in the corpus. The score blends raw frequency with
 * spread (a word used across many sentences is a real theme, not a one-off),
 * word length, and a bonus for proper nouns — in film subtitles those are the
 * names you actually need to follow the plot.
 */
export function scoreTerms(sentences, lang) {
  const stats = new Map();

  sentences.forEach((sentence, index) => {
    const raw = sentence.match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu) || [];
    const seen = new Set();
    for (const form of raw) {
      const key = form.toLowerCase();
      if (key.length < 3) continue;
      if (isStopword(key, lang)) continue;

      let entry = stats.get(key);
      if (!entry) {
        entry = { term: key, count: 0, sentences: [], forms: [] };
        stats.set(key, entry);
      }
      entry.count += 1;
      entry.forms.push(form);
      if (!seen.has(key)) {
        seen.add(key);
        entry.sentences.push(index);
      }
    }
  });

  const total = Math.max(sentences.length, 1);
  const terms = [];

  for (const entry of stats.values()) {
    const spread = entry.sentences.length / total;
    const proper = titleCaseRatio(entry.term, entry.forms);

    // A word earns a card by repeating, by being a name, or by being long
    // enough to be a real content word. Without this, a short corpus turns
    // every stray function word the stopword list missed into a flashcard.
    if (entry.count < 2 && proper < 0.6 && entry.term.length < 7) continue;

    const score =
      Math.log2(1 + entry.count) * 2 +
      Math.min(entry.sentences.length, 12) * 0.6 +
      Math.min(entry.term.length, 14) * 0.18 +
      proper * 1.6 -
      spread * 3; // punish words that are everywhere and therefore say nothing

    terms.push({ ...entry, score, proper: proper > 0.6 });
  }

  return terms.sort((a, b) => b.score - a.score);
}

/**
 * Repeated multi-word chunks — "vibe check", "machine learning", "je ne sais".
 * Uses a light PMI: a bigram earns its place when it shows up far more often
 * than its two halves would predict on their own.
 */
export function findCollocations(sentences, lang, { minCount = 2, limit = 40 } = {}) {
  const unigrams = new Map();
  const bigrams = new Map();
  let totalTokens = 0;

  sentences.forEach((sentence, index) => {
    const tokens = tokenize(sentence);
    totalTokens += tokens.length;
    tokens.forEach((token, i) => {
      unigrams.set(token, (unigrams.get(token) || 0) + 1);
      const next = tokens[i + 1];
      if (!next) return;
      if (token.length < 3 || next.length < 3) return;
      if (isStopword(token, lang) && isStopword(next, lang)) return;
      const key = `${token} ${next}`;
      const entry = bigrams.get(key) || { phrase: key, count: 0, sentences: [] };
      entry.count += 1;
      if (!entry.sentences.includes(index)) entry.sentences.push(index);
      bigrams.set(key, entry);
    });
  });

  const results = [];
  for (const entry of bigrams.values()) {
    if (entry.count < minCount) continue;
    const [a, b] = entry.phrase.split(' ');
    const pa = (unigrams.get(a) || 1) / totalTokens;
    const pb = (unigrams.get(b) || 1) / totalTokens;
    const pab = entry.count / Math.max(totalTokens, 1);
    const pmi = Math.log2(pab / (pa * pb));
    if (pmi < 2) continue;
    results.push({ ...entry, score: pmi + Math.log2(entry.count) });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

// A good example sentence is short enough to hold in your head, long enough to
// carry context, and doesn't start mid-thought.
export function pickContext(term, sentences, indices) {
  const candidates = indices
    .map((i) => ({ index: i, text: sentences[i] }))
    .filter(({ text }) => text.length >= 18 && text.length <= 180);

  if (!candidates.length) {
    return indices.length ? { index: indices[0], text: sentences[indices[0]] } : null;
  }

  candidates.sort((a, b) => quality(b.text) - quality(a.text));
  return candidates[0];

  function quality(text) {
    const words = tokenize(text).length;
    let q = 10 - Math.abs(words - 11) * 0.5;
    if (/^\p{Lu}/u.test(text)) q += 2;
    if (/[.!?]$/.test(text)) q += 1.5;
    if (/\d/.test(text)) q -= 0.5;
    if (new RegExp(`\\b${escapeRegex(term)}`, 'i').test(text)) q += 1;
    return q;
  }
}

export function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Question-shaped lines in notes ("Hva er entropi?") make free flashcards.
export function extractQuestionPairs(lines) {
  const pairs = [];
  for (let i = 0; i < lines.length - 1; i += 1) {
    const q = lines[i].trim();
    const a = lines[i + 1].trim();
    if (/[?]$/.test(q) && a && !/[?]$/.test(a) && a.length < 240) {
      pairs.push({ front: q, back: a });
      i += 1;
    }
  }
  return pairs;
}

// Definition lines: "Entropi: et mål på uorden" / "Entropi – et mål på uorden".
export function extractDefinitions(lines) {
  const pairs = [];
  const re = /^([\p{Lu}\p{L}][\p{L}\p{M}\s'’-]{2,42})\s*(?::|—|–|\s-\s)\s*(.{8,240})$/u;
  for (const line of lines) {
    const m = line.trim().match(re);
    if (!m) continue;
    const front = m[1].trim();
    const back = m[2].trim();
    if (tokenize(front).length > 5) continue;
    pairs.push({ front, back });
  }
  return pairs;
}
