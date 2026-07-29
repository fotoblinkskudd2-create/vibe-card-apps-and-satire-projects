/**
 * Iterasjonsloopen fra oppdragets hovedregel:
 *
 *   1. Finn svakheter.  2. Forbedre resultatet.  3. Fjern middelmådige ideer.
 *   4. Behold kun de beste 10 %.  5. Gjenta til kvaliteten ikke lenger øker.
 *
 * Loopen stopper når snittscoren slutter å stige mer enn `epsilon` — ikke etter
 * et fast antall runder. Det er forskjellen på å iterere og å male i sirkel.
 */

import { buildCorpusStats, scoreItem, improvementFor, byScore, elite, meanScore } from './scoring.js';
import { dedupe } from './dedupe.js';

/**
 * @param {object} params
 * @param {Array}  params.items            Startpopulasjon
 * @param {(item:any)=>string} params.textFn   Tekstflaten som scores og dedupes
 * @param {(item:any)=>object} params.hintsFn  Agentens signaler per element
 * @param {(seed:any, i:number)=>any} params.mutate  Lager en forbedret variant av et sterkt element
 * @param {number} [params.cullFraction=0.25] Andel av de svakeste som byttes ut per runde
 * @param {number} [params.maxIterations=6]
 * @param {number} [params.epsilon=0.25]     Minste forbedring i snittscore som regnes som framgang
 * @param {number} [params.eliteFraction=0.1]
 * @param {boolean} [params.dedupeEnabled=true] Slå av for agenter der elementene
 *        er faste entiteter (ett repo, én patentanalyse per produkt) — der er
 *        tekstlikhet ikke et duplikat, det er samme sjanger.
 */
export function refine({
  items,
  textFn,
  hintsFn,
  mutate = null,
  cullFraction = 0.25,
  maxIterations = 6,
  epsilon = 0.25,
  eliteFraction = 0.1,
  dedupeThreshold = 0.6,
  dedupeEnabled = true,
  targetSize = null
}) {
  let population = items.slice();
  const quota = targetSize ?? items.length;
  const history = [];
  let previousMean = -Infinity;
  let converged = false;
  let iteration = 0;
  let shortfall = 0;

  for (; iteration < maxIterations; iteration++) {
    population = scoreAll(population, textFn, hintsFn);

    let removedCount = 0;
    if (dedupeEnabled) {
      const result = dedupe(population, {
        textFn,
        rankFn: (item) => item.score.composite,
        threshold: dedupeThreshold
      });
      population = result.kept;
      removedCount = result.removedCount;

      // Kvoten er en del av leveransen. Fjerner vi duplikater, må vi fylle
      // opp igjen med nye varianter — ellers «forbedrer» vi oss til færre
      // resultater enn oppdraget krever.
      if (mutate && population.length < quota) {
        const refilled = refill(population, quota, mutate, textFn, hintsFn, dedupeThreshold, iteration);
        population = refilled.population;
        shortfall = refilled.shortfall;
      } else {
        shortfall = Math.max(0, quota - population.length);
      }
    }

    const mean = meanScore(population);
    const gain = previousMean === -Infinity ? null : Math.round((mean - previousMean) * 10) / 10;

    history.push({
      iteration: iteration + 1,
      count: population.length,
      meanScore: mean,
      gain,
      duplicatesRemoved: removedCount,
      shortfall
    });

    if (gain !== null && gain < epsilon) {
      converged = true;
      break;
    }
    previousMean = mean;

    if (!mutate || iteration === maxIterations - 1) continue;

    // Fjern de svakeste og erstatt dem med varianter avledet fra de sterkeste.
    const sorted = population.slice().sort(byScore);
    const cullCount = Math.floor(sorted.length * cullFraction);
    if (cullCount === 0) {
      converged = true;
      break;
    }
    const survivors = sorted.slice(0, sorted.length - cullCount);
    const replacements = [];
    for (let i = 0; i < cullCount; i++) {
      const seed = survivors[i % Math.max(1, Math.min(survivors.length, 12))];
      const child = mutate(seed, i + iteration * 1000);
      if (child) replacements.push(child);
    }
    population = survivors.concat(replacements);
  }

  // Siste sjanse til å nå kvoten: kulling i siste runde kan ha tatt oss under.
  if (mutate && population.length < quota) {
    const refilled = refill(population, quota, mutate, textFn, hintsFn, dedupeEnabled ? dedupeThreshold : 2, 999);
    population = refilled.population;
    shortfall = refilled.shortfall;
  }

  population = scoreAll(population, textFn, hintsFn).sort(byScore);

  return {
    items: population,
    top: elite(population, eliteFraction),
    history,
    converged,
    iterations: history.length,
    finalMean: meanScore(population),
    quota,
    shortfall: Math.max(0, quota - population.length)
  };
}

/**
 * Fyller opp til kvoten med nye varianter, uten å slippe inn nye duplikater.
 *
 * Gir opp etter et tak på forsøk framfor å løpe i evig løkke: er korpuset for
 * tynt til å produsere flere distinkte elementer, er det et signal som skal
 * synes i rapporten (`shortfall`), ikke skjules bak en uendelig loop.
 */
function refill(population, quota, mutate, textFn, hintsFn, threshold, salt) {
  const out = population.slice();
  const seen = new Set(out.map((item) => textFn(item)));
  const pool = out.slice().sort(byScore);

  const needed = quota - out.length;
  const maxAttempts = needed * 12;

  for (let attempt = 0; attempt < maxAttempts && out.length < quota; attempt++) {
    const seed = pool[attempt % Math.max(1, Math.min(pool.length, 20))] ?? out[0];
    const child = mutate(seed, attempt + salt * 1000);
    if (!child) continue;

    const text = textFn(child);
    if (seen.has(text)) continue;

    // Sjekk mot eksisterende befolkning med samme terskel som dedupe bruker.
    const candidate = scoreAll([child], textFn, hintsFn)[0];
    const merged = dedupe(out.concat(candidate), {
      textFn,
      rankFn: (item) => item.score?.composite ?? 0,
      threshold
    });
    if (merged.kept.length !== out.length + 1) continue;

    out.push(candidate);
    seen.add(text);
  }

  return { population: out, shortfall: Math.max(0, quota - out.length) };
}

function scoreAll(items, textFn, hintsFn) {
  const texts = items.map(textFn);
  const stats = buildCorpusStats(texts);
  return items.map((item, i) => {
    const score = scoreItem({ text: texts[i], hints: hintsFn(item), stats });
    return {
      ...item,
      score,
      improvements: improvementFor(score.weakest, i)
    };
  });
}
