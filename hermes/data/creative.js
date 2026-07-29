/**
 * Kreativt korpus for Agent 4-7 (Song Factory, Lyric Lab, Image Generator, Video Director).
 *
 * Fordelingen under summerer til 100 sanger per syklus, slik oppdraget spesifiserer.
 */

export const musicGenres = [
  {
    id: 'techno',
    name: 'Techno',
    quota: 12,
    bpm: [128, 140],
    key: ['A moll', 'F moll', 'D moll'],
    instrumentation: ['909-tromme', 'analog bass', 'modular arpeggio', 'romklang på snare', 'støysveip'],
    structure: ['intro 16', 'build 32', 'drop 32', 'break 16', 'drop 32', 'outro 16'],
    hooks: ['repetisjon som blir hypnotisk', 'ett filtersveip som bærer hele sporet', 'stemmesample kuttet i stykker'],
    moods: ['kald', 'mekanisk', 'utholdende', 'natt']
  },
  {
    id: 'hardstyle',
    name: 'Hardstyle',
    quota: 10,
    bpm: [150, 155],
    key: ['G moll', 'C moll'],
    instrumentation: ['forvrengt kick', 'reverse bass', 'screech-lead', 'orkesterlag', 'gated pad'],
    structure: ['intro 32', 'melodi 32', 'break 32', 'drop 64', 'outro 16'],
    hooks: ['kick som melodi', 'brutal kontrast mellom break og drop', 'pitchet vokalrop'],
    moods: ['euforisk', 'aggressiv', 'triumf']
  },
  {
    id: 'industrial',
    name: 'Industrial',
    quota: 10,
    bpm: [110, 135],
    key: ['E moll', 'B moll'],
    instrumentation: ['metallperkusjon', 'forvrengt vokal', 'feltopptak fra fabrikk', 'sub-drone', 'kjedet forsterker'],
    structure: ['støyintro', 'vers', 'refreng', 'vers', 'sammenbrudd', 'refreng', 'kollaps'],
    hooks: ['rytme laget av ikke-musikalske objekter', 'vokal som instrument', 'stillhet brukt som slag'],
    moods: ['klaustrofobisk', 'rusten', 'maskin']
  },
  {
    id: 'black-metal',
    name: 'Black Metal',
    quota: 10,
    bpm: [90, 210],
    key: ['C# moll', 'F# moll', 'D moll'],
    instrumentation: ['tremolo-gitar', 'blastbeat', 'skrikevokal', 'kirkeorgel', 'akustisk mellomspill'],
    structure: ['atmosfærisk intro', 'riff A', 'riff B', 'mellomspill', 'riff A varianter', 'utfading'],
    hooks: ['melodi skjult i tremolostøyen', 'brå overgang til akustisk', 'gjentatt motiv i moll'],
    moods: ['kald', 'skog', 'vinter', 'sorg']
  },
  {
    id: 'norsk-folk',
    name: 'Norsk folkemusikk',
    quota: 10,
    bpm: [70, 120],
    key: ['D dur', 'A dur', 'G moll'],
    instrumentation: ['hardingfele', 'langeleik', 'munnharpe', 'kveding', 'trommestamp'],
    structure: ['kvedd vers', 'omkved', 'vers', 'omkved', 'instrumentalt slått', 'omkved'],
    hooks: ['omkved som alle kan synge etter én runde', 'skalatrinn som bryter med dur/moll', 'kall og svar'],
    moods: ['fjell', 'seter', 'lengsel', 'fortelling']
  },
  {
    id: 'dark-folk',
    name: 'Dark Folk',
    quota: 10,
    bpm: [60, 100],
    key: ['A moll', 'E moll'],
    instrumentation: ['nylonstrenggitar', 'cello', 'kordrone', 'rammetromme', 'hvisket vokal'],
    structure: ['vers', 'vers', 'omkved', 'vers', 'omkved', 'coda'],
    hooks: ['tekstlinje som gjentas til den skifter mening', 'ett instrument som forsvinner', 'kor i siste vers'],
    moods: ['rituell', 'jord', 'varsel', 'ballade']
  },
  {
    id: 'ambient',
    name: 'Ambient',
    quota: 10,
    bpm: [50, 80],
    key: ['C dur', 'F dur', 'A moll'],
    instrumentation: ['granulær pad', 'preparert piano', 'båndslyfe', 'feltopptak', 'lang etterklang'],
    structure: ['lag inn', 'utvikling', 'stillhet', 'retur', 'utfading'],
    hooks: ['harmonisk skifte som knapt merkes', 'ett tilbakevendende tonefall', 'romklangen som hovedrolle'],
    moods: ['vidde', 'søvn', 'is', 'vekt']
  },
  {
    id: 'synthwave',
    name: 'Synthwave',
    quota: 10,
    bpm: [100, 118],
    key: ['F# moll', 'B moll'],
    instrumentation: ['analog bass-arp', 'gated reverb-trommer', 'brass-pad', 'lead-synth', 'kassettvibrato'],
    structure: ['intro 8', 'vers 16', 'pre 8', 'refreng 16', 'vers 16', 'refreng 16', 'outro 16'],
    hooks: ['leadmelodi som synges etter én lytting', 'basslinjen som drivkraft', 'nostalgi uten parodi'],
    moods: ['neon', 'natt', 'motorvei', 'melankoli']
  },
  {
    id: 'epic',
    name: 'Epic',
    quota: 9,
    bpm: [80, 140],
    key: ['D moll', 'E moll'],
    instrumentation: ['strykerseksjon', 'taiko', 'kor', 'messing', 'solofløyte'],
    structure: ['varsel', 'oppbygging', 'tema', 'utvikling', 'klimaks', 'etterklang'],
    hooks: ['tema som tåler å komme tre ganger', 'kor uten tekst', 'dynamisk fall før klimaks'],
    moods: ['seier', 'tap', 'reise', 'slag']
  },
  {
    id: 'hybrid',
    name: 'Hybrid',
    quota: 9,
    bpm: [95, 150],
    key: ['G moll', 'C# moll'],
    instrumentation: ['strykere mot forvrengt bass', 'hardingfele over 909', 'kor mot støy', 'sub-drop', 'akustisk perkusjon'],
    structure: ['akustisk intro', 'elektronisk vers', 'akustisk bro', 'hybrid refreng', 'sammenbrudd', 'refreng'],
    hooks: ['sjangerskifte midt i refrenget', 'akustisk motiv gjentatt digitalt', 'kontrast som forteller historien'],
    moods: ['kollisjon', 'moderne', 'rituell teknologi']
  }
];

export const lyricModes = [
  { id: 'norsk', name: 'Norsk', lang: 'nb', device: 'stedsnavn og konkrete substantiv', voice: 'nær, muntlig' },
  { id: 'engelsk', name: 'Engelsk', lang: 'en', device: 'internrim og enstavelsesord', voice: 'direkte' },
  { id: 'mork-humor', name: 'Mørk humor', lang: 'nb', device: 'underdrivelse foran katastrofe', voice: 'tørr' },
  { id: 'satire', name: 'Satire', lang: 'nb', device: 'overdrivelse av premisset, ikke av personen', voice: 'behersket' },
  { id: 'historie', name: 'Historiefortelling', lang: 'nb', device: 'én scene per vers', voice: 'observerende' },
  { id: 'politisk-satire', name: 'Politisk satire', lang: 'nb', device: 'angrip system og retorikk, aldri privatperson', voice: 'kald' },
  { id: 'bibelsk', name: 'Bibelsk', lang: 'nb', device: 'parallellisme og gjentakelse', voice: 'høytidelig' },
  { id: 'cyberpunk', name: 'Cyberpunk', lang: 'en', device: 'merkevarer som landskap', voice: 'utbrent' },
  { id: 'folkeeventyr', name: 'Folkeeventyr', lang: 'nb', device: 'tretall og faste formler', voice: 'muntlig fortelling' },
  { id: 'gonzo', name: 'Gonzo', lang: 'nb', device: 'førsteperson midt i kaoset', voice: 'oppjaget' }
];

export const imageThemes = [
  { id: 'banksy', name: 'Banksy-aktig', motif: 'stensil mot rå betong, én rød flate', target: 'institusjonen, ikke individet' },
  { id: 'stencil', name: 'Stencil', motif: 'to lag, hard kant, sprayskygge', target: 'symbolet' },
  { id: 'gonzo', name: 'Gonzo', motif: 'blekk og akvarell, forvrengte proporsjoner', target: 'situasjonen' },
  { id: 'norge', name: 'Norge', motif: 'fjord, rekkehus, bomstasjon, gult lys', target: 'hverdagen' },
  { id: 'politikk', name: 'Politikk', motif: 'talerstol, mikrofonskog, tomme stoler', target: 'retorikken' },
  { id: 'penger', name: 'Penger', motif: 'sedler som tapet, kortterminal, kø', target: 'systemet' },
  { id: 'teknologi', name: 'Teknologi', motif: 'kabler, serverrom, blinkende LED', target: 'løftet' },
  { id: 'makt', name: 'Makt', motif: 'lange korridorer, skiltede dører, vakt', target: 'avstanden' },
  { id: 'byliv', name: 'Byliv', motif: 'busskur, regn, nattbutikk', target: 'ensomheten i mengden' },
  { id: 'media', name: 'Media', motif: 'skjermvegg, breaking-banner, kameralys', target: 'oppmerksomhetsøkonomien' }
];

export const imageCraft = {
  compositions: [
    'sentrert motiv, tung negativ plass over',
    'tredelsregel med blikkretning ut av bildet',
    'lav kameravinkel som gjør motivet monumentalt',
    'symmetri brutt av ett element',
    'forgrunnssilhuett som ramme',
    'diagonal ledelinje fra nedre venstre'
  ],
  lighting: [
    'hardt sidelys, dyp skygge',
    'overskyet diffust nordlys',
    'natriumgult gatelys i regn',
    'motlys med silhuett og lysglimt',
    'ett praktisk lys i bildet, resten mørkt',
    'kaldt skjermlys på ansikt'
  ],
  cameras: [
    '35 mm, f/2.8, øyehøyde',
    '85 mm, f/1.8, komprimert bakgrunn',
    '24 mm vidvinkel, tett på',
    '50 mm, f/5.6, dokumentarisk avstand',
    '135 mm teleobjektiv, observerende',
    'håndholdt, lett skjevt horisont'
  ],
  palettes: [
    'betonggrå med én signalrød',
    'gulbrun natriumtone mot blåsvart',
    'blekt vintervhitt og furugrønn',
    'neonmagenta mot cyan i mørke',
    'sepia med falmede papirtoner',
    'høykontrast svart-hvitt med korn'
  ]
};

export const videoFormats = [
  { id: 'kortfilm', name: 'Kortfilm', length: '90-180 s', beats: 5 },
  { id: 'musikkvideo', name: 'Musikkvideo', length: '150-240 s', beats: 6 },
  { id: 'satireklipp', name: 'Satireklipp', length: '45-75 s', beats: 4 },
  { id: 'dokusnutt', name: 'Dokumentarsnutt', length: '120-240 s', beats: 5 },
  { id: 'produktfilm', name: 'Produktfilm', length: '30-60 s', beats: 4 },
  { id: 'vertikal', name: 'Vertikal loop', length: '15-30 s', beats: 3 },
  { id: 'essay', name: 'Videoessay', length: '240-480 s', beats: 7 },
  { id: 'ambient-visual', name: 'Ambient visual', length: '180-300 s', beats: 3 }
];

export const videoCraft = {
  camera: [
    'sakte push-in på stativ',
    'håndholdt følgeskudd bakfra',
    'låst totalbilde, bevegelse i bildet',
    'kranbevegelse opp og bort',
    'dolly sidelengs forbi forgrunnsobjekter',
    'statisk nærbilde med grunn dybdeskarphet'
  ],
  editing: [
    'harde klipp på taktslag',
    'match cut mellom form og form',
    'lange tagninger brutt av ett brått kutt',
    'kryssklipp mellom to tidsplan',
    'J-cut der lyden kommer først',
    'akselererende klipperytme mot slutten'
  ],
  sound: [
    'romtone alene i åpningen',
    'diegetisk lyd forvrengt til musikk',
    'stillhet før siste bilde',
    'lavfrekvent drone under hele',
    'lydbrudd som markerer perspektivskifte'
  ],
  narration: [
    'ingen fortellerstemme, kun tekstplakater',
    'nøktern voiceover som motsier bildet',
    'sitat lest av flere stemmer',
    'førsteperson i fortid',
    'systemstemme, syntetisk og vennlig'
  ]
};
