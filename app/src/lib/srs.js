// Spaced repetition, SM-2 with a speed signal.
// Duolingo asks you a binary question (right/wrong), so we recover the missing
// "how easy was it" grade from how long you took to answer.

const DAY = 86_400_000;

export function newCard(atomId) {
  return {
    atomId,
    ease: 2.5,
    interval: 0,       // days
    reps: 0,
    lapses: 0,
    due: Date.now(),
    strength: 0,       // 0..1, drives the UI's mastery ring
    lastSeen: null,
  };
}

/** Map correctness + latency onto SM-2's 0..5 quality scale. */
export function gradeFrom(correct, latencyMs, { hinted = false } = {}) {
  if (!correct) return latencyMs < 2000 ? 1 : 2; // fast wrong = a real gap
  if (hinted) return 3;
  if (latencyMs < 3500) return 5;
  if (latencyMs < 9000) return 4;
  return 3;
}

export function review(card, grade, now = Date.now()) {
  const next = { ...card };
  next.lastSeen = now;

  if (grade < 3) {
    next.reps = 0;
    next.lapses += 1;
    next.interval = 0;
    next.ease = Math.max(1.3, next.ease - 0.2);
    next.due = now + 6 * 60_000; // back in the deck in six minutes
    next.strength = Math.max(0, next.strength - 0.35);
    return next;
  }

  next.reps += 1;
  next.ease = clamp(next.ease + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)), 1.3, 2.9);

  if (next.reps === 1) next.interval = 1;
  else if (next.reps === 2) next.interval = 3;
  else next.interval = Math.round(next.interval * next.ease);

  next.due = now + next.interval * DAY;
  next.strength = clamp(next.strength + (grade >= 4 ? 0.3 : 0.18), 0, 1);
  return next;
}

/** Estimated recall right now — exponential decay against the last interval. */
export function retention(card, now = Date.now()) {
  if (!card.lastSeen) return 0;
  const elapsedDays = (now - card.lastSeen) / DAY;
  const stability = Math.max(card.interval, 0.2);
  return clamp(Math.exp(-elapsedDays / (stability * 1.6)), 0, 1);
}

export function isDue(card, now = Date.now()) {
  return card.due <= now;
}

/** Weakest and most overdue first — the highest-value reps in the deck. */
export function pickDue(cards, limit, now = Date.now()) {
  return Object.values(cards)
    .filter((c) => isDue(c, now))
    .sort((a, b) => (a.strength - b.strength) || (a.due - b.due))
    .slice(0, limit);
}

export function deckSummary(cards, now = Date.now()) {
  const list = Object.values(cards);
  const due = list.filter((c) => isDue(c, now)).length;
  const learned = list.filter((c) => c.strength >= 0.6).length;
  const mastered = list.filter((c) => c.strength >= 0.95 && c.interval >= 7).length;
  const avg = list.length ? list.reduce((s, c) => s + c.strength, 0) / list.length : 0;
  return { total: list.length, due, learned, mastered, mastery: avg };
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
