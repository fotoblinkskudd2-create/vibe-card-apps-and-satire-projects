/**
 * Agent 1 — Deep Research.
 *
 * 20 domener × 5 vinkler = 100 temaer. Hvert tema svarer på de seks spørsmålene
 * oppdraget krever: hvorfor viktig, hva skjer nå, største problem, største
 * mulighet, produktidé og idé til AI-agent.
 */

import { researchDomains, researchAngles } from '../data/research.js';
import { cycle, pick, intRange } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

const ANGLE_FRAMES = {
  now: (d, f) => `${f} er i ferd med å bli standard i ${d.name.toLowerCase()}`,
  gap: (d, f) => `Ingen eier ennå gapet mellom ${f.toLowerCase()} og faktisk drift`,
  contrarian: (d, f) => `${f} blir overvurdert — den virkelige flaskehalsen ligger et annet sted`,
  infra: (d, f) => `${f} mangler infrastrukturen som gjør det driftbart`,
  regulatory: (d, f) => `Regelverk vil avgjøre hvem som får levere ${f.toLowerCase()}`
};

const WHY = {
  now: 'Beslutninger tas nå, og de som venter arver andres valg.',
  gap: 'Gapet er der verdien ligger — ferdige løsninger konkurrerer allerede på pris.',
  contrarian: 'Hvis konsensus tar feil her, er inngangsbilletten fortsatt lav.',
  infra: 'Infrastruktur er kjedelig, holder lenge og blir sjelden byttet ut.',
  regulatory: 'Krav som kommer uansett gir forutsigbar etterspørsel.'
};

export default {
  id: 'deep-research',
  number: 1,
  name: 'Deep Research',
  kind: 'research',
  dependsOn: [],
  defaultTarget: 100,

  async run(ctx) {
    const target = ctx.targets.research ?? this.defaultTarget;
    const items = [];

    for (let i = 0; i < target; i++) {
      const domain = cycle(researchDomains, i % researchDomains.length);
      const angle = cycle(researchAngles, Math.floor(i / researchDomains.length));
      items.push(build(ctx, domain, angle, i));
    }

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: (seed, i) => mutate(ctx, seed, i),
      eliteFraction: ctx.eliteFraction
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
        domains: researchDomains.length,
        angles: researchAngles.length,
        refinement: result.history,
        converged: result.converged
      }
    };
  }
};

function build(ctx, domain, angle, i) {
  const rng = ctx.rng;
  const frontier = cycle(domain.frontiers, i + angle.id.length);
  const problem = cycle(domain.problems, i * 2 + 1);
  const opportunity = cycle(domain.opportunities, i * 3 + 2);
  const tech = pick(rng, domain.stack);
  const title = ANGLE_FRAMES[angle.id](domain, frontier);

  return {
    id: contentId('res', `${domain.id}-${angle.id}-${frontier}`),
    title,
    domain: domain.name,
    domainId: domain.id,
    angle: angle.label,
    angleId: angle.id,
    horizon: angle.horizon,
    frontier,
    whyImportant: `${WHY[angle.id]} ${domain.name} berører allerede budsjetter som er bevilget.`,
    whatsHappening: `${frontier} modnes raskt, mens ${tech} har blitt tilgjengelig utenfor de største aktørene.`,
    biggestProblem: capitalize(problem),
    biggestOpportunity: capitalize(opportunity),
    productIdea: `${capitalize(opportunity)} — levert som ferdig tjeneste mot ${domain.name.toLowerCase()}, med ${tech} som teknisk kjerne.`,
    agentIdea: `Agent som overvåker ${frontier.toLowerCase()}, varsler når ${problem} slår inn, og foreslår tiltak med begrunnelse.`,
    stack: domain.stack,
    generation: 0
  };
}

function mutate(ctx, seed, i) {
  const domain = researchDomains.find((d) => d.id === seed.domainId) ?? researchDomains[0];
  const angle = pick(ctx.rng, researchAngles);
  const frontier = pick(ctx.rng, domain.frontiers);
  const problem = pick(ctx.rng, domain.problems);
  const opportunity = pick(ctx.rng, domain.opportunities);
  const tech = pick(ctx.rng, domain.stack);
  const sharper = intRange(ctx.rng, 6, 18);

  return {
    ...seed,
    id: contentId('res', `${domain.id}-${angle.id}-${frontier}-g${(seed.generation ?? 0) + 1}`),
    title: ANGLE_FRAMES[angle.id](domain, frontier),
    angle: angle.label,
    angleId: angle.id,
    horizon: angle.horizon,
    frontier,
    biggestProblem: capitalize(problem),
    biggestOpportunity: capitalize(opportunity),
    // Etterfølgeren skal være mer konkret enn forelderen — det er hele poenget
    // med å iterere. Derfor tallfestet effekt og navngitt førstekunde.
    productIdea: `${capitalize(opportunity)} for ${domain.name.toLowerCase()}, bygget på ${tech}. Første versjon måler én ting: ${sharper} timer spart per måned per bruker.`,
    agentIdea: `Agent som leser ${tech}-data daglig, rangerer hvor ${problem} koster mest, og leverer tre tiltak med anslått effekt.`,
    generation: (seed.generation ?? 0) + 1,
    derivedFrom: seed.id
  };
}

function textFn(item) {
  return [
    item.title,
    item.whyImportant,
    item.whatsHappening,
    item.biggestProblem,
    item.biggestOpportunity,
    item.productIdea,
    item.agentIdea
  ].join(' ');
}

function hintsFn(item) {
  const angleRisk = { now: 0.3, gap: 0.4, contrarian: 0.65, infra: 0.35, regulatory: 0.5 };
  const angleCommercial = { now: 0.6, gap: 0.75, contrarian: 0.55, infra: 0.7, regulatory: 0.65 };
  return {
    originality: item.angleId === 'contrarian' ? 0.8 : 0.55,
    utility: 0.6,
    feasibility: item.angleId === 'infra' ? 0.5 : 0.65,
    commercial: angleCommercial[item.angleId] ?? 0.6,
    risk: angleRisk[item.angleId] ?? 0.4,
    effortHours: item.angleId === 'regulatory' ? 120 : 40
  };
}

function capitalize(s) {
  return String(s).charAt(0).toUpperCase() + String(s).slice(1);
}
