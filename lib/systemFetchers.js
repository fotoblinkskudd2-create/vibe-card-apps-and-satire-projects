import { weatherDatabase, newsDatabase, cryptoDatabase, jokeDatabase } from './databases.js';

function pick(array, rng = Math.random) {
  return array[Math.floor(rng() * array.length)];
}

function simulateLatency(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function fetchWeather(input, analysis = null) {
  await simulateLatency(100);
  const rng = analysis?.rng || Math.random;

  const location = input.split(' ')[0] || 'Unknown';
  return {
    location,
    condition: pick(weatherDatabase.conditions, rng),
    vibe: pick(weatherDatabase.vibes, rng),
    forecast: pick(weatherDatabase.forecasts, rng),
    source: 'WeatherVibe™ API'
  };
}

export async function fetchNews(input, analysis = null) {
  await simulateLatency(150);
  const rng = analysis?.rng || Math.random;

  // Category-matched headlines make the satire land closer to the input
  const categoryHeadlines = newsDatabase.headlinesByCategory[analysis?.category] || [];
  const pool = [...newsDatabase.headlines, ...categoryHeadlines, ...categoryHeadlines];
  const headline = pick(pool, rng).replace('{input}', input);

  return {
    headline,
    sentiment: pick(newsDatabase.sentiments, rng),
    trend: rng() > 0.5 ? 'RISING' : 'FALLING',
    source: 'NewsBlitz™ Feed'
  };
}

export async function fetchCrypto(input, analysis = null) {
  await simulateLatency(120);
  const rng = analysis?.rng || Math.random;

  // High-intensity input reads as high-hype market conditions
  const intensity = analysis?.intensity ?? 0.5;
  const levels = intensity > 0.5
    ? cryptoDatabase.levels.filter(l => l.includes('hype') || l.includes('FOMO') || l.includes('panic') || l.includes('moon'))
    : cryptoDatabase.levels;

  return {
    symbol: pick(cryptoDatabase.symbols, rng),
    level: pick(levels.length > 0 ? levels : cryptoDatabase.levels, rng),
    trend: pick(cryptoDatabase.trends, rng),
    price: `$${Math.floor(rng() * 100000)}`,
    source: 'CryptoSatire™ Exchange'
  };
}

export async function fetchJoke(input, analysis = null) {
  await simulateLatency(80);
  const rng = analysis?.rng || Math.random;

  // Prefer the joke category that matches the detected input category
  const category = jokeDatabase.categories.includes(analysis?.category)
    ? analysis.category
    : pick(jokeDatabase.categories, rng);

  return {
    setup: pick(jokeDatabase.setups, rng),
    punchline: pick(jokeDatabase.punchlines, rng),
    category,
    source: 'JokeDB™ v3.14'
  };
}
