# 🧱 LEGO Byggeoppgåve-generator

## Tolking av idéen

Idéen er tolka som ein **digital generator for LEGO-byggeutfordringar**: ein webapp som lagar
komplette, tilfeldige byggeoppgåver med tema, tidsfrist, klossebudsjett, reglar (avgrensingar),
ein overraskande "vri" og poengkriterium for vurdering. Oppgåvene kan brukast åleine, i familien,
i klasserommet eller som konkurranse mellom vener.

Generatoren er bygd inn i det eksisterande prosjektet (Express + vanilla JS) og følgjer same
arkitektur som satirekort-generatoren: datamodul → generator-modul → API-endepunkt → frontend.

## Prototype-plan

### Materialar

- **Fysisk**: ein boks blanda LEGO-klossar (minst 60 stk., blanda storleikar og fargar),
  ei byggeplate, ein timer (mobilen held)
- **Digitalt**: Node.js 16+, denne kodebasen, nettlesar

### Steg-for-steg

1. **Start serveren**: `npm install && npm run dev`, opne `http://localhost:3000/lego.html`
2. **Vel vanskegrad** (lett / middels / vanskeleg) og eventuelt eige tema
3. **Generer oppgåva** — appen gir deg tema, tidsfrist, klossebudsjett, reglar og ein vri
4. **Bygg**: start timaren og bygg innanfor reglane
5. **Vurder**: bruk poengkriteria (stabilitet, kreativitet, temabruk, regeltruskap — maks 40 poeng)
6. **Iterér**: generer ny oppgåve, auk vanskegraden, eller utfordre nokon til duell

### Teknisk struktur

| Fil | Rolle |
|---|---|
| `lib/legoDatabase.js` | Tema, reglar, vriar, vanskegrader og poengkriterium |
| `lib/legoTaskGenerator.js` | Set saman ei komplett oppgåve frå databasen |
| `server.js` | `POST /api/lego-task` — tek imot `{ difficulty, theme }` |
| `public/lego.html` + `public/lego.js` | Brukargrensesnitt som viser oppgåvene som kort |

## 25 forbetringspunktar

### Kodestruktur og logikk (1–7)

1. Legg til inputvalidering med eit skjemabibliotek (t.d. `zod`) i staden for manuelle sjekkar
2. Skriv einingstestar for `generateLegoTask` (t.d. med `node:test` eller Vitest)
3. Bruk ein seedbasert tilfeldig-generator slik at same seed gir same oppgåve (delbare oppgåver)
4. Trekk ut `getRandomItem`/`getRandomItems` til ein felles `lib/random.js` — dei er duplisert i `systemFetchers.js`
5. Legg til JSDoc-typar (eller TypeScript) på oppgåveobjektet så API-kontrakten er dokumentert
6. Sørg for at `getRandomItems` aldri gir duplikat-reglar som motseier kvarandre (t.d. "maks 30 klossar" + budsjett på 20)
7. Legg til logging med nivå (t.d. `pino`) i staden for `console.error`

### Visuell design og estetikk (8–13)

8. Gi LEGO-sida sin eigen fargepalett (LEGO-raud/gul/blå) i staden for å arve satirekort-stilen
9. Vis oppgåva som eit utskriftsvenleg "oppdragskort" med print-CSS
10. Legg til ein synleg nedteljingstimer på sida når oppgåva startar
11. Bruk ikon/illustrasjonar av klossar for vanskegrad (1–3 klossar) i staden for tekst
12. Animer inn nye oppgåvekort (CSS-transition) for betre kjensle av respons
13. Støtt mørk modus med `prefers-color-scheme`

### Funksjonalitet og oppfinningar (14–20)

14. **Duellmodus**: to spelarar får same oppgåve (same seed) og stemmer på kvarandre sine bygg
15. **Fotogalleri**: last opp bilete av ferdige bygg og lagre dei saman med oppgåva
16. **Progresjonssystem**: fullførte oppgåver gir merke ("Brumeister", "Tårnarkitekt" osb.)
17. **Eigne regelpakkar**: la brukaren leggje til eigne tema og reglar som blir lagra lokalt
18. **Kalender-utfordring**: éi ny dagleg oppgåve for alle (dato som seed)
19. **Poengskjema i appen**: interaktiv vurdering med glidebrytarar som reknar ut totalsum
20. **Familiemodus**: same tema, men ulikt klossebudsjett per aldersgruppe

### Systemarkitektur og effektivitet (21–25)

21. Lagre genererte oppgåver og resultat i SQLite i staden for berre i minnet/DOM
22. Gjer appen om til PWA med service worker slik at ho verkar utan nett (LEGO-bygging skjer ofte utan wifi)
23. Legg til rate-limiting og `helmet` på Express-serveren før eventuell offentleg hosting
24. Del `public/` i komponentar eller bytt til eit lite byggverktøy (Vite) når sidene blir fleire
25. Legg til CI (GitHub Actions) som køyrer lint + testar på kvar push

## Samanfatning

Den beste vegen vidare: **prototypen fungerer no** — han genererer komplette byggeoppgåver med
tema, reglar, vri og poengkriterium på `http://localhost:3000/lego.html`. Neste naturlege steg er
punkt 3 (seedbaserte oppgåver) og punkt 14 (duellmodus), for det er delinga og konkurransen som
gjer ein slik generator verkeleg engasjerande. Deretter punkt 2 og 25 (testar + CI) slik at vidare
utvikling står trygt. Bygg lite, test med ekte klossar og ekte folk, og la dei beste idéane frå
lista få plass etter kvart.
