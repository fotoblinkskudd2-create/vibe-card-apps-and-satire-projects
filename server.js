import express from 'express';
import cors from 'cors';
import { fetchFromMultipleSystems, generateCard } from './lib/cardGenerator.js';
import { createHermesRouter } from './hermes/server.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// HERMES multi-agent-system: API på /api/hermes, dashbord på /hermes
app.use('/api/hermes', createHermesRouter());
app.get('/hermes', (req, res) => res.sendFile('hermes.html', { root: 'public' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Main endpoint: fetch from multiple systems and generate card
app.post('/api/card', async (req, res) => {
  try {
    const { input } = req.body;

    if (!input || input.trim().length === 0) {
      return res.status(400).json({ error: 'Input is required' });
    }

    // Fetch data from multiple systems
    const systemData = await fetchFromMultipleSystems(input);

    // Generate satirical card
    const card = generateCard(input, systemData);

    res.json(card);
  } catch (error) {
    console.error('Error generating card:', error);
    res.status(500).json({ error: 'Failed to generate card' });
  }
});

// Get available systems info
app.get('/api/systems', (req, res) => {
  res.json({
    systems: [
      { name: 'weather', description: 'Global weather data simulator' },
      { name: 'news', description: 'News feed simulator' },
      { name: 'crypto', description: 'Cryptocurrency price simulator' },
      { name: 'jokes', description: 'Joke generator from local database' }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🎴 Vibe Card Server running on http://localhost:${PORT}`);
});
