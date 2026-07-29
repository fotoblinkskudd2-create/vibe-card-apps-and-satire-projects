/**
 * Agent 12 — Quality Control.
 *
 * Evaluerer alle resultater på tvers av agentene. De enkelte elementene er
 * allerede scoret i iterasjonsloopen; denne agenten gjør det ingen enkeltagent
 * kan gjøre selv:
 *
 *   - sjekker at kvotene faktisk er levert
 *   - sammenligner agentene mot hverandre på samme akser
 *   - finner de svakeste elementene som fortsatt ligger i leveransen
 *   - skriver en forbedringsbacklog for neste syklus
 */

import { AXES, meanScore, byScore } from '../core/scoring.js';

export default {
  id: 'quality-control',
  number: 12,
  name: 'Quality Control',
  kind: 'quality',
  dependsOn: [
    'deep-research', 'github-hunter', 'vibe-builder', 'song-factory', 'lyric-lab',
    'image-generator', 'video-director', 'product-inventor', 'patent-lab',
    'business-builder', 'daily-planner'
  ],
  defaultTarget: 0,

  async run(ctx) {
    const reviewed = [];

    for (const [agentId, result] of Object.entries(ctx.inputs)) {
      if (!result || agentId === this.id) continue;
      const scored = result.items.filter((i) => i.score);
      const quotaTarget = result.meta?.target ?? null;

      const axisMeans = {};
      for (const axis of AXES) {
        axisMeans[axis.id] = scored.length
          ? Math.round((scored.reduce((s, i) => s + (i.score.axes[axis.id] ?? 0), 0) / scored.length) * 10) / 10
          : null;
      }

      const sorted = scored.slice().sort(byScore);
      const weakest = sorted.slice(-3).reverse();

      reviewed.push({
        agent: agentId,
        name: result.name,
        kind: result.kind,
        produced: result.items.length,
        target: quotaTarget,
        quotaMet: quotaTarget === null || result.items.length >= quotaTarget,
        meanScore: meanScore(scored),
        axisMeans,
        weakestAxis: weakestAxis(axisMeans),
        iterations: result.meta?.refinement?.length ?? 0,
        converged: result.meta?.converged ?? null,
        duplicatesRemoved: (result.meta?.refinement ?? []).reduce((s, r) => s + (r.duplicatesRemoved ?? 0), 0),
        bestItem: sorted[0] ? { id: sorted[0].id, score: sorted[0].score.composite, label: labelOf(sorted[0]) } : null,
        weakestItems: weakest.map((i) => ({
          id: i.id,
          score: i.score.composite,
          label: labelOf(i),
          improvements: i.improvements ?? []
        }))
      });
    }

    reviewed.sort((a, b) => b.meanScore - a.meanScore);

    const backlog = buildBacklog(reviewed);
    const overall = reviewed.length
      ? Math.round((reviewed.reduce((s, r) => s + r.meanScore, 0) / reviewed.length) * 10) / 10
      : 0;

    return {
      agent: this.id,
      number: this.number,
      name: this.name,
      kind: this.kind,
      items: reviewed,
      top: reviewed.slice(0, 3),
      meta: {
        produced: reviewed.length,
        overallScore: overall,
        quotaFailures: reviewed.filter((r) => !r.quotaMet).map((r) => r.agent),
        strongest: reviewed[0]?.agent ?? null,
        weakest: reviewed[reviewed.length - 1]?.agent ?? null,
        totalDuplicatesRemoved: reviewed.reduce((s, r) => s + r.duplicatesRemoved, 0),
        backlog,
        axes: AXES.map((a) => ({ id: a.id, label: a.label, weight: a.weight }))
      }
    };
  }
};

function weakestAxis(axisMeans) {
  const entries = Object.entries(axisMeans).filter(([, v]) => v !== null);
  if (entries.length === 0) return null;
  return entries.sort((a, b) => a[1] - b[1])[0][0];
}

/** Konkret forbedringsbacklog: hvilken agent, hvilken akse, hva som må endres. */
function buildBacklog(reviewed) {
  const AXIS_FIX = {
    originality: 'utvid korpuset eller senk dedupe-terskelen — produksjonen ligner for mye på seg selv',
    utility: 'krev et målbart utfall i hvert element før det slippes gjennom',
    feasibility: 'legg inn et første steg som kan gjøres på én dag',
    commercial: 'knytt hvert element til et budsjett noen allerede eier',
    riskInverse: 'gjør risikoen eksplisitt i elementet, ikke bare i scoren',
    speed: 'kutt omfanget — elementene krever mer enn én arbeidsøkt'
  };

  return reviewed
    .filter((r) => r.weakestAxis)
    .sort((a, b) => (a.axisMeans[a.weakestAxis] ?? 0) - (b.axisMeans[b.weakestAxis] ?? 0))
    .slice(0, 6)
    .map((r, i) => ({
      rank: i + 1,
      agent: r.agent,
      axis: r.weakestAxis,
      axisScore: r.axisMeans[r.weakestAxis],
      action: AXIS_FIX[r.weakestAxis] ?? 'gjør elementene mer konkrete'
    }));
}

function labelOf(item) {
  return item.title ?? item.name ?? item.productName ?? item.slug ?? item.text ?? item.id;
}
