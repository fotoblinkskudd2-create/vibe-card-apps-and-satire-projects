#!/usr/bin/env node
/**
 * HERMES CLI.
 *
 *   npm run hermes                          full syklus for i dag
 *   npm run hermes -- --date=2026-07-30     annen dato
 *   npm run hermes -- --seed=alfa           annen seed (samme seed = samme output)
 *   npm run hermes -- --only=deep-research  kjør ett spor (avhengigheter dras inn)
 *   npm run hermes -- --weekly              skriv også ukesrapport
 *   npm run hermes -- --plan                vis planen uten å kjøre
 *   npm run hermes -- --quick               små kvoter, for rask testing
 */

import { MasterAgent, today, DEFAULT_TARGETS } from './master.js';
import { renderDailyReport } from './reports/daily.js';
import { renderWeeklyReport } from './reports/weekly.js';
import { writeCycle, readRecentCycles, outputRoot } from './core/store.js';
import { agents } from './registry.js';

export function parseArgs(argv) {
  const args = {
    date: today(),
    seed: null,
    only: null,
    weekly: false,
    plan: false,
    quick: false,
    verbose: false,
    eliteFraction: 0.1,
    targets: {}
  };

  for (const arg of argv) {
    const [rawKey, rawValue] = arg.replace(/^--/, '').split('=');
    const value = rawValue ?? true;

    switch (rawKey) {
      case 'date': args.date = String(value); break;
      case 'seed': args.seed = String(value); break;
      case 'only': args.only = String(value).split(',').map((s) => s.trim()).filter(Boolean); break;
      case 'weekly': args.weekly = true; break;
      case 'plan': args.plan = true; break;
      case 'quick': args.quick = true; break;
      case 'verbose': args.verbose = true; break;
      case 'elite': args.eliteFraction = Number(value); break;
      case 'help': args.help = true; break;
      default:
        // --research=50, --songs=20 osv. overstyrer enkeltkvoter
        if (rawKey in DEFAULT_TARGETS) args.targets[rawKey] = Number(value);
        else if (rawKey) throw new Error(`Ukjent flagg: --${rawKey}`);
    }
  }

  if (args.quick) {
    args.targets = { research: 20, repos: 20, mvps: 5, songs: 20, lyrics: 20, images: 20, videos: 20, products: 20, tasks: 20, ...args.targets };
  }

  return args;
}

function printHelp() {
  console.log(`
HERMES — multi-agent-system

Bruk: npm run hermes -- [flagg]

  --date=YYYY-MM-DD   Dato for syklusen (standard: i dag)
  --seed=<tekst>      Seed. Samme seed + dato gir identisk resultat.
  --only=<id,id>      Kjør bare disse agentene (avhengigheter dras inn)
  --quick             Reduserte kvoter for rask testing
  --plan              Skriv ut planen og avslutt
  --weekly            Skriv også ukesrapport
  --elite=0.1         Andel som beholdes som elite (standard 10 %)
  --verbose           Detaljert logg
  --<kvote>=<n>       Overstyr enkeltkvote: ${Object.keys(DEFAULT_TARGETS).join(', ')}

Agenter:
${agents.map((a) => `  ${String(a.number).padStart(2)}  ${a.id.padEnd(18)} ${a.name}`).join('\n')}
`);
}

export async function main(argv = process.argv.slice(2)) {
  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    console.error(`✗ ${error.message}`);
    process.exitCode = 1;
    return null;
  }

  if (args.help) {
    printHelp();
    return null;
  }

  const logger = args.verbose ? console : { log: console.log, error: console.error };

  const master = new MasterAgent({
    date: args.date,
    seed: args.seed,
    only: args.only,
    targets: args.targets,
    eliteFraction: args.eliteFraction,
    logger
  });

  if (args.plan) {
    const plan = master.plan();
    console.log(`\nHERMES-plan for ${plan.date} (seed: ${plan.seed}, leverandør: ${plan.provider})\n`);
    for (const wave of plan.waves) {
      console.log(`Bølge ${wave.wave} — ${wave.parallel} agent(er) parallelt:`);
      for (const a of wave.agents) {
        const deps = a.dependsOn.length ? ` ← ${a.dependsOn.join(', ')}` : '';
        console.log(`   ${String(a.number).padStart(2)}. ${a.name}${deps}`);
      }
    }
    console.log('');
    return plan;
  }

  console.log(`\n🜁 HERMES starter — ${args.date} (seed: ${master.seed}, leverandør: ${master.provider.name})`);

  const cycle = await master.runCycle();

  const reports = { 'daglig-rapport.md': renderDailyReport(cycle) };

  const isSunday = new Date(`${args.date}T12:00:00Z`).getUTCDay() === 0;
  if (args.weekly || isSunday) {
    const recent = await readRecentCycles(7);
    const withCurrent = [cycle, ...recent.filter((c) => c.date !== cycle.date)];
    reports['ukentlig-rapport.md'] = renderWeeklyReport(withCurrent);
  }

  const { dir, written } = await writeCycle(cycle, { reports });

  printSummary(cycle, dir, written.length);
  return cycle;
}

function printSummary(cycle, dir, fileCount) {
  const { kpi, dashboard, nextAction, priorities } = cycle;

  console.log(`\n${'─'.repeat(64)}`);
  console.log(`DASHBOARD — ${cycle.date}  ·  status: ${dashboard.status}`);
  console.log('─'.repeat(64));
  for (const d of dashboard.delivery) {
    const bar = d.met ? '✓' : `${String(d.pct).padStart(3)} %`;
    console.log(`  ${d.label.padEnd(22)} ${String(d.produced).padStart(4)} / ${String(d.target).padEnd(4)} ${bar}`);
  }

  console.log('\nKPI');
  console.log(`  Elementer: ${kpi.itemsTotal}   Elite: ${kpi.eliteItems}   Snitt: ${kpi.meanScore}   Kvalitet: ${kpi.qualityScore ?? '–'}`);
  console.log(`  Iterasjoner: ${kpi.refinementIterations}   Duplikater fjernet: ${kpi.duplicatesRemovedInAgents}   Overlapp: ${kpi.crossAgentOverlaps}`);
  console.log(`  Agenter: ${kpi.agentsRun} kjørt, ${kpi.agentsFailed} feilet   Tid: ${Math.round(kpi.durationMs / 100) / 10} s`);

  console.log('\nTOPP 10 PRIORITERINGER');
  for (const p of priorities) {
    console.log(`  ${String(p.rank).padStart(2)}. ${p.label}  ·  ${p.agentName}  ·  ${p.weightedScore}`);
  }

  console.log('\n→ NESTE HANDLING');
  console.log(`  ${nextAction.headline}`);
  console.log(`  ${nextAction.firstStep}`);

  console.log(`\nSkrevet ${fileCount} filer til ${dir}`);
  console.log(`Dashbord: start serveren (npm run dev) og åpne /hermes\n`);
}

// Kjør kun når filen startes direkte, ikke ved import fra tester.
if (process.argv[1] && process.argv[1].endsWith('hermes/index.js')) {
  main().catch((error) => {
    console.error('\n✗ HERMES feilet:', error);
    process.exitCode = 1;
  });
}

export { outputRoot };
