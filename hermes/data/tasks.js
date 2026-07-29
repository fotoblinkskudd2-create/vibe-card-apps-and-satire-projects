/**
 * Korpus for Agent 11 (Daily Planner).
 *
 * 14 spor, 50 oppgaver per dag. Hver oppgave skal kunne gjøres på 5-30 minutter,
 * ha eksplisitt prioritet og forventet verdi. Malene har plassholdere som fylles
 * fra dagens faktiske resultater — planen refererer til det som faktisk ble laget,
 * ikke til generiske gjøremål.
 */

export const taskTracks = [
  {
    id: 'forskning',
    name: 'Forskning',
    quota: 5,
    templates: [
      { text: 'Etterprøv påstanden i «{research}» mot to primærkilder', min: 25, value: 'høy' },
      { text: 'Finn hvem som allerede jobber med {problem} — tre navn', min: 20, value: 'middels' },
      { text: 'Skriv ned hva som må være sant for at {opportunity} skal holde', min: 15, value: 'høy' },
      { text: 'Sammenlign {research} med det du trodde for en måned siden', min: 10, value: 'middels' }
    ]
  },
  {
    id: 'kode',
    name: 'Kode',
    quota: 6,
    templates: [
      { text: 'Klon {repo} og få det til å kjøre lokalt', min: 30, value: 'høy' },
      { text: 'Skriv det minste skriptet som beviser at {mvp} er mulig', min: 30, value: 'svært høy' },
      { text: 'Legg til én test som ville fanget gårsdagens feil', min: 15, value: 'middels' },
      { text: 'Fjern én ting fra {mvp} som ikke bærer sin egen vekt', min: 20, value: 'middels' },
      { text: 'Sett opp logging som viser om {mvp} faktisk brukes', min: 25, value: 'høy' }
    ]
  },
  {
    id: 'musikk',
    name: 'Musikk',
    quota: 4,
    templates: [
      { text: 'Spill inn hooken fra «{song}» — kun stemme og ett instrument', min: 20, value: 'middels' },
      { text: 'Kjør prompten for «{song}» gjennom generatoren, behold beste av tre', min: 15, value: 'middels' },
      { text: 'Skriv om andre vers i «{song}» til halv lengde', min: 20, value: 'høy' },
      { text: 'Lag 30 sekunders skisse i {genre} uten å redigere', min: 30, value: 'lav' }
    ]
  },
  {
    id: 'kunst',
    name: 'Kunst',
    quota: 4,
    templates: [
      { text: 'Generer tre varianter av «{image}» og velg én', min: 15, value: 'middels' },
      { text: 'Tegn komposisjonen til «{image}» for hånd før du prompter', min: 20, value: 'høy' },
      { text: 'Bytt paletten i «{image}» og se om budskapet overlever', min: 10, value: 'lav' },
      { text: 'Skriv én setning som er hele poenget i «{image}»', min: 5, value: 'høy' }
    ]
  },
  {
    id: 'trening',
    name: 'Trening',
    quota: 3,
    templates: [
      { text: 'Gå 25 minutter uten telefon eller podkast', min: 25, value: 'høy' },
      { text: 'Styrke: tre sett av tre øvelser, ingen oppvarmingsseremoni', min: 25, value: 'høy' },
      { text: 'Mobilitet for hofte og bryst — 10 minutter', min: 10, value: 'middels' }
    ]
  },
  {
    id: 'laering',
    name: 'Læring',
    quota: 4,
    templates: [
      { text: 'Les dokumentasjonen til {repo} til du kan forklare arkitekturen', min: 30, value: 'høy' },
      { text: 'Forklar {research} høyt i to minutter uten notater', min: 10, value: 'høy' },
      { text: 'Finn én ting du tok feil om i går og skriv hvorfor', min: 15, value: 'svært høy' },
      { text: 'Se hvordan {repo} løser feilhåndtering — noter ett grep', min: 20, value: 'middels' }
    ]
  },
  {
    id: 'salg',
    name: 'Salg',
    quota: 4,
    templates: [
      { text: 'Send én melding til noen som faktisk har {problem}', min: 15, value: 'svært høy' },
      { text: 'Spør tre spørsmål om {problem} uten å nevne produktet ditt', min: 20, value: 'svært høy' },
      { text: 'Skriv prisen på {product} ned på én linje, ingen forbehold', min: 10, value: 'høy' },
      { text: 'Følg opp den eldste ubesvarte tråden', min: 10, value: 'høy' }
    ]
  },
  {
    id: 'markedsforing',
    name: 'Markedsføring',
    quota: 3,
    templates: [
      { text: 'Publiser én ærlig observasjon fra arbeidet med {mvp}', min: 20, value: 'middels' },
      { text: 'Skriv landingssidens overskrift for {product} i under 12 ord', min: 15, value: 'høy' },
      { text: 'Vis fram noe uferdig og be om én konkret innvending', min: 15, value: 'høy' }
    ]
  },
  {
    id: 'skriving',
    name: 'Skriving',
    quota: 3,
    templates: [
      { text: 'Skriv 300 ord om {research} uten å slå opp noe', min: 25, value: 'middels' },
      { text: 'Kutt gårsdagens tekst med en tredel', min: 20, value: 'høy' },
      { text: 'Skriv teksten til «{song}» ferdig — også det verset du unngår', min: 30, value: 'middels' }
    ]
  },
  {
    id: 'lesing',
    name: 'Lesing',
    quota: 3,
    templates: [
      { text: 'Les én primærkilde om {problem}, ikke et sammendrag', min: 30, value: 'høy' },
      { text: 'Les issues-sporet i {repo} — hva klager folk faktisk over?', min: 20, value: 'svært høy' },
      { text: 'Les 10 sider i noe helt utenfor feltet', min: 15, value: 'middels' }
    ]
  },
  {
    id: 'ai-testing',
    name: 'AI-testing',
    quota: 3,
    templates: [
      { text: 'Kjør samme prompt mot to modeller og noter hvor de skiller lag', min: 20, value: 'høy' },
      { text: 'Prøv å få {mvp} til å feile med vilje — skriv ned hvordan', min: 25, value: 'svært høy' },
      { text: 'Mål hva ett kall til {mvp} faktisk koster', min: 15, value: 'høy' }
    ]
  },
  {
    id: 'prototype',
    name: 'Prototype',
    quota: 3,
    templates: [
      { text: 'Bygg papirversjonen av {product} før du skriver kode', min: 20, value: 'høy' },
      { text: 'Få {mvp} til å gjøre én ting ende-til-ende, stygt', min: 30, value: 'svært høy' },
      { text: 'Sett en tidsgrense på 25 minutter og lever noe som kjører', min: 25, value: 'høy' }
    ]
  },
  {
    id: 'dokumentasjon',
    name: 'Dokumentasjon',
    quota: 3,
    templates: [
      { text: 'Skriv README for {mvp} slik at du selv forstår den om tre måneder', min: 25, value: 'høy' },
      { text: 'Dokumenter ett valg du tok og hvorfor alternativet ble vraket', min: 15, value: 'høy' },
      { text: 'Skriv ned kommandoen som starter alt, og test at den virker', min: 10, value: 'middels' }
    ]
  },
  {
    id: 'oppfolging',
    name: 'Oppfølging',
    quota: 2,
    templates: [
      { text: 'Gå gjennom gårsdagens topp 10 — hva ble faktisk gjort?', min: 15, value: 'svært høy' },
      { text: 'Arkiver alt fra i går som ikke er verdt å ta med videre', min: 10, value: 'høy' }
    ]
  }
];

/** Prioritet utledes av forventet verdi og hvor mye tid oppgaven krever. */
export const valueWeights = {
  'svært høy': 1.0,
  høy: 0.75,
  middels: 0.5,
  lav: 0.25
};
