import express from 'express';
import cors from 'cors';
import { fetchFromMultipleSystems, generateCard } from './lib/cardGenerator.js';
import { generateLegoTask } from './lib/legoTaskGenerator.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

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

// Generate a LEGO build task
app.post('/api/lego-task', (req, res) => {
  try {
    const { difficulty, theme } = req.body || {};
    const task = generateLegoTask({ difficulty, theme });
    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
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
