/**
 * Ukentlig rapport.
 *
 * Poenget med uken er ikke å summere dagene, men å svare på ett spørsmål:
 * blir dette bedre, eller produserer vi bare mer? Derfor står trenden i
 * snittscore øverst, og volumtallene lenger ned.
 */

export function renderWeeklyReport(cycles) {
  if (!cycles || cycles.length === 0) {
    return '# HERMES — ukentlig rapport\n\nIngen sykluser å rapportere på ennå.\n';
  }

  const ordered = cycles.slice().sort((a, b) => a.date.localeCompare(b.date));
  const first = ordered[0];
  const last = ordered[ordered.length - 1];

  const L = [];
  L.push(`# HERMES — ukentlig rapport ${first.date} → ${last.date}`);
  L.push('');
  L.push(`${ordered.length} ${ordered.length === 1 ? 'syklus' : 'sykluser'}.`);
  L.push('');

  // --- Kvalitetstrend ---
  const scores = ordered.map((c) => c.kpi?.meanScore ?? 0);
  const delta = Math.round((scores[scores.length - 1] - scores[0]) * 10) / 10;
  const verdict =
    ordered.length < 2
      ? 'For lite grunnlag til å si noe om trend.'
      : delta > 1
        ? 'Kvaliteten stiger. Fortsett med samme innretning.'
        : delta < -1
          ? 'Kvaliteten faller. Korpuset er antakelig utmattet — tilfør nytt materiale framfor flere iterasjoner.'
          : 'Kvaliteten står stille. Flere runder av det samme gir ikke mer; endre input, ikke innsats.';

  L.push('## Kvalitetstrend');
  L.push('');
  L.push(`Snittscore ${scores[0]} → ${scores[scores.length - 1]} (${delta >= 0 ? '+' : ''}${delta})`);
  L.push('');
  L.push(`**${verdict}**`);
  L.push('');
  L.push('| Dato | Snittscore | Kvalitet | Elementer | Elite | Feil |');
  L.push('|---|--:|--:|--:|--:|--:|');
  for (const c of ordered) {
    L.push(
      `| ${c.date} | ${c.kpi?.meanScore ?? '–'} | ${c.kpi?.qualityScore ?? '–'} | ${c.kpi?.itemsTotal ?? 0} | ${c.kpi?.eliteItems ?? 0} | ${c.kpi?.agentsFailed ?? 0} |`
    );
  }
  L.push('');

  // --- Volum ---
  const totals = {};
  for (const c of ordered) {
    for (const [kind, n] of Object.entries(c.kpi?.itemsByKind ?? {})) {
      totals[kind] = (totals[kind] ?? 0) + n;
    }
  }
  L.push('## Volum');
  L.push('');
  L.push('| Type | Sum |');
  L.push('|---|--:|');
  for (const [kind, n] of Object.entries(totals).sort((a, b) => b[1] - a[1])) {
    L.push(`| ${kind} | ${n} |`);
  }
  L.push('');

  // --- Hva som holdt seg øverst ---
  L.push('## Det som ble prioritert flere dager på rad');
  L.push('');
  const recurrence = new Map();
  for (const c of ordered) {
    for (const p of c.priorities ?? []) {
      const key = p.label;
      const entry = recurrence.get(key) ?? { label: key, agent: p.agentName, days: 0, bestRank: 99 };
      entry.days++;
      entry.bestRank = Math.min(entry.bestRank, p.rank);
      recurrence.set(key, entry);
    }
  }
  const recurring = [...recurrence.values()].filter((e) => e.days > 1).sort((a, b) => b.days - a.days || a.bestRank - b.bestRank);

  if (recurring.length === 0) {
    L.push('Ingenting gjentok seg. Enten er porteføljen bred, eller så mangler den en rød tråd — sjekk om seeden endres mellom kjøringene.');
  } else {
    for (const r of recurring.slice(0, 10)) {
      L.push(`- **${r.label}** (${r.agent}) — på topplista ${r.days} dager, beste plassering ${r.bestRank}`);
    }
    L.push('');
    L.push('Det som overlever flere dager fortjener en beslutning: bygg det, eller ta det ut av listene.');
  }
  L.push('');

  // --- Agenter som drar ned ---
  L.push('## Agenter som drar snittet ned');
  L.push('');
  const agentScores = new Map();
  for (const c of ordered) {
    const qc = (c.results ?? []).find((r) => r.agent === 'quality-control');
    for (const row of qc?.items ?? []) {
      const entry = agentScores.get(row.agent) ?? { agent: row.agent, name: row.name, sum: 0, n: 0 };
      entry.sum += row.meanScore;
      entry.n++;
      agentScores.set(row.agent, entry);
    }
  }
  const ranked = [...agentScores.values()]
    .map((e) => ({ ...e, mean: Math.round((e.sum / e.n) * 10) / 10 }))
    .sort((a, b) => a.mean - b.mean);

  if (ranked.length === 0) {
    L.push('Ingen kvalitetsdata registrert for perioden.');
  } else {
    for (const r of ranked.slice(0, 4)) {
      L.push(`- **${r.name}** — snitt ${r.mean} over ${r.n} sykluser`);
    }
    L.push('');
    L.push(`Sterkest: **${ranked[ranked.length - 1].name}** (${ranked[ranked.length - 1].mean}).`);
  }
  L.push('');

  // --- Neste uke ---
  L.push('## Neste uke');
  L.push('');
  const lastQc = (last.results ?? []).find((r) => r.agent === 'quality-control');
  const backlog = lastQc?.meta?.backlog ?? [];
  if (backlog.length) {
    for (const b of backlog.slice(0, 3)) {
      L.push(`${b.rank}. **${b.agent}** — ${b.action}`);
    }
  } else {
    L.push('Ingen backlog registrert. Kjør en full syklus for å få den.');
  }
  L.push('');
  L.push(`Sist prioriterte handling: **${last.nextAction?.headline ?? '–'}**`);
  L.push('');

  return L.join('\n');
}
