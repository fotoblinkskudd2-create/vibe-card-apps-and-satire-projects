import { pathToFileURL } from 'node:url';
import express from 'express';
import cors from 'cors';
import { createCardFromInput } from './lib/cardGenerator.js';
import { analyzeInput } from './lib/analyzer.js';
import { CardStore } from './lib/store.js';
import { createRateLimiter } from './lib/rateLimiter.js';
import { config } from './lib/config.js';

export async function createApp({ store } = {}) {
  const app = express();
  const cardStore = store || await new CardStore({
    dataDir: config.dataDir,
    maxCards: config.maxCardsStored
  }).init();

  const startedAt = Date.now();

  app.use(cors());
  app.use(express.json({ limit: '10kb' }));
  app.use(express.static('public'));
  app.use('/api/', createRateLimiter(config.rateLimit));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
      cardsStored: cardStore.stats().totalCards
    });
  });

  // Generate a card and persist it
  app.post('/api/card', async (req, res, next) => {
    try {
      const { input } = req.body || {};

      if (typeof input !== 'string' || input.trim().length === 0) {
        return res.status(400).json({ error: 'Input is required' });
      }
      if (input.length > config.maxInputLength) {
        return res.status(400).json({
          error: `Input too long (max ${config.maxInputLength} characters)`
        });
      }

      const card = await createCardFromInput(input.trim());
      await cardStore.add(card);
      res.status(201).json(card);
    } catch (error) {
      next(error);
    }
  });

  // Persisted card history
  app.get('/api/cards', (req, res) => {
    const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
    const offset = Math.max(Number(req.query.offset) || 0, 0);
    res.json({
      cards: cardStore.list({ limit, offset }),
      total: cardStore.stats().totalCards
    });
  });

  app.delete('/api/cards/:id', async (req, res, next) => {
    try {
      const deleted = await cardStore.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Card not found' });
      }
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  });

  // Collection statistics
  app.get('/api/stats', (req, res) => {
    res.json(cardStore.stats());
  });

  // Preview how an input will be analyzed, without generating a card
  app.get('/api/analyze', (req, res) => {
    const input = String(req.query.input || '').trim();
    if (!input) {
      return res.status(400).json({ error: 'Query parameter "input" is required' });
    }
    const { seed, ...analysis } = analyzeInput(input.slice(0, config.maxInputLength));
    res.json(analysis);
  });

  // Available systems info
  app.get('/api/systems', (req, res) => {
    res.json({
      systems: [
        { name: 'weather', description: 'Global weather data simulator' },
        { name: 'news', description: 'News feed simulator with category-aware headlines' },
        { name: 'crypto', description: 'Cryptocurrency price simulator' },
        { name: 'jokes', description: 'Joke generator from local database' }
      ]
    });
  });

  app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
  });

  // Express requires the 4-arg signature to register an error handler
  app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

// Start the server unless imported by tests
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const app = await createApp();
  app.listen(config.port, config.host, () => {
    console.log(`🎴 Vibe Card Server running on http://localhost:${config.port}`);
  });
}
