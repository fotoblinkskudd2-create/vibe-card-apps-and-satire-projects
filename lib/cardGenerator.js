import {
  fetchWeather,
  fetchNews,
  fetchCrypto,
  fetchJoke
} from './systemFetchers.js';

export async function fetchFromMultipleSystems(input) {
  try {
    const results = await Promise.all([
      fetchWeather(input),
      fetchNews(input),
      fetchCrypto(input),
      fetchJoke(input)
    ]);

    return {
      weather: results[0],
      news: results[1],
      crypto: results[2],
      joke: results[3]
    };
  } catch (error) {
    console.error('Error fetching from systems:', error);
    throw error;
  }
}

export function generateCard(userInput, systemData) {
  const satireTemplates = [
    `🎯 "${userInput}" spotted in ${systemData.weather.location}! Weather there is ${systemData.weather.condition}. Coincidence? I think not.`,

    `📰 BREAKING: "${userInput}" trends on news. Markets react: ${systemData.crypto.symbol} ${systemData.crypto.trend}. Experts baffled.`,

    `🌍 URGENT: "${userInput}" detected. Current vibe: ${systemData.weather.vibe}. News headline: "${systemData.news.headline}". The simulation is accelerating.`,

    `💭 "${userInput}" × ${systemData.joke.category} = ${systemData.joke.punchline} (This is financial advice)`,

    `🔮 Fortune: "${userInput}" combined with ${systemData.crypto.symbol} momentum suggests ${systemData.weather.forecast}. Your horoscope: ${systemData.news.sentiment}`,

    `⚡ SYSTEM ALERT: Input "${userInput}" resonates with:\n   • Weather: ${systemData.weather.vibe}\n   • News sentiment: ${systemData.news.sentiment}\n   • Crypto chaos: ${systemData.crypto.level}\n   → Result: ${systemData.joke.setup}`
  ];

  const randomTemplate = satireTemplates[Math.floor(Math.random() * satireTemplates.length)];

  return {
    id: Date.now(),
    input: userInput,
    card: randomTemplate,
    timestamp: new Date().toISOString(),
    sources: {
      weather: systemData.weather.source,
      news: systemData.news.source,
      crypto: systemData.crypto.source,
      joke: systemData.joke.source
    }
  };
}
