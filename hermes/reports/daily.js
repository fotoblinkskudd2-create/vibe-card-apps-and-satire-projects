/**
 * Daglig rapport i markdown. Skrevet for å leses av et menneske som har
 * femten minutter, ikke for å imponere med volum.
 */

export function renderDailyReport(cycle) {
  const { dashboard, kpi, priorities, todo, nextAction, results, failures } = cycle;
  const L = [];

  L.push(`# HERMES — daglig rapport ${cycle.date}`);
  L.push('');
  L.push(`Generert ${cycle.generatedAt} · seed \`${cycle.seed}\` · leverandør \`${cycle.provider}\` · ${Math.round(cycle.durationMs / 100) / 10} s`);
  L.push('');

  // --- Neste handling først. Det er den eneste linja som må leses. ---
  L.push('## → Neste handling');
  L.push('');
  L.push(`**${nextAction.headline}**`);
  L.push('');
  L.push(`Hvorfor: ${nextAction.why}`);
  L.push('');
  L.push(`Første steg: ${nextAction.firstStep}`);
  if (nextAction.alternatives?.length) {
    L.push('');
    L.push(`Alternativer om dette stopper: ${nextAction.alternatives.join(' · ')}`);
  }
  L.push('');

  // --- Dashboard ---
  L.push('## Dashboard');
  L.push('');
  L.push(`Status: **${dashboard.status}**`);
  L.push('');
  L.push('| Leveranse | Mål | Produsert | |');
  L.push('|---|---:|---:|:--|');
  for (const d of dashboard.delivery) {
    L.push(`| ${d.label} | ${d.target} | ${d.produced} | ${d.met ? '✓' : `${d.pct} %`} |`);
  }
  L.push('');

  // --- KPI ---
  L.push('## KPI');
  L.push('');
  L.push('| Nøkkeltall | Verdi |');
  L.push('|---|---:|');
  L.push(`| Agenter kjørt | ${kpi.agentsRun} |`);
  L.push(`| Agenter feilet | ${kpi.agentsFailed} |`);
  L.push(`| Elementer totalt | ${kpi.itemsTotal} |`);
  L.push(`| Elite (topp 10 %) | ${kpi.eliteItems} |`);
  L.push(`| Snittscore | ${kpi.meanScore} |`);
  L.push(`| Kvalitetsscore (Agent 12) | ${kpi.qualityScore ?? '–'} |`);
  L.push(`| Iterasjoner totalt | ${kpi.refinementIterations} |`);
  L.push(`| Duplikater fjernet | ${kpi.duplicatesRemovedInAgents} |`);
  L.push(`| Overlapp mellom agenter | ${kpi.crossAgentOverlaps} |`);
  L.push(`| Kjøretid | ${Math.round(kpi.durationMs / 100) / 10} s |`);
  L.push('');

  // --- Topp 10 ---
  L.push('## Topp 10 prioriteringer');
  L.push('');
  for (const p of priorities) {
    L.push(`**${p.rank}. ${p.label}** — ${p.agentName} · score ${p.weightedScore}`);
    L.push('');
    L.push(`${p.summary}`);
    L.push('');
    L.push(`*${p.why}*`);
    L.push('');
  }

  // --- To-do ---
  L.push('## To-do i dag');
  L.push('');
  for (const t of todo) {
    L.push(`- [ ] **${t.priority}** ${t.text} — ${t.minutes} min · ${t.track} · verdi: ${t.expectedValue}`);
  }
  L.push('');

  // --- Per agent ---
  L.push('## Per agent');
  L.push('');
  L.push('| # | Agent | Elementer | Elite | Iterasjoner | Konvergerte | Tid |');
  L.push('|--:|---|--:|--:|--:|:-:|--:|');
  for (const r of results.slice().sort((a, b) => a.number - b.number)) {
    const iters = r.meta?.refinement?.length ?? 0;
    const conv = r.meta?.converged === true ? 'ja' : r.meta?.converged === false ? 'nei' : '–';
    L.push(`| ${r.number} | ${r.name} | ${r.items.length} | ${r.top?.length ?? 0} | ${iters} | ${conv} | ${r.durationMs ?? '–'} ms |`);
  }
  L.push('');

  // --- Kvalitetskontroll ---
  const qc = results.find((r) => r.agent === 'quality-control');
  if (qc) {
    L.push('## Kvalitetskontroll');
    L.push('');
    L.push(`Sterkeste agent: **${qc.meta.strongest}** · svakeste: **${qc.meta.weakest}** · samlet ${qc.meta.overallScore}`);
    L.push('');
    L.push('### Forbedringsbacklog til neste syklus');
    L.push('');
    for (const b of qc.meta.backlog) {
      L.push(`${b.rank}. **${b.agent}** — svakest på *${b.axis}* (${b.axisScore}): ${b.action}`);
    }
    L.push('');
  }

  // --- Overlapp ---
  if (cycle.crossDuplicates?.overlaps > 0) {
    L.push('## Overlapp mellom agenter');
    L.push('');
    L.push(`${cycle.crossDuplicates.overlaps} av ${cycle.crossDuplicates.checked} idébærende elementer overlapper på tvers av agenter. Det er ikke nødvendigvis feil — men det som gjentas, bør enten slås sammen eller skjerpes.`);
    L.push('');
    for (const ex of cycle.crossDuplicates.examples) {
      L.push(`- \`${ex.from}\` ≈ \`${ex.matches}\` (${ex.similarity})`);
    }
    L.push('');
  }

  if (failures.length > 0) {
    L.push('## Feil');
    L.push('');
    for (const f of failures) L.push(`- **${f.name}**: ${f.error}`);
    L.push('');
  }

  L.push('---');
  L.push('');
  L.push('Kjør på nytt: `npm run hermes`. Samme dato og seed gir samme resultat.');
  L.push('');

  return L.join('\n');
}
