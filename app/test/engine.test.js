import test from 'node:test';
import assert from 'node:assert/strict';

import { parseSource, detectFormat } from '../src/lib/parse.js';
import { splitSentences, scoreTerms, findCollocations, extractDefinitions } from '../src/lib/extract.js';
import { buildAtoms, buildLessons, buildExercises, isCorrect, normalise } from '../src/lib/generate.js';
import { newCard, review, gradeFrom, deckSummary } from '../src/lib/srs.js';
import { detectLanguage } from '../src/lib/lang.js';
import { SAMPLES } from '../src/lib/samples.js';

const SRT = `1
00:00:01,000 --> 00:00:03,500
<i>Nattbussen kjører</i>
gjennom sektoren.

2
00:00:03,700 --> 00:00:06,000
- Du er sen.
- [dør] Bussen var sen.
`;

test('detects subtitle formats', () => {
  assert.equal(detectFormat(SRT), 'srt');
  assert.equal(detectFormat('WEBVTT\n\n00:01.000 --> 00:03.000\nHei'), 'vtt');
  assert.equal(detectFormat('el vuelo = flyvningen\nla salida = avgangen\nel retraso = forsinkelsen\nla aduana = tollen'), 'glossary');
  assert.equal(detectFormat('Bare en helt vanlig tekst uten noe spesielt.'), 'plain');
});

test('strips subtitle noise and stitches split sentences', () => {
  const parsed = parseSource(SRT);
  const joined = parsed.lines.map((l) => l.text).join(' | ');
  assert.ok(!joined.includes('<i>'), 'html tags removed');
  assert.ok(!joined.includes('[dør]'), 'sound cues removed');
  assert.ok(!joined.includes('-'), 'dialogue dashes removed');
  assert.equal(parsed.lines[0].text, 'Nattbussen kjører gjennom sektoren.');
  assert.equal(parsed.lines[0].start, 1);
});

test('parses two-column glossaries into pairs', () => {
  const parsed = parseSource('el vuelo = flyvningen\nla salida = avgangen\nla aduana = tollen\nel retraso = forsinkelsen');
  assert.equal(parsed.format, 'glossary');
  assert.equal(parsed.pairs.length, 4);
  assert.deepEqual(parsed.pairs[0], { front: 'el vuelo', back: 'flyvningen' });
});

test('sentence splitting survives abbreviations', () => {
  const sentences = splitSentences('Vi bruker køer, f.eks. når trafikken topper seg. Det virker bra. Slutt.');
  assert.equal(sentences.length, 3);
  assert.ok(sentences[0].includes('f.eks.'), 'abbreviation kept in one sentence');
});

test('term scoring ranks content words above filler', () => {
  const sentences = splitSentences(
    'Idempotens gjør retry trygt. En idempotent operasjon kan kjøres mange ganger. '
    + 'Retry uten idempotens er farlig. Vi bruker idempotens overalt.',
  );
  const terms = scoreTerms(sentences, 'no');
  assert.equal(terms[0].term, 'idempotens');
  assert.ok(!terms.some((t) => t.term === 'kan'), 'stopwords excluded');
});

test('collocations find repeated multi-word phrases', () => {
  const sentences = [
    'Nattbussen kjører gjennom sektoren hver natt.',
    'Hver natt kjører nattbussen den samme ruten.',
    'Ingen vet hvor nattbussen kommer fra hver natt.',
  ];
  const found = findCollocations(sentences, 'no', { minCount: 2 });
  assert.ok(found.some((c) => c.phrase === 'hver natt'), 'picked up "hver natt"');
});

test('definition lines become front/back pairs', () => {
  const pairs = extractDefinitions([
    'Sharding: å dele datasettet horisontalt slik at hver node eier en del.',
    'Dette er bare en vanlig setning uten kolon.',
  ]);
  assert.equal(pairs.length, 1);
  assert.equal(pairs[0].front, 'Sharding');
});

test('builds a course with lessons from every sample', () => {
  for (const sample of SAMPLES) {
    const parsed = parseSource(sample.text, sample.format);
    const { atoms, lang } = buildAtoms(parsed);
    assert.ok(atoms.length >= 5, `${sample.id}: got ${atoms.length} atoms`);
    assert.ok(atoms.every((a) => a.front), `${sample.id}: every atom has a front`);

    const lessons = buildLessons(atoms, { size: 6 });
    assert.ok(lessons.length >= 1);
    assert.equal(
      lessons.reduce((n, l) => n + l.atomIds.length, 0),
      atoms.length,
      `${sample.id}: every atom lands in exactly one lesson`,
    );
    assert.ok(typeof lang === 'string' && lang.length === 2);
  }
});

test('a short corpus does not turn every function word into a card', () => {
  const parsed = parseSource(SAMPLES.find((s) => s.id === 'film').text, 'srt');
  const { atoms, sentences } = buildAtoms(parsed);

  assert.ok(atoms.length <= sentences.length * 1.5, 'card count stays proportional to the corpus');
  const fronts = atoms.map((a) => a.front.toLowerCase());
  for (const noise of ['hvis', 'hvem', 'når', 'tolv', 'hele', 'aldri', 'igjen', 'bort']) {
    assert.ok(!fronts.includes(noise), `"${noise}" should not become a card`);
  }
  assert.ok(fronts.includes('nattbussen'), 'the words the scene is actually about survive');
});

test('exercises are well formed and answerable', () => {
  const parsed = parseSource(SAMPLES.find((s) => s.id === 'glossary').text, 'glossary');
  const { atoms } = buildAtoms(parsed);
  const exercises = buildExercises(atoms.slice(0, 6), atoms);

  assert.ok(exercises.length >= 6);
  for (const ex of exercises) {
    assert.ok(ex.type && ex.atomId, 'has a type and links back to an atom');
    if (ex.choices) {
      assert.equal(new Set(ex.choices.map(normalise)).size, ex.choices.length, 'no duplicate choices');
      assert.ok(ex.choices.some((c) => normalise(c) === normalise(ex.answer)), 'answer is among the choices');
    }
    if (ex.type === 'bank') {
      assert.deepEqual([...ex.tokens].sort(), ex.answer.split(/\s+/).sort(), 'token bank rebuilds the answer');
    }
  }
});

test('cloze prompts actually hide the answer', () => {
  const parsed = parseSource(SAMPLES.find((s) => s.id === 'notes').text, 'plain');
  const { atoms } = buildAtoms(parsed);
  const exercises = buildExercises(atoms, atoms, { modes: ['cloze'] });
  const clozes = exercises.filter((e) => e.type === 'cloze');
  assert.ok(clozes.length > 0, 'produced at least one cloze');
  for (const ex of clozes) {
    assert.ok(ex.prompt.includes('____'), 'prompt has a blank');
    assert.ok(!new RegExp(`\\b${ex.answer}\\b`, 'i').test(ex.prompt), 'answer is not still visible');
  }
});

test('answer checking forgives case, punctuation and one typo', () => {
  assert.ok(isCorrect('Flyvningen', 'flyvningen'));
  assert.ok(isCorrect('flyvningen!', 'flyvningen'));
  assert.ok(isCorrect('ombordstigningskort', 'ombordstigningskortet'));
  assert.ok(!isCorrect('avgangen', 'ankomsten'));
  assert.ok(!isCorrect('', 'noe'));
});

test('language detection separates Norwegian from Spanish', () => {
  assert.equal(detectLanguage('Jeg tar bussen hjem fordi det er sent og jeg er trøtt av å vente på deg her.'), 'no');
  assert.equal(detectLanguage('El vuelo de la mañana no puede salir porque hay mucha niebla en el aeropuerto.'), 'es');
});

test('SRS schedules failures back sooner than successes', () => {
  const card = newCard('a1');
  const good = review(card, gradeFrom(true, 1200));
  const bad = review(card, gradeFrom(false, 900));

  assert.ok(good.due > Date.now() + 12 * 3600 * 1000, 'a correct answer moves the card out at least a day');
  assert.ok(bad.due < Date.now() + 10 * 60 * 1000, 'a miss returns within minutes');
  assert.ok(good.strength > bad.strength);
  assert.equal(bad.lapses, 1);
});

test('repeated success grows the interval and the deck summary', () => {
  let card = newCard('a1');
  for (let i = 0; i < 4; i += 1) card = review(card, 5, Date.now());
  assert.ok(card.interval >= 7, `interval grew to ${card.interval} days`);
  assert.equal(card.strength, 1);

  const summary = deckSummary({ a1: card, a2: newCard('a2') });
  assert.equal(summary.total, 2);
  assert.equal(summary.learned, 1);
  assert.equal(summary.due, 1);
});
