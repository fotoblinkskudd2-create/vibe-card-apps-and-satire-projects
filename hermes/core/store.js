/**
 * Lagring av syklusresultater.
 *
 * Layout:
 *   output/<dato>/cycle.json        hele syklusen, maskinlesbar
 *   output/<dato>/<agent>.json      per agent
 *   output/<dato>/daglig-rapport.md
 *   output/<dato>/ukentlig-rapport.md   (kun søndager, eller ved --weekly)
 *   output/latest.json              peker til siste syklus, brukt av dashbordet
 */

import { mkdir, writeFile, readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

export function outputRoot(cwd = process.cwd()) {
  return process.env.HERMES_OUTPUT_DIR || path.join(cwd, 'output');
}

export async function writeCycle(cycle, { root = outputRoot(), reports = {} } = {}) {
  const dir = path.join(root, cycle.date);
  await mkdir(dir, { recursive: true });

  const written = [];

  await writeJson(path.join(dir, 'cycle.json'), cycle);
  written.push(path.join(dir, 'cycle.json'));

  for (const result of cycle.results) {
    const file = path.join(dir, `${result.agent}.json`);
    await writeJson(file, result);
    written.push(file);
  }

  for (const [name, content] of Object.entries(reports)) {
    if (!content) continue;
    const file = path.join(dir, name);
    await writeFile(file, content, 'utf8');
    written.push(file);
  }

  await writeJson(path.join(root, 'latest.json'), {
    date: cycle.date,
    seed: cycle.seed,
    generatedAt: cycle.generatedAt,
    dashboard: cycle.dashboard,
    kpi: cycle.kpi,
    priorities: cycle.priorities,
    todo: cycle.todo,
    nextAction: cycle.nextAction
  });
  written.push(path.join(root, 'latest.json'));

  return { dir, written };
}

export async function readLatest({ root = outputRoot() } = {}) {
  const file = path.join(root, 'latest.json');
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

export async function readCycle(date, { root = outputRoot() } = {}) {
  const file = path.join(root, date, 'cycle.json');
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

/** Datoene det finnes sykluser for, nyeste først. */
export async function listCycles({ root = outputRoot() } = {}) {
  if (!existsSync(root)) return [];
  const entries = await readdir(root, { withFileTypes: true });
  return entries
    .filter((e) => e.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(e.name))
    .map((e) => e.name)
    .sort()
    .reverse();
}

/** Siste n sykluser, brukt av ukesrapporten. */
export async function readRecentCycles(n = 7, { root = outputRoot() } = {}) {
  const dates = await listCycles({ root });
  const out = [];
  for (const date of dates.slice(0, n)) {
    const cycle = await readCycle(date, { root });
    if (cycle) out.push(cycle);
  }
  return out;
}

async function writeJson(file, data) {
  await writeFile(file, JSON.stringify(data, null, 2), 'utf8');
}
