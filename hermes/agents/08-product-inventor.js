/**
 * Agent 8 — Product Inventor.
 *
 * 100 produktideer bygget på forskningsfunnene, rangert langs de seks aksene
 * oppdraget angir: patentmulighet, løser ekte problem, byggbarhet, pris,
 * skalerbarhet og globalt marked. Hver idé har en MVP-beskrivelse.
 */

import { productArchetypes, buyerSegments, pricingModels, productRankingAxes } from '../data/products.js';
import { pick, cycle, intRange } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

const SEGMENT_FOR_DOMAIN = {
  ai: ['developer', 'mid'], robotikk: ['industry', 'mid'], helse: ['clinic', 'public'],
  psykologi: ['clinic', 'prosumer'], klima: ['enterprise', 'public'], energi: ['industry', 'mid'],
  materialteknologi: ['industry', 'enterprise'], patenter: ['smb', 'prosumer'],
  fremtidstrender: ['enterprise', 'mid'], oppfinnelser: ['prosumer', 'smb'],
  automasjon: ['smb', 'mid'], programmering: ['developer', 'mid'],
  'open-source': ['developer', 'enterprise'], sikkerhet: ['smb', 'mid'],
  romfart: ['enterprise', 'public'], biologi: ['public', 'mid'],
  nevrovitenskap: ['clinic', 'public'], okonomi: ['mid', 'enterprise'],
  smabedrifter: ['smb', 'prosumer'], kunst: ['prosumer', 'smb']
};

export default {
  id: 'product-inventor',
  number: 8,
  name: 'Product Inventor',
  kind: 'product',
  dependsOn: ['deep-research'],
  defaultTarget: 100,

  async run(ctx) {
    const target = ctx.targets.products ?? this.defaultTarget;
    const research = ctx.inputs['deep-research']?.items ?? [];
    if (research.length === 0) throw new Error('Product Inventor mangler input fra Deep Research');

    const items = [];
    for (let i = 0; i < target; i++) {
      items.push(build(ctx, cycle(research, i), i));
    }

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: (seed, n) => mutate(ctx, seed, research, n),
      eliteFraction: ctx.eliteFraction
    });

    const ranked = result.items
      .slice()
      .sort((a, b) => b.rankScore - a.rankScore)
      .map((item, i) => ({ ...item, rank: i + 1 }));

    return {
      agent: this.id,
      number: this.number,
      name: this.name,
      kind: this.kind,
      items: ranked,
      top: result.top,
      meta: {
        target,
        produced: ranked.length,
        axes: productRankingAxes,
        refinement: result.history,
        converged: result.converged
      }
    };
  }
};

function build(ctx, idea, i) {
  const archetype = cycle(productArchetypes, i);
  const segmentIds = SEGMENT_FOR_DOMAIN[idea.domainId] ?? ['smb'];
  const segment = buyerSegments.find((s) => s.id === cycle(segmentIds, i)) ?? buyerSegments[0];
  const pricing = pricingFor(archetype, i);

  const axes = {
    patentability: archetype.patentSurface,
    realProblem: 0.55 + (idea.angleId === 'gap' ? 0.2 : 0) + (idea.angleId === 'regulatory' ? 0.1 : 0),
    buildability: archetype.buildability,
    price: priceSignal(segment, archetype),
    scalability: archetype.capex === 'lav' ? 0.85 : archetype.capex === 'middels' ? 0.6 : 0.35,
    globalMarket: segment.market === 'globalt' ? 0.9 : segment.market === 'anbud' ? 0.35 : 0.6
  };

  const rankScore = Math.round(
    productRankingAxes.reduce((sum, ax) => sum + clamp01(axes[ax.id]) * ax.weight, 0) * 1000
  ) / 10;

  const name = productName(idea, archetype, i);
  const weeks = archetype.capex === 'høy' ? intRange(ctx.rng, 20, 40) : intRange(ctx.rng, 3, 10);

  return {
    id: contentId('prod', `${idea.id}-${archetype.id}-${segment.id}`),
    name,
    archetype: archetype.name,
    archetypeId: archetype.id,
    domain: idea.domain,
    domainId: idea.domainId,
    basedOnResearch: idea.id,
    problem: idea.biggestProblem,
    solution: `${archetype.name} som ${lower(idea.biggestOpportunity)}.`,
    buyer: segment.name,
    buyerId: segment.id,
    salesCycle: segment.cycle,
    pricing: pricing.label,
    pricingModelId: pricing.model.id,
    axes: Object.fromEntries(Object.entries(axes).map(([k, v]) => [k, Math.round(clamp01(v) * 100)])),
    rankScore,
    mvp: `MVP (${weeks} uker): løs kun ${lower(idea.biggestProblem)} for én kundetype. Manuelt i kulissene der det går — automatiser først når samme steg er gjort ti ganger.`,
    validation: `Validering: ${segment.name.toLowerCase()} betaler forskudd for et pilotoppdrag før noe bygges ferdig.`,
    capex: archetype.capex,
    generation: 0
  };
}

/**
 * Navnet må være unikt. Domene + arketype alene kolliderer så snart to ideer
 * fra samme domene får samme formfaktor — og da ser topplista ut som om den
 * anbefaler det samme flere ganger.
 */
const NAME_STEM = ['Varde', 'Bre', 'Malm', 'Tind', 'Fjøl', 'Ferd', 'Grind', 'Slag', 'Kvist', 'Loft', 'Fyr', 'Nord'];
const NAME_TAIL = ['grunn', 'spor', 'flyt', 'sikt', 'verk', 'punkt', 'lag', 'nøkkel', 'linje', 'skjerm'];

function productName(idea, archetype, i) {
  const stem = cycle(NAME_STEM, i + idea.domainId.length);
  const tail = cycle(NAME_TAIL, Math.floor(i / NAME_STEM.length) + archetype.id.length);
  return `${stem}${tail} (${archetype.id}/${idea.domainId})`;
}

function pricingFor(archetype, i) {
  const preferred = {
    device: 'device', material: 'license', sensor: 'device', marketplace: 'usage',
    dataset: 'usage', api: 'usage', saas: 'seat', plugin: 'freemium', agent: 'outcome', process: 'tier'
  }[archetype.id];
  const model = pricingModels.find((p) => p.id === preferred) ?? cycle(pricingModels, i);
  const [low, high] = model.anchor;
  const label =
    model.id === 'outcome'
      ? `${low}–${high} % av dokumentert besparelse`
      : model.id === 'usage'
        ? `${low}–${high} kr per ${model.unit}`
        : `${Math.round(low)}–${Math.round(high)} kr per ${model.unit}`;
  return { model, label };
}

function priceSignal(segment, archetype) {
  const budget = { lav: 0.4, 'lav-middels': 0.55, middels: 0.7, høy: 0.9 }[segment.budget] ?? 0.5;
  const friction = archetype.capex === 'høy' ? -0.1 : 0.05;
  return clamp01(budget + friction);
}

function mutate(ctx, seed, research, n) {
  const idea = pick(ctx.rng, research);
  const child = build(ctx, idea, n + 31);
  return {
    ...child,
    id: contentId('prod', `${idea.id}-g${(seed.generation ?? 0) + 1}-${n}`),
    // Iterasjonen presser fram avgrensning: et produkt uten første kundetype er
    // en kategori, ikke et produkt.
    mvp: `${child.mvp} Første kundetype er navngitt før koding starter, ikke etter.`,
    generation: (seed.generation ?? 0) + 1,
    derivedFrom: seed.id
  };
}

function textFn(item) {
  return [item.name, item.archetype, item.problem, item.solution, item.buyer, item.mvp, item.validation, item.pricing].join(' ');
}

function hintsFn(item) {
  return {
    originality: item.axes.patentability / 100,
    utility: item.axes.realProblem / 100,
    feasibility: item.axes.buildability / 100,
    commercial: (item.axes.price + item.axes.globalMarket) / 200,
    risk: item.capex === 'høy' ? 0.65 : item.capex === 'middels' ? 0.4 : 0.25,
    effortHours: item.capex === 'høy' ? 1200 : item.capex === 'middels' ? 400 : 160
  };
}

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}
function capitalize(s) {
  return String(s).charAt(0).toUpperCase() + String(s).slice(1);
}
function lower(s) {
  return String(s).charAt(0).toLowerCase() + String(s).slice(1);
}
