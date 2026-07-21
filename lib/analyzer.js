// Input analysis: turns free text into a category, an intensity score and a
// deterministic RNG so the same input always produces the same "reading".

const CATEGORY_KEYWORDS = {
  crypto: ['bitcoin', 'btc', 'eth', 'crypto', 'coin', 'nft', 'blockchain', 'doge', 'hodl', 'token', 'wallet', 'defi', 'moon'],
  tech: ['ai', 'javascript', 'code', 'app', 'startup', 'saas', 'cloud', 'api', 'robot', 'software', 'developer', 'programming', 'data', 'algorithm', 'llm'],
  weather: ['weather', 'rain', 'sun', 'storm', 'snow', 'cloud', 'wind', 'forecast', 'climate', 'temperature'],
  finance: ['stock', 'market', 'money', 'invest', 'bank', 'economy', 'inflation', 'salary', 'budget', 'fund', 'debt'],
  existential: ['life', 'meaning', 'universe', 'death', 'time', 'dream', 'soul', 'why', 'purpose', 'simulation', 'reality']
};

// FNV-1a 32-bit hash: stable seed from any string
export function hashString(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

// mulberry32: small, fast, seedable PRNG
export function createSeededRandom(seed) {
  let state = seed >>> 0;
  return function random() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function detectCategory(input) {
  const normalized = input.toLowerCase();
  const words = normalized.split(/[^a-z0-9æøå]+/).filter(Boolean);

  let bestCategory = 'generic';
  let bestScore = 0;

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let score = 0;
    for (const keyword of keywords) {
      if (words.includes(keyword)) score += 2;
      else if (normalized.includes(keyword)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }

  return bestCategory;
}

// Intensity 0..1 from exclamation marks, ALL CAPS ratio and length
export function measureIntensity(input) {
  const exclamations = (input.match(/!/g) || []).length;
  const letters = input.replace(/[^a-zA-ZæøåÆØÅ]/g, '');
  const upperRatio = letters.length > 0
    ? letters.replace(/[^A-ZÆØÅ]/g, '').length / letters.length
    : 0;
  const lengthFactor = Math.min(input.length / 100, 1);

  const score = Math.min(exclamations * 0.15, 0.45) + upperRatio * 0.4 + lengthFactor * 0.15;
  return Math.min(Math.round(score * 100) / 100, 1);
}

export function analyzeInput(input) {
  const trimmed = input.trim();
  const seed = hashString(trimmed.toLowerCase());

  return {
    input: trimmed,
    category: detectCategory(trimmed),
    intensity: measureIntensity(trimmed),
    seed,
    wordCount: trimmed.split(/\s+/).filter(Boolean).length
  };
}
