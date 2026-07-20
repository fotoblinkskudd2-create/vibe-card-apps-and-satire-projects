import { weatherDatabase, newsDatabase, cryptoDatabase, jokeDatabase, adDatabase } from './databases.js';

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

export async function fetchWeather(input) {
  await new Promise(resolve => setTimeout(resolve, 100));

  const location = input.split(' ')[0] || 'Unknown';
  const condition = getRandomItem(weatherDatabase.conditions);
  const vibe = getRandomItem(weatherDatabase.vibes);

  return {
    location,
    condition,
    vibe,
    forecast: getRandomItem(weatherDatabase.forecasts),
    source: 'WeatherVibe™ API'
  };
}

export async function fetchNews(input) {
  await new Promise(resolve => setTimeout(resolve, 150));

  const headlines = newsDatabase.headlines.map(h => h.replace('{input}', input));
  const headline = getRandomItem(headlines);
  const sentiment = getRandomItem(newsDatabase.sentiments);

  return {
    headline,
    sentiment,
    trend: Math.random() > 0.5 ? 'RISING' : 'FALLING',
    source: 'NewsBlitz™ Feed'
  };
}

export async function fetchCrypto(input) {
  await new Promise(resolve => setTimeout(resolve, 120));

  const symbol = getRandomItem(cryptoDatabase.symbols);
  const level = getRandomItem(cryptoDatabase.levels);
  const trend = getRandomItem(cryptoDatabase.trends);

  return {
    symbol,
    level,
    trend,
    price: `$${Math.floor(Math.random() * 100000)}`,
    source: 'CryptoSatire™ Exchange'
  };
}

export async function fetchAd(input) {
  await new Promise(resolve => setTimeout(resolve, 60));

  return {
    interruption: getRandomItem(adDatabase.interruptions),
    sponsor: getRandomItem(adDatabase.sponsors),
    source: 'SmartShuffle™ Ad Network'
  };
}

export async function fetchPremiumPitch() {
  await new Promise(resolve => setTimeout(resolve, 40));

  return {
    pitch: getRandomItem(adDatabase.premiumPitches),
    price: `$${(Math.random() * 20 + 4.99).toFixed(2)}/mo`,
    source: 'SmartShuffle™ Premium Desk'
  };
}

export async function fetchJoke(input) {
  await new Promise(resolve => setTimeout(resolve, 80));

  const category = getRandomItem(jokeDatabase.categories);
  const setup = getRandomItem(jokeDatabase.setups);
  const punchline = getRandomItem(jokeDatabase.punchlines);

  return {
    setup,
    punchline,
    category,
    source: 'JokeDB™ v3.14'
  };
}
