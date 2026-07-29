/**
 * Agent 4 — Song Factory.
 *
 * 100 sangkonsepter fordelt på ti sjangre etter kvoten i data/creative.js.
 * Hvert konsept har tittel, tekstskisse, struktur, hook, melodi-idé,
 * instrumentering, generatorprompt, cover-idé og musikkvideo-idé.
 */

import { musicGenres } from '../data/creative.js';
import { pick, cycle, intRange, sample } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

const TITLE_NOUNS = {
  kald: ['Frost', 'Nullpunkt', 'Isbre', 'Kuldegrader', 'Vinterlys'],
  mekanisk: ['Turtall', 'Aksling', 'Girkasse', 'Sylinder', 'Remdrift'],
  utholdende: ['Døgnvakt', 'Lang natt', 'Uendelig runde', 'Skiftbytte'],
  natt: ['Nattbuss', 'Klokka fire', 'Siste vakt', 'Gatelys'],
  euforisk: ['Overtrykk', 'Fri fall', 'Hjertestans', 'Full gass'],
  aggressiv: ['Bruddstyrke', 'Slagverk', 'Kaldt stål', 'Rivejern'],
  triumf: ['Seiersherre', 'Over alle', 'Reist igjen', 'Siste ord'],
  klaustrofobisk: ['Trange rom', 'Ingen dør', 'Under gulvet', 'Fire vegger'],
  rusten: ['Rust', 'Bunnfall', 'Slagg', 'Gammelt jern'],
  maskin: ['Maskinrom', 'Samlebånd', 'Serienummer', 'Driftstans'],
  skog: ['Granskog', 'Røtter', 'Tussmørke', 'Barnål'],
  vinter: ['Snøfokk', 'Fimbulvinter', 'Frossen jord', 'Hvit sti'],
  sorg: ['Etterlatt', 'Tomme stoler', 'Det som var', 'Siste brev'],
  fjell: ['Over tregrensa', 'Varde', 'Bratt lende', 'Fjellstyre'],
  seter: ['Setervoll', 'Buføring', 'Kubjelle', 'Sommerfjøs'],
  lengsel: ['Hjemveg', 'Den lange venten', 'Til du kommer', 'Sørover'],
  fortelling: ['Kvedet om', 'Sagn frå', 'Det hende seg', 'Ei soge'],
  rituell: ['Offergave', 'Sirkelen', 'Innvielse', 'Tre netter'],
  jord: ['Myrjord', 'Åkerrein', 'Under torva', 'Grunnvann'],
  varsel: ['Varselet', 'Ravn over', 'Før uværet', 'Det som kommer'],
  ballade: ['Visa om', 'Ballade i moll', 'Sangen ingen sang'],
  vidde: ['Hardangervidda', 'Åpent land', 'Ingen horisont'],
  søvn: ['Halvsøvn', 'REM', 'Før morgenen', 'Dyp hvile'],
  is: ['Isflak', 'Under isen', 'Tinende'],
  vekt: ['Tyngdekraft', 'Bly', 'Det som drar ned'],
  neon: ['Neonregn', 'Skiltlys', 'Bensinstasjon 03:00'],
  motorvei: ['E6 sørover', 'Avkjørsel 12', 'Rasteplass'],
  melankoli: ['Nesten hjemme', 'Det gikk ikke', 'Alt vi ikke sa'],
  seier: ['Etter slaget', 'Hjemvendt', 'Flagget står'],
  tap: ['Uten navn', 'Falt', 'Ingen kom tilbake'],
  reise: ['Ferden', 'Over havet', 'Førti dager'],
  slag: ['Frontlinje', 'Hornet lyder', 'Siste rekke'],
  kollisjon: ['Sammenstøt', 'To verdener', 'Bruddflate'],
  moderne: ['Sanntid', 'Direktesending', 'Oppdatert nå'],
  'rituell teknologi': ['Serverofring', 'Digital vigsel', 'Kaldt alter']
};

const MELODY_IDEAS = [
  'stigende kvint i åpningen, faller tilbake til grunntonen på siste ord',
  'melodien holder én tone gjennom hele førstelinja, beveger seg først i andre',
  'refrenget ligger en oktav over verset — samme melodi, annen kropp',
  'synkopert frasering som ligger bak slaget hele veien',
  'moll-tredel som bøyes mot dur på siste stavelse',
  'kall og svar mellom vokal og hovedinstrument',
  'åtte toner som gjentas, én byttes ut for hver runde',
  'nedadgående kromatisk linje under statisk melodi'
];

const COVER_IDEAS = [
  'ett objekt, sentrert, hardt sidelys mot betong',
  'analogt kornete foto beskåret til det abstrakte',
  'håndtegnet symbol i hvitt på svart, ingen tekst',
  'landskap i tåke, motivet nesten borte',
  'nærbilde av slitt materiale — rust, tre, snø',
  'stensilert typografi over dokumentarfoto',
  'to farger, hard kant, ingen gradienter'
];

const VIDEO_IDEAS = [
  'ett låst kamera, ett rom, lyset skifter gjennom hele låta',
  'håndholdt følge gjennom nattlig industriområde, ingen ansikter',
  'arkivmateriale klippet mot nyfilmede detaljer',
  'sløyfe der samme handling gjentas med små avvik hver runde',
  'ingen personer i bildet før siste refreng',
  'reise sett kun gjennom bakruta',
  'dansere i totalbilde, aldri nærbilde'
];

export default {
  id: 'song-factory',
  number: 4,
  name: 'Song Factory',
  kind: 'song',
  dependsOn: [],
  defaultTarget: 100,

  async run(ctx) {
    const target = ctx.targets.songs ?? this.defaultTarget;
    const plan = distribute(musicGenres, target);

    const items = [];
    let i = 0;
    for (const { genre, count } of plan) {
      for (let k = 0; k < count; k++, i++) {
        items.push(build(ctx, genre, i, k));
      }
    }

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: (seed, n) => mutate(ctx, seed, n),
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
        distribution: plan.map((p) => ({ genre: p.genre.name, count: p.count })),
        refinement: result.history,
        converged: result.converged
      }
    };
  }
};

/** Skalerer sjangerkvotene så de summerer nøyaktig til `target`. */
function distribute(genres, target) {
  const totalQuota = genres.reduce((s, g) => s + g.quota, 0);
  const plan = genres.map((genre) => ({
    genre,
    count: Math.max(1, Math.floor((genre.quota / totalQuota) * target))
  }));
  let diff = target - plan.reduce((s, p) => s + p.count, 0);
  for (let i = 0; diff !== 0; i = (i + 1) % plan.length) {
    if (diff > 0) { plan[i].count++; diff--; }
    else if (plan[i].count > 1) { plan[i].count--; diff++; }
  }
  return plan;
}

function build(ctx, genre, globalIndex, indexInGenre) {
  const mood = cycle(genre.moods, indexInGenre);
  const nouns = TITLE_NOUNS[mood] ?? TITLE_NOUNS.kald;
  const title = cycle(nouns, globalIndex + indexInGenre);
  const bpm = intRange(ctx.rng, genre.bpm[0], genre.bpm[1]);
  const key = pick(ctx.rng, genre.key);
  const instruments = sample(ctx.rng, genre.instrumentation, Math.min(4, genre.instrumentation.length));
  const hook = pick(ctx.rng, genre.hooks);
  const melody = pick(ctx.rng, MELODY_IDEAS);

  return {
    id: contentId('song', `${genre.id}-${title}-${mood}-${globalIndex}`),
    title,
    genre: genre.name,
    genreId: genre.id,
    mood,
    bpm,
    key,
    structure: genre.structure,
    hook: `Hook: ${hook}`,
    hookLine: hookLine(ctx, mood, title),
    lyricSketch: lyricSketch(ctx, mood, title),
    melodyIdea: melody,
    instrumentation: instruments,
    generatorPrompt: `${genre.name.toLowerCase()}, ${bpm} BPM, ${key}, ${mood}, ${instruments.join(', ')}, ${melody}. Ingen vokal i intro. Mikset tørt, tydelig bunn.`,
    coverIdea: pick(ctx.rng, COVER_IDEAS),
    videoIdea: pick(ctx.rng, VIDEO_IDEAS),
    generation: 0
  };
}

function mutate(ctx, seed, n) {
  const genre = musicGenres.find((g) => g.id === seed.genreId) ?? musicGenres[0];
  const child = build(ctx, genre, n + 137, n % genre.moods.length);
  return {
    ...child,
    id: contentId('song', `${genre.id}-${child.title}-g${(seed.generation ?? 0) + 1}-${n}`),
    // Iterasjon på musikk betyr å gjøre hooken mer spesifikk, ikke lengre.
    hook: `${child.hook}. Hooken skal kunne nynnes etter én gjennomlytting — ellers er den ikke ferdig.`,
    generation: (seed.generation ?? 0) + 1,
    derivedFrom: seed.id
  };
}

const HOOK_LINES = {
  kald: ['Det er kaldt der du ikke er', 'Ingen varme igjen i huset'],
  natt: ['Klokka er fire og byen er min', 'Ingen svarer nå'],
  euforisk: ['Vi står ikke stille igjen', 'Alt går fortere herfra'],
  aggressiv: ['Ingen bremser her', 'Du hørte hva jeg sa'],
  maskin: ['Jeg er et nummer i en liste', 'Båndet stopper ikke for meg'],
  sorg: ['Stolen din står der ennå', 'Jeg sa det aldri høyt'],
  lengsel: ['Jeg går hjemover i feil retning', 'Sørover, alltid sørover'],
  varsel: ['Noe kommer over vannet', 'Ravnen visste det først'],
  melankoli: ['Vi var nesten framme', 'Det gikk ikke, og det er greit'],
  seier: ['Vi kom tilbake', 'Flagget står der ennå']
};

function hookLine(ctx, mood, title) {
  const lines = HOOK_LINES[mood];
  if (lines) return pick(ctx.rng, lines);
  return `${title} — og ingenting etterpå`;
}

function lyricSketch(ctx, mood, title) {
  return {
    vers: `Ett bilde, ett sted, ingen forklaring. Scenen settes rundt «${title}».`,
    pre: `Trykket bygges med korte linjer, færre ord for hver.`,
    refreng: `${hookLine(ctx, mood, title)} — gjentas, men betyr noe nytt andre gang.`,
    bro: `Perspektivet skifter: den som fortalte blir fortalt om.`
  };
}

function textFn(item) {
  return [
    item.title, item.genre, item.mood, item.hook, item.hookLine,
    item.melodyIdea, item.generatorPrompt, item.coverIdea, item.videoIdea,
    item.lyricSketch?.vers, item.lyricSketch?.refreng
  ].join(' ');
}

function hintsFn(item) {
  const commercialByGenre = {
    synthwave: 0.7, techno: 0.65, hardstyle: 0.6, epic: 0.7, hybrid: 0.6,
    ambient: 0.5, 'dark-folk': 0.45, 'norsk-folk': 0.45, industrial: 0.4, 'black-metal': 0.4
  };
  return {
    originality: item.generation > 0 ? 0.7 : 0.55,
    utility: 0.5,
    feasibility: 0.85,
    commercial: commercialByGenre[item.genreId] ?? 0.5,
    risk: 0.15,
    effortHours: 6
  };
}
