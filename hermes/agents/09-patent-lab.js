/**
 * Agent 9 — Patent Lab.
 *
 * Analyserer hvert produkt: nyhetsgrad, eksisterende løsninger, mulige
 * forbedringer, patentstrategi og risiko.
 *
 * Viktig forbehold, som også står i rapporten: dette er en systematisk
 * førstevurdering, ikke et nyhetssøk. Et reelt nyhetssøk krever søk i
 * patentdatabaser og en fullmektig. Agenten er ærlig på det framfor å
 * antyde juridisk sikkerhet den ikke har.
 */

import { patentStrategies, patentRisks } from '../data/products.js';
import { pick, cycle, intRange } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

const PRIOR_ART_SHAPES = {
  saas: 'flere etablerte SaaS-aktører løser nabooppgaven; forskjellen ligger i arbeidsflyten, ikke i teknikken',
  api: 'tilsvarende API-er finnes, men uten den domenespesifikke forbehandlingen',
  agent: 'agentrammeverk er offentlig kjent teknikk; kun en konkret teknisk effekt kan bære et krav',
  device: 'lignende enheter finnes i tilgrensende bransjer, ofte med annen sensorplassering',
  sensor: 'sensorprinsippet er kjent; kombinasjonen og kalibreringen kan være ny',
  marketplace: 'markedsplassmekanikk er velkjent og i praksis ikke patenterbar i Europa',
  plugin: 'utvidelsen arver plattformens kjente teknikk; nyhetsgrad er lav',
  process: 'prosessen kan være ny som helhet selv om hvert steg er kjent',
  material: 'formuleringer i dette området er tett patentert; frihet til å operere må sjekkes først',
  dataset: 'datasett vernes av databasevern og avtale, sjelden av patent'
};

const NOVELTY_NOTES = [
  'Nyheten ligger i kombinasjonen, ikke i noen enkeltkomponent',
  'Den tekniske effekten må formuleres eksplisitt, ellers faller søknaden på art. 52',
  'Forbedringen er målbar, og det er den målbare effekten kravet bør knytte seg til',
  'Uten en overraskende virkning vil dette bli vurdert som nærliggende for fagpersonen',
  'Nyhetsgraden avhenger av om forbehandlingssteget er beskrevet noe sted fra før'
];

const IMPROVEMENTS = [
  'flytt beregningen til enheten slik at det oppstår en konkret teknisk effekt å knytte kravet til',
  'legg inn et målesteg som gjør virkningen etterprøvbar og dermed lettere å forsvare',
  'beskriv minst tre utførelsesformer, ellers blir vernet smalere enn nødvendig',
  'skill mellom kjernemekanismen og grensesnittet — bare det første er verdt å søke på',
  'dokumenter utviklingsloggen med dato, den er verdt mye ved en eventuell tvist'
];

export default {
  id: 'patent-lab',
  number: 9,
  name: 'Patent Lab',
  kind: 'patent',
  dependsOn: ['product-inventor'],
  defaultTarget: 0, // følger antallet produkter

  async run(ctx) {
    const products = ctx.inputs['product-inventor']?.items ?? [];
    if (products.length === 0) throw new Error('Patent Lab mangler input fra Product Inventor');

    const items = products.map((product, i) => build(ctx, product, i));

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: null, // analysen følger produktene 1:1 — ingen nye elementer
      dedupeEnabled: false, // én analyse per produkt; likhet i språk er ikke duplikat
      maxIterations: 2,
      eliteFraction: ctx.eliteFraction
    });

    const worthPursuing = result.items.filter((i) => i.recommendation === 'søk' || i.recommendation === 'prioritetssøknad');

    return {
      agent: this.id,
      number: this.number,
      name: this.name,
      kind: this.kind,
      items: result.items,
      top: result.top,
      meta: {
        produced: result.items.length,
        worthPursuing: worthPursuing.length,
        disclaimer:
          'Systematisk førstevurdering, ikke et nyhetssøk. Reell patenterbarhet krever søk i patentdatabaser og vurdering av patentfullmektig.',
        strategies: patentStrategies.map((s) => s.name),
        refinement: result.history
      }
    };
  }
};

function build(ctx, product, i) {
  const novelty = noveltyScore(product);
  const strategy = strategyFor(product, novelty);
  const risks = [cycle(patentRisks, i), cycle(patentRisks, i * 3 + 1)];

  return {
    id: contentId('pat', product.id),
    forProduct: product.id,
    productName: product.name,
    archetypeId: product.archetypeId,
    noveltyScore: Math.round(novelty * 100),
    noveltyAssessment: `${pick(ctx.rng, NOVELTY_NOTES)}. ${noveltyVerdict(novelty)}`,
    priorArt: PRIOR_ART_SHAPES[product.archetypeId] ?? 'kjent teknikk må kartlegges før noe kan sies om nyhetsgrad',
    priorArtSearch: [
      `Espacenet: klassifiser mot CPC-området for ${product.domain.toLowerCase()}`,
      `Google Patents: søk på effekten, ikke på løsningen`,
      `Ikke-patentlitteratur: konferanseartikler er den vanligste nyhetsskadelige kilden`
    ],
    improvements: [pick(ctx.rng, IMPROVEMENTS), pick(ctx.rng, IMPROVEMENTS)].filter(unique),
    strategy: strategy.name,
    strategyId: strategy.id,
    strategyRationale: `${strategy.fits}. ${strategy.note}`,
    estimatedCost: costEstimate(ctx, strategy),
    risks,
    recommendation: recommend(novelty, strategy),
    generation: 0
  };
}

function noveltyScore(product) {
  const base = (product.axes?.patentability ?? 30) / 100;
  const boost = product.capex === 'høy' ? 0.15 : 0; // fysiske produkter har større teknisk flate
  const penalty = ['marketplace', 'plugin', 'dataset'].includes(product.archetypeId) ? 0.15 : 0;
  return Math.min(1, Math.max(0.05, base + boost - penalty));
}

function noveltyVerdict(novelty) {
  if (novelty >= 0.7) return 'Vurderes som reelt søkbar hvis den tekniske effekten kan dokumenteres.';
  if (novelty >= 0.45) return 'Grensetilfelle — avhenger helt av hvordan kravet formuleres.';
  return 'Lav nyhetsgrad. Bruk ressursene på utførelse og distribusjon i stedet.';
}

function strategyFor(product, novelty) {
  if (novelty < 0.3) return patentStrategies.find((s) => s.id === 'no-patent');
  if (['dataset', 'marketplace'].includes(product.archetypeId)) {
    return patentStrategies.find((s) => s.id === 'trade-secret');
  }
  if (novelty >= 0.75 && product.capex === 'høy') {
    return patentStrategies.find((s) => s.id === 'core-plus-picket');
  }
  if (novelty >= 0.55) return patentStrategies.find((s) => s.id === 'provisional-first');
  return patentStrategies.find((s) => s.id === 'defensive-publication');
}

function costEstimate(ctx, strategy) {
  const bands = {
    'provisional-first': [15000, 45000],
    'core-plus-picket': [250000, 900000],
    'defensive-publication': [0, 8000],
    'trade-secret': [0, 15000],
    'no-patent': [0, 0]
  };
  const [low, high] = bands[strategy.id] ?? [0, 0];
  if (high === 0) return 'ingen direkte kostnad';
  return `${low.toLocaleString('nb-NO')}–${high.toLocaleString('nb-NO')} kr første ${intRange(ctx.rng, 12, 24)} måneder`;
}

function recommend(novelty, strategy) {
  if (strategy.id === 'no-patent') return 'ikke søk';
  if (strategy.id === 'trade-secret') return 'hold hemmelig';
  if (strategy.id === 'defensive-publication') return 'publiser defensivt';
  if (novelty >= 0.75) return 'søk';
  return 'prioritetssøknad';
}

function unique(value, index, arr) {
  return arr.indexOf(value) === index;
}

function textFn(item) {
  return [item.productName, item.noveltyAssessment, item.priorArt, item.strategy, item.strategyRationale, ...item.improvements, ...item.risks].join(' ');
}

function hintsFn(item) {
  return {
    originality: item.noveltyScore / 100,
    utility: 0.6,
    feasibility: item.strategyId === 'core-plus-picket' ? 0.35 : 0.7,
    commercial: item.noveltyScore / 100 * 0.8,
    risk: item.strategyId === 'core-plus-picket' ? 0.7 : 0.35,
    effortHours: item.strategyId === 'no-patent' ? 1 : 24
  };
}
