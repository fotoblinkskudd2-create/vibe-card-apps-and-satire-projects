/**
 * Agent 11 — Daily Planner.
 *
 * 50 oppgaver fordelt på 14 spor. Hver oppgave tar 5-30 minutter og har
 * prioritet og forventet verdi.
 *
 * Plassholderne i malene fylles fra dagens faktiske resultater — planen sier
 * «klon ollama/ollama», ikke «se på et repo». En plan som ikke peker på noe
 * konkret blir ikke gjort.
 */

import { taskTracks, valueWeights } from '../data/tasks.js';
import { pick, cycle } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';

export default {
  id: 'daily-planner',
  number: 11,
  name: 'Daily Planner',
  kind: 'task',
  dependsOn: ['deep-research', 'github-hunter', 'vibe-builder', 'song-factory', 'image-generator', 'product-inventor'],
  defaultTarget: 50,

  async run(ctx) {
    const target = ctx.targets.tasks ?? this.defaultTarget;
    const slots = fillSlots(ctx);
    const plan = distribute(taskTracks, target);

    const items = [];
    let n = 0;
    for (const { track, count } of plan) {
      for (let k = 0; k < count; k++, n++) {
        items.push(build(ctx, track, slots, n, k));
      }
    }

    // Sorter etter prioritet, så etter tid — korte høyverdioppgaver først.
    items.sort((a, b) => b.priorityScore - a.priorityScore || a.minutes - b.minutes);
    items.forEach((item, i) => { item.order = i + 1; });

    const totalMinutes = items.reduce((s, t) => s + t.minutes, 0);

    return {
      agent: this.id,
      number: this.number,
      name: this.name,
      kind: this.kind,
      items,
      top: items.slice(0, 10),
      meta: {
        target,
        produced: items.length,
        totalMinutes,
        totalHours: Math.round((totalMinutes / 60) * 10) / 10,
        tracks: plan.map((p) => ({ track: p.track.name, count: p.count })),
        note: `Full liste er ${Math.round(totalMinutes / 60)} timer. Den er et utvalgsgrunnlag, ikke en dagsorden — ta topp 10 først.`
      }
    };
  }
};

/** Konkrete referanser fra dagens produksjon, som fyller {plassholdere}. */
function fillSlots(ctx) {
  const research = ctx.inputs['deep-research']?.top ?? [];
  const repos = ctx.inputs['github-hunter']?.items ?? [];
  const mvps = ctx.inputs['vibe-builder']?.top ?? [];
  const songs = ctx.inputs['song-factory']?.top ?? [];
  const images = ctx.inputs['image-generator']?.top ?? [];
  const products = ctx.inputs['product-inventor']?.items ?? [];

  return {
    research: research.map((r) => r.title),
    problem: research.map((r) => lower(r.biggestProblem)),
    opportunity: research.map((r) => lower(r.biggestOpportunity)),
    repo: repos.slice(0, 20).map((r) => r.slug),
    mvp: mvps.map((m) => m.name),
    song: songs.map((s) => s.title),
    genre: songs.map((s) => s.genre),
    image: images.map((i) => i.title),
    product: products.slice(0, 20).map((p) => p.name)
  };
}

function distribute(tracks, target) {
  const totalQuota = tracks.reduce((s, t) => s + t.quota, 0);
  const plan = tracks.map((track) => ({
    track,
    count: Math.max(1, Math.round((track.quota / totalQuota) * target))
  }));
  let diff = target - plan.reduce((s, p) => s + p.count, 0);
  for (let i = 0; diff !== 0; i = (i + 1) % plan.length) {
    if (diff > 0) { plan[i].count++; diff--; }
    else if (plan[i].count > 1) { plan[i].count--; diff++; }
  }
  return plan;
}

function build(ctx, track, slots, globalIndex, indexInTrack) {
  const template = cycle(track.templates, indexInTrack);
  const text = interpolate(ctx, template.text, slots, globalIndex);
  const value = template.value;
  const minutes = template.min;

  // Prioritet: verdi først, men korte oppgaver løftes — de blir faktisk gjort.
  const priorityScore = Math.round(
    (valueWeights[value] ?? 0.5) * 100 - minutes * 0.8
  );

  return {
    id: contentId('task', `${track.id}-${text}-${globalIndex}`),
    track: track.name,
    trackId: track.id,
    text,
    minutes,
    expectedValue: value,
    priority: priorityLabel(priorityScore),
    priorityScore,
    done: false
  };
}

/** Bytter {plassholder} mot faktisk innhold. Mangler innholdet, faller vi
 *  tilbake til en generisk, men fortsatt handlingsrettet formulering. */
function interpolate(ctx, text, slots, seed) {
  return text.replace(/\{(\w+)\}/g, (match, key) => {
    const pool = slots[key];
    if (!pool || pool.length === 0) return FALLBACK[key] ?? match;
    return cycle(pool, seed + key.length);
  });
}

const FALLBACK = {
  research: 'dagens viktigste forskningsfunn',
  problem: 'problemet du hørte om sist fra en faktisk bruker',
  opportunity: 'muligheten du noterte i går',
  repo: 'repoet øverst på dagens liste',
  mvp: 'MVP-en med høyest score',
  song: 'sangen du har liggende halvferdig',
  genre: 'sjangeren du kan minst om',
  image: 'bildekonseptet du likte best',
  product: 'produktet øverst på lista'
};

function priorityLabel(score) {
  if (score >= 70) return 'P1';
  if (score >= 45) return 'P2';
  if (score >= 20) return 'P3';
  return 'P4';
}

function lower(s) {
  return String(s).charAt(0).toLowerCase() + String(s).slice(1);
}
