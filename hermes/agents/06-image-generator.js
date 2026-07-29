/**
 * Agent 6 — Image Generator.
 *
 * 100 bildekonsepter over ti temaer. Hvert konsept har prompt, komposisjon,
 * lys, kamera, farger, budskap og tre varianter.
 *
 * Redaksjonell regel: satiriske motiver peker på system, rolle og retorikk.
 * Ingen prompt skal be om et gjenkjennelig portrett av en navngitt privatperson.
 */

import { imageThemes, imageCraft } from '../data/creative.js';
import { pick, cycle, sample } from '../core/rng.js';
import { contentId } from '../core/dedupe.js';
import { refine } from '../core/refine.js';

/**
 * Ti motiv per tema gir 100 distinkte konsepter uten at noe må gjenbrukes.
 * Blir korpuset for tynt, ender iterasjonsloopen med å produsere varianter av
 * samme bilde — og da faller originaliteten, som er det vi måler på.
 */
const SUBJECTS = {
  banksy: [
    'en saksbehandler som maler over sin egen stillingsannonse',
    'et barn som slipper en ballong formet som et organisasjonskart',
    'to arbeidere som bærer et skilt med teksten «midlertidig»',
    'en vaskehjelp som tørker bort et budsjettall fra en glassvegg',
    'en rotte som bærer en minnepinne over en gate',
    'en mann som maler et gjerde i samme farge som gjerdet',
    'en stige som slutter ti centimeter under vinduskarmen',
    'et postkasseskilt der alle navnene er det samme',
    'en pensjonist som fotograferer en byggeplass med gammelt kamera',
    'en drone som leverer en pakke til et hus som er revet'
  ],
  stencil: [
    'en hånd som stempler et ark som allerede er stemplet',
    'en due med sporingsbrikke',
    'et nøkkelhull med kø foran',
    'en paraply som beskytter en overvåkingslinse mot regn',
    'to hender som signerer samme papir fra hver sin side',
    'en handlevogn full av permer',
    'et sikkerhetskamera med fuglereir på toppen',
    'en dør uten håndtak, med velkomstmatte foran',
    'en klokke uten visere over en resepsjon',
    'et anker festet til en ballong'
  ],
  gonzo: [
    'en pressekonferanse sett fra gulvet',
    'en mann som intervjuer sitt eget speilbilde',
    'en buss full av delegater på vei ingen steder',
    'en journalist som skriver på en serviett mens rommet tømmes',
    'et bankettbord etter at alle har gått, mikrofonene står igjen',
    'en heis full av folk med identiske mapper',
    'en taxi i tomgang utenfor et opplyst konferansesenter klokka tre',
    'en hotellkorridor med sko utenfor hver dør',
    'en scene med talerstol som er for høy for taleren',
    'et rom der alle ser på skjermen bak seg'
  ],
  norge: [
    'bomstasjon i sludd, én bil, tomme felt',
    'rekkehusrekke der ett vindu lyser',
    'ferjekø i grått vær med motorene i gang',
    'et hyttefelt sett ovenfra, alle hyttene like',
    'en fotballbane med kunstgress i november',
    'en bensinstasjon på en fjellovergang, ingen biler',
    'en postkasse i veikanten som holdes oppe av en stein',
    'et kjøpesenter tidlig søndag, alt lyser, ingen inne',
    'en dugnad der tre personer møtte opp',
    'et båtopplag om vinteren, presenninger og snø'
  ],
  politikk: [
    'talerstol uten taler, mikrofonene fortsatt på',
    'tomme stoler i en sal med applausskilt',
    'to permer som veier like mye på en vekt',
    'et kart der grensene er tegnet med blyant og visket ut',
    'en valgurne med lys innenfra',
    'et bord dekket for tolv, ett kuvert mangler',
    'et podium sett bakfra, publikum utenfor fokus',
    'en trapp der hvert trinn er merket med en dato',
    'et kontor der stolen er ny og skrivebordet gammelt',
    'en høringsuttalelse som stikker ut av en makuleringsmaskin'
  ],
  penger: [
    'kortterminal som viser «avvist» i et tomt lokale',
    'kø foran en minibank som er avstengt',
    'kvittering som ruller ut over gulvet',
    'et sparegris i en glassmonter med alarm',
    'en handlekurv med kun nødvendigheter under kaldt butikklys',
    'en mynt på fortauet ingen plukker opp',
    'et lån-annonseskilt over en stengt butikk',
    'en pengeautomat med håndskrevet lapp',
    'et bankkontor gjort om til kafé, hvelvet står igjen',
    'en lønnsslipp brettet til en papirbåt'
  ],
  teknologi: [
    'serverrom der én lampe blinker rødt',
    'kabelbunt som ender i ingenting',
    'skjerm som viser lastesirkel i et tomt kontor',
    'et datasenter i snøvær, damp fra kjøleanlegget',
    'en robotarm som venter på delen som aldri kommer',
    'et tastatur der tre taster er slitt blanke',
    'en fiberkabel gravd ned i en grøft i en skog',
    'et kontorlandskap der alle skjermene viser samme dashbord',
    'en gammel server brukt som bordbein',
    'en QR-kode klistret over et håndskrevet skilt'
  ],
  makt: [
    'korridor med nummererte dører, én står åpen',
    'resepsjon med adgangsport og ingen resepsjonist',
    'møterom sett gjennom glassvegg utenfra',
    'en heispanel der halve knappene krever nøkkel',
    'et venterom med for få stoler',
    'et skrivebord fotografert fra besøksstolens høyde',
    'en portefølje som bæres av noen vi ikke ser ansiktet på',
    'et arkivrom med lys kun i midtgangen',
    'en dørskilt-rekke der ett navn er nyere enn de andre',
    'et gjerde med port som står åpen, men er bevoktet'
  ],
  byliv: [
    'busskur i regn, én person, klokka er kvart på fem',
    'nattbutikk med lysrør og ingen kunder',
    'gatekjøkken som stenger mens byen våkner',
    'en trapp opp fra t-banen med sollys på øverste trinn',
    'et vaskeri klokka to om natta, én maskin går',
    'en balkong med to stoler og ett askebeger',
    'en gate under oppgraving med provisorisk gangbru',
    'en gatemusiker som pakker sammen i regnet',
    'et vindu med planter i en ellers mørk fasade',
    'en sykkel låst til et stativ som er fjernet'
  ],
  media: [
    'skjermvegg der alle kanaler viser samme bilde',
    'kameralys rettet mot en tom stol',
    'breaking-banner uten sak under',
    'en sminkestol i et studio mellom sendinger',
    'et redaksjonslokale klokka seks om morgenen',
    'et intervjuoppsett i en gang, ledninger over gulvet',
    'en teleprompter med tom tekst',
    'en avisstativ med gårsdagens forside',
    'et pressekort som henger over en avslått skjerm',
    'et publikumsområde med applausskilt som ikke lyser'
  ]
};

const MESSAGES = {
  banksy: 'systemet reparerer seg selv ved å male over sporene',
  stencil: 'gjentakelsen er poenget — én handling som aldri fører noe sted',
  gonzo: 'observatøren er ikke utenfor situasjonen, han er midt i den',
  norge: 'velstand som hverdag, og hverdagen som er ganske grå',
  politikk: 'apparatet fortsetter når personene er borte',
  penger: 'avstanden mellom tallet og den som betaler det',
  teknologi: 'løftet blinker fortsatt, men ingen ser på det',
  makt: 'makt er hvem som slipper gjennom hvilken dør',
  byliv: 'å være alene sammen med mange',
  media: 'oppmerksomhet produseres, den oppstår ikke'
};

export default {
  id: 'image-generator',
  number: 6,
  name: 'Image Generator',
  kind: 'image',
  dependsOn: [],
  defaultTarget: 100,

  async run(ctx) {
    const target = ctx.targets.images ?? this.defaultTarget;
    const items = [];
    for (let i = 0; i < target; i++) {
      items.push(build(ctx, cycle(imageThemes, i), i));
    }

    const result = refine({
      items,
      textFn,
      hintsFn,
      mutate: (seed, n) => mutate(ctx, seed, n),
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
        themes: imageThemes.map((t) => t.name),
        editorialRule: 'Ingen gjenkjennelige portretter av navngitte privatpersoner',
        refinement: result.history,
        converged: result.converged
      }
    };
  }
};

function build(ctx, theme, i) {
  const pool = SUBJECTS[theme.id] ?? SUBJECTS.norge;
  // Temaet roterer på i, så motivet må rotere på i/antall temaer. Bruker vi i
  // begge steder får de samme perioden, og hvert tiende bilde gjentar motivet.
  const subject = cycle(pool, Math.floor(i / imageThemes.length));
  const composition = pick(ctx.rng, imageCraft.compositions);
  const lighting = pick(ctx.rng, imageCraft.lighting);
  const camera = pick(ctx.rng, imageCraft.cameras);
  const palette = pick(ctx.rng, imageCraft.palettes);

  const prompt = `${subject}. ${theme.motif}. ${composition}. Lys: ${lighting}. Objektiv: ${camera}. Palett: ${palette}. Dokumentarisk realisme, ingen tekst i bildet, ingen logoer.`;

  return {
    id: contentId('img', `${theme.id}-${subject}-${i}`),
    title: `${theme.name}: ${firstClause(subject)}`,
    theme: theme.name,
    themeId: theme.id,
    subject,
    prompt,
    composition,
    lighting,
    camera,
    palette,
    message: `Budskap: ${MESSAGES[theme.id] ?? theme.target}.`,
    variants: buildVariants(ctx, subject, theme, composition),
    generation: 0
  };
}

function buildVariants(ctx, subject, theme, composition) {
  const alt = sample(ctx.rng, imageCraft.lighting, 2);
  const altCam = sample(ctx.rng, imageCraft.cameras, 2);
  return [
    {
      label: 'Variant 1 — nærmere',
      change: `Samme motiv, men beskåret til en detalj. ${altCam[0]}. Konteksten forsvinner, handlingen blir tvetydig.`
    },
    {
      label: 'Variant 2 — kaldere',
      change: `${alt[0]}. Fjern all varme fra paletten. Motivet blir observert framfor fortalt.`
    },
    {
      label: 'Variant 3 — uten mennesket',
      change: `${subject.replace(/^en |^et |^to /, 'sporene etter ')} — kun det som er igjen etter handlingen. ${composition}. Tomrommet bærer budskapet.`
    }
  ];
}

function mutate(ctx, seed, n) {
  const theme = pick(ctx.rng, imageThemes);
  const child = build(ctx, theme, n * imageThemes.length + 53);
  return {
    ...child,
    id: contentId('img', `${theme.id}-g${(seed.generation ?? 0) + 1}-${n}`),
    // Iterasjon: fjern det som forklarer, behold det som viser.
    prompt: `${child.prompt} Ingen forklarende elementer i bildet — motivet skal ikke kunne bildetekstes bort.`,
    generation: (seed.generation ?? 0) + 1,
    derivedFrom: seed.id
  };
}

function firstClause(subject) {
  return subject.split(',')[0].split(' som ')[0].trim();
}

function textFn(item) {
  return [item.title, item.subject, item.prompt, item.message, ...item.variants.map((v) => v.change)].join(' ');
}

function hintsFn(item) {
  return {
    originality: item.generation > 0 ? 0.75 : 0.6,
    utility: 0.5,
    feasibility: 0.95,
    commercial: ['banksy', 'stencil', 'norge'].includes(item.themeId) ? 0.6 : 0.45,
    risk: ['politikk', 'politisk-satire', 'makt'].includes(item.themeId) ? 0.3 : 0.12,
    effortHours: 1.5
  };
}
