/**
 * Agentregister og utførelsesplan.
 *
 * Arbeidsflyten i oppdraget er en kjede, men flere ledd er faktisk uavhengige
 * av hverandre. Vi utleder bølger fra `dependsOn` og kjører hver bølge parallelt.
 * Det er poenget med et multi-agent-system: agentene arbeider samtidig der de kan.
 */

import deepResearch from './agents/01-deep-research.js';
import githubHunter from './agents/02-github-hunter.js';
import vibeBuilder from './agents/03-vibe-builder.js';
import songFactory from './agents/04-song-factory.js';
import lyricLab from './agents/05-lyric-lab.js';
import imageGenerator from './agents/06-image-generator.js';
import videoDirector from './agents/07-video-director.js';
import productInventor from './agents/08-product-inventor.js';
import patentLab from './agents/09-patent-lab.js';
import businessBuilder from './agents/10-business-builder.js';
import dailyPlanner from './agents/11-daily-planner.js';
import qualityControl from './agents/12-quality-control.js';

export const agents = [
  deepResearch,
  githubHunter,
  vibeBuilder,
  songFactory,
  lyricLab,
  imageGenerator,
  videoDirector,
  productInventor,
  patentLab,
  businessBuilder,
  dailyPlanner,
  qualityControl
];

export const agentsById = new Map(agents.map((a) => [a.id, a]));

/**
 * Topologisk lagdeling. Kaster ved sykel — en sirkulær avhengighet skal
 * oppdages ved oppstart, ikke midt i en syklus.
 */
export function buildWaves(selected = agents) {
  const ids = new Set(selected.map((a) => a.id));
  // Slå opp i utvalget, ikke i det globale registeret: kallende kode kan ha
  // byttet ut en agent (tester, delkjøringer), og da er det den erstatningen
  // som skal kjøre.
  const byId = new Map(selected.map((a) => [a.id, a]));
  const remaining = new Map(
    selected.map((a) => [a.id, a.dependsOn.filter((d) => ids.has(d))])
  );
  const done = new Set();
  const waves = [];

  while (remaining.size > 0) {
    const ready = [...remaining.entries()]
      .filter(([, deps]) => deps.every((d) => done.has(d)))
      .map(([id]) => id);

    if (ready.length === 0) {
      throw new Error(
        `Sirkulær avhengighet mellom agenter: ${[...remaining.keys()].join(', ')}`
      );
    }

    waves.push(ready.map((id) => byId.get(id)));
    for (const id of ready) {
      done.add(id);
      remaining.delete(id);
    }
  }

  return waves;
}

/** Velg et delsett av agentene ved id, med avhengigheter dratt inn automatisk. */
export function resolveSelection(idsOrNull) {
  if (!idsOrNull || idsOrNull.length === 0) return agents;

  const wanted = new Set();
  const visit = (id) => {
    if (wanted.has(id)) return;
    const agent = agentsById.get(id);
    if (!agent) throw new Error(`Ukjent agent: ${id}. Gyldige: ${[...agentsById.keys()].join(', ')}`);
    wanted.add(id);
    agent.dependsOn.forEach(visit);
  };
  idsOrNull.forEach(visit);

  return agents.filter((a) => wanted.has(a.id));
}
