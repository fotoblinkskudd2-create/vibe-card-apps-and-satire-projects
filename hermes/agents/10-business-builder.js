/**
 * Agent 10 — Business Builder.
 *
 * Bygger forretningsmodell, pris, nettside, pitch, markedsføring, kundereise og
 * salgsprosess for de sterkeste produktene og MVP-ene.
 */

import { gtmChannels, journeyStages, buyerSegments } from '../data/products.js';
import { pick, cycle, intRange } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

const SALES_STEPS = [
  'Kvalifisering: har de problemet, og koster det dem noe de kan tallfeste?',
  'Kartlegging: hvordan gjøres det i dag, og hvem gjør det?',
  'Pilot: avgrenset oppdrag med avtalt suksesskriterium og fast pris',
  'Måling: hva ble faktisk spart, dokumentert av kunden selv',
  'Utvidelse: samme løsning til nabolaget i organisasjonen',
  'Fornyelse: årsavtale når verdien er dokumentert to kvartaler på rad'
];

const MARKETING_MOVES = [
  'skriv om problemet, ikke om produktet — de som søker på problemet er de som betaler',
  'publiser referansemålingen med metode, inkludert der resultatet var svakt',
  'vis produktet gjøre én reell oppgave i sanntid, uklippet',
  'la de første kundene skrive sin egen beskrivelse, ikke en sitatvennlig setning',
  'møt fagmiljøet der det allerede snakkes fag, ikke i generelle kanaler'
];

export default {
  id: 'business-builder',
  number: 10,
  name: 'Business Builder',
  kind: 'business',
  dependsOn: ['product-inventor', 'patent-lab', 'vibe-builder'],
  defaultTarget: 20,

  async run(ctx) {
    const target = ctx.targets.businesses ?? this.defaultTarget;
    const products = ctx.inputs['product-inventor']?.items ?? [];
    const patents = ctx.inputs['patent-lab']?.items ?? [];
    const mvps = ctx.inputs['vibe-builder']?.items ?? [];
    if (products.length === 0) throw new Error('Business Builder mangler input fra Product Inventor');

    const patentByProduct = new Map(patents.map((p) => [p.forProduct, p]));
    const ranked = products.slice().sort((a, b) => b.rankScore - a.rankScore).slice(0, target);

    const items = ranked.map((product, i) =>
      build(ctx, product, patentByProduct.get(product.id), mvps.length ? cycle(mvps, i) : null, i)
    );

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: null, // vi bygger forretning for de utvalgte produktene, ikke nye
      dedupeEnabled: false, // én forretningsplan per produkt
      maxIterations: 3,
      eliteFraction: Math.max(ctx.eliteFraction ?? 0.1, 0.25)
    });

    return {
      agent: this.id,
      number: this.number,
      name: this.name,
      kind: this.kind,
      items: result.items,
      top: result.top,
      meta: {
        target,
        produced: result.items.length,
        sourceProducts: products.length,
        refinement: result.history,
        converged: result.converged
      }
    };
  }
};

function build(ctx, product, patent, mvp, i) {
  const segment = buyerSegments.find((s) => s.id === product.buyerId) ?? buyerSegments[0];
  const channels = gtmChannels.filter((c) => c.fits.includes(segment.id));
  const channel = channels.length ? cycle(channels, i) : cycle(gtmChannels, i);
  const secondChannel = channels.length > 1 ? cycle(channels, i + 1) : null;

  const targetCustomers = segment.id === 'enterprise' ? intRange(ctx.rng, 3, 8) : intRange(ctx.rng, 20, 120);

  return {
    id: contentId('biz', product.id),
    forProduct: product.id,
    productName: product.name,
    buyer: segment.name,
    businessModel: `${product.pricing}. Inntekten følger ${product.pricingModelId === 'outcome' ? 'dokumentert besparelse hos kunden' : 'bruk over tid, ikke engangssalg'}. Bruttomargin holdes over 70 % ved å automatisere leveransen etter tiende kunde.`,
    pricing: {
      headline: product.pricing,
      anchor: `Prisen forankres i hva alternativet koster i dag: ${lower(product.problem)} løses manuelt av ${segment.name.toLowerCase()}.`,
      freeTier: segment.id === 'prosumer' || segment.id === 'developer'
        ? 'Gratis for én bruker, betalt når det brukes i team'
        : 'Ingen gratisversjon — pilot til fast pris i stedet'
    },
    website: {
      hero: `${product.name} — ${lower(product.solution)}`,
      subhead: `For ${segment.name.toLowerCase()}. Første resultat samme dag.`,
      sections: ['Problemet, med tall', 'Hvordan det virker på 30 sekunder', 'Referansemåling med metode', 'Pris uten «kontakt oss»', 'Sikkerhet og databehandling'],
      cta: segment.cycle === 'minutter' ? 'Prøv nå' : 'Book pilot'
    },
    pitch: `${product.name} løser ${lower(product.problem)} for ${segment.name.toLowerCase()}. I dag gjøres det manuelt. Vi gjør det til ett steg, og kunden ser tidsbesparelsen i sitt eget dashbord. ${patent?.recommendation === 'søk' ? 'Kjerneteknikken er vurdert som søkbar.' : 'Forspranget ligger i utførelse og data, ikke i patent.'}`,
    marketing: {
      primaryChannel: channel.name,
      secondaryChannel: secondChannel?.name ?? 'ingen — én kanal gjort ordentlig slår tre halvveis',
      cac: channel.cac,
      moves: [pick(ctx.rng, MARKETING_MOVES), pick(ctx.rng, MARKETING_MOVES)].filter(unique)
    },
    customerJourney: journeyStages.map((stage, n) => ({
      step: n + 1,
      stage,
      owner: n < 3 ? 'markedsføring' : n < 5 ? 'salg og leveranse' : 'kundeansvarlig'
    })),
    salesProcess: SALES_STEPS,
    firstYearGoal: `${targetCustomers} betalende kunder, eller nok til å dekke drift — det som kommer først.`,
    linkedMvp: mvp?.id ?? null,
    patentPosture: patent ? `${patent.strategy} (${patent.recommendation})` : 'ikke vurdert',
    generation: 0
  };
}

function unique(value, index, arr) {
  return arr.indexOf(value) === index;
}

function textFn(item) {
  return [
    item.productName, item.businessModel, item.pricing.headline, item.pricing.anchor,
    item.website.hero, item.website.subhead, item.pitch,
    item.marketing.primaryChannel, ...item.marketing.moves, item.firstYearGoal
  ].join(' ');
}

function hintsFn(item) {
  return {
    originality: 0.45,
    utility: 0.7,
    feasibility: 0.65,
    commercial: 0.8,
    risk: item.marketing.cac === 'høy' ? 0.55 : 0.3,
    effortHours: 200
  };
}

function lower(s) {
  return String(s).charAt(0).toLowerCase() + String(s).slice(1);
}
