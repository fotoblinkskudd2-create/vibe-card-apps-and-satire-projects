import test from 'node:test';
import assert from 'node:assert/strict';

import { makeRng, cycle, sample, hashString } from '../hermes/core/rng.js';
import { dedupe, jaccard, shingles, normalize } from '../hermes/core/dedupe.js';
import { buildCorpusStats, scoreItem, elite, meanScore } from '../hermes/core/scoring.js';
import { refine } from '../hermes/core/refine.js';
import { buildWaves, resolveSelection, agents } from '../hermes/registry.js';
import { MasterAgent } from '../hermes/master.js';
import { parseArgs } from '../hermes/index.js';
import { renderDailyReport } from '../hermes/reports/daily.js';
import { renderWeeklyReport } from '../hermes/reports/weekly.js';

const quiet = { log: () => {}, error: () => {} };

// Små kvoter holder testene raske; logikken som testes er den samme.
const QUICK = {
  research: 20, repos: 20, mvps: 5, songs: 20, lyrics: 20,
  images: 20, videos: 20, products: 20, tasks: 20
};

test('RNG er deterministisk for samme seed', () => {
  const a = makeRng('hermes-test');
  const b = makeRng('hermes-test');
  const c = makeRng('annen-seed');

  const seqA = Array.from({ length: 5 }, a);
  const seqB = Array.from({ length: 5 }, b);
  const seqC = Array.from({ length: 5 }, c);

  assert.deepEqual(seqA, seqB);
  assert.notDeepEqual(seqA, seqC);
  for (const v of seqA) assert.ok(v >= 0 && v < 1);
});

test('cycle dekker hele lista og går aldri utenfor', () => {
  const list = ['a', 'b', 'c'];
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => cycle(list, i)), ['a', 'b', 'c', 'a', 'b']);
  assert.equal(cycle(list, -1), 'c');
});

test('sample gir ønsket antall også når puljen er mindre enn n', () => {
  const rng = makeRng(1);
  assert.equal(sample(rng, ['x', 'y'], 5).length, 5);
});

test('hashString er stabil', () => {
  assert.equal(hashString('hermes'), hashString('hermes'));
  assert.notEqual(hashString('hermes'), hashString('hermez'));
});

test('normalize fjerner tegnsetting men beholder norske bokstaver', () => {
  assert.equal(normalize('Én «test», to!'), 'én test to');
});

test('jaccard: identisk = 1, uten overlapp = 0', () => {
  const a = shingles('en helt konkret setning om energi og nettkapasitet');
  const b = shingles('en helt konkret setning om energi og nettkapasitet');
  const c = shingles('svart metall i vinterskogen med tremologitar og kulde');
  assert.equal(jaccard(a, b), 1);
  assert.equal(jaccard(a, c), 0);
});

test('dedupe fjerner nær-duplikater og beholder høyest rangert', () => {
  const items = [
    { id: 'lav', text: 'automatisert lastflytting for smabedrift med garantert besparelse', rank: 1 },
    { id: 'hoy', text: 'automatisert lastflytting for smabedrift med garantert besparelse', rank: 9 },
    { id: 'annen', text: 'proteindesign med generative modeller i vatlab', rank: 5 }
  ];
  const { kept, removed } = dedupe(items, { textFn: (i) => i.text, rankFn: (i) => i.rank, threshold: 0.6 });

  assert.equal(kept.length, 2);
  assert.equal(removed.length, 1);
  assert.ok(kept.some((i) => i.id === 'hoy'), 'beholder eksemplaret med høyest rang');
  assert.ok(kept.some((i) => i.id === 'annen'));
});

test('scoreItem holder alle akser innenfor 0-100', () => {
  const texts = ['en konkret idé med 25 % besparelse via API', 'noe annet og ganske vagt'];
  const stats = buildCorpusStats(texts);
  const score = scoreItem({ text: texts[0], hints: { risk: 0.3, effortHours: 8 }, stats });

  for (const [axis, value] of Object.entries(score.axes)) {
    assert.ok(value >= 0 && value <= 100, `${axis} utenfor 0-100: ${value}`);
  }
  assert.ok(score.composite >= 0 && score.composite <= 100);
  assert.equal(score.weakest.length, 2);
  assert.match(score.timeEstimate, /t$|min$|ukeverk$/);
});

test('scoreItem: konkret tekst slår vag tekst på nytte', () => {
  const concrete = 'API-et kutter 12 timer per måned for regnskapsfører, målt per bilag';
  const vague = 'diverse generelt nyttige ulike forskjellige ting blant annet';
  const stats = buildCorpusStats([concrete, vague]);

  const a = scoreItem({ text: concrete, hints: {}, stats });
  const b = scoreItem({ text: vague, hints: {}, stats });
  assert.ok(a.axes.utility > b.axes.utility);
});

test('elite beholder topp 10 %, men aldri færre enn minimum', () => {
  const items = Array.from({ length: 100 }, (_, i) => ({ id: `i${i}`, score: { composite: i } }));
  const top = elite(items, 0.1);
  assert.equal(top.length, 10);
  assert.equal(top[0].score.composite, 99);

  assert.equal(elite(items.slice(0, 4), 0.1).length, 3, 'minimum slår prosenten på små sett');
});

test('meanScore håndterer tomt sett', () => {
  assert.equal(meanScore([]), 0);
});

test('refine holder kvoten selv når duplikater fjernes', () => {
  // Halvparten av startpopulasjonen er identiske duplikater.
  const items = Array.from({ length: 20 }, (_, i) => ({
    id: `x${i}`,
    text: i % 2 === 0 ? 'identisk tekst som skal fjernes som duplikat hver gang' : `unik variant nummer ${i} om energi og nettkapasitet i norge`
  }));

  let counter = 1000;
  const result = refine({
    items,
    textFn: (i) => i.text,
    hintsFn: () => ({ risk: 0.3, effortHours: 5 }),
    mutate: () => ({ id: `m${counter}`, text: `helt ny og distinkt formulering nummer ${counter++} om materialteknologi` })
  });

  assert.equal(result.quota, 20);
  assert.equal(result.items.length, 20, 'kvoten skal være intakt etter deduplisering');
  assert.equal(result.shortfall, 0);
  assert.ok(result.history.length >= 1);
});

test('refine stopper når kvaliteten ikke lenger stiger', () => {
  const items = Array.from({ length: 12 }, (_, i) => ({ id: `s${i}`, text: `stabil unik tekst nummer ${i} om biologi og sekvensering` }));
  const result = refine({
    items,
    textFn: (i) => i.text,
    hintsFn: () => ({ risk: 0.2, effortHours: 4 }),
    mutate: null,
    maxIterations: 6
  });

  assert.ok(result.iterations < 6, 'skal konvergere før maks antall runder');
  assert.equal(result.converged, true);
});

test('refine med dedupeEnabled=false beholder alle elementer', () => {
  const items = Array.from({ length: 8 }, (_, i) => ({ id: `f${i}`, text: 'helt identisk tekst for alle elementer' }));
  const result = refine({
    items,
    textFn: (i) => i.text,
    hintsFn: () => ({}),
    dedupeEnabled: false
  });
  assert.equal(result.items.length, 8);
});

test('buildWaves respekterer avhengigheter', () => {
  const waves = buildWaves(agents);
  const seen = new Set();
  for (const wave of waves) {
    for (const agent of wave) {
      for (const dep of agent.dependsOn) {
        assert.ok(seen.has(dep), `${agent.id} kjørte før avhengigheten ${dep}`);
      }
    }
    wave.forEach((a) => seen.add(a.id));
  }
  assert.equal(seen.size, agents.length);
  assert.ok(waves[0].length > 1, 'første bølge skal kjøre flere agenter parallelt');
});

test('buildWaves oppdager sirkulær avhengighet', () => {
  const a = { id: 'a', dependsOn: ['b'], run: async () => {} };
  const b = { id: 'b', dependsOn: ['a'], run: async () => {} };
  assert.throws(() => buildWaves([a, b]), /Sirkulær/);
});

test('resolveSelection drar inn avhengigheter', () => {
  const selected = resolveSelection(['vibe-builder']).map((a) => a.id);
  assert.ok(selected.includes('vibe-builder'));
  assert.ok(selected.includes('deep-research'));
  assert.ok(selected.includes('github-hunter'));
  assert.ok(!selected.includes('song-factory'));
});

test('resolveSelection avviser ukjent agent', () => {
  assert.throws(() => resolveSelection(['finnes-ikke']), /Ukjent agent/);
});

test('parseArgs leser flagg og kvoter', () => {
  const args = parseArgs(['--date=2026-01-02', '--seed=alfa', '--only=deep-research,github-hunter', '--songs=7', '--weekly']);
  assert.equal(args.date, '2026-01-02');
  assert.equal(args.seed, 'alfa');
  assert.deepEqual(args.only, ['deep-research', 'github-hunter']);
  assert.equal(args.targets.songs, 7);
  assert.equal(args.weekly, true);
});

test('parseArgs avviser ukjent flagg', () => {
  assert.throws(() => parseArgs(['--tullflagg=1']), /Ukjent flagg/);
});

test('MasterAgent.plan lister alle agenter i bølger', () => {
  const plan = new MasterAgent({ date: '2026-01-01', logger: quiet }).plan();
  const count = plan.waves.reduce((s, w) => s + w.agents.length, 0);
  assert.equal(count, agents.length);
  assert.equal(plan.date, '2026-01-01');
});

test('full syklus leverer kvotene og en komplett Master-output', async (t) => {
  const master = new MasterAgent({
    date: '2026-01-01',
    seed: 'test-seed',
    targets: QUICK,
    env: { ...process.env, HERMES_OFFLINE: '1' },
    logger: quiet
  });

  const cycle = await master.runCycle();

  await t.test('ingen agenter feilet', () => {
    assert.deepEqual(cycle.failures, [], JSON.stringify(cycle.failures));
    assert.equal(cycle.results.length, agents.length);
  });

  await t.test('alle leveransekvoter er nådd', () => {
    for (const d of cycle.dashboard.delivery) {
      assert.ok(d.produced >= d.target, `${d.label}: ${d.produced} av ${d.target}`);
    }
  });

  await t.test('Master leverer dashboard, prioriteringer, to-do, KPI og neste handling', () => {
    assert.ok(cycle.dashboard);
    assert.equal(cycle.priorities.length, 10);
    assert.ok(cycle.todo.length > 0);
    assert.ok(cycle.kpi.itemsTotal > 100);
    assert.ok(cycle.nextAction.headline);
    assert.ok(cycle.nextAction.firstStep);
  });

  await t.test('prioriteringslista er spredt på flere agenter', () => {
    const perAgent = new Map();
    for (const p of cycle.priorities) perAgent.set(p.agent, (perAgent.get(p.agent) ?? 0) + 1);
    assert.ok(perAgent.size >= 3, `for konsentrert: ${[...perAgent.keys()].join(', ')}`);
    for (const [agent, n] of perAgent) assert.ok(n <= 3, `${agent} har ${n} plasser`);
  });

  await t.test('prioriteringene er sortert synkende', () => {
    const scores = cycle.priorities.map((p) => p.weightedScore);
    assert.deepEqual(scores, scores.slice().sort((a, b) => b - a));
  });

  await t.test('alle elementer har score og id', () => {
    for (const result of cycle.results) {
      if (result.kind === 'quality' || result.kind === 'task') continue;
      for (const item of result.items) {
        assert.ok(item.id, `${result.agent} mangler id`);
        assert.ok(item.score, `${result.agent}:${item.id} mangler score`);
      }
    }
  });

  await t.test('ingen duplikate id-er innenfor en agent', () => {
    for (const result of cycle.results) {
      const ids = result.items.map((i) => i.id).filter(Boolean);
      assert.equal(new Set(ids).size, ids.length, `${result.agent} har duplikate id-er`);
    }
  });

  await t.test('dagsplanen holder 5-30 minutter per oppgave', () => {
    const planner = cycle.results.find((r) => r.agent === 'daily-planner');
    for (const task of planner.items) {
      assert.ok(task.minutes >= 5 && task.minutes <= 30, `${task.text}: ${task.minutes} min`);
      assert.match(task.priority, /^P[1-4]$/);
      assert.ok(task.expectedValue);
    }
  });

  await t.test('GitHub-funn er merket estimert når metrikker mangler', () => {
    const hunter = cycle.results.find((r) => r.agent === 'github-hunter');
    assert.equal(hunter.meta.liveMetrics, false, 'offline-kjøring skal ikke rapportere live-metrikker');
    for (const item of hunter.items) {
      assert.equal(item.estimated, true);
      assert.equal(item.metrics.stars, undefined, 'skal ikke finne på stjernetall');
    }
  });

  await t.test('Patent Lab tar forbehold om at dette ikke er et nyhetssøk', () => {
    const patent = cycle.results.find((r) => r.agent === 'patent-lab');
    assert.match(patent.meta.disclaimer, /ikke et nyhetssøk/);
  });

  await t.test('Quality Control vurderer alle andre agenter', () => {
    const qc = cycle.results.find((r) => r.agent === 'quality-control');
    assert.equal(qc.items.length, agents.length - 1);
    assert.ok(qc.meta.overallScore > 0);
    assert.ok(Array.isArray(qc.meta.backlog));
  });

  await t.test('rapportene rendres uten å kaste', () => {
    const daily = renderDailyReport(cycle);
    assert.match(daily, /# HERMES — daglig rapport 2026-01-01/);
    assert.match(daily, /Neste handling/);
    assert.match(daily, /Topp 10 prioriteringer/);

    const weekly = renderWeeklyReport([cycle]);
    assert.match(weekly, /ukentlig rapport/);
  });
});

test('samme seed gir identisk resultat', async () => {
  const opts = {
    date: '2026-01-01',
    seed: 'reproduserbar',
    targets: { ...QUICK, research: 10, repos: 10, mvps: 3, songs: 10, lyrics: 10, images: 10, videos: 10, products: 10, tasks: 10 },
    env: { ...process.env, HERMES_OFFLINE: '1' },
    logger: quiet,
    only: ['deep-research', 'song-factory']
  };

  const a = await new MasterAgent(opts).runCycle();
  const b = await new MasterAgent(opts).runCycle();

  assert.deepEqual(
    a.results.map((r) => r.items.map((i) => i.id)),
    b.results.map((r) => r.items.map((i) => i.id))
  );
  assert.deepEqual(a.priorities.map((p) => p.id), b.priorities.map((p) => p.id));
});

test('ulik seed gir ulikt resultat', async () => {
  const base = {
    date: '2026-01-01',
    targets: { ...QUICK, songs: 10 },
    env: { ...process.env, HERMES_OFFLINE: '1' },
    logger: quiet,
    only: ['song-factory']
  };

  const a = await new MasterAgent({ ...base, seed: 'seed-a' }).runCycle();
  const b = await new MasterAgent({ ...base, seed: 'seed-b' }).runCycle();

  assert.notDeepEqual(
    a.results[0].items.map((i) => i.id),
    b.results[0].items.map((i) => i.id)
  );
});

test('en agent som feiler tar ikke ned syklusen', async () => {
  const master = new MasterAgent({
    date: '2026-01-01',
    targets: QUICK,
    env: { ...process.env, HERMES_OFFLINE: '1' },
    logger: quiet,
    only: ['deep-research', 'song-factory']
  });

  // Bytt ut én agent med en som kaster.
  master.selection = master.selection.map((agent) =>
    agent.id === 'song-factory'
      ? { ...agent, run: async () => { throw new Error('simulert feil'); } }
      : agent
  );

  const cycle = await master.runCycle();
  assert.equal(cycle.failures.length, 1);
  assert.equal(cycle.failures[0].agent, 'song-factory');
  assert.ok(cycle.results.some((r) => r.agent === 'deep-research'), 'de andre agentene leverer likevel');
  assert.equal(cycle.dashboard.status, 'delvis');
});

test('renderWeeklyReport tåler tomt grunnlag', () => {
  assert.match(renderWeeklyReport([]), /Ingen sykluser/);
});
