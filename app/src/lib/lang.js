// Language heuristics. No network, no models — just stopword overlap and
// diacritic fingerprints. Good enough to pick the right TTS voice and to
// know which words are too boring to teach.

export const STOPWORDS = {
  no: `og i jeg det at en et den til er som på de med han av ikke der så var meg seg men ham
       ha hun nå over da ved fra du ut sin dem oss opp man kan hans hvor eller hva skal selv
       her alle vil bli ble noen eller etter mot opp under vi deg dette disse kunne skulle
       måtte fikk gjør gjorde blir hver enn mer mest mange bare også
       hvis hvem hvorfor hvordan hvilken hvilke når mens fordi derfor altså kanskje
       sitt sine min mitt mine din ditt dine vår vårt våre deres
       ingen ingenting aldri alltid ofte helt hele litt mye noe andre annen annet
       igjen tilbake bort hit dit inn ned fram frem veldig ganske nesten allerede
       fortsatt enda ennå likevel samme slik sånn uten mellom gjennom før siden samt
       først sist neste forrige godt bra dårlig stor liten stort lite ny nytt gamle
       to tre fire fem seks sju syv åtte ni ti elleve tolv hundre tusen
       være vært har hadde få får fått gi gitt ta tatt komme kommer kommet
       går gikk gått ser sett sa sier si vet visste tror trodde`,
  en: `the be to of and a in that have i it for not on with he as you do at this but his by
       from they we say her she or an will my one all would there their what so up out if
       about who get which go me when make can like time no just him know take people into
       year your good some could them see other than then now look only come its over think
       also back after use two how our work first well way even new want because any these
       give day most us is are was were been has had did`,
  sv: `och i att det som en på är av för med den till om han de inte ett har vi men så ett du
       jag från vara här när där vad eller kan man ska sig detta dessa hon`,
  da: `og i at det som en på er til de med den for af ikke der var han jeg sig men et har vi
       min havde ham hun nu over da fra du ud sin dem os op man kan hans hvor eller hvad skal`,
  es: `de la que el en y a los del se las por un para con no una su al lo como más pero sus le
       ya o este sí porque esta entre cuando muy sin sobre también me hasta hay donde quien
       desde todo nos durante todos uno les ni contra otros ese eso`,
  de: `der die das und in zu den von mit sich des auf für ist im dem nicht ein eine als auch es
       an werden aus er hat dass sie nach wird bei einer um am sind noch wie einem über einen
       so zum war haben nur oder aber vor zur bis mehr durch man`,
  fr: `de la le et les des en un une du dans est que qui pour pas sur au ce il ne se plus par
       avec tout faire son mais nous comme ou si leur y dire elle avant deux même prendre aussi
       celui donner bien autre`,
  it: `di che e il la un a per non in una sono mi si ho ma con le ci lo come da se della più
       questo qui hai al è cosa`,
};

// Characters that give a language away at a glance.
const FINGERPRINTS = [
  { lang: 'no', re: /[æøå]/gi, weight: 3 },
  { lang: 'da', re: /[æøå]/gi, weight: 2.4 },
  { lang: 'sv', re: /[äöå]/gi, weight: 3 },
  { lang: 'de', re: /[äöüß]/gi, weight: 3 },
  { lang: 'es', re: /[ñ¿¡]/gi, weight: 4 },
  { lang: 'fr', re: /[àâçéèêëîïôùûœ]/gi, weight: 3 },
  { lang: 'it', re: /[àèéìòù]/gi, weight: 2 },
];

const SETS = Object.fromEntries(
  Object.entries(STOPWORDS).map(([lang, words]) => [lang, new Set(words.split(/\s+/).filter(Boolean))]),
);

// Detection compares like with like: only the first 40 words of each list, so
// a language with a longer stopword list can't win by sheer coverage.
const DETECT_SETS = Object.fromEntries(
  Object.entries(STOPWORDS).map(([lang, words]) => [lang, new Set(words.split(/\s+/).filter(Boolean).slice(0, 40))]),
);

export const LANG_NAMES = {
  no: 'Norsk', en: 'Engelsk', sv: 'Svensk', da: 'Dansk',
  es: 'Spansk', de: 'Tysk', fr: 'Fransk', it: 'Italiensk',
};

// BCP-47 tags for speechSynthesis.
export const LANG_TAGS = {
  no: 'nb-NO', en: 'en-US', sv: 'sv-SE', da: 'da-DK',
  es: 'es-ES', de: 'de-DE', fr: 'fr-FR', it: 'it-IT',
};

export function detectLanguage(text) {
  const words = (text.toLowerCase().match(/\p{L}+/gu) || []).slice(0, 4000);
  if (words.length < 8) return 'en';

  const scores = {};
  for (const lang of Object.keys(DETECT_SETS)) scores[lang] = 0;

  for (const w of words) {
    for (const [lang, set] of Object.entries(DETECT_SETS)) {
      if (set.has(w)) scores[lang] += 1;
    }
  }
  // Normalise to a hit rate so long texts don't drown short stopword lists.
  for (const lang of Object.keys(scores)) scores[lang] = (scores[lang] / words.length) * 100;

  for (const { lang, re, weight } of FINGERPRINTS) {
    const hits = (text.match(re) || []).length;
    scores[lang] += Math.min(hits / Math.max(words.length, 1), 0.08) * 100 * weight;
  }

  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

export function isStopword(word, lang) {
  const set = SETS[lang] || SETS.en;
  return set.has(word.toLowerCase());
}
