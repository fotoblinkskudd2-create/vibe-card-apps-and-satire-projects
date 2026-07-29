/**
 * HTTP-flate for HERMES. Monteres på den eksisterende Express-serveren.
 *
 * Endepunktene leser fra output/ på disk — de kjører ikke sykluser selv, med
 * ett unntak: POST /api/hermes/run, som er bevisst begrenset til én kjøring om
 * gangen. En full syklus tar sekunder og skriver til filsystemet; to samtidige
 * kjøringer ville skrevet over hverandre.
 */

import express from 'express';
import { MasterAgent, today } from './master.js';
import { renderDailyReport } from './reports/daily.js';
import { renderWeeklyReport } from './reports/weekly.js';
import { writeCycle, readLatest, readCycle, listCycles, readRecentCycles } from './core/store.js';
import { agents } from './registry.js';

export function createHermesRouter() {
  const router = express.Router();
  let running = null;

  router.get('/agents', (req, res) => {
    res.json({
      agents: agents.map((a) => ({
        id: a.id,
        number: a.number,
        name: a.name,
        kind: a.kind,
        dependsOn: a.dependsOn,
        defaultTarget: a.defaultTarget
      }))
    });
  });

  router.get('/plan', (req, res) => {
    const master = new MasterAgent({
      date: String(req.query.date ?? today()),
      logger: quietLogger()
    });
    res.json(master.plan());
  });

  router.get('/latest', async (req, res) => {
    const latest = await readLatest();
    if (!latest) {
      return res.status(404).json({
        error: 'Ingen syklus kjørt ennå',
        hint: 'Kjør: npm run hermes'
      });
    }
    res.json(latest);
  });

  router.get('/cycles', async (req, res) => {
    res.json({ dates: await listCycles() });
  });

  router.get('/cycle/:date', async (req, res) => {
    const cycle = await readCycle(req.params.date);
    if (!cycle) return res.status(404).json({ error: `Ingen syklus for ${req.params.date}` });
    res.json(cycle);
  });

  /** Full syklus, uten agentenes rådata — nyttig for dashbordet. */
  router.get('/cycle/:date/summary', async (req, res) => {
    const cycle = await readCycle(req.params.date);
    if (!cycle) return res.status(404).json({ error: `Ingen syklus for ${req.params.date}` });
    res.json({
      date: cycle.date,
      seed: cycle.seed,
      generatedAt: cycle.generatedAt,
      dashboard: cycle.dashboard,
      kpi: cycle.kpi,
      priorities: cycle.priorities,
      todo: cycle.todo,
      nextAction: cycle.nextAction,
      crossDuplicates: cycle.crossDuplicates,
      failures: cycle.failures
    });
  });

  /** Elementene fra én agent i én syklus, paginert. */
  router.get('/cycle/:date/agent/:agent', async (req, res) => {
    const cycle = await readCycle(req.params.date);
    if (!cycle) return res.status(404).json({ error: `Ingen syklus for ${req.params.date}` });

    const result = cycle.results.find((r) => r.agent === req.params.agent);
    if (!result) return res.status(404).json({ error: `Agent ${req.params.agent} kjørte ikke denne syklusen` });

    const limit = Math.min(Number(req.query.limit ?? 25), 200);
    const offset = Math.max(Number(req.query.offset ?? 0), 0);
    const onlyTop = req.query.top === '1';
    const source = onlyTop ? (result.top ?? []) : result.items;

    res.json({
      agent: result.agent,
      name: result.name,
      kind: result.kind,
      total: source.length,
      offset,
      limit,
      meta: result.meta,
      items: source.slice(offset, offset + limit)
    });
  });

  router.get('/report/:date', async (req, res) => {
    const cycle = await readCycle(req.params.date);
    if (!cycle) return res.status(404).type('text/plain').send(`Ingen syklus for ${req.params.date}`);
    res.type('text/markdown').send(renderDailyReport(cycle));
  });

  router.get('/report/:date/weekly', async (req, res) => {
    const cycles = await readRecentCycles(7);
    const upTo = cycles.filter((c) => c.date <= req.params.date);
    res.type('text/markdown').send(renderWeeklyReport(upTo));
  });

  router.post('/run', async (req, res) => {
    if (running) {
      return res.status(409).json({ error: 'En syklus kjører allerede', startedAt: running.startedAt });
    }

    const { date = today(), seed = null, only = null, quick = false } = req.body ?? {};
    const targets = quick
      ? { research: 20, repos: 20, mvps: 5, songs: 20, lyrics: 20, images: 20, videos: 20, products: 20, tasks: 20 }
      : {};

    running = { startedAt: new Date().toISOString() };
    try {
      const master = new MasterAgent({
        date: String(date),
        seed,
        only: Array.isArray(only) ? only : null,
        targets,
        logger: quietLogger()
      });
      const cycle = await master.runCycle();
      await writeCycle(cycle, { reports: { 'daglig-rapport.md': renderDailyReport(cycle) } });

      res.json({
        date: cycle.date,
        seed: cycle.seed,
        dashboard: cycle.dashboard,
        kpi: cycle.kpi,
        priorities: cycle.priorities,
        todo: cycle.todo,
        nextAction: cycle.nextAction
      });
    } catch (error) {
      res.status(500).json({ error: String(error?.message ?? error) });
    } finally {
      running = null;
    }
  });

  return router;
}

/** Serveren skal ikke spamme konsollen med agentlogg per HTTP-kall. */
function quietLogger() {
  return { log: () => {}, error: (...args) => console.error(...args) };
}
