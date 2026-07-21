import crypto from 'node:crypto';
import {
  fetchWeather,
  fetchNews,
  fetchCrypto,
  fetchJoke
} from './systemFetchers.js';
import { fallbackData } from './databases.js';
import { analyzeInput, createSeededRandom } from './analyzer.js';

const SYSTEMS = ['weather', 'news', 'crypto', 'joke'];

// Rarity roll: same input + time bucket rolls fresh each generation via Math.random
const RARITIES = [
  { name: 'legendary', chance: 0.04, emoji: '🌟' },
  { name: 'epic', chance: 0.12, emoji: '🔮' },
  { name: 'rare', chance: 0.30, emoji: '💠' },
  { name: 'common', chance: 1.0, emoji: '🎴' }
];

export function rollRarity(rng = Math.random) {
  const roll = rng();
  let cumulative = 0;
  for (const rarity of RARITIES) {
    cumulative += rarity.chance;
    if (roll < cumulative) return rarity;
  }
  return RARITIES[RARITIES.length - 1];
}

// One system failing must never sink the whole card — fall back per system.
export async function fetchFromMultipleSystems(input, analysis = null) {
  const results = await Promise.allSettled([
    fetchWeather(input, analysis),
    fetchNews(input, analysis),
    fetchCrypto(input, analysis),
    fetchJoke(input, analysis)
  ]);

  const data = {};
  const failures = [];

  results.forEach((result, i) => {
    const system = SYSTEMS[i];
    if (result.status === 'fulfilled') {
      data[system] = result.value;
    } else {
      data[system] = fallbackData[system];
      failures.push(system);
      console.error(`System "${system}" failed:`, result.reason?.message || result.reason);
    }
  });

  return { data, failures };
}

function buildTemplates(userInput, systemData, analysis) {
  const base = [
    `🎯 "${userInput}" spotted in ${systemData.weather.location}! Weather there is ${systemData.weather.condition}. Coincidence? I think not.`,

    `📰 BREAKING: "${userInput}" trends on news. Markets react: ${systemData.crypto.symbol} ${systemData.crypto.trend}. Experts baffled.`,

    `🌍 URGENT: "${userInput}" detected. Current vibe: ${systemData.weather.vibe}. News headline: "${systemData.news.headline}". The simulation is accelerating.`,

    `💭 "${userInput}" × ${systemData.joke.category} = ${systemData.joke.punchline} (This is financial advice)`,

    `🔮 Fortune: "${userInput}" combined with ${systemData.crypto.symbol} momentum suggests ${systemData.weather.forecast}. Your horoscope: ${systemData.news.sentiment}`,

    `⚡ SYSTEM ALERT: Input "${userInput}" resonates with:\n   • Weather: ${systemData.weather.vibe}\n   • News sentiment: ${systemData.news.sentiment}\n   • Crypto chaos: ${systemData.crypto.level}\n   → Result: ${systemData.joke.setup}`
  ];

  const byCategory = {
    crypto: [
      `📉 "${userInput}" analysis complete: ${systemData.crypto.symbol} at ${systemData.crypto.price}, hype level "${systemData.crypto.level}". Recommendation: ${systemData.crypto.trend}. Not financial advice. Definitely not.`,
      `💎 Whale alert: "${userInput}" moved markets. Sentiment: ${systemData.news.sentiment}. Weather in ${systemData.weather.location}: ${systemData.weather.condition}. Correlation confirmed by vibes.`
    ],
    tech: [
      `🤖 "${userInput}" has been disrupted. New stack: ${systemData.crypto.symbol}-driven, ${systemData.weather.vibe} architecture. Q: ${systemData.joke.setup} A: ${systemData.joke.punchline}`,
      `🚀 Product launch: "${userInput}" 2.0 — now with ${systemData.weather.condition}. Early reviews: "${systemData.news.sentiment}". Roadmap: ${systemData.weather.forecast}.`
    ],
    weather: [
      `🌦️ Extended forecast for "${userInput}": ${systemData.weather.condition}, trending ${systemData.news.trend}. Long term: ${systemData.weather.forecast}. Dress accordingly.`
    ],
    finance: [
      `📊 Quarterly report on "${userInput}": outlook ${systemData.news.sentiment}, exposure to ${systemData.crypto.symbol} at "${systemData.crypto.level}". Auditors note: ${systemData.joke.punchline}`
    ],
    existential: [
      `🕳️ Deep thought: "${userInput}". The universe responds with ${systemData.weather.vibe}. ${systemData.joke.setup} ${systemData.joke.punchline} Forecast: ${systemData.weather.forecast}.`
    ]
  };

  const extras = byCategory[analysis?.category] || [];
  // Category templates get double weight so relevant satire shows up more often
  return [...base, ...extras, ...extras];
}

export function generateCard(userInput, systemData, options = {}) {
  const analysis = options.analysis || analyzeInput(userInput);
  const failures = options.failures || [];
  const rarity = rollRarity();

  // Deterministic seed picks the template family; rarity stays a fresh roll
  const seededRng = createSeededRandom(analysis.seed + (options.variant ?? Date.now()) % 997);
  const templates = buildTemplates(userInput, systemData, analysis);
  const card = templates[Math.floor(seededRng() * templates.length)];

  return {
    id: crypto.randomUUID(),
    input: userInput,
    card,
    rarity: rarity.name,
    rarityEmoji: rarity.emoji,
    category: analysis.category,
    intensity: analysis.intensity,
    degraded: failures,
    timestamp: new Date().toISOString(),
    sources: {
      weather: systemData.weather.source,
      news: systemData.news.source,
      crypto: systemData.crypto.source,
      joke: systemData.joke.source
    }
  };
}

// Full pipeline: analyze → fetch (resilient) → generate
export async function createCardFromInput(input) {
  const analysis = analyzeInput(input);
  analysis.rng = createSeededRandom(analysis.seed);

  const { data, failures } = await fetchFromMultipleSystems(input, analysis);
  return generateCard(input, data, { analysis, failures });
}
