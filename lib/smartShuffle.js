import { fetchAd, fetchPremiumPitch } from './systemFetchers.js';

// Split free-form text into sentences, keeping their punctuation.
function splitIntoSentences(text) {
  return text
    .split(/(?<=[.!?…])\s+|\n+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

// Fetch ads, re-rolling a few times so the same interruption line doesn't
// repeat within one card. Repetition is for the sponsors, not the copy.
async function fetchDistinctAds(input, count) {
  const ads = [];
  const seen = new Set();

  for (let i = 0; i < count; i++) {
    let ad = await fetchAd(input);
    for (let attempt = 0; attempt < 5 && seen.has(ad.interruption); attempt++) {
      ad = await fetchAd(input);
    }
    seen.add(ad.interruption);
    ads.push(ad);
  }

  return ads;
}

export async function generateSmartShuffle(userInput) {
  const sentences = splitIntoSentences(userInput);

  // One ad break after every 1-2 sentences, minimum one ad. It's called
  // Smart Shuffle because the ads are smart and you get shuffled.
  const adCount = Math.max(1, Math.ceil(sentences.length / 2));

  const [ads, premium] = await Promise.all([
    fetchDistinctAds(userInput, adCount),
    fetchPremiumPitch()
  ]);

  const segments = [];
  let adIndex = 0;

  sentences.forEach((sentence, i) => {
    segments.push({ type: 'original', text: sentence });

    const isBreakPoint = (i + 1) % 2 === 0 || i === sentences.length - 1;
    if (isBreakPoint && adIndex < ads.length) {
      const ad = ads[adIndex++];
      segments.push({
        type: 'ad',
        text: ad.interruption,
        sponsor: ad.sponsor
      });
    }
  });

  const originalChars = sentences.join(' ').length;
  const adChars = segments
    .filter(s => s.type === 'ad')
    .reduce((sum, s) => sum + s.text.length + s.sponsor.length, 0);
  const authenticity = Math.round((originalChars / (originalChars + adChars)) * 100);

  return {
    id: Date.now(),
    input: userInput,
    segments,
    stats: {
      originalSentences: sentences.length,
      adsWoven: adIndex,
      authenticityScore: `${authenticity}% you, ${100 - authenticity}% sponsors`
    },
    premium: {
      pitch: premium.pitch,
      price: premium.price
    },
    timestamp: new Date().toISOString(),
    sources: {
      ads: 'SmartShuffle™ Ad Network',
      premium: premium.source
    }
  };
}
