/**
 * MASTER AGENT
 *
 * Ansvar fra oppdraget: planlegge dagens arbeid, dele oppgaver mellom agenter,
 * kontrollere kvalitet, fjerne duplikater, rangere resultater, lage daglig og
 * ukentlig rapport, og prioritere neste steg etter verdi.
 *
 * Output: dashboard, prioriteringsliste, to-do, KPI og neste handling.
 */

import { makeRng } from './core/rng.js';
import { createProvider } from './core/provider.js';
import { dedupe } from './core/dedupe.js';
import { byScore } from './core/scoring.js';
import { buildWaves, resolveSelection, agents as allAgents } from './registry.js';

export const DEFAULT_TARGETS = {
  research: 100,
  repos: 100,
  mvps: 20,
  songs: 100,
  lyrics: 100,
  images: 100,
  videos: 100,
  products: 100,
  tasks: 50
};

export class MasterAgent {
  constructor({
    date = today(),
    seed = null,
    targets = {},
    eliteFraction = 0.1,
    only = null,
    env = process.env,
    logger = console
  } = {}) {
    this.date = date;
    this.seed = seed ?? `hermes-${date}`;
    this.targets = { ...DEFAULT_TARGETS, ...targets };
    this.eliteFraction = eliteFraction;
    this.env = env;
    this.logger = logger;
    this.provider = createProvider(env);
    this.selection = resolveSelection(only);
  }

  /** Dagens plan: hvilke agenter, i hvilke bølger, med hvilke kvoter. */
  plan() {
    const waves = buildWaves(this.selection);
    return {
      date: this.date,
      seed: this.seed,
      provider: this.provider.name,
      targets: this.targets,
      waves: waves.map((wave, i) => ({
        wave: i + 1,
        parallel: wave.length,
        agents: wave.map((a) => ({
          id: a.id,
          number: a.number,
          name: a.name,
          dependsOn: a.dependsOn
        }))
      }))
    };
  }

  async runCycle() {
    const startedAt = Date.now();
    const plan = this.plan();
    const waves = buildWaves(this.selection);

    const inputs = {};
    const results = [];
    const failures = [];

    for (const [index, wave] of waves.entries()) {
      this.logger.log(`\n▸ Bølge ${index + 1}/${waves.length}: ${wave.map((a) => a.name).join(', ')}`);

      // Hver agent får sin egen RNG-strøm, avledet av seed + agent-id. Da endrer
      // ikke resultatet til agent 7 seg fordi agent 3 trakk et tilfeldig tall mer.
      const settled = await Promise.allSettled(
        wave.map((agent) => {
          const ctx = {
            rng: makeRng(`${this.seed}:${agent.id}`),
            date: this.date,
            seed: this.seed,
            targets: this.targets,
            eliteFraction: this.eliteFraction,
            provider: this.provider,
            env: this.env,
            inputs,
            log: (msg) => this.logger.log(`   ${agent.name}: ${msg}`)
          };
          const t0 = Date.now();
          return agent.run(ctx).then((result) => ({ ...result, durationMs: Date.now() - t0 }));
        })
      );

      settled.forEach((outcome, i) => {
        const agent = wave[i];
        if (outcome.status === 'fulfilled') {
          inputs[agent.id] = outcome.value;
          results.push(outcome.value);
          this.logger.log(
            `   ✓ ${agent.name}: ${outcome.value.items.length} elementer (${outcome.value.durationMs} ms)`
          );
        } else {
          // Én agent som feiler skal ikke ta ned syklusen — resten leverer.
          failures.push({ agent: agent.id, name: agent.name, error: String(outcome.reason?.message ?? outcome.reason) });
          this.logger.error(`   ✗ ${agent.name}: ${outcome.reason?.message ?? outcome.reason}`);
        }
      });
    }

    const crossDuplicates = this.removeCrossAgentDuplicates(results);
    const priorities = this.rankPriorities(results);
    const todo = this.buildTodo(results, priorities);
    const kpi = this.buildKpi(results, failures, crossDuplicates, startedAt);
    const dashboard = this.buildDashboard(results, kpi, failures);
    const nextAction = this.decideNextAction(results, priorities, todo);

    return {
      date: this.date,
      seed: this.seed,
      generatedAt: new Date().toISOString(),
      provider: this.provider.name,
      plan,
      results,
      failures,
      crossDuplicates,
      dashboard,
      priorities,
      todo,
      kpi,
      nextAction,
      durationMs: Date.now() - startedAt
    };
  }

  /**
   * Duplikatfjerning på tvers av agenter. Innenfor hver agent er dette gjort i
   * iterasjonsloopen; her fanger vi tilfellene der to agenter fant på det samme
   * — typisk en produktidé fra Deep Research som dukker opp igjen hos Product
   * Inventor. Vi fjerner ikke elementene, vi merker overlappen: den er
   * informasjon, ikke søppel.
   */
  removeCrossAgentDuplicates(results) {
    const ideaBearing = results.filter((r) => ['research', 'product', 'mvp'].includes(r.kind));
    const flat = [];
    for (const result of ideaBearing) {
      for (const item of result.items) {
        flat.push({
          agent: result.agent,
          id: item.id,
          label: item.title ?? item.name ?? item.id,
          text: [item.title, item.name, item.productIdea, item.solution, item.promise, item.mvp]
            .filter(Boolean)
            .join(' '),
          score: item.score?.composite ?? 0
        });
      }
    }

    const { removed } = dedupe(flat, {
      textFn: (i) => i.text,
      rankFn: (i) => i.score,
      threshold: 0.62
    });

    const crossAgentOnly = removed.filter((r) => r.item.agent !== r.duplicateOf.agent);

    return {
      checked: flat.length,
      overlaps: crossAgentOnly.length,
      examples: crossAgentOnly.slice(0, 10).map((r) => ({
        from: `${r.item.agent}:${r.item.label}`,
        matches: `${r.duplicateOf.agent}:${r.duplicateOf.label}`,
        similarity: r.similarity
      }))
    };
  }

  /**
   * Topp 10 på tvers av alt som ble laget. Rangeringen er scoren fra Quality
   * Control justert for hvor mye agentens type faktisk flytter på verdi —
   * en MVP som kan bygges i morgen veier tyngre enn et bildekonsept.
   */
  rankPriorities(results, limit = 10) {
    const KIND_WEIGHT = {
      mvp: 1.25, product: 1.15, business: 1.1, research: 1.0,
      repo: 0.95, patent: 0.9, song: 0.7, lyric: 0.65, image: 0.65, video: 0.7
    };

    const candidates = [];
    for (const result of results) {
      if (result.kind === 'quality' || result.kind === 'task') continue;
      const weight = KIND_WEIGHT[result.kind] ?? 0.8;
      for (const item of result.top ?? []) {
        const base = item.score?.composite ?? item.rankScore ?? 0;
        candidates.push({
          agent: result.agent,
          agentName: result.name,
          kind: result.kind,
          id: item.id,
          label: item.title ?? item.name ?? item.productName ?? item.slug ?? item.id,
          summary: summarize(item),
          score: base,
          weightedScore: Math.round(base * weight * 10) / 10,
          why: whyItMatters(result.kind, item)
        });
      }
    }

    candidates.sort((a, b) => b.weightedScore - a.weightedScore);

    // Spredning: en topp 10 der åtte plasser kommer fra samme agent er ikke en
    // prioritering av dagen, det er en rangering innad i én agent. Maks tre per
    // agent først; er det fortsatt plass igjen, fylles den av de nest beste.
    const perAgentCap = 3;
    const used = new Map();
    const picked = [];

    for (const c of candidates) {
      if (picked.length >= limit) break;
      const n = used.get(c.agent) ?? 0;
      if (n >= perAgentCap) continue;
      used.set(c.agent, n + 1);
      picked.push(c);
    }

    if (picked.length < limit) {
      const chosen = new Set(picked.map((c) => c.id));
      for (const c of candidates) {
        if (picked.length >= limit) break;
        if (!chosen.has(c.id)) picked.push(c);
      }
    }

    return picked
      .sort((a, b) => b.weightedScore - a.weightedScore)
      .map((c, i) => ({ rank: i + 1, ...c }));
  }

  /** To-do: dagens ti viktigste oppgaver, forankret i prioriteringslista. */
  buildTodo(results, priorities) {
    const planner = results.find((r) => r.agent === 'daily-planner');
    const tasks = (planner?.items ?? []).slice(0, 12).map((t) => ({
      id: t.id,
      text: t.text,
      track: t.track,
      minutes: t.minutes,
      priority: t.priority,
      expectedValue: t.expectedValue
    }));

    // Første prioritet fortjener en egen oppgave, selv om planleggeren ikke traff den.
    const lead = priorities[0];
    if (lead) {
      tasks.unshift({
        id: `todo-lead-${lead.id}`,
        text: `Ta ett konkret steg på «${lead.label}» (${lead.agentName}) — 30 minutter, ikke mer`,
        track: 'Master',
        minutes: 30,
        priority: 'P1',
        expectedValue: 'svært høy'
      });
    }

    return tasks.slice(0, 12);
  }

  buildKpi(results, failures, crossDuplicates, startedAt) {
    const qc = results.find((r) => r.agent === 'quality-control');
    const counts = {};
    for (const result of results) counts[result.kind] = (counts[result.kind] ?? 0) + result.items.length;

    const scored = results.flatMap((r) => r.items.filter((i) => i.score));
    const meanAll = scored.length
      ? Math.round((scored.reduce((s, i) => s + i.score.composite, 0) / scored.length) * 10) / 10
      : 0;

    const iterations = results.reduce((s, r) => s + (r.meta?.refinement?.length ?? 0), 0);
    const dupsRemoved = results.reduce(
      (s, r) => s + (r.meta?.refinement ?? []).reduce((x, h) => x + (h.duplicatesRemoved ?? 0), 0),
      0
    );

    return {
      agentsRun: results.length,
      agentsFailed: failures.length,
      itemsTotal: results.reduce((s, r) => s + r.items.length, 0),
      itemsByKind: counts,
      eliteItems: results.reduce((s, r) => s + (r.top?.length ?? 0), 0),
      meanScore: meanAll,
      qualityScore: qc?.meta?.overallScore ?? null,
      refinementIterations: iterations,
      duplicatesRemovedInAgents: dupsRemoved,
      crossAgentOverlaps: crossDuplicates.overlaps,
      quotaFailures: qc?.meta?.quotaFailures ?? [],
      durationMs: Date.now() - startedAt
    };
  }

  buildDashboard(results, kpi, failures) {
    const delivery = [
      { label: 'Forskningsfunn', kind: 'research', target: this.targets.research },
      { label: 'GitHub-prosjekter', kind: 'repo', target: this.targets.repos },
      { label: 'MVP-forslag', kind: 'mvp', target: this.targets.mvps },
      { label: 'Sangkonsepter', kind: 'song', target: this.targets.songs },
      { label: 'Tekstutkast', kind: 'lyric', target: this.targets.lyrics },
      { label: 'Bildeprompter', kind: 'image', target: this.targets.images },
      { label: 'Videokonsepter', kind: 'video', target: this.targets.videos },
      { label: 'Produktideer', kind: 'product', target: this.targets.products },
      { label: 'Daglige oppgaver', kind: 'task', target: this.targets.tasks }
    ];

    return {
      date: this.date,
      status: failures.length === 0 ? 'ok' : failures.length < 3 ? 'delvis' : 'feilet',
      provider: this.provider.name,
      delivery: delivery.map((d) => {
        const produced = results
          .filter((r) => r.kind === d.kind)
          .reduce((s, r) => s + r.items.length, 0);
        return {
          ...d,
          produced,
          met: produced >= d.target,
          pct: d.target ? Math.round((produced / d.target) * 100) : null
        };
      }),
      agents: results.map((r) => ({
        id: r.agent,
        number: r.number,
        name: r.name,
        items: r.items.length,
        elite: r.top?.length ?? 0,
        durationMs: r.durationMs ?? null,
        converged: r.meta?.converged ?? null
      })),
      failures,
      kpi
    };
  }

  /** Neste handling — én ting, ikke en liste. Det er hele poenget. */
  decideNextAction(results, priorities, todo) {
    const qc = results.find((r) => r.agent === 'quality-control');
    const blocker = qc?.meta?.quotaFailures?.[0];

    if (blocker) {
      return {
        headline: `Fiks kvotebruddet hos ${blocker} før neste syklus`,
        why: 'En agent som ikke leverer avtalt volum forvrenger hele prioriteringen',
        firstStep: `Kjør: npm run hermes -- --only=${blocker} --verbose`,
        horizon: 'før neste kjøring'
      };
    }

    const lead = priorities[0];
    const firstTask = todo[0];

    if (!lead) {
      return {
        headline: 'Ingen resultater å prioritere',
        why: 'Syklusen produserte ingenting rangerbart',
        firstStep: 'Kjør syklusen på nytt med --verbose og se hvilken agent som feilet',
        horizon: 'nå'
      };
    }

    return {
      headline: `${lead.label} — ${lead.agentName}`,
      why: lead.why,
      firstStep: firstTask?.text ?? `Bruk 30 minutter på å gjøre «${lead.label}» konkret nok til å avvises`,
      horizon: 'neste arbeidsøkt',
      score: lead.weightedScore,
      alternatives: priorities.slice(1, 4).map((p) => `${p.label} (${p.agentName}, ${p.weightedScore})`)
    };
  }
}

function summarize(item) {
  const candidates = [
    item.promise, item.solution, item.pitch, item.biggestOpportunity,
    item.analysis, item.hook, item.message, item.noveltyAssessment, item.businessModel
  ].filter(Boolean);
  const text = candidates[0] ?? item.title ?? item.name ?? '';
  return String(text).length > 220 ? `${String(text).slice(0, 217)}…` : String(text);
}

const WHY_BY_KIND = {
  mvp: 'kan bygges denne uka og gir svar raskt',
  product: 'høyest rangert langs problem, byggbarhet og marked',
  business: 'har både betaler og kanal identifisert',
  research: 'åpner et gap ingen har tatt ennå',
  repo: 'ferdig fundament — sparer ukesverk',
  patent: 'nyhetsgraden gjør det verdt en prioritetssøknad',
  song: 'sterkest hook i dagens produksjon',
  lyric: 'høyest originalitet i tekstene',
  image: 'tydeligst budskap av bildekonseptene',
  video: 'lavest produksjonskost per idé'
};

function whyItMatters(kind, item) {
  const base = WHY_BY_KIND[kind] ?? 'høyest score i sin kategori';
  const risk = item.score?.riskLevel;
  const time = item.score?.timeEstimate;
  if (risk && time) return `${base} (risiko: ${risk}, innsats: ${time})`;
  return base;
}

export function today(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

export { allAgents };
