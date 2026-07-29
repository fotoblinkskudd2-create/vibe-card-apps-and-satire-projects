// Demo corpora so the app is never a blank page. All text is original —
// written for this prototype, not lifted from a real film or textbook.

export const SAMPLES = [
  {
    id: 'film',
    label: 'Undertekst (.srt)',
    emoji: '🎬',
    blurb: 'Fiktiv scene — vis hvordan tidskoder, kursiv og replikkstreker vaskes bort.',
    format: 'srt',
    name: 'Nattbussen til Sektor 9.srt',
    text: `1
00:01:12,400 --> 00:01:15,100
<i>Byen sover aldri helt.</i>

2
00:01:15,300 --> 00:01:18,900
- Du er sen.
- Bussen var sen. Jeg var presis.

3
00:01:19,100 --> 00:01:23,000
Hver natt kjører nattbussen
den samme ruten gjennom sektoren.

4
00:01:23,200 --> 00:01:26,800
[dør som lukkes]
Ingen spør hvor den kommer fra.

5
00:01:27,000 --> 00:01:31,500
Sjåføren husker alle ansikter.
Han husker også de som aldri kom tilbake.

6
00:01:31,700 --> 00:01:35,200
- Hvor mange stopp igjen?
- Det kommer an på hvem som spør.

7
00:01:35,400 --> 00:01:39,900
Nattbussen stopper bare der noen
faktisk venter. Det er hele systemet.

8
00:01:40,100 --> 00:01:44,600
♪ radio spiller lavt ♪
Sektoren forandrer seg når du ser bort.

9
00:01:44,800 --> 00:01:48,300
Jeg har kjørt denne ruten i tolv år.
Kartet stemmer fortsatt ikke.

10
00:01:48,500 --> 00:01:52,000
- Og hvis jeg går av her?
- Da venter du på neste nattbuss.`,
  },
  {
    id: 'notes',
    label: 'Egne notater',
    emoji: '📝',
    blurb: 'Fritekst med definisjoner og spørsmål — blir til begrepskort automatisk.',
    format: 'plain',
    name: 'notater-systemdesign.md',
    text: `Idempotens: en operasjon som gir samme resultat uansett hvor mange ganger den kjøres.
Backpressure: mekanismen der en treg konsument bremser en rask produsent i stedet for å miste data.
Eventual consistency: alle noder blir like til slutt, men ikke nødvendigvis med en gang.
Sharding: å dele datasettet horisontalt slik at hver node bare eier en del av nøklene.
Circuit breaker: et vern som kutter kall til en tjeneste som allerede feiler, slik at feilen ikke sprer seg.

Hva er forskjellen på latency og throughput?
Latency er tiden ett kall bruker, throughput er hvor mange kall systemet klarer per sekund.

Hvorfor er en kø nyttig mellom to tjenester?
Køen absorberer trafikktopper og lar mottakeren jobbe i sitt eget tempo.

Når bør du ikke bruke cache?
Når dataene endrer seg oftere enn de leses, eller når feil svar er farligere enn et tregt svar.

En god arkitektur gjør de vanlige endringene billige. Idempotens gjør retry trygt.
Backpressure og køer løser samme problem fra hver sin ende. Sharding gir skala,
men flytter kompleksiteten til nøkkelvalget. Et circuit breaker uten timeout er
bare en langsommere feil.`,
  },
  {
    id: 'glossary',
    label: 'Ordliste',
    emoji: '🈯',
    blurb: 'To kolonner: ord = oversettelse. Gir flervalg, koble-par og skriveøvelser.',
    format: 'glossary',
    name: 'spansk-reise.txt',
    text: `el aeropuerto = flyplassen
la llegada = ankomsten
la salida = avgangen
el equipaje = bagasjen
la tarjeta de embarque = ombordstigningskortet
el retraso = forsinkelsen
la puerta de embarque = utgangen
el vuelo = flyvningen
el pasillo = midtgangen
la ventanilla = vindusplassen
el mostrador = skranken
la aduana = tollen
perder el vuelo = å miste flyet
hacer escala = å mellomlande
recoger las maletas = å hente koffertene`,
  },
];

export const getSample = (id) => SAMPLES.find((s) => s.id === id);
