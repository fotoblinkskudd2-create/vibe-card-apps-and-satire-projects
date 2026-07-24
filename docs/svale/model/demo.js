#!/usr/bin/env node
/**
 * SVALE — demonstrasjon av holdbarhetsmodellen.
 *
 *   node docs/svale/model/demo.js
 *
 * Skriver ut fire ting:
 *   1. Holdbarhet per matvare, vanlig kjøkken mot SVALE
 *   2. Bakervarer, der mugg og staling trekker i hver sin retning
 *   3. En realistisk døgnsyklus med kjøleskapsdøren som åpnes
 *   4. Respirasjonsmåling: hvordan poden leser matens faktiske alder
 */

import {
  shelfLifeDays,
  integrateShelfLife,
  breadShelfLife,
  respirationRate,
  respirationClass,
  atmosphereFactor
} from './kinetics.js';
import { profiles, scenarios } from './profiles.js';

const line = (c = '─') => console.log(c.repeat(74));
const pad = (s, n) => String(s).padEnd(n);
const padL = (s, n) => String(s).padStart(n);

// ── 1. Holdbarhet per matvare ────────────────────────────────────────────
console.log('\nSVALE — HOLDBARHETSMODELL\n');
line('═');
console.log('1. FORVENTET HOLDBARHET (modellestimat, dager)\n');

const comparisons = [
  ['spinat', 'vanligKjoleskap', 'svaleGront'],
  ['ruccola', 'vanligKjoleskap', 'svaleGront'],
  ['brokkoli', 'vanligKjoleskap', 'svaleGront'],
  ['bringebaer', 'plastboks', 'svaleBaer'],
  ['jordbaer', 'plastboks', 'svaleBaer'],
  ['basilikum', 'vanligKjoleskap', 'svaleSval'],
  ['tomat', 'vanligKjoleskap', 'svaleSval'],
  ['avokado', 'benkeplate', 'svaleSval'],   // referansen er spiseklar frukt, ikke umoden
  ['kylling', 'vanligKjoleskap', 'svaleProtein'],
  ['middagsrester', 'vanligKjoleskap', 'svaleProtein']
];

console.log(
  pad('Matvare', 16) + pad('Referanse', 26) + padL('Vanlig', 8) +
  padL('SVALE', 8) + padL('Faktor', 9)
);
line();

for (const [key, baseKey, svaleKey] of comparisons) {
  const p = profiles[key];
  const before = shelfLifeDays(p, scenarios[baseKey]);
  let after = shelfLifeDays(p, scenarios[svaleKey]);

  // Sikkerhetssperrene i kapittel 8.2 overstyrer modellen for kjøtt og rester:
  // uansett hva kinetikken sier, er programmet hardt tidsbegrenset.
  let capped = false;
  if (p.maxProgramHours && after > p.maxProgramHours / 24) {
    after = p.maxProgramHours / 24;
    capped = true;
  }

  console.log(
    pad(p.navn, 16) +
    pad(scenarios[baseKey].label, 26) +
    padL(before.toFixed(1), 8) +
    padL(after.toFixed(1) + (capped ? '*' : ''), 8) +
    padL((after / before).toFixed(1) + 'x', 9)
  );
}
console.log('\n* Begrenset av sikkerhetssperren, ikke av kinetikken (README 8.2).');

// ── 2. Bakervarer ────────────────────────────────────────────────────────
console.log('');
line('═');
console.log('2. BRØD — to prosesser med motsatt temperaturavhengighet\n');

const breadCases = [
  ['Brødboks, 21 °C', { tempC: 21 }],
  ['Kjøleskap, 4 °C', { tempC: 4, sealed: true }],
  ['Fryser, -18 °C', { tempC: -18, sealed: true }],
  ['SVALE Bakst, 21 °C, forseglet', { tempC: 21, sealed: true }],
  ['SVALE Bakst + etanol-emitter', { tempC: 21, sealed: true, ethanolEmitter: true }],
  ['SVALE Bakst + 40 % CO2', { tempC: 21, sealed: true, co2Pct: 40 }]
];

console.log(
  pad('Betingelse', 34) + padL('Muggfritt', 11) + padL('Staling', 10) +
  padL('Brukbart', 10) + '  Begrenses av'
);
line();
for (const [label, cond] of breadCases) {
  const r = breadShelfLife(cond);
  console.log(
    pad(label, 34) +
    padL(r.moldFreeDays.toFixed(1) + ' d', 11) +
    padL(r.stalingLimitDays.toFixed(1) + ' d', 10) +
    padL(r.usableDays.toFixed(1) + ' d', 10) +
    '  ' + r.limitedBy
  );
}
console.log('\nTo ting faller ut av dette, og den andre var ikke opplagt på forhånd:');
console.log('  1. Kjøleskapet stopper muggen og fremskynder stalingen. Det er feil');
console.log('     bytte, og grunnen til at Bakst-poden står på benken.');
console.log('  2. Så snart muggen er under kontroll, blir STALING den begrensende');
console.log('     faktoren rundt dag 6. Muggkontroll alene kjøper altså ikke 12');
console.log('     spiselige dager. Derfor er nedfrysingsvarselet i appen ikke en');
console.log('     ekstrafunksjon — det er det fysikken krever for å komme videre.');

// ── 3. Døgnsyklus med døråpninger ────────────────────────────────────────
console.log('');
line('═');
console.log('3. EN UKE MED SPINAT — integrert over faktiske forhold\n');

// Kjøleskapsdøren åpnes ca. 8 ganger daglig. Uten termisk masse svinger
// temperaturen 4 -> 11 °C i noen minutter hver gang; poden demper det.
const uke = (podded) => {
  const segs = [];
  for (let dag = 0; dag < 7; dag++) {
    segs.push({
      label: `dag ${dag + 1} lukket`,
      hours: 23.2,
      tempC: podded ? 4.0 : 4.5,
      rh: podded ? 96 : 45,
      o2Kpa: podded ? 5 : 20.9,
      co2Kpa: podded ? 10 : 0.04,
      ethylenePpm: podded ? 0.002 : 0.05,
      sanitised: podded
    });
    segs.push({
      label: `dag ${dag + 1} døråpninger`,
      hours: 0.8,
      tempC: podded ? 6.5 : 11.0,   // faseskiftekapselen demper utslaget
      rh: podded ? 94 : 40,
      o2Kpa: podded ? 6 : 20.9,
      co2Kpa: podded ? 9 : 0.04,
      ethylenePpm: podded ? 0.004 : 0.08,
      sanitised: podded
    });
  }
  return segs;
};

for (const [label, podded] of [['Vanlig kjøleskap', false], ['SVALE Grønt-pod', true]]) {
  const r = integrateShelfLife(profiles.spinat, uke(podded));
  const status = r.consumed >= 1 ? 'FORBI HOLDBARHET' : `${r.remainingDays} dager igjen`;
  console.log(
    pad(label, 22) +
    pad(`etter 7 døgn: ${(r.consumed * 100).toFixed(0)} % av livet brukt`, 38) +
    status
  );
}

console.log('\nDøråpningene utgjør 3,3 % av tiden. Andel av tapet de står for:');
for (const [label, podded] of [['  Vanlig kjøleskap', false], ['  SVALE Grønt-pod', true]]) {
  const r = integrateShelfLife(profiles.spinat, uke(podded));
  const dor = r.breakdown.filter((b) => b.label.includes('døråpninger'));
  const sum = dor.reduce((a, b) => a + b.lossPct, 0);
  const tot = r.breakdown.reduce((a, b) => a + b.lossPct, 0);
  console.log(`${pad(label, 22)}${((sum / tot) * 100).toFixed(1)} %`);
}
console.log('\nEffekten er reell, men beskjeden — faseskiftekapselen i podveggen er');
console.log('en marginalforbedring, ikke en bærebjelke. Verdt å si høyt, siden');
console.log('"beskytter mot temperatursvingninger" er en lett påstand å overdrive.');

// ── 4. Respirasjonsmåling ────────────────────────────────────────────────
console.log('');
line('═');
console.log('4. HVA PODEN FAKTISK MÅLER\n');

console.log('Grønt-pod, 3,8 L, 250 g spinat, 3,3 L fritt hodevolum.');
console.log('Ventilen stenges i et 2-timers målevindu — ved likevekt lufter membranen');
console.log('ut CO2 like fort som den dannes, så raten er bare synlig når poden er lukket.\n');

const målinger = [
  ['Fersk spinat i luft, dag 1', 0.40, 0.93, 2.0],
  ['Etter at MA har satt seg, dag 2', 8.90, 9.20, 2.0],
  ['Begynnende gjæring, avvik', 0.40, 1.23, 2.0]
];

console.log(pad('Måling', 34) + padL('mL CO2/kg·t', 13) + '  Klasse');
line();
for (const [label, start, slutt, timer] of målinger) {
  const rr = respirationRate(start, slutt, timer, 3.3, 0.25);
  const k = respirationClass(rr);
  console.log(pad(label, 34) + padL(rr.toFixed(1), 13) + `  ${k.klasse} (${k.forventetLiv})`);
}

console.log('\nDette er hele forskjellen på SVALE og en trykt dato: raten faller');
console.log('når MA-atmosfæren har satt seg, og det er en observasjon — ikke et anslag.\n');

console.log('Atmosfærens effekt på respirasjon (Michaelis-Menten, Km=2, Ki=10):');
for (const [o2, co2] of [[20.9, 0.04], [10, 5], [5, 10], [3, 15], [2, 20]]) {
  const f = atmosphereFactor(o2, co2);
  const bar = '█'.repeat(Math.round(f * 34));
  console.log(`  ${padL(o2, 4)} % O2 / ${padL(co2, 5)} % CO2  ${f.toFixed(2)}  ${bar}`);
}
console.log('\nUnder 2 % O2 går vevet over til anaerob gjæring. Det er en hard');
console.log('nedre grense i fastvaren, ikke en innstilling.\n');
line('═');
