/**
 * Agent 7 — Video Director.
 *
 * 100 videokonsepter. Hvert konsept har manus i beats, kameraføring, klipp,
 * lyd, fortellerstemme, AI-video-prompt, musikk og sluttekst.
 *
 * Musikken hentes fra Song Factory og bildespråket fra Image Generator når de
 * har kjørt — da henger dagens leveranse sammen på tvers av agentene.
 */

import { videoFormats, videoCraft } from '../data/creative.js';
import { pick, cycle } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

/**
 * Beats bygges rollevis, ikke fra én felles liste. Med fire pooler à 6-7
 * varianter og motivet vevd inn i teksten blir 100 manus faktisk forskjellige
 * — en delt liste ville gitt hundre varianter av samme film.
 */
const BEAT_POOLS = {
  open: [
    'Åpning: {anchor} — lyden kommer to sekunder før bildet',
    'Åpning: totalbilde av {anchor}, ingen bevegelse på fire sekunder',
    'Åpning: detalj så tett at motivet ikke kan plasseres ennå',
    'Åpning: kameraet finner {anchor} midt i en panorering som ikke stopper der',
    'Åpning: svart bilde, kun romtone, teksten kommer først',
    'Åpning: {anchor} sett gjennom noe — glass, gjerde, dørkarm',
    'Åpning: siste sekund av en handling vi ikke fikk se'
  ],
  build: [
    'Etablering: én person gjør noe rutinepreget ved {anchor}, uten forklaring',
    'Etablering: handlingen gjentas tre ganger, litt raskere hver gang',
    'Etablering: to parallelle handlinger som ennå ikke har noe med hverandre å gjøre',
    'Etablering: kameraet blir stående etter at personen har gått ut av bildet',
    'Etablering: en detalj i bakgrunnen som seeren oppdager før hovedpersonen',
    'Etablering: ventetid som får vare for lenge til å være behagelig'
  ],
  turn: [
    'Vending: noe i bakgrunnen ved {anchor} stemmer ikke, og ingen reagerer',
    'Vending: perspektivet flyttes til den som til nå ble observert',
    'Vending: samme bilde, men klokka viser noe annet',
    'Vending: lyden fortsetter mens bildet skifter sted',
    'Vending: en tredje person kommer inn og alt får en annen betydning',
    'Vending: kameraet trekker seg tilbake og avslører hvor vi egentlig er'
  ],
  close: [
    'Avslutning: alt lyd forsvinner i to sekunder, så kommer sluttekstet',
    'Avslutning: samme bilde som åpningen, ett element mangler',
    'Avslutning: kameraet blir stående på {anchor} til det blir ubehagelig',
    'Avslutning: handlingen starter på nytt, og vi klipper midt i',
    'Avslutning: bildet fryser ikke — det bare slutter',
    'Avslutning: utfading til romtone, ingen musikk i siste ti sekunder'
  ]
};

const END_CARDS = [
  'Ingenting av dette er avklart.',
  'Prosessen fortsetter.',
  'Ansvaret er plassert.',
  'Vi kommer tilbake til saken.',
  'Det står fortsatt der.',
  'Ingen har svart på henvendelsen.',
  'Fortsettelse følger, antakelig.'
];

export default {
  id: 'video-director',
  number: 7,
  name: 'Video Director',
  kind: 'video',
  dependsOn: ['song-factory', 'image-generator'],
  defaultTarget: 100,

  async run(ctx) {
    const target = ctx.targets.videos ?? this.defaultTarget;
    const songs = ctx.inputs['song-factory']?.items ?? [];
    const images = ctx.inputs['image-generator']?.items ?? [];

    const items = [];
    for (let i = 0; i < target; i++) {
      const format = cycle(videoFormats, i);
      const song = songs.length ? cycle(songs, i * 3) : null;
      const image = images.length ? cycle(images, i * 5) : null;
      items.push(build(ctx, format, song, image, i));
    }

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: (seed, n) => mutate(ctx, seed, songs, images, n),
      dedupeThreshold: 0.5,
      eliteFraction: ctx.eliteFraction
    });

    return {
      agent: this.id,
      number: this.number,
      name: this.name,
      kind: this.kind,
      items: result.items,
      top: result.top,
      meta: {
        target,
        produced: result.items.length,
        formats: videoFormats.map((f) => f.name),
        linkedToSongs: songs.length > 0,
        linkedToImages: images.length > 0,
        refinement: result.history,
        converged: result.converged
      }
    };
  }
};

function build(ctx, format, song, image, i) {
  const visualAnchor = image ? image.subject : 'et sted som ser ubrukt ut midt på dagen';
  const beats = buildScript(format.beats, visualAnchor, i);
  const title = image ? `${format.name}: ${shortTitle(image.title)}` : `${format.name} #${i + 1}`;

  return {
    id: contentId('vid', `${format.id}-${visualAnchor}-${i}`),
    title,
    format: format.name,
    formatId: format.id,
    length: format.length,
    script: beats,
    visualAnchor,
    camera: pick(ctx.rng, videoCraft.camera),
    editing: pick(ctx.rng, videoCraft.editing),
    sound: pick(ctx.rng, videoCraft.sound),
    narration: pick(ctx.rng, videoCraft.narration),
    aiPrompt: `${visualAnchor}. ${image?.lighting ?? 'overskyet diffust lys'}. ${image?.camera ?? '35 mm, f/2.8'}. Kamera: ${pick(ctx.rng, videoCraft.camera)}. Filmisk, rolig tempo, ingen tekst i bildet, ingen ansiktsnærbilder av gjenkjennelige personer.`,
    music: song
      ? { songId: song.id, title: song.title, genre: song.genre, bpm: song.bpm, note: `Klipp mot ${song.bpm} BPM — la refrenget falle på siste beat.` }
      : { note: 'Instrumental drone i moll, ingen tydelig puls før siste tredel.' },
    endCard: pick(ctx.rng, END_CARDS),
    linkedImage: image?.id ?? null,
    generation: 0
  };
}

function mutate(ctx, seed, songs, images, n) {
  const format = pick(ctx.rng, videoFormats);
  const song = songs.length ? pick(ctx.rng, songs) : null;
  const image = images.length ? pick(ctx.rng, images) : null;
  const child = build(ctx, format, song, image, n + 89);
  return {
    ...child,
    id: contentId('vid', `${format.id}-g${(seed.generation ?? 0) + 1}-${n}`),
    // Iterasjon: kutt en beat. Nesten alle konsepter blir bedre av å være kortere.
    script: child.script.slice(0, Math.max(3, child.script.length - 1)),
    generation: (seed.generation ?? 0) + 1,
    derivedFrom: seed.id
  };
}

/** Åpning, midtparti som skaleres med formatets lengde, vending og avslutning. */
function buildScript(beatCount, anchor, seed) {
  const fill = (template) => template.replace('{anchor}', anchor);
  const script = [fill(cycle(BEAT_POOLS.open, seed))];

  const middle = Math.max(1, beatCount - 3);
  for (let b = 0; b < middle; b++) {
    script.push(fill(cycle(BEAT_POOLS.build, seed * 2 + b * 3)));
  }

  script.push(fill(cycle(BEAT_POOLS.turn, seed * 5 + 1)));
  script.push(fill(cycle(BEAT_POOLS.close, seed * 7 + 2)));

  return script.slice(0, Math.max(3, beatCount));
}

function shortTitle(title) {
  return String(title).split(':').slice(1).join(':').trim() || title;
}

function textFn(item) {
  return [item.title, item.visualAnchor, item.script.join(' '), item.camera, item.editing, item.sound, item.narration, item.aiPrompt, item.endCard].join(' ');
}

function hintsFn(item) {
  const commercial = { produktfilm: 0.8, vertikal: 0.7, musikkvideo: 0.55, satireklipp: 0.6 };
  const effort = { essay: 24, kortfilm: 20, dokusnutt: 16, musikkvideo: 18, produktfilm: 8, vertikal: 3, satireklipp: 6, 'ambient-visual': 5 };
  return {
    originality: item.generation > 0 ? 0.7 : 0.55,
    utility: 0.5,
    feasibility: item.formatId === 'vertikal' ? 0.9 : 0.6,
    commercial: commercial[item.formatId] ?? 0.45,
    risk: 0.2,
    effortHours: effort[item.formatId] ?? 12
  };
}
