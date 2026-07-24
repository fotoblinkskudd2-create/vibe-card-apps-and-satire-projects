import { legoDatabase } from './legoDatabase.js';

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomItems(array, count) {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function generateLegoTask({ difficulty = 'middels', theme } = {}) {
  const settings = legoDatabase.difficulties[difficulty];

  if (!settings) {
    const valid = Object.keys(legoDatabase.difficulties).join(', ');
    throw new Error(`Ukjend vanskegrad "${difficulty}". Gyldige val: ${valid}`);
  }

  const chosenTheme = theme && theme.trim().length > 0
    ? theme.trim()
    : getRandomItem(legoDatabase.themes);

  return {
    id: Date.now(),
    title: `Bygg ${chosenTheme}`,
    difficulty,
    timeLimitMinutes: settings.minutes,
    maxBricks: settings.bricks,
    constraints: getRandomItems(legoDatabase.constraints, settings.constraintCount),
    twist: getRandomItem(legoDatabase.twists),
    scoring: legoDatabase.scoringCriteria,
    timestamp: new Date().toISOString(),
    source: 'BrickTask™ Generator'
  };
}
