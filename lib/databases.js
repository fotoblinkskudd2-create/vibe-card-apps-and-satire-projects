export const weatherDatabase = {
  conditions: [
    'sunny with a chance of chaos',
    'rainy but make it existential',
    'cloudy with a 100% chance of confusion',
    'partly cloudy, mostly vibing',
    'extreme weather conditions (metaphorically)',
    'fog so thick even the algorithms are lost',
    'a light drizzle of impostor syndrome'
  ],
  vibes: [
    'chaotic neutral',
    'aggressively optimistic',
    'nervously bullish',
    'vibe checked and approved',
    'maximum entropy',
    'suspiciously calm',
    'ominously productive'
  ],
  forecasts: [
    'expect the unexpected',
    'things will happen',
    'probability remains constant at 50/50',
    'the future is written in the clouds (literally)',
    'conditions will change, or they won\'t',
    'tomorrow has been postponed until further notice'
  ]
};

export const newsDatabase = {
  headlines: [
    '"{input}" Found to Be the Solution to Everything',
    'Breaking: "{input}" Just Became Relevant Again',
    '"{input}" Breaks the Internet (Again)',
    'Scientists Confirm "{input}" Exists',
    '"{input}" Named Most Important Thing of the Week'
  ],
  headlinesByCategory: {
    crypto: [
      '"{input}" Hits All-Time High Minutes After You Sold',
      'Analysts Agree: "{input}" Will Go Up Unless It Goes Down',
      'Local Man Explains "{input}" at Dinner Party, Guests Flee'
    ],
    tech: [
      '"{input}" Disrupts Industry That Was Fine Before',
      'Startup Raises $40M to Reinvent "{input}" as a Subscription',
      'AI Now Capable of "{input}", Humanity Shrugs'
    ],
    weather: [
      'Meteorologists Blame "{input}" for Everything This Week',
      '"{input}" Forecast: 50% Chance of Being Wrong',
      'Weather App Sends 14 Alerts About "{input}", All Contradictory'
    ],
    finance: [
      'Economists Divided on "{input}", United in Confusion',
      '"{input}" Rallies on News of No News',
      'Markets React to "{input}" by Doing the Opposite of Everything'
    ],
    existential: [
      'Philosophers Confirm "{input}" Is Probably a Metaphor',
      '"{input}" Voted Most Likely to Keep You Up at 3 AM',
      'Study Finds "{input}" Means Nothing, Means Everything'
    ]
  },
  sentiments: [
    'cautiously optimistic',
    'bearish but hopeful',
    'bullish with caveats',
    'concerned yet intrigued',
    'generally confused',
    'performatively outraged',
    'quietly impressed'
  ]
};

export const cryptoDatabase = {
  symbols: ['DOGE', 'MOON', 'HODL', 'FUD', 'ATH', 'FOMO', 'WAGMI', 'NGMI'],
  levels: [
    'critical hype',
    'maximum FOMO',
    'zen mode',
    'panic mode',
    'moon status',
    'cope equilibrium'
  ],
  trends: [
    'TO THE MOON 🚀',
    'DIAMOND HANDS 💎',
    'PAPER HANDS 📄',
    'HODLING STRONG 💪',
    'LITERALLY CAN\'T STOP WON\'T STOP',
    'SIDEWAYS FOREVER ↔️'
  ]
};

export const jokeDatabase = {
  categories: ['tech', 'finance', 'weather', 'existential', 'meta'],
  setups: [
    'Why did the developer go broke?',
    'What did the AI say to the human?',
    'How many crypto bros does it take?',
    'Why is the weather always unpredictable?',
    'What\'s the difference between your code and the weather?'
  ],
  punchlines: [
    'Because JavaScript required it.',
    'Error: Humor not found.',
    'Buy my NFT and find out.',
    'It\'s a feature, not a bug.',
    'Something something blockchain.',
    'Honestly, I have no idea.',
    'That\'s the joke.',
    'Print(\'laughtrack\'); // TODO: implement'
  ]
};

// Used when an individual system fetch fails — the card must still generate.
export const fallbackData = {
  weather: {
    location: 'The Void',
    condition: 'system outage with scattered errors',
    vibe: 'gracefully degraded',
    forecast: 'service will resume, probably',
    source: 'WeatherVibe™ API (offline)'
  },
  news: {
    headline: 'News Temporarily Unavailable, World Continues Anyway',
    sentiment: 'unreported',
    trend: 'FLAT',
    source: 'NewsBlitz™ Feed (offline)'
  },
  crypto: {
    symbol: '404',
    level: 'unknown',
    trend: 'FROZEN ❄️',
    price: '$NaN',
    source: 'CryptoSatire™ Exchange (offline)'
  },
  joke: {
    setup: 'What happens when the joke service goes down?',
    punchline: 'Nothing. That\'s the problem.',
    category: 'meta',
    source: 'JokeDB™ v3.14 (offline)'
  }
};
