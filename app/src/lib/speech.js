// Thin wrapper over the Web Speech API. Voices load asynchronously in every
// browser, so we resolve them lazily and cache the best match per language.

import { LANG_TAGS } from './lang.js';

const cache = new Map();
let voices = [];

function refresh() {
  if (typeof speechSynthesis === 'undefined') return;
  voices = speechSynthesis.getVoices();
}

if (typeof speechSynthesis !== 'undefined') {
  refresh();
  speechSynthesis.addEventListener?.('voiceschanged', () => {
    cache.clear();
    refresh();
  });
}

export function isSpeechAvailable() {
  return typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';
}

function pickVoice(lang) {
  if (cache.has(lang)) return cache.get(lang);
  if (!voices.length) refresh();
  const tag = LANG_TAGS[lang] || 'en-US';
  const base = tag.split('-')[0];
  const voice =
    voices.find((v) => v.lang === tag)
    || voices.find((v) => v.lang?.startsWith(base))
    || voices.find((v) => v.default)
    || null;
  cache.set(lang, voice);
  return voice;
}

export function speak(text, lang = 'en', { rate = 0.95 } = {}) {
  if (!isSpeechAvailable() || !text) return false;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || LANG_TAGS[lang] || 'en-US';
  utterance.rate = rate;
  speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (isSpeechAvailable()) speechSynthesis.cancel();
}

// ---------------------------------------------------------------------------
// Sound effects, synthesised on the fly — no asset files to ship.
// ---------------------------------------------------------------------------

let audioContext = null;

function ctx() {
  if (typeof AudioContext === 'undefined') return null;
  if (!audioContext) audioContext = new AudioContext();
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function tone(freq, start, duration, gain = 0.06, type = 'sine') {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + start);
  env.gain.setValueAtTime(0, ac.currentTime + start);
  env.gain.linearRampToValueAtTime(gain, ac.currentTime + start + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + duration);
  osc.connect(env).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + duration + 0.02);
}

export const sfx = {
  correct(combo = 0) {
    const step = Math.min(combo, 8);
    tone(523.25 * (1 + step * 0.04), 0, 0.14);
    tone(783.99 * (1 + step * 0.04), 0.07, 0.2);
  },
  wrong() {
    tone(196, 0, 0.16, 0.05, 'sawtooth');
    tone(155.56, 0.09, 0.24, 0.04, 'sawtooth');
  },
  complete() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.3, 0.05, 'triangle'));
  },
};
