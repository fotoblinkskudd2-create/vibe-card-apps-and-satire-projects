// Turns whatever the user throws at us — pasted notes, an .srt ripped from a
// film, a two-column glossary — into a normalised list of lines.

const TIMECODE = /(\d{1,2}:)?\d{1,2}:\d{2}[.,]\d{1,3}\s*-->\s*(\d{1,2}:)?\d{1,2}:\d{2}[.,]\d{1,3}/;

// Separators used when someone pastes "word = translation" style material.
const PAIR_SEPARATORS = [
  /\s+\|\|\|\s+/, /\s+=\s+/, /\s+—\s+/, /\s+–\s+/, /\s+-\s+/, /\s*\t+\s*/, /\s*;\s*/, /\s*:\s+/,
];

export function detectFormat(raw) {
  const head = raw.slice(0, 2000);
  if (/^﻿?WEBVTT/.test(head.trim())) return 'vtt';
  if (TIMECODE.test(head) && /^\s*\d+\s*$/m.test(head)) return 'srt';
  if (TIMECODE.test(head)) return 'vtt';

  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).slice(0, 40);
  if (lines.length >= 4) {
    const paired = lines.filter((l) => PAIR_SEPARATORS.some((re) => re.test(l) && l.split(re).length === 2));
    if (paired.length / lines.length > 0.7) return 'glossary';
  }
  return 'plain';
}

function timeToSeconds(stamp) {
  const parts = stamp.replace(',', '.').split(':').map(Number);
  while (parts.length < 3) parts.unshift(0);
  return parts[0] * 3600 + parts[1] * 60 + parts[2];
}

// Subtitle cosmetics that carry no meaning for a learner.
function cleanSubtitleText(text) {
  return text
    .replace(/<[^>]+>/g, ' ')            // <i>, <font color=...>
    .replace(/\{[^}]*\}/g, ' ')          // {\an8} positioning tags
    .replace(/\[[^\]]*\]/g, ' ')         // [door slams]
    .replace(/\([^)]*\)/g, ' ')          // (whispering)
    .replace(/[♪♫#]+/g, ' ')             // song markers
    .replace(/(^|\s)[-–—]\s+/g, '$1')    // dialogue dashes, incl. after a cue join
    .replace(/^[A-ZÆØÅÄÖÜ][A-ZÆØÅÄÖÜ '.]{1,20}:\s*/gm, '') // SPEAKER:
    .replace(/\s+/g, ' ')
    .trim();
}

function parseCueBlocks(raw) {
  const blocks = raw.replace(/^﻿?WEBVTT.*$/m, '').split(/\r?\n\s*\r?\n/);
  const cues = [];

  for (const block of blocks) {
    const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;

    let start = null;
    let end = null;
    const textLines = [];

    for (const line of lines) {
      if (/^\d+$/.test(line) && textLines.length === 0 && start === null) continue; // cue index
      const match = line.match(TIMECODE);
      if (match) {
        const [from, to] = match[0].split('-->').map((s) => s.trim());
        start = timeToSeconds(from);
        end = timeToSeconds(to);
        continue;
      }
      textLines.push(line);
    }

    const text = cleanSubtitleText(textLines.join(' '));
    if (text) cues.push({ text, start, end });
  }
  return cues;
}

// Subtitles break sentences mid-air. Glue cues back together when the previous
// one clearly didn't finish, so the learner sees whole thoughts.
function stitchCues(cues) {
  const out = [];
  for (const cue of cues) {
    const prev = out[out.length - 1];
    const continues = prev
      && !/[.!?…"»)]$/.test(prev.text)
      && prev.text.length < 140
      && (cue.start == null || prev.end == null || cue.start - prev.end < 2.5)
      && !/^[A-ZÆØÅ]{2,}/.test(cue.text);

    if (continues) {
      prev.text = `${prev.text} ${cue.text}`.replace(/\s+/g, ' ');
      prev.end = cue.end ?? prev.end;
    } else {
      out.push({ ...cue });
    }
  }
  return out;
}

function parseGlossary(raw) {
  const pairs = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    for (const re of PAIR_SEPARATORS) {
      const parts = trimmed.split(re);
      if (parts.length === 2 && parts[0].trim() && parts[1].trim()) {
        pairs.push({ front: parts[0].trim(), back: parts[1].trim() });
        break;
      }
    }
  }
  return pairs;
}

/**
 * @returns {{format: string, lines: Array<{text:string,start:?number,end:?number}>,
 *            pairs: Array<{front:string,back:string}>, text: string}}
 */
export function parseSource(raw, hint) {
  const format = hint && hint !== 'auto' ? hint : detectFormat(raw);

  if (format === 'srt' || format === 'vtt') {
    const lines = stitchCues(parseCueBlocks(raw));
    return { format, lines, pairs: [], text: lines.map((l) => l.text).join('\n') };
  }

  if (format === 'glossary') {
    const pairs = parseGlossary(raw);
    return {
      format,
      lines: pairs.map((p) => ({ text: `${p.front} — ${p.back}`, start: null, end: null })),
      pairs,
      text: pairs.map((p) => p.front).join('\n'),
    };
  }

  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .map((text) => ({ text, start: null, end: null }));

  return { format: 'plain', lines, pairs: [], text: lines.map((l) => l.text).join('\n') };
}

export function formatTimestamp(seconds) {
  if (seconds == null) return null;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
