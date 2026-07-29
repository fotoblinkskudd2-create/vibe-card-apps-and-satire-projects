/**
 * Agent 2 — GitHub Hunter.
 *
 * Rangerer 100 reelle repositories langs de seks aksene oppdraget angir.
 * Har vi nett, brukes faktiske stars/aktivitet/lisens fra GitHub API. Har vi ikke,
 * rangeres det på kuratert tier og hvert element merkes `estimated: true` —
 * vi finner ikke på tall.
 */

import { repoSeeds, repoRankingAxes, licensePermissiveness } from '../data/repos.js';
import { fetchRepoMetrics, daysSince } from '../core/github.js';
import { pick } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

const MVP_SHAPES = [
  'tynt web-grensesnitt over kjernefunksjonen, med kø og resultatlogg',
  'CLI som gjør én oppgave ende-til-ende og skriver strukturert output',
  'API-innpakning med autentisering, rate limit og fakturerbar måling',
  'batch-jobb som kjører nattlig og leverer rapport på e-post',
  'desktop-app som holder data lokalt og aldri sender dem ut',
  'integrasjon som plugger resultatet inn i verktøyet kunden alt bruker'
];

const IMPROVEMENTS = [
  'mangler evaluering — legg på et målesett før du bygger videre',
  'oppsettet krever for mye kunnskap; en ferdig konfigurasjon dekker 80 % av bruken',
  'feilmeldingene forklarer ikke hva brukeren skal gjøre',
  'ingen innebygd observability — bygg inn logging som viser hva som faktisk skjer',
  'ytelse dokumenteres ikke; en referansemåling ville vært et salgsargument',
  'dokumentasjonen viser leketøyseksempler, ikke et reelt datasett'
];

export default {
  id: 'github-hunter',
  number: 2,
  name: 'GitHub Hunter',
  kind: 'repo',
  dependsOn: [],
  defaultTarget: 100,

  async run(ctx) {
    const target = ctx.targets.repos ?? this.defaultTarget;
    const seeds = repoSeeds.slice(0, target);

    const { metrics, live, reason } = await fetchRepoMetrics(seeds.map((s) => s.slug), { env: ctx.env });

    const items = seeds.map((seed, i) => build(ctx, seed, metrics.get(seed.slug), i));

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: null, // repoene er faste — vi forbedrer analysen, ikke utvalget
      dedupeEnabled: false, // to repo er aldri «samme idé», uansett hvor likt de beskrives
      maxIterations: 2,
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
      top: ranked.slice(0, Math.max(3, Math.ceil(ranked.length * (ctx.eliteFraction ?? 0.1)))),
      meta: {
        target,
        produced: ranked.length,
        liveMetrics: live,
        metricsNote: reason,
        categories: [...new Set(seeds.map((s) => s.category))],
        axes: repoRankingAxes,
        refinement: result.history
      }
    };
  }
};

function build(ctx, seed, metric, i) {
  const estimated = !metric;
  const stale = metric ? daysSince(metric.pushedAt) : null;
  const license = metric?.license ?? 'UNKNOWN';

  const axes = {
    stars: metric?.stars != null ? normalizeStars(metric.stars) : tierFallback(seed.tier),
    activity: stale != null ? activityScore(stale, metric.archived) : tierFallback(seed.tier) * 0.9,
    community: metric?.forks != null ? normalizeForks(metric.forks) : tierFallback(seed.tier) * 0.85,
    license: licensePermissiveness[license] ?? licensePermissiveness.UNKNOWN,
    docs: metric?.homepage ? 0.85 : tierFallback(seed.tier) * 0.8,
    prototype: prototypePotential(seed.category)
  };

  const rankScore =
    Math.round(repoRankingAxes.reduce((sum, ax) => sum + axes[ax.id] * ax.weight, 0) * 1000) / 10;

  const mvp = pick(ctx.rng, MVP_SHAPES);
  const improvement = pick(ctx.rng, IMPROVEMENTS);

  return {
    id: contentId('repo', seed.slug),
    slug: seed.slug,
    url: `https://github.com/${seed.slug}`,
    category: seed.category,
    note: seed.note,
    estimated,
    metrics: metric
      ? {
          stars: metric.stars,
          forks: metric.forks,
          openIssues: metric.openIssues,
          daysSincePush: stale,
          license,
          archived: metric.archived,
          description: metric.description
        }
      : { license: 'ukjent uten nett', daysSincePush: null },
    axes: Object.fromEntries(Object.entries(axes).map(([k, v]) => [k, Math.round(v * 100)])),
    rankScore,
    analysis: `${seed.note}. ${estimated ? 'Metrikker ikke hentet — rangert på kuratert forventning.' : `Sist push for ${stale} dager siden, lisens ${license}.`}`,
    mvp: `MVP: ${mvp}, bygget rundt ${seed.slug}.`,
    improvements: [`Svakhet i ${seed.slug}: ${improvement}`],
    commercial: commercialAngle(seed.category, license),
    prototype: `Prototype på én dag: kjør ${seed.slug} mot ett ekte datasett fra egen virksomhet og mål hvor mye manuelt arbeid som forsvinner.`,
    generation: 0
  };
}

function normalizeStars(stars) {
  // log-skala: 100★ → 0.33, 10k★ → 0.67, 200k★ → ~0.95
  return Math.min(1, Math.log10(Math.max(1, stars)) / 5.3);
}

function normalizeForks(forks) {
  return Math.min(1, Math.log10(Math.max(1, forks)) / 4.5);
}

function activityScore(days, archived) {
  if (archived) return 0.05;
  if (days <= 7) return 1;
  if (days <= 30) return 0.85;
  if (days <= 90) return 0.65;
  if (days <= 365) return 0.35;
  return 0.1;
}

function tierFallback(tier) {
  return { 1: 0.85, 2: 0.65, 3: 0.45 }[tier] ?? 0.5;
}

const PROTOTYPE_POTENTIAL = {
  Voice: 0.9, Speech: 0.85, OCR: 0.9, RAG: 0.85, Agents: 0.8, Automation: 0.85,
  Search: 0.7, LLM: 0.75, Vision: 0.75, 'Computer Vision': 0.7,
  React: 0.6, Python: 0.6, Rust: 0.5, Swift: 0.55, MCP: 0.8
};

function prototypePotential(category) {
  return PROTOTYPE_POTENTIAL[category] ?? 0.6;
}

const COMMERCIAL = {
  Voice: 'transkripsjon og møtereferat selges per time lyd — marginene ligger i etterbehandlingen',
  Speech: 'sanntids taleagenter faktureres per samtaleminutt',
  OCR: 'dokumentflyt hos regnskap og saksbehandling betaler per side',
  RAG: 'intern kunnskapssøk selges per bruker, forankret i tid spart på å lete',
  Agents: 'oppgaveautomatisering prises mot lønnskostnaden den erstatter',
  Automation: 'flyt mellom fagsystemer betales som fast månedsbeløp per integrasjon',
  Search: 'søk som produktfunksjon selges til andre produkter, ikke til sluttbruker',
  LLM: 'selvhostet inferens selges som personvern- og kostnadsargument',
  Vision: 'bildeproduksjon i volum prises per leveranse, ikke per bilde',
  'Computer Vision': 'inspeksjon og telling i industri betales per anlegg per år',
  React: 'komponentbibliotek tjener på tjenester rundt, ikke på lisensen',
  Python: 'utviklerverktøy selges til team, ikke til enkeltpersoner',
  Rust: 'ytelseskritiske komponenter lisensieres til dem som allerede har problemet',
  Swift: 'app-på-enhet gir betalingsvilje der personvern er kjøpskriteriet',
  MCP: 'koblinger mellom modell og fagsystem er et fremvoksende, tomt marked'
};

function commercialAngle(category, license) {
  const base = COMMERCIAL[category] ?? 'verdien ligger i distribusjon og drift, ikke i koden';
  const perm = licensePermissiveness[license] ?? 0.4;
  const caveat =
    perm >= 0.9
      ? 'Lisensen er tillatende — kommersiell pakking er uproblematisk.'
      : perm >= 0.5
        ? 'Lisensen krever at endringer deles — sjekk hva som må åpnes.'
        : 'Copyleft eller uavklart lisens — juridisk avklaring før kommersiell bruk.';
  return `${capitalize(base)}. ${caveat}`;
}

function textFn(item) {
  return [item.slug, item.category, item.note, item.analysis, item.mvp, item.commercial, item.prototype].join(' ');
}

function hintsFn(item) {
  return {
    originality: item.axes.prototype / 100,
    utility: item.rankScore / 100,
    feasibility: item.axes.prototype / 100,
    commercial: (item.axes.license / 100) * 0.5 + (item.axes.prototype / 100) * 0.5,
    risk: item.estimated ? 0.5 : 1 - item.axes.license / 100,
    effortHours: 16
  };
}

function capitalize(s) {
  return String(s).charAt(0).toUpperCase() + String(s).slice(1);
}
