/**
 * Scoringsmodellen bak Agent 12 (Quality Control).
 *
 * Prinsipp: agenten som lager et resultat får ikke sette sin egen karakter alene.
 * Hver agent leverer `hints` (hva den mener om gjennomførbarhet, risiko, innsats),
 * men originalitet og nytte utledes fra selve teksten — sjeldne, konkrete
 * formuleringer scorer høyere enn gjenbrukte, vage. Snittet av de to gir aksen.
 */

import { tokenize } from './dedupe.js';

export const AXES = [
  { id: 'originality', label: 'Originalitet', weight: 0.2, higherIsBetter: true },
  { id: 'utility', label: 'Nytte', weight: 0.25, higherIsBetter: true },
  { id: 'feasibility', label: 'Gjennomførbarhet', weight: 0.18, higherIsBetter: true },
  { id: 'commercial', label: 'Kommersiell verdi', weight: 0.2, higherIsBetter: true },
  { id: 'riskInverse', label: 'Risiko (høy score = lav risiko)', weight: 0.09, higherIsBetter: true },
  { id: 'speed', label: 'Tid (høy score = rask)', weight: 0.08, higherIsBetter: true }
];

const CONCRETENESS = /\b\d[\d.,]*\s*(?:%|kr|mnd|min|timer?|dager?|uker?|ms|GB|kW|MW)?\b|\b(?:API|SDK|CI|SLA|MVP|KPI|SaaS)\b/;

/** Dokumentfrekvens over hele dagens portefølje — grunnlaget for sjeldenhet. */
export function buildCorpusStats(texts) {
  const df = new Map();
  for (const text of texts) {
    for (const token of new Set(tokenize(text))) {
      df.set(token, (df.get(token) ?? 0) + 1);
    }
  }
  return { df, docs: Math.max(1, texts.length) };
}

/** Gjennomsnittlig invers dokumentfrekvens, normalisert til 0-1. */
function raritySignal(text, stats) {
  const tokens = tokenize(text);
  if (tokens.length === 0) return 0.3;
  let sum = 0;
  for (const token of tokens) {
    const freq = stats.df.get(token) ?? 1;
    sum += Math.log(stats.docs / freq) / Math.log(stats.docs + 1);
  }
  const avg = sum / tokens.length;
  return clamp01(avg * 1.15);
}

/** Konkret språk er mer nyttig enn abstrakt. Straffer også svært korte tekster. */
function specificitySignal(text) {
  const raw = String(text ?? '');
  const tokens = tokenize(raw);
  const lengthScore = clamp01(tokens.length / 45);
  const hasNumbers = CONCRETENESS.test(raw) ? 0.25 : 0;
  const vague = /\b(?:diverse|generelt|ulike|forskjellige|blant annet|osv)\b/i.test(raw) ? -0.15 : 0;
  const uniqueRatio = tokens.length ? new Set(tokens).size / tokens.length : 0;
  return clamp01(lengthScore * 0.5 + uniqueRatio * 0.4 + hasNumbers + vague);
}

/**
 * @param {object} params
 * @param {string} params.text  Tekstflaten som vurderes
 * @param {object} params.hints Agentens egne signaler, alle 0-1 der det gir mening
 * @param {object} params.stats Korpusstatistikk fra buildCorpusStats
 */
export function scoreItem({ text, hints = {}, stats }) {
  const rarity = raritySignal(text, stats);
  const specificity = specificitySignal(text);

  const axes = {
    originality: blend(rarity, hints.originality, 0.7),
    utility: blend(specificity, hints.utility, 0.4),
    feasibility: blend(specificity * 0.5 + 0.25, hints.feasibility, 0.2),
    commercial: blend(specificity * 0.4 + 0.3, hints.commercial, 0.25),
    riskInverse: 1 - clamp01(hints.risk ?? 0.4),
    speed: effortToSpeed(hints.effortHours)
  };

  const composite = AXES.reduce((sum, axis) => sum + axes[axis.id] * axis.weight, 0);

  return {
    axes: round100(axes),
    composite: Math.round(composite * 1000) / 10, // 0-100 med én desimal
    weakest: weakestAxes(axes),
    riskLevel: riskLabel(1 - axes.riskInverse),
    timeEstimate: formatEffort(hints.effortHours)
  };
}

/** Vekt mellom tekstsignal og agentens eget hint. `hintWeight` 0 = ren tekst. */
function blend(textSignal, hint, hintWeight) {
  if (hint === undefined || hint === null) return clamp01(textSignal);
  return clamp01(textSignal * (1 - hintWeight) + clamp01(hint) * hintWeight);
}

function effortToSpeed(hours) {
  if (hours === undefined || hours === null) return 0.5;
  // 2 timer → ~0.9, 40 timer → ~0.5, 400 timer → ~0.2
  return clamp01(1 - Math.log10(Math.max(1, hours)) / 3.2);
}

function weakestAxes(axes) {
  return Object.entries(axes)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([id]) => id);
}

function riskLabel(risk) {
  if (risk < 0.25) return 'lav';
  if (risk < 0.5) return 'moderat';
  if (risk < 0.75) return 'høy';
  return 'kritisk';
}

function formatEffort(hours) {
  if (hours === undefined || hours === null) return 'ukjent';
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  if (hours < 40) return `${Math.round(hours)} t`;
  return `${Math.round(hours / 37.5)} ukeverk`;
}

/** Forbedringsforslag knyttet til den svakeste aksen — ikke generisk ros. */
const IMPROVEMENTS = {
  originality: [
    'Formuleringen ligner for mye på resten av porteføljen — bytt ut det generiske premisset med en konkret, uvanlig vinkling',
    'Finn den antakelsen alle andre deler her, og snu den'
  ],
  utility: [
    'Uklart hvem som får det bedre og hvordan — navngi brukeren og hva de slipper å gjøre',
    'Legg til ett målbart utfall, ikke en egenskap'
  ],
  feasibility: [
    'Del opp i et første steg som kan gjøres på én dag, og la resten være avhengig av at det steget lykkes',
    'Identifiser den ene tekniske antakelsen som må testes først'
  ],
  commercial: [
    'Ingen tydelig betaler — knytt det til et budsjett noen allerede eier',
    'Prisen mangler forankring i hva alternativet koster i dag'
  ],
  riskInverse: [
    'Risikoen er ikke avgrenset — beskriv det verste realistiske utfallet og hva som demper det',
    'Avklar den regulatoriske forutsetningen før det brukes mer tid'
  ],
  speed: [
    'Omfanget er for stort for én arbeidsøkt — kutt til det minste som gir signal',
    'Kutt alt som ikke bidrar til første målbare resultat'
  ]
};

export function improvementFor(weakest, seedIndex = 0) {
  return weakest.map((axis, i) => {
    const options = IMPROVEMENTS[axis] ?? ['Gjør det mer konkret'];
    return options[(seedIndex + i) % options.length];
  });
}

export function clamp01(v) {
  if (Number.isNaN(v) || v === undefined || v === null) return 0;
  return Math.min(1, Math.max(0, v));
}

function round100(axes) {
  const out = {};
  for (const [k, v] of Object.entries(axes)) out[k] = Math.round(v * 1000) / 10;
  return out;
}

/** Sorter synkende på composite, stabilt på id. */
export function byScore(a, b) {
  const d = (b.score?.composite ?? 0) - (a.score?.composite ?? 0);
  if (d !== 0) return d;
  return String(a.id).localeCompare(String(b.id));
}

/** Beholder de beste `fraction` (0.1 = topp 10 %), alltid minst `min`. */
export function elite(items, fraction = 0.1, min = 3) {
  const sorted = items.slice().sort(byScore);
  const n = Math.max(min, Math.ceil(sorted.length * fraction));
  return sorted.slice(0, Math.min(n, sorted.length));
}

export function meanScore(items) {
  if (items.length === 0) return 0;
  const sum = items.reduce((acc, item) => acc + (item.score?.composite ?? 0), 0);
  return Math.round((sum / items.length) * 10) / 10;
}
