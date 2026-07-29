/**
 * Agent 3 — Vibe Coding Builder.
 *
 * Tar de beste funnene fra Deep Research og GitHub Hunter og gjør dem om til
 * 20 konkrete MVP-forslag med full teknisk plan, roadmap og forretningsmodell.
 */

import { pick, intRange, cycle } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';
import { pricingModels } from '../data/products.js';

const STACKS = [
  {
    id: 'node-react',
    frontend: 'React + Vite + TanStack Query, Tailwind for stil',
    backend: 'Node 22 med Fastify, Zod for validering av inn- og utdata',
    database: 'Postgres med pgvector for likhetssøk, Drizzle som migrasjonslag',
    api: 'REST med OpenAPI-spesifikasjon generert fra Zod-skjemaene',
    fit: ['Agents', 'RAG', 'Automation', 'MCP', 'React']
  },
  {
    id: 'python-fastapi',
    frontend: 'Enkelt SvelteKit-grensesnitt, server-rendret der det går',
    backend: 'FastAPI med Pydantic-modeller og bakgrunnskø i Celery',
    database: 'Postgres for tilstand, S3-kompatibel lagring for filer',
    api: 'REST med automatisk OpenAPI, webhooks for lange jobber',
    fit: ['OCR', 'Voice', 'Speech', 'Computer Vision', 'LLM', 'Python']
  },
  {
    id: 'rust-edge',
    frontend: 'Tauri-app for skrivebord, ingen data forlater maskinen',
    backend: 'Rust med axum, arbeid kjøres i egen trådpool',
    database: 'SQLite lokalt, valgfri synk til Postgres',
    api: 'gRPC internt, tynn REST-flate utad',
    fit: ['Rust', 'Search', 'Vision', 'Swift']
  }
];

const DEPLOY = [
  'Docker Compose lokalt, én container per tjeneste, samme image i produksjon',
  'Fly.io med to regioner og helsesjekk på /health, database som administrert Postgres',
  'Hetzner-VM med Caddy foran, automatisk sertifikat, deploy via GitHub Actions',
  'Kubernetes først når det finnes mer enn tre tjenester — ikke før'
];

const ROADMAP_PHASES = [
  { week: '1', label: 'Ende-til-ende med én bruker, ingen innlogging, data i én tabell' },
  { week: '2-3', label: 'Innlogging, flere brukere, målepunkter på faktisk bruk' },
  { week: '4-6', label: 'Første betalende kunde, fakturering, feilhåndtering som forklarer seg' },
  { week: '7-12', label: 'Import fra kundens eksisterende system, SLA og driftsrutiner' }
];

export default {
  id: 'vibe-builder',
  number: 3,
  name: 'Vibe Coding Builder',
  kind: 'mvp',
  dependsOn: ['deep-research', 'github-hunter'],
  defaultTarget: 20,

  async run(ctx) {
    const target = ctx.targets.mvps ?? this.defaultTarget;
    const repos = ctx.inputs['github-hunter']?.items ?? [];

    // Ikke bare elitesjiktet: topp 10 % av forskningen er ti ideer, og tjue
    // MVP-er bygget på ti ideer blir tjue varianter av ti ting. Vi tar de
    // sterkeste 40 % og får faktisk tjue forskjellige produkter.
    const allResearch = ctx.inputs['deep-research']?.items ?? [];
    const research = allResearch
      .slice()
      .sort((a, b) => (b.score?.composite ?? 0) - (a.score?.composite ?? 0))
      .slice(0, Math.max(target * 2, Math.ceil(allResearch.length * 0.4)));

    if (research.length === 0 || repos.length === 0) {
      throw new Error('Vibe Builder mangler input fra Deep Research eller GitHub Hunter');
    }

    const items = [];
    for (let i = 0; i < target; i++) {
      const idea = cycle(research, i);
      const repo = pickRepoFor(ctx, repos, idea, i);
      items.push(build(ctx, idea, repo, i));
    }

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: (seed, i) => mutate(ctx, seed, research, repos, i),
      cullFraction: 0.3,
      eliteFraction: Math.max(ctx.eliteFraction ?? 0.1, 0.25) // 20 elementer → topp 5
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
        sourceResearch: research.length,
        sourceRepos: repos.length,
        refinement: result.history,
        converged: result.converged
      }
    };
  }
};

/** Velg repo som passer domenet, ikke bare det første i lista. */
function pickRepoFor(ctx, repos, idea, i) {
  const wanted = DOMAIN_TO_CATEGORY[idea.domainId] ?? [];
  const matches = repos.filter((r) => wanted.includes(r.category));
  const pool = matches.length > 0 ? matches : repos;
  return cycle(pool, i);
}

const DOMAIN_TO_CATEGORY = {
  ai: ['LLM', 'Agents', 'RAG'],
  robotikk: ['Computer Vision', 'Automation'],
  helse: ['OCR', 'Voice', 'RAG'],
  psykologi: ['RAG', 'Agents'],
  klima: ['Computer Vision', 'Search'],
  energi: ['Automation', 'Search'],
  materialteknologi: ['Python', 'Search'],
  patenter: ['Search', 'RAG', 'OCR'],
  fremtidstrender: ['Search', 'RAG'],
  oppfinnelser: ['Python', 'Rust'],
  automasjon: ['Automation', 'Agents', 'MCP'],
  programmering: ['Agents', 'Python', 'Rust'],
  'open-source': ['MCP', 'Automation'],
  sikkerhet: ['Search', 'Automation'],
  romfart: ['Computer Vision', 'Python'],
  biologi: ['Python', 'Search'],
  nevrovitenskap: ['Python', 'Speech'],
  okonomi: ['Search', 'Python'],
  smabedrifter: ['Automation', 'OCR', 'React'],
  kunst: ['Vision', 'React']
};

function build(ctx, idea, repo, i) {
  const stack = stackFor(ctx, repo);
  const pricing = cycle(pricingModels, i);
  const [low, high] = pricing.anchor;
  const price = pricing.id === 'usage' || pricing.id === 'outcome'
    ? `${low}–${high} per ${pricing.unit}`
    : `${Math.round(low)}–${Math.round(high)} kr per ${pricing.unit} per måned`;

  const name = productName(idea, i);

  return {
    id: contentId('mvp', `${idea.id}-${repo.slug}`),
    name,
    basedOnResearch: idea.id,
    basedOnRepo: repo.slug,
    domain: idea.domain,
    problem: idea.biggestProblem,
    promise: `${name} fjerner ${lower(idea.biggestProblem)} for ${audienceFor(idea.domainId)}.`,
    mvp: `Minste versjon: ${repo.slug} kjører mot kundens egne data, resultatet vises i én liste med begrunnelse per rad. Ingen innlogging første uke.`,
    frontend: stack.frontend,
    backend: stack.backend,
    database: stack.database,
    api: stack.api,
    docker: `Multi-stage Dockerfile (bygg → slank runtime), docker-compose med app, database og kø. Samme image i test og produksjon.`,
    deployment: pick(ctx.rng, DEPLOY),
    roadmap: ROADMAP_PHASES.map((p) => ({ week: p.week, milestone: p.label })),
    pricing: price,
    pricingModel: pricing.name,
    saasModel: `Selvbetjent registrering, gratis prøve på ${intRange(ctx.rng, 7, 21)} dager uten kort. Verdien må være synlig før betaling kreves.`,
    subscription: `Tre nivåer: solo, team (${intRange(ctx.rng, 3, 10)} brukere), og virksomhet med SSO og databehandleravtale.`,
    pitch: `${name}: ${lower(idea.biggestOpportunity)}. I dag løses det manuelt av ${audienceFor(idea.domainId)}; vi gjør det til ett steg som tar minutter.`,
    stackId: stack.id,
    generation: 0
  };
}

function mutate(ctx, seed, research, repos, i) {
  const idea = pick(ctx.rng, research);
  const repo = pickRepoFor(ctx, repos, idea, i);
  const child = build(ctx, idea, repo, i + 7);
  return {
    ...child,
    id: contentId('mvp', `${idea.id}-${repo.slug}-g${(seed.generation ?? 0) + 1}`),
    // Iterasjonen strammer inn: en MVP uten avgrensning er ikke en MVP.
    mvp: `${child.mvp} Avgrensning: kun ${intRange(ctx.rng, 1, 3)} filtyper og ett språk i første versjon.`,
    generation: (seed.generation ?? 0) + 1,
    derivedFrom: seed.id
  };
}

function stackFor(ctx, repo) {
  const match = STACKS.find((s) => s.fit.includes(repo.category));
  return match ?? pick(ctx.rng, STACKS);
}

const AUDIENCE = {
  ai: 'utviklingsteam som allerede kjører modeller i produksjon',
  robotikk: 'integratorer som setter opp anlegg',
  helse: 'klinikere som dokumenterer mellom konsultasjoner',
  psykologi: 'behandlere med for mange journalnotater',
  klima: 'bærekraftsansvarlige som må rapportere tall de ikke eier',
  energi: 'driftsansvarlige med timesprisdata og ingen tid',
  materialteknologi: 'utviklingsingeniører mellom lab og produksjon',
  patenter: 'gründere som ikke har råd til et fullt nyhetssøk',
  fremtidstrender: 'ledergrupper som må velge før dataene finnes',
  oppfinnelser: 'maskinvaregründere uten sertifiseringserfaring',
  automasjon: 'økonomiavdelinger som punsjer bilag manuelt',
  programmering: 'team som drukner i kodegjennomgang',
  'open-source': 'vedlikeholdere med for mange varsler',
  sikkerhet: 'småbedrifter uten egen sikkerhetsfunksjon',
  romfart: 'analytikere som venter på forbehandlede data',
  biologi: 'forskningsgrupper uten egen bioinformatiker',
  nevrovitenskap: 'studieledere med data fra flere labber',
  okonomi: 'analytikere som venter på offisiell statistikk',
  smabedrifter: 'daglig leder som gjør administrasjon på kveldstid',
  kunst: 'små studioer uten produksjonsapparat'
};

function audienceFor(domainId) {
  return AUDIENCE[domainId] ?? 'fagfolk som gjør dette manuelt i dag';
}

const PREFIX = ['Nord', 'Kvist', 'Ferd', 'Loft', 'Bre', 'Varde', 'Slag', 'Fyr', 'Malm', 'Tind'];
const SUFFIX = ['spor', 'linje', 'grunn', 'verk', 'flyt', 'sikt', 'nøkkel', 'punkt', 'lag', 'skjerm'];

function productName(idea, i) {
  const a = cycle(PREFIX, i + idea.domainId.length);
  const b = cycle(SUFFIX, i * 3 + idea.title.length);
  return `${a}${b}`;
}

function textFn(item) {
  return [item.name, item.promise, item.problem, item.mvp, item.pitch, item.saasModel, item.subscription].join(' ');
}

function hintsFn(item) {
  return {
    originality: 0.55,
    utility: 0.75,
    feasibility: item.stackId === 'rust-edge' ? 0.55 : 0.75,
    commercial: 0.7,
    risk: 0.35,
    effortHours: 120
  };
}

function lower(s) {
  return String(s).charAt(0).toLowerCase() + String(s).slice(1);
}
