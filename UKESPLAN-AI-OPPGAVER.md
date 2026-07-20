# Ukesplan: Praktiske AI-oppgaver (mandag–søndag)

En handlingsorientert ukesplan med konkrete AI-oppgaver som bygger på hverandre.
Den røde tråden gjennom uken: ta dette prosjektet (satirisk kortgenerator med
mock-systemer) fra statiske maler til en ekte AI-drevet applikasjon — og lære
API-oppsett, prompt engineering, strukturert output, evaluering og automatisering
underveis.

**Totalt tidsforbruk:** ca. 3–4 timer per hverdag, 2–3 timer per helgedag.
Alle verktøy som nevnes er reelle og tilgjengelige i dag.

---

## Mandag — Fundament: API-tilgang og første kall

| # | Oppgave | Tidsestimat | Formål |
|---|---------|-------------|--------|
| 1 | Opprett API-nøkkel hos Anthropic (console.anthropic.com) og/eller OpenAI (platform.openai.com). Legg nøkkelen i `.env` og legg `.env` i `.gitignore`. | 30 min | Sikker tilgang til LLM-API uten å lekke nøkler i git. |
| 2 | Test API-et manuelt med `curl` mot Messages API: send en enkel melding, les responsen, og noter `input_tokens`/`output_tokens` fra svaret. | 30 min | Forstå rå request/response-format før du legger SDK-lag oppå. |
| 3 | Installer SDK i prosjektet (`npm install @anthropic-ai/sdk`) og skriv `lib/aiClient.js`: en funksjon `askModel(prompt)` som returnerer tekstsvar. Test fra terminalen med `node`. | 45 min | Gjenbrukbar klient som resten av ukens oppgaver bygger på. |
| 4 | Regn ut kostnad per kall basert på token-tallene fra oppgave 2 og prislisten til leverandøren. Sett opp et regneark eller en notatfil med estimert ukeskostnad. | 30 min | Kostnadsbevissthet fra dag én — unngå overraskelser på fakturaen. |
| 5 | Dokumenter oppsettet i `docs/ai-setup.md`: hvilke modeller, nøkkelhåndtering, kostnad per 1000 kall. | 30 min | Referanse for resten av uken og for andre som skal inn i prosjektet. |

**Dagens leveranse:** Fungerende `aiClient.js` + dokumentert oppsett og kostnadsbilde.

---

## Tirsdag — Prompt engineering i praksis

| # | Oppgave | Tidsestimat | Formål |
|---|---------|-------------|--------|
| 1 | Skriv en systemprompt for satirisk kortgenerering: definer tone, lengde, språk og hva modellen IKKE skal gjøre. Lagre som `lib/prompts.js`. | 45 min | Systemprompten er fundamentet — alt annet bygger på den. |
| 2 | Lag 3 few-shot-eksempler (input → ønsket kort) basert på eksempelutdataene i README. Legg dem inn i prompten. | 45 min | Few-shot-eksempler gir langt mer konsistent stil enn instruksjoner alene. |
| 3 | A/B-test: kjør samme 5 testinput gjennom prompt uten eksempler vs. med eksempler. Lagre alle 10 svarene i `docs/prompt-tests.md` og vurder hvilke som er best. | 60 min | Lære å evaluere prompter empirisk i stedet for på magefølelse. |
| 4 | Test temperatur-parameteren: kjør beste prompt med temperature 0.2, 0.7 og 1.0. Noter hvordan kreativitet og konsistens endrer seg. | 30 min | Forstå den viktigste justeringsknappen for kreative vs. presise oppgaver. |

**Dagens leveranse:** Ferdig testet promptmal i `lib/prompts.js` med dokumenterte testresultater.

---

## Onsdag — Ekte AI-integrasjon i applikasjonen

| # | Oppgave | Tidsestimat | Formål |
|---|---------|-------------|--------|
| 1 | Koble `lib/cardGenerator.js` til `aiClient.js`: send data fra de fire mock-systemene (vær, nyheter, krypto, vits) + brukerinput inn i mandagens/tirsdagens prompt, og la modellen skrive kortet. | 60 min | Kjernen i uken: fra statiske maler til ekte generativ AI. |
| 2 | Implementer fallback: hvis API-kallet feiler (timeout, rate limit, nettverk), bruk de gamle statiske malene og logg feilen. Test ved å midlertidig sette ugyldig API-nøkkel. | 45 min | Robusthet — en AI-app skal degradere pent, ikke krasje. |
| 3 | Legg til enkel in-memory-cache: samme input innen 10 minutter returnerer cachet kort i stedet for nytt API-kall. | 45 min | Kutte kostnader og latens for gjentatte kall — standard mønster i produksjon. |
| 4 | Kjør appen (`npm run dev`), generer 10 kort via UI-et og sammenlign kvaliteten mot de gamle malbaserte kortene. | 30 min | Verifisere hele kjeden ende-til-ende i den faktiske appen. |

**Dagens leveranse:** Appen genererer AI-skrevne kort med fallback og cache.

---

## Torsdag — Strukturert output og streaming

| # | Oppgave | Tidsestimat | Formål |
|---|---------|-------------|--------|
| 1 | Endre prompten til å returnere JSON med feltene `{ "tittel", "korttekst", "tone", "emoji" }`. Parse og valider responsen i backend; ved ugyldig JSON, gjør ett nytt forsøk. | 60 min | Strukturert output er nøkkelen til å bruke LLM-er programmatisk. |
| 2 | Oppdater frontend (`public/app.js` + `index.html`) til å vise de nye feltene: tittel som overskrift, emoji som ikon, tone som badge. | 45 min | Se gevinsten av strukturert data — rikere UI uten mer modellarbeid. |
| 3 | Implementer streaming: bruk SDK-ets streaming-API og send tokens fortløpende til frontend (Server-Sent Events fra Express), slik at kortteksten «skrives» live. | 75 min | Streaming er standard UX-forventning i AI-apper; verdt å kunne bygge selv. |
| 4 | Mål og noter latens: tid til første token vs. tid til ferdig svar, med og uten streaming. | 20 min | Konkrete tall på hvorfor streaming oppleves raskere. |

**Dagens leveranse:** JSON-basert kortstruktur med live streaming i UI-et.

---

## Fredag — Evaluering, kvalitet og kostnadskontroll

| # | Oppgave | Tidsestimat | Formål |
|---|---------|-------------|--------|
| 1 | Bygg et evalueringssett: 15 testinput med korte kriterier for hva et godt kort er (morsomt, bruker input, riktig lengde, gyldig JSON). Lagre som `eval/testcases.json`. | 45 min | Uten testsett er all prompt-justering gjetting. |
| 2 | Skriv `eval/run-eval.js`: kjør alle 15 caser gjennom appen og lagre resultatene med tidsstempel og tokenbruk. | 60 min | Repeterbar evaluering — kan kjøres etter hver prompt-endring. |
| 3 | Sett opp LLM-som-dommer: la en modell score hvert generert kort 1–5 mot kriteriene, med begrunnelse. Sammenlign med din egen manuelle vurdering av 5 av kortene. | 60 min | Lære den mest brukte teknikken for automatisk kvalitetsvurdering — og dens begrensninger. |
| 4 | Test en mindre/billigere modell (f.eks. Haiku i stedet for Sonnet) på samme evalueringssett. Sammenlign score, latens og kostnad, og velg modell basert på tallene. | 45 min | Modellvalg skal være datadrevet — ofte holder en billigere modell. |

**Dagens leveranse:** Kjørbart evalueringsoppsett + begrunnet modellvalg med tall.

---

## Lørdag — Utvid verktøykassen: embeddings og gjenbruk

| # | Oppgave | Tidsestimat | Formål |
|---|---------|-------------|--------|
| 1 | Generer embeddings for alle vitsene i `lib/databases.js` (f.eks. med Voyage AI eller OpenAI `text-embedding-3-small`) og lagre vektorene i en JSON-fil. | 45 min | Praktisk innføring i embeddings på et lite, konkret datasett. |
| 2 | Implementer semantisk søk: gitt brukerinput, finn den mest relevante vitsen via cosinuslikhet i stedet for tilfeldig valg. Koble inn i kortgeneratoren. | 60 min | Fra tilfeldig til relevant — kjerneteknikken bak RAG, i miniatyr. |
| 3 | Sammenlign 5 kort generert med tilfeldig vits vs. semantisk valgt vits. Noter om relevansen faktisk merkes. | 30 min | Verifisere at teknikken gir målbar gevinst, ikke bare kompleksitet. |

**Dagens leveranse:** Semantisk vitseutvelgelse integrert i appen.

---

## Søndag — Automatisering, dokumentasjon og retrospektiv

| # | Oppgave | Tidsestimat | Formål |
|---|---------|-------------|--------|
| 1 | Sett opp GitHub Actions-workflow som kjører `eval/run-eval.js` mot et lite subsett (3 caser) ved hver push, med API-nøkkel som repository secret. | 60 min | Kontinuerlig kvalitetssjekk av AI-funksjonalitet — CI for prompter. |
| 2 | Oppdater README: ny arkitektur (AI-klient, prompts, eval, embeddings), oppsettsinstruksjoner og kostnadsestimat per kort. | 45 min | Prosjektet skal kunne tas over av andre uten muntlig overlevering. |
| 3 | Skriv retrospektiv i `docs/ukes-retro.md`: hva tok lengre tid enn estimert, hvilken modell/temperatur/prompt vant, faktisk ukeskostnad vs. mandagens estimat. | 30 min | Læring festes når den skrives ned — og estimatene blir bedre neste uke. |
| 4 | Planlegg neste uke: velg én utvidelse (bildegenerering av kortmotiv, talestyrt input via Whisper, eller flerspråklige kort) og bryt den ned i 3 konkrete oppgaver. | 30 min | Holde momentum — neste ukes plan er klar før mandag. |

**Dagens leveranse:** CI-kjørt eval, oppdatert dokumentasjon og plan for neste uke.

---

## Slik bygger uken på seg selv

1. **Mandag** gir API-tilgang og klient → brukes i alt videre.
2. **Tirsdag** gir testet prompt → brukes i onsdagens integrasjon.
3. **Onsdag** kobler AI inn i den faktiske appen → grunnlag for torsdag/fredag.
4. **Torsdag** strukturerer output → gjør fredagens automatiske evaluering mulig.
5. **Fredag** gir evalueringsoppsett → gjenbrukes i søndagens CI.
6. **Lørdag** utvider med embeddings → forbedrer kvaliteten eval-oppsettet måler.
7. **Søndag** automatiserer og dokumenterer → uken avsluttes med varig verdi.

## Verktøy som brukes (alle reelle)

- **Anthropic Claude API** (Messages API, streaming, `@anthropic-ai/sdk`)
- **OpenAI API** (alternativ for LLM og embeddings)
- **Voyage AI / OpenAI embeddings** for semantisk søk
- **Node.js/Express** (eksisterende prosjektstack)
- **GitHub Actions** for automatisert evaluering
- **curl** for rå API-testing
