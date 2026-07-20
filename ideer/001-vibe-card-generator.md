# 001 – Vibe Card Generator (satiriske kort fra flere systemer)

> Status: 🔨 under bygging (v0.1 finnes og kjører)
> Startet: 2026-07-20

## 1. Strukturering

- **Kjernekonsept (én setning):** En webapp som tar ett ord/uttrykk fra
  brukeren og genererer et satirisk "kort" ved å kombinere data fra fire
  parallelle systemer (vær, nyheter, krypto, vitser).
- **Formål:** Underholdning og delbar humor — parodi på hvordan moderne
  apper kobler sammen meningsløse datakilder og presenterer det som innsikt.
- **Målgruppe:**
  - Primær: Folk som deler humor i sosiale medier og gruppechatter
    (18–40 år, internett-kultur, meme-vante).
  - Sekundær: Utviklere som vil se et lite, rent eksempel på parallell
    henting fra flere kilder (`Promise.all`-mønsteret i
    `lib/cardGenerator.js`).
- **Unike selgingspunkter:**
  1. Kortet føles "personlig" fordi brukerens eget input flettes inn i alle
     malene.
  2. Fire datakilder kombineres i hvert kort — resultatet blir uforutsigbart
     og re-spillbart ("trykk én gang til").
  3. Satiren parodierer ekte app-sjangere (finans-hype, breaking news,
     horoskop) som alle kjenner igjen.
- **Suksesskriterium for prototypen:** En testbruker genererer ≥3 kort
  frivillig på rad, og minst ett kort blir kopiert/delt videre.

## 2. Prototypeplan

- **Minste testbare versjon (MTP):** ✅ Allerede bygget — tekstbasert kort
  via `POST /api/card`, vist i enkel web-UI.
- **Materialer og verktøy:** Node.js 16+, Express, vanilla JS/HTML/CSS.
  Ingen eksterne API-nøkler (alle systemer er mock i `lib/databases.js`) —
  det er et bevisst valg som gjør prototypen kjørbar overalt.
- **Kritiske designelementer:**
  1. **Delbarhet** — kortet må kunne forlate appen (bilde/lenke), ellers dør
     spredningen. *Mangler i v0.1.*
  2. **Variasjon** — seks maler i `generateCard()` er for lite; gjentak
     avslører mønsteret etter ~10 kort.
  3. **Visuell identitet** — et "kort" må se ut som et kort (ramme, farger
     per sjanger, kilde-stempler), ikke som en tekstblokk.
- **Iterasjonsplan:**
  - v0.1 — ✅ Tekstkort med 6 maler, 4 mock-systemer, web-UI.
  - v0.2 — Visuelt kortdesign i UI (kortramme, sjangerfarger, kildelogoer)
    + dobling av mal- og datavariasjon.
  - v0.3 — "Del som bilde": render kortet til PNG (canvas i nettleser)
    med nedlastings-/delingsknapp.
  - v0.4 — Brukertest med 5 personer; mål suksesskriteriet.
  - v1.0 — Deploy til gratis hosting (f.eks. Render/Railway) med delbar URL
    per kort (`GET /card/:id`).

## 3. Byggetrinn (v0.2 → v0.3)

1. **Utvid datagrunnlaget:** Dobble antall entries i `lib/databases.js`
   (condition, vibe, headlines, punchlines). Verifiser med 20 genererte
   kort at gjentak er sjeldne.
2. **Flere maler:** Legg til 6 nye maler i `generateCard()` i
   `lib/cardGenerator.js`, og tag hver mal med en `genre`
   (`news`, `finance`, `horoscope`, `alert`, `joke`) som returneres i
   API-svaret.
3. **Visuelt kort:** I `public/style.css` og `public/app.js`: render kortet
   med kortramme, sjangerfarge fra `genre`-feltet, og "kilde-stempler"
   nederst (WeatherVibe™ osv.).
4. **PNG-eksport:** Tegn kortet til et `<canvas>` i `public/app.js` og koble
   til en "Last ned kort"-knapp (`canvas.toBlob` → nedlasting). Ingen nye
   avhengigheter nødvendig.
5. **Kort-historikk:** Vis de siste 5 kortene i UI-et slik at brukeren kan
   sammenligne og velge favoritt før deling.

## 4. Utfordringer og løsninger

| Utfordring | Sannsynlighet | Plan B |
|---|---|---|
| Malene føles repeterende etter få kort | Høy | Kombinatorikk fremfor faste maler: sett sammen kortet av uavhengige "blokker" (åpning + datalinje + punchline) så antall kombinasjoner eksploderer |
| Canvas-rendering av emoji/norske tegn blir stygg | Middels | Bruk `html-to-image`-tilnærming: style kortet i DOM og rasteriser DOM-noden i stedet for å tegne manuelt |
| Mock-data føles "dødt" over tid | Middels | Bytt ett system om gangen til ekte gratis-API (f.eks. vær fra Open-Meteo) bak samme fetcher-grensesnitt i `lib/systemFetchers.js` — arkitekturen er allerede klar for det |
| `id: Date.now()` kolliderer ved samtidige kall | Lav | Bytt til `crypto.randomUUID()` når delbare URL-er (v1.0) innføres |

## 5. Testing og validering

- **Teknisk test:** Skriv en liten testfil som kaller `generateCard()` 100
  ganger og sjekker at (a) alle felt er utfylt, (b) ingen mal feiler på
  tomme/rare input (emoji, veldig lange strenger, HTML-tegn).
- **Brukertest (v0.4):** Gi 5 personer lenken uten forklaring. Mål:
  1. Genererer de mer enn ett kort uoppfordret? (engasjement)
  2. Ler/smiler de av minst ett kort? (kvalitet på satiren)
  3. Deler eller kopierer de et kort? (suksesskriteriet)
  Noter hvilke maler/sjangre som treffer best og kutt de svakeste.

## 6. Visualisering

Kortet i v0.2: et stående kort (ca. 3:4) med avrundede hjørner og tykk
ramme i sjangerfargen (rød = breaking news, gull = finans, lilla =
horoskop). Øverst et stort emoji-ikon og sjangernavn som "stempel" på
skrå. Midten: satireteksten i stor, tett skrift med brukerens input
uthevet. Nederst: fire små kilde-badges ("WeatherVibe™", "NewsBlitz™",
"CryptoSatire™", "JokeDB™") som parodierer API-attribusjon, pluss
tidsstempel — som et samlekort møter en pushvarsling.

## 7. Neste steg

1. Utvid `lib/databases.js` og legg til `genre`-taggede maler (byggetrinn
   1–2) — kan gjøres i dag, ingen nye avhengigheter.
2. Bygg det visuelle kortdesignet i frontend (byggetrinn 3).
3. Legg til PNG-nedlasting (byggetrinn 4).
4. Kjør brukertest med 5 personer og mål suksesskriteriet.
5. Beslutt etter testen: satse (deploy + delbare URL-er) eller parkere.
