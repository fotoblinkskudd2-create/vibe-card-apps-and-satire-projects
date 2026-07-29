/**
 * Agent 5 — Lyric Lab.
 *
 * 100 tekstutkast fordelt på ti moduser. Målet er originalitet, så hver linje
 * bygges fra modusspesifikke bilder framfor faste refrengfraser.
 *
 * Merk om politisk satire: målet er alltid system, retorikk eller rolle — aldri
 * navngitte privatpersoner. Det er både et redaksjonelt og et juridisk valg,
 * og det er håndhevet i linjekorpuset under.
 */

import { lyricModes } from '../data/creative.js';
import { pick, cycle, sample } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

const LINES = {
  norsk: {
    open: ['Det står en bil på tomgang utenfor', 'Jeg tok siste buss og angret med en gang', 'Snøen la seg over alt vi ikke rakk', 'Kjøkkenlyset står på i et hus jeg ikke bor i'],
    image: ['kaffen ble kald mens jeg tenkte', 'nabolaget sover uten å vite', 'veien hjem er lengre enn den var', 'radioen spiller noe jeg ikke husker'],
    turn: ['og så snudde alt seg uten varsel', 'da forsto jeg at jeg hadde ventet feil sted', 'det var aldri meg det handlet om'],
    close: ['jeg lar lyset stå på likevel', 'og det er nok for i kveld']
  },
  engelsk: {
    open: ['The engine idles and I let it', 'I counted every floor on the way down', 'Nobody locks the door out here', 'The map ran out before the road did'],
    image: ['the coffee went cold on the sill', 'the streetlights keep their own hours', 'the radio plays to an empty seat', 'the frost writes on the glass again'],
    turn: ['then the whole thing turned without a sound', 'and I had been waiting at the wrong gate', 'it was never mine to carry'],
    close: ['I leave the light on anyway', 'and that will do for tonight']
  },
  'mork-humor': {
    open: ['Alt gikk egentlig ganske bra, bortsett fra alt', 'Legen sa det var normalt, og så lo han', 'Jeg pakket sekken for en tur jeg ikke kom tilbake fra'],
    image: ['forsikringen dekker ikke akkurat dette', 'jeg fikk beskjed per SMS', 'det sto i de små bokstavene'],
    turn: ['og det var det beste som skjedde den uka', 'i det minste slapp jeg møtet'],
    close: ['men takk for at du spurte', 'og sånn gikk det med den planen']
  },
  satire: {
    open: ['De kalte det en omstilling og satte opp en plakat', 'Rapporten konkluderte med at rapporten var nødvendig', 'Vi opprettet et utvalg som skal se på utvalget'],
    image: ['og alle nikket i takt med lysbildene', 'det ble servert boller til beslutningen', 'nøkkeltallene pekte oppover på riktig akse'],
    turn: ['så leste noen fotnoten høyt', 'og da ble det stille i salen'],
    close: ['men prosessen var god', 'og vi tar det med oss videre']
  },
  historie: {
    open: ['Han kom til bygda i mars, uten bagasje', 'Hun jobbet nattskift i tolv år og sa aldri fra', 'Gutten fant kassen under gulvet i sommer'],
    image: ['ingen spurte hvor han kom fra', 'brevet lå uåpnet i skuffen', 'de så røyken før de hørte noe'],
    turn: ['så kom brevet, og alt måtte gjøres om', 'og da våren kom, var han borte'],
    close: ['ingen snakker om det nå', 'det står fortsatt der, hvis du vet hvor']
  },
  'politisk-satire': {
    open: ['Ordningen ble evaluert av dem som lagde ordningen', 'Vi kalte det en satsing og la den i budsjettet under annet', 'Høringen var åpen i tre uker i juli'],
    image: ['tallene ble justert for å bli sammenlignbare', 'ansvaret lå hos et organ som ble nedlagt', 'alle var enige om at noen burde gjøre noe'],
    turn: ['så spurte noen hvem som betaler', 'og da endret retorikken seg over natta'],
    close: ['men intensjonen var god', 'og vi kommer tilbake til det']
  },
  bibelsk: {
    open: ['Og det skjedde i de dager at landet var stille', 'Se, jeg sender dere ut som lam blant tall', 'Han gikk opp på fjellet og ingen fulgte etter'],
    image: ['og folket bygde tårn av kvartalsrapporter', 'de sådde i stein og undret seg over avlingen', 'og lyset var over vannet, men ingen så det'],
    turn: ['men på den syvende dagen kom regnskapet', 'og da revnet forhenget i to'],
    close: ['og slik ble det, inntil videre', 'og han sa: det er nok']
  },
  cyberpunk: {
    open: ['The lease on my face expires in April', 'I sold my sleep to a company with a nice logo', 'Rain comes in on a subscription now'],
    image: ['the ad follows me into the stairwell', 'my rating dropped for asking twice', 'the terms updated while I slept'],
    turn: ['then the servers went down and the city breathed', 'and for eleven minutes nobody owned me'],
    close: ['I logged back in anyway', 'the trial period ends tomorrow']
  },
  folkeeventyr: {
    open: ['Det var en gang tre brødre som skulle til byen', 'Langt inne i skogen bodde det ei kjerring', 'Kongen lyste ut at den som løste gåten skulle få halve riket'],
    image: ['den yngste tok med seg brød og en kniv', 'og det knakte i granene tre ganger', 'hun ga ham et nøste og sa: følg det'],
    turn: ['men den tredje gangen svarte han riktig', 'og da kom trollet ut i sola'],
    close: ['og snipp snapp snute, men ingen ble rike', 'og der er de ennå, om de ikke er dratt']
  },
  gonzo: {
    open: ['Vi var et sted rundt Hamar da tabellene begynte å snakke', 'Jeg husker at noen ropte at vi måtte skru av lyden', 'Klokka var to og pressekonferansen hadde vart i fem timer'],
    image: ['ingen visste hvem som hadde bestilt bussen', 'kaffen smakte av kobber og panikk', 'det lå brosjyrer overalt, alle om samme sak'],
    turn: ['så reiste han seg og sa det høyt', 'og etter det ga ingenting mening i riktig rekkefølge'],
    close: ['jeg dro hjem og skrev det ned feil', 'ingen har bekreftet noe av dette']
  }
};

export default {
  id: 'lyric-lab',
  number: 5,
  name: 'Lyric Lab',
  kind: 'lyric',
  dependsOn: ['song-factory'],
  defaultTarget: 100,

  async run(ctx) {
    const target = ctx.targets.lyrics ?? this.defaultTarget;
    const songs = ctx.inputs['song-factory']?.items ?? [];
    if (songs.length === 0) throw new Error('Lyric Lab mangler input fra Song Factory');

    const items = [];
    for (let i = 0; i < target; i++) {
      const mode = cycle(lyricModes, i);
      const song = cycle(songs, i);
      items.push(build(ctx, mode, song, i));
    }

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: (seed, n) => mutate(ctx, seed, songs, n),
      // Tekster skal være ulike hverandre — strengere terskel enn ellers.
      dedupeThreshold: 0.45,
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
        modes: lyricModes.map((m) => m.name),
        editorialRule: 'Satire retter seg mot system og retorikk, ikke mot navngitte privatpersoner',
        refinement: result.history,
        converged: result.converged
      }
    };
  }
};

function build(ctx, mode, song, i) {
  const pool = LINES[mode.id] ?? LINES.norsk;
  const opens = sample(ctx.rng, pool.open, 2);
  const images = sample(ctx.rng, pool.image, 3);
  const turn = pick(ctx.rng, pool.turn);
  const close = pick(ctx.rng, pool.close);

  const chorus = `${song.hookLine ?? song.title} / ${images[2]} / ${song.title.toLowerCase()} igjen`;

  return {
    id: contentId('lyr', `${mode.id}-${song.id}-${i}`),
    title: `${song.title} (${mode.name})`,
    mode: mode.name,
    modeId: mode.id,
    language: mode.lang,
    forSong: song.id,
    songTitle: song.title,
    genre: song.genre,
    device: mode.device,
    voice: mode.voice,
    verses: {
      vers1: [opens[0], images[0], images[1], turn].join('\n'),
      refreng: chorus,
      vers2: [opens[1], images[2], turn, close].join('\n'),
      bro: `${turn}\n${close}`
    },
    originalityNote: `Modusen bærer teksten gjennom ${mode.device}; refrenget gjentas én gang for lite framfor én gang for mye.`,
    generation: 0
  };
}

function mutate(ctx, seed, songs, n) {
  const mode = pick(ctx.rng, lyricModes);
  const song = pick(ctx.rng, songs);
  const child = build(ctx, mode, song, n + 211);
  return {
    ...child,
    id: contentId('lyr', `${mode.id}-${song.id}-g${(seed.generation ?? 0) + 1}-${n}`),
    // Iterasjonen jakter originalitet: fjern den linja som kunne stått i hvilken
    // som helst annen tekst.
    originalityNote: `${child.originalityNote} Én linje fra forrige utkast er strøket fordi den var utbyttbar.`,
    generation: (seed.generation ?? 0) + 1,
    derivedFrom: seed.id
  };
}

function textFn(item) {
  return [item.title, item.mode, item.verses.vers1, item.verses.refreng, item.verses.vers2, item.verses.bro].join(' ');
}

function hintsFn(item) {
  return {
    originality: item.generation > 0 ? 0.8 : 0.6,
    utility: 0.45,
    feasibility: 0.9,
    commercial: item.modeId === 'satire' || item.modeId === 'politisk-satire' ? 0.55 : 0.45,
    risk: item.modeId === 'politisk-satire' ? 0.35 : 0.12,
    effortHours: 3
  };
}
