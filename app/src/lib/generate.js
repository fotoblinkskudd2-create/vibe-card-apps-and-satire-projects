// Turns mined material into a course: atoms of knowledge, grouped into
// lessons, each rendered as a mix of exercise types.

import {
  splitSentences, tokenize, scoreTerms, findCollocations, pickContext,
  extractQuestionPairs, extractDefinitions, escapeRegex,
} from './extract.js';
import { detectLanguage } from './lang.js';

let seq = 0;
const uid = (prefix) => `${prefix}_${(seq += 1).toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

export function shuffle(array, rng = Math.random) {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Build knowledge atoms from a parsed source.
 * An atom is the smallest thing worth remembering: a term with its meaning or
 * its context, a phrase, or an explicit front/back pair.
 */
export function buildAtoms(parsed, options = {}) {
  const text = parsed.text;
  const lang = options.lang || detectLanguage(text);
  const lineTexts = parsed.lines.map((l) => l.text);
  const sentences = parsed.format === 'srt' || parsed.format === 'vtt'
    ? lineTexts.flatMap((line) => splitSentences(line))
    : splitSentences(text);

  // Don't mine more cards than the corpus can support — a twenty-line clip
  // that yields sixty cards is mostly yielding noise.
  const max = options.max || Math.max(12, Math.min(120, Math.round(sentences.length * 1.5)));

  const atoms = [];
  const claimed = new Set();

  // 1. Explicit pairs beat anything we could infer.
  const explicit = [
    ...parsed.pairs,
    ...extractQuestionPairs(lineTexts),
    ...extractDefinitions(lineTexts),
  ];
  for (const pair of explicit) {
    const key = pair.front.toLowerCase();
    if (claimed.has(key)) continue;
    claimed.add(key);
    atoms.push({
      id: uid('a'),
      kind: 'pair',
      front: pair.front,
      back: pair.back,
      context: null,
      weight: 10,
    });
  }

  // 2. Repeated phrases — the idioms and compound terms.
  for (const colloc of findCollocations(sentences, lang, { limit: 24 })) {
    if (claimed.has(colloc.phrase)) continue;
    claimed.add(colloc.phrase);
    const context = pickContext(colloc.phrase, sentences, colloc.sentences);
    if (!context) continue;
    atoms.push({
      id: uid('a'),
      kind: 'phrase',
      front: colloc.phrase,
      back: null,
      context: context.text,
      weight: 6 + Math.min(colloc.score, 6),
    });
  }

  // 3. The load-bearing single words.
  const terms = scoreTerms(sentences, lang);
  for (const term of terms) {
    if (atoms.length >= max) break;
    if (claimed.has(term.term)) continue;
    if ([...claimed].some((c) => c.includes(term.term) && c.includes(' '))) continue;
    const context = pickContext(term.term, sentences, term.sentences);
    if (!context) continue;
    claimed.add(term.term);
    atoms.push({
      id: uid('a'),
      kind: 'term',
      front: term.forms[0] || term.term,
      back: null,
      context: context.text,
      weight: term.score,
      proper: term.proper,
    });
  }

  // 4. Fallback: a corpus with no repetition still deserves a course, so mine
  //    whole sentences as recall targets.
  if (atoms.length < 4) {
    for (const sentence of sentences.slice(0, 20)) {
      if (sentence.length < 20) continue;
      atoms.push({
        id: uid('a'),
        kind: 'sentence',
        front: sentence,
        back: null,
        context: sentence,
        weight: 1,
      });
    }
  }

  atoms.sort((a, b) => b.weight - a.weight);
  return { lang, sentences, atoms: atoms.slice(0, max) };
}

export function buildLessons(atoms, { size = 6 } = {}) {
  const lessons = [];
  for (let i = 0; i < atoms.length; i += size) {
    const slice = atoms.slice(i, i + size);
    if (!slice.length) continue;
    lessons.push({
      id: uid('l'),
      index: lessons.length,
      title: lessonTitle(slice, lessons.length),
      atomIds: slice.map((a) => a.id),
    });
  }
  return lessons;
}

function lessonTitle(atoms, index) {
  const lead = atoms.find((a) => a.kind !== 'sentence') || atoms[0];
  const label = (lead.front || '').split(/\s+/).slice(0, 3).join(' ');
  const pretty = label.charAt(0).toUpperCase() + label.slice(1);
  return `${index + 1}. ${pretty || 'Runde'}`;
}

// ---------------------------------------------------------------------------
// Exercise generation
// ---------------------------------------------------------------------------

function distractorsFor(atom, pool, count = 3) {
  const answer = (atom.back || atom.front).toLowerCase();
  const scored = pool
    .filter((other) => other.id !== atom.id)
    .map((other) => {
      const candidate = other.back || other.front;
      if (!candidate || candidate.toLowerCase() === answer) return null;
      // Prefer distractors of a similar shape — same kind, similar length.
      const lengthGap = Math.abs(candidate.length - (atom.back || atom.front).length);
      const score = (other.kind === atom.kind ? 3 : 0) - lengthGap * 0.08 + Math.random() * 2;
      return { text: candidate, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score);

  const unique = [];
  for (const item of scored) {
    if (unique.some((u) => u.toLowerCase() === item.text.toLowerCase())) continue;
    unique.push(item.text);
    if (unique.length === count) break;
  }
  return unique;
}

function clozeFrom(atom) {
  const context = atom.context;
  if (!context) return null;
  const target = atom.front;
  const re = new RegExp(`(^|[^\\p{L}])(${escapeRegex(target)})(?=[^\\p{L}]|$)`, 'iu');
  const match = context.match(re);
  if (!match) return null;
  const hit = match[2];
  const all = new RegExp(re.source, 'giu');
  return {
    // Global replace: a term appearing twice in its own example sentence would
    // otherwise leave the answer sitting right next to the blank.
    prompt: context.replace(all, (_, pre) => `${pre}____`).replace(/\s+/g, ' ').trim(),
    answer: hit,
  };
}

/**
 * Compose a session. Types are chosen per atom based on what the atom can
 * actually support, then interleaved so two of a kind never sit next to each
 * other — variety is what keeps a fast session from feeling like a spreadsheet.
 */
export function buildExercises(lessonAtoms, allAtoms, { modes = ALL_MODES, seed = Math.random } = {}) {
  const exercises = [];

  for (const atom of lessonAtoms) {
    const options = [];

    if (atom.back && modes.includes('choice')) {
      options.push(() => ({
        id: uid('x'), type: 'choice', atomId: atom.id,
        prompt: atom.front,
        answer: atom.back,
        choices: shuffle([atom.back, ...distractorsFor(atom, allAtoms)], seed),
        hint: atom.context,
      }));
    }

    if (atom.back && modes.includes('type')) {
      options.push(() => ({
        id: uid('x'), type: 'type', atomId: atom.id,
        prompt: atom.front, answer: atom.back, hint: atom.context,
      }));
    }

    const cloze = modes.includes('cloze') ? clozeFrom(atom) : null;
    if (cloze) {
      options.push(() => ({
        id: uid('x'), type: 'cloze', atomId: atom.id,
        prompt: cloze.prompt,
        answer: cloze.answer,
        choices: shuffle([cloze.answer, ...distractorsFor(
          { ...atom, back: null, front: cloze.answer }, allAtoms,
        )], seed),
        hint: atom.back,
      }));
    }

    const bankSource = atom.context || atom.front;
    if (modes.includes('bank') && tokenize(bankSource).length >= 4 && tokenize(bankSource).length <= 14) {
      options.push(() => ({
        id: uid('x'), type: 'bank', atomId: atom.id,
        // Without a translation to aim at, name the word the sentence must
        // contain — otherwise the task is "guess which sentence I meant".
        prompt: atom.back || `Bygg setningen med «${atom.front}»`,
        answer: bankSource,
        tokens: shuffle(bankSource.split(/\s+/), seed),
      }));
    }

    if (modes.includes('listen') && (atom.context || atom.front)) {
      options.push(() => ({
        id: uid('x'), type: 'listen', atomId: atom.id,
        prompt: 'Hva ble sagt?',
        speak: atom.context || atom.front,
        answer: atom.context || atom.front,
      }));
    }

    if (!options.length) {
      options.push(() => ({
        id: uid('x'), type: 'reveal', atomId: atom.id,
        prompt: atom.front, answer: atom.back || atom.context || atom.front,
      }));
    }

    exercises.push(options[Math.floor(seed() * options.length)]());
  }

  // Matching drills five atoms at once — cheap reps, high recall value.
  const matchable = lessonAtoms.filter((a) => a.back);
  if (modes.includes('match') && matchable.length >= 3) {
    const picks = shuffle(matchable, seed).slice(0, 5);
    exercises.push({
      id: uid('x'), type: 'match', atomId: picks[0].id,
      prompt: 'Koble sammen',
      pairs: picks.map((a) => ({ id: a.id, left: a.front, right: a.back })),
      answer: null,
    });
  }

  return interleave(exercises, seed);
}

export const ALL_MODES = ['choice', 'cloze', 'bank', 'listen', 'type', 'match'];

export const MODE_LABELS = {
  choice: 'Flervalg',
  cloze: 'Fyll inn',
  bank: 'Bygg setning',
  listen: 'Lytt',
  type: 'Skriv',
  match: 'Koble',
};

function interleave(exercises, rng) {
  const shuffled = shuffle(exercises, rng);
  const out = [];
  const held = [];

  for (const ex of shuffled) {
    if (out.length && out[out.length - 1].type === ex.type) held.push(ex);
    else out.push(ex);
  }
  for (const ex of held) {
    const idx = out.findIndex((_, i) => out[i]?.type !== ex.type && out[i + 1]?.type !== ex.type);
    if (idx === -1) out.push(ex);
    else out.splice(idx + 1, 0, ex);
  }
  return out;
}

// Forgiving comparison: casing, punctuation and double spaces never fail you.
export function normalise(value) {
  return (value || '')
    .toLowerCase()
    .normalize('NFC')
    .replace(/[.,!?;:"'’«»…()\[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isCorrect(input, answer) {
  const a = normalise(input);
  const b = normalise(answer);
  if (!a) return false;
  if (a === b) return true;
  // One typo in a long answer shouldn't cost a heart.
  if (b.length > 6 && levenshtein(a, b) <= Math.floor(b.length / 12) + 1) return true;
  return false;
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let last = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = prev[j];
      prev[j] = Math.min(
        prev[j] + 1,
        prev[j - 1] + 1,
        last + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      last = temp;
    }
  }
  return prev[b.length];
}
