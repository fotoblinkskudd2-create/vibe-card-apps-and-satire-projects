// A tiny external store: one immutable state object, localStorage persistence,
// and useSyncExternalStore on the React side. No provider, no context, no
// dependency — the whole app reads from one place.

import { useSyncExternalStore } from 'react';
import { newCard, review, gradeFrom } from './srs.js';
import { ALL_MODES } from './generate.js';

const KEY = 'vibeduo.v1';
const HEART_REFILL_MS = 8 * 60_000;
const MAX_HEARTS = 5;

const initialState = {
  version: 1,
  courses: {},
  courseOrder: [],
  activeCourseId: null,
  cards: {},        // courseId -> atomId -> srs card
  progress: {},     // lessonId -> { crowns, runs, bestAccuracy }
  profile: {
    xp: 0,
    streak: 0,
    lastActiveDay: null,
    hearts: MAX_HEARTS,
    heartsAt: Date.now(),
    answers: 0,
    correct: 0,
    bestCombo: 0,
    history: {},    // yyyy-mm-dd -> xp
  },
  settings: {
    modes: [...ALL_MODES],
    lessonSize: 6,
    infiniteHearts: false,
    autoAdvance: true,
    speech: true,
    blitz: false,
  },
};

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw);
    return {
      ...initialState,
      ...parsed,
      profile: { ...initialState.profile, ...parsed.profile },
      settings: { ...initialState.settings, ...parsed.settings },
    };
  } catch {
    return initialState;
  }
}

let saveTimer = null;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* quota or private mode — the session still works, it just won't survive */
    }
  }, 120);
}

function set(updater) {
  state = typeof updater === 'function' ? updater(state) : updater;
  persist();
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => state;

/**
 * Subscribe to the store and derive a value from it.
 *
 * The selector runs during render, not inside getSnapshot: selectors that
 * build a new array or object every call (`s.order.map(...)`) would otherwise
 * look like a fresh snapshot on every check and spin useSyncExternalStore into
 * an infinite render loop. State is replaced wholesale on every write, so a
 * stable snapshot reference is all the equality check needs.
 */
export function useStore(selector = (s) => s) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => initialState);
  return selector(snapshot);
}

export function getState() {
  return state;
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

export const actions = {
  createCourse(course) {
    const cards = Object.fromEntries(course.atoms.map((a) => [a.id, newCard(a.id)]));
    set((s) => ({
      ...s,
      courses: { ...s.courses, [course.id]: course },
      courseOrder: [course.id, ...s.courseOrder.filter((id) => id !== course.id)],
      cards: { ...s.cards, [course.id]: cards },
      activeCourseId: course.id,
    }));
    return course.id;
  },

  deleteCourse(courseId) {
    set((s) => {
      const courses = { ...s.courses };
      const cards = { ...s.cards };
      const lessonIds = (courses[courseId]?.lessons || []).map((l) => l.id);
      delete courses[courseId];
      delete cards[courseId];
      const progress = { ...s.progress };
      lessonIds.forEach((id) => delete progress[id]);
      const order = s.courseOrder.filter((id) => id !== courseId);
      return {
        ...s,
        courses,
        cards,
        progress,
        courseOrder: order,
        activeCourseId: s.activeCourseId === courseId ? (order[0] || null) : s.activeCourseId,
      };
    });
  },

  setActiveCourse(courseId) {
    set((s) => ({ ...s, activeCourseId: courseId }));
  },

  updateSettings(patch) {
    set((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  },

  /** One answered exercise: updates the SRS card, XP, combo and hearts. */
  recordAnswer({ courseId, atomId, correct, latencyMs, combo }) {
    set((s) => {
      const deck = s.cards[courseId] || {};
      const card = deck[atomId] || newCard(atomId);
      const graded = review(card, gradeFrom(correct, latencyMs));

      const gain = correct ? 10 + Math.min(combo, 10) * 2 : 0;
      const today = dayKey();
      const profile = { ...s.profile };
      profile.answers += 1;
      profile.correct += correct ? 1 : 0;
      profile.xp += gain;
      profile.bestCombo = Math.max(profile.bestCombo, combo);
      profile.history = { ...profile.history, [today]: (profile.history[today] || 0) + gain };

      if (!correct && !s.settings.infiniteHearts) {
        profile.hearts = Math.max(0, refillHearts(profile).hearts - 1);
        profile.heartsAt = Date.now();
      } else {
        const refilled = refillHearts(profile);
        profile.hearts = refilled.hearts;
        profile.heartsAt = refilled.heartsAt;
      }

      return {
        ...s,
        cards: { ...s.cards, [courseId]: { ...deck, [atomId]: graded } },
        profile,
      };
    });
  },

  completeLesson({ lessonId, accuracy, xpBonus = 20 }) {
    set((s) => {
      const prev = s.progress[lessonId] || { crowns: 0, runs: 0, bestAccuracy: 0 };
      const earnedCrown = accuracy >= 0.8 && prev.crowns < 5;
      const today = dayKey();
      const streak = bumpStreak(s.profile, today);

      return {
        ...s,
        progress: {
          ...s.progress,
          [lessonId]: {
            crowns: prev.crowns + (earnedCrown ? 1 : 0),
            runs: prev.runs + 1,
            bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
            lastRun: Date.now(),
          },
        },
        profile: {
          ...s.profile,
          ...streak,
          xp: s.profile.xp + xpBonus,
          history: { ...s.profile.history, [today]: (s.profile.history[today] || 0) + xpBonus },
        },
      };
    });
  },

  refillHearts() {
    set((s) => ({ ...s, profile: { ...s.profile, hearts: MAX_HEARTS, heartsAt: Date.now() } }));
  },

  syncHearts() {
    const refilled = refillHearts(state.profile);
    if (refilled.hearts !== state.profile.hearts) {
      set((s) => ({ ...s, profile: { ...s.profile, ...refilled } }));
    }
  },

  resetAll() {
    set({ ...initialState, profile: { ...initialState.profile, heartsAt: Date.now() } });
  },
};

// ---------------------------------------------------------------------------

function refillHearts(profile) {
  if (profile.hearts >= MAX_HEARTS) return { hearts: MAX_HEARTS, heartsAt: Date.now() };
  const elapsed = Date.now() - (profile.heartsAt || Date.now());
  const gained = Math.floor(elapsed / HEART_REFILL_MS);
  if (gained <= 0) return { hearts: profile.hearts, heartsAt: profile.heartsAt };
  const hearts = Math.min(MAX_HEARTS, profile.hearts + gained);
  return { hearts, heartsAt: Date.now() - (elapsed % HEART_REFILL_MS) };
}

function bumpStreak(profile, today) {
  if (profile.lastActiveDay === today) return { streak: profile.streak, lastActiveDay: today };
  const yesterday = dayKey(new Date(Date.now() - 86_400_000));
  const streak = profile.lastActiveDay === yesterday ? profile.streak + 1 : 1;
  return { streak, lastActiveDay: today };
}

export function dayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export { MAX_HEARTS };
