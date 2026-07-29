# 🦉 vibeduo

**Lim inn hva som helst. Få en Duolingo tilbake.**

En prototype som tar inn det du skriver, undertekster fra film eller en ordliste,
og bygger et komplett Duolingo-aktig kurs av det — med leksjonssti, hjerter, XP,
combo og spaced repetition. Alt kjører lokalt i nettleseren. Ingen backend, ingen
API-nøkler, ingen data som forlater maskinen.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # 15 tester på utvinningsmotoren
npm run build    # bygges til ../public/vibeduo (serveres av Express-appen)
```

## Slik virker det

```
tekst → parse → utvinn → smi → øv → planlegg
```

**1. Parse** (`src/lib/parse.js`)
Kjenner igjen SubRip (`.srt`), WebVTT, ordlister i to kolonner og løpende tekst.
Undertekster vaskes: tidskoder, `<i>`, `{\an8}`, `[dørsmell]`, `♪`, replikkstreker
og SKUESPILLER: forsvinner. Replikker som er splittet over to tidskoder limes
sammen igjen, slik at du lærer hele setninger — ikke halve.

**2. Utvinn** (`src/lib/extract.js`)
- Setningsdeling som overlever forkortelser (`f.eks.`) og desimaltall.
- Termskår = frekvens × spredning × lengde, med bonus for egennavn (i film er det
  navnene du trenger for å følge handlingen) og straff for ord som er overalt.
- Kollokasjoner via PMI: `hver natt`, `machine learning` — fraser som opptrer langt
  oftere enn tilfeldighetene skulle tilsi.
- Et ord må fortjene et kort: det må gjenta seg, være et egennavn, eller være langt
  nok til å være et reelt innholdsord. Uten den regelen blir en kort filmscene til
  seksti kort der femti er `hvis`, `når` og `tolv`.
- Definisjoner (`Sharding: å dele datasettet …`) og spørsmål/svar-par plukkes ut
  direkte — de er allerede ferdige kort.

**3. Smi** (`src/lib/generate.js`)
Atomer grupperes i leksjoner, og hvert atom får den øvingstypen det faktisk kan
bære: flervalg, fyll inn (cloze), bygg setning fra ordbank, lytt og skriv, fri
skriving, eller koble par. Typene interfolieres så to like aldri står etter
hverandre. Avstandsforstyrrere velges etter form — lik type, lik lengde — slik at
et flervalg ikke kan gjettes på lengden alene.

**4. Planlegg** (`src/lib/srs.js`)
SM-2 med et fartssignal: Duolingo stiller et binært spørsmål, så «hvor lett var
det» rekonstrueres fra svartiden. Raskt riktig = kvalitet 5, tregt riktig = 3,
raskt feil = 1 (et ekte hull, ikke en slurvefeil). Bom sender kortet tilbake i
køen om seks minutter og igjen senere i økta.

## Hva som er verdt å se på i koden

| Fil | Hvorfor |
|---|---|
| `src/lib/extract.js` | Selve utvinningen — PMI, termskår, kontekstvalg |
| `src/lib/srs.js` | Repetisjonsplanleggeren, ~90 linjer |
| `src/lib/store.js` | Hele state-laget: én `useSyncExternalStore`, ingen provider |
| `src/components/Exercises.jsx` | Alle seks øvingstypene som kontrollerte komponenter |
| `src/components/Confetti.jsx` | Canvas-konfetti i 60 linjer i stedet for 40 kB avhengighet |

## Tastatur

`1`–`4` velger alternativ · `↵` sjekker og går videre · `Backspace` angrer et ord i
ordbanken · `Esc` avslutter økta. Blitz-modus kjører 60 sekunder uten hjerter og
uten pauser.

## Grenser

- Oversettelser gjettes ikke. Et ord uten oppgitt betydning læres gjennom kontekst
  (cloze, ordbank, lytting). Vil du ha flervalg med betydning, skriv den inn i
  smia — eller lim inn stoffet som en ordliste.
- Talesyntese bruker nettleserens egne stemmer. Hvilke språk som finnes varierer
  fra maskin til maskin.
- Alt ligger i `localStorage`. Tømmer du nettleserdataene, er kursene borte.
