# 🜁 HERMES — Master Multi-Agent System

Autonomt system der én **Master Agent** koordinerer 12 spesialiserte agenter som
arbeider parallelt: kontinuerlig forskning, produktutvikling, kreativ produksjon
og prioritering av dagens viktigste oppgaver.

```bash
npm run hermes            # full syklus for i dag
npm run hermes:quick      # reduserte kvoter, ~1 sekund
npm run hermes:plan       # vis utførelsesplanen uten å kjøre
npm test                  # 38 tester
npm run dev               # server + dashbord på http://localhost:3000/hermes
```

En full syklus tar rundt 8 sekunder og produserer ~900 elementer.

---

## Master Agent

| Ansvar | Hvor det skjer |
|---|---|
| Planlegge dagens arbeid | `MasterAgent.plan()` — topologisk lagdeling av agentene |
| Dele oppgaver mellom agenter | `runCycle()` kjører hver bølge med `Promise.allSettled` |
| Kontrollere kvalitet | Agent 12 + `core/scoring.js` |
| Fjerne duplikater | `core/dedupe.js`, både i agent og på tvers |
| Rangere resultater | `rankPriorities()` med spredningskrav |
| Daglig rapport | `reports/daily.js` |
| Ukentlig rapport | `reports/weekly.js` |
| Prioritere neste steg etter verdi | `decideNextAction()` |

**Output:** dashboard, prioriteringsliste, to-do, KPI, neste handling.

### Utførelsesplan

Arbeidsflyten i oppdraget er en kjede, men flere ledd er faktisk uavhengige.
Avhengighetene utledes fra hver agents `dependsOn`, og hver bølge kjøres parallelt:

```
Bølge 1  Deep Research · GitHub Hunter · Song Factory · Image Generator
Bølge 2  Vibe Builder · Lyric Lab · Video Director · Product Inventor
Bølge 3  Patent Lab · Daily Planner
Bølge 4  Business Builder
Bølge 5  Quality Control
```

Sirkulære avhengigheter oppdages ved oppstart, ikke midt i en syklus.

---

## De 12 agentene

| # | Agent | Leverer | Avhenger av |
|--:|---|--:|---|
| 1 | Deep Research | 100 temaer over 20 domener × 5 vinkler | — |
| 2 | GitHub Hunter | 100 reelle repositories, rangert på 6 akser | — |
| 3 | Vibe Coding Builder | 20 MVP-er med stack, docker, roadmap, pris | 1, 2 |
| 4 | Song Factory | 100 sangkonsepter over 10 sjangre | — |
| 5 | Lyric Lab | 100 tekstutkast i 10 moduser | 4 |
| 6 | Image Generator | 100 bildekonsepter med 3 varianter hver | — |
| 7 | Video Director | 100 videokonsepter med manus i beats | 4, 6 |
| 8 | Product Inventor | 100 produktideer, rangert på 6 akser | 1 |
| 9 | Patent Lab | Patentvurdering per produkt | 8 |
| 10 | Business Builder | Forretningsmodell for de sterkeste produktene | 3, 8, 9 |
| 11 | Daily Planner | 50 oppgaver à 5–30 min over 14 spor | 1, 2, 3, 4, 6, 8 |
| 12 | Quality Control | Evaluering på tvers + forbedringsbacklog | alle |

---

## Iterasjonsloopen

Hovedregelen fra oppdraget er implementert i `core/refine.js`:

1. **Finn svakheter** — hvert element scores på seks akser
2. **Forbedre resultatet** — `mutate()` lager skarpere varianter av de sterkeste
3. **Fjern middelmådige ideer** — de svakeste 25 % kulles hver runde
4. **Behold kun de beste 10 %** — `elite()` gir `top`-settet
5. **Gjenta til kvaliteten ikke lenger øker** — loopen stopper når snittscoren
   stiger mindre enn `epsilon`, ikke etter et fast antall runder

To detaljer som er lette å gjøre feil:

- **Kvoten holdes.** Fjerner deduplisering elementer, fylles populasjonen opp
  igjen med nye varianter. Ellers ville systemet «forbedret» seg til færre
  resultater enn oppdraget krever.
- **Dedup slås av for faste sett.** To repositories er aldri «samme idé» uansett
  hvor likt de beskrives, og Patent Lab har nøyaktig én analyse per produkt.

Klarer ikke korpuset å produsere nok distinkte elementer, rapporteres det som
`shortfall` framfor å skjules bak en uendelig loop.

---

## Scoringsmodellen

Agenten som lager et resultat får ikke sette sin egen karakter alene. Hver agent
leverer `hints`, men **originalitet** og **nytte** utledes fra selve teksten:
sjeldne formuleringer (invers dokumentfrekvens over dagens portefølje) og konkret
språk (tall, navngitte verktøy, lav andel fyllord) scorer høyere.

| Akse | Vekt |
|---|--:|
| Originalitet | 0.20 |
| Nytte | 0.25 |
| Gjennomførbarhet | 0.18 |
| Kommersiell verdi | 0.20 |
| Risiko (høy score = lav risiko) | 0.09 |
| Tid (høy score = rask) | 0.08 |

Forbedringsforslag knyttes til den svakeste aksen — ikke generisk ros.

---

## Determinisme

Samme `(dato, seed)` gir byte-identisk output. Hver agent får sin egen RNG-strøm
avledet av `seed:agent-id`, så resultatet til agent 7 endrer seg ikke fordi agent 3
trakk ett tilfeldig tall mer. Det gjør diffing mellom to sykluser meningsfull:
en endring i rapporten er en endring i logikken eller korpuset, aldri støy.

```bash
npm run hermes -- --date=2026-07-30 --seed=alfa
```

---

## Leverandør: korpus eller modell

Systemet kjører **fullt ut uten API-nøkkel**. Agentene genererer deterministisk
fra korpuset i `hermes/data/`. Er `ANTHROPIC_API_KEY` satt, brukes modellen i
tillegg til å berike utvalgte felt — feiler kallet, faller vi tilbake til det
deterministiske resultatet. En syklus stopper aldri på nettverksfeil.

| Miljøvariabel | Effekt |
|---|---|
| `ANTHROPIC_API_KEY` | Slår på modellberikelse |
| `HERMES_MODEL` | Modell-ID (standard `claude-sonnet-5`) |
| `HERMES_PROVIDER=corpus` | Tvinger ren korpusgenerering |
| `GITHUB_TOKEN` | Høyere rate limit for repo-metrikker |
| `HERMES_OFFLINE=1` | Hopp over alle nettverkskall |
| `HERMES_OUTPUT_DIR` | Hvor sykluser skrives (standard `./output`) |

---

## To ærlighetsregler i koden

**GitHub Hunter finner ikke på tall.** Frøkorpuset lagrer bevisst ikke stjernetall
— de ville vært utdaterte idet filen ble skrevet. Med nett hentes faktiske
metrikker fra GitHub API; uten nett rangeres det på kuratert forventning og hvert
element merkes `estimated: true`. Ser du `estimated: true` selv om du har nett,
sjekk `meta.metricsNote` — bak en bedriftsproxy eller uten `GITHUB_TOKEN` svarer
API-et ofte 403, og da rangerer agenten heller på kuratert tier enn å gjette.

**Patent Lab lover ikke juridisk sikkerhet.** Agenten leverer en systematisk
førstevurdering, ikke et nyhetssøk. Det står i `meta.disclaimer` og i rapporten.
Reell patenterbarhet krever søk i patentdatabaser og vurdering av fullmektig.

I tillegg: satire i Lyric Lab og Image Generator retter seg mot system, retorikk
og rolle — aldri mot navngitte privatpersoner. Det er håndhevet i korpuset.

---

## CLI

```
--date=YYYY-MM-DD   Dato for syklusen (standard: i dag)
--seed=<tekst>      Seed. Samme seed + dato gir identisk resultat.
--only=<id,id>      Kjør bare disse agentene (avhengigheter dras inn)
--quick             Reduserte kvoter for rask testing
--plan              Skriv ut planen og avslutt
--weekly            Skriv også ukesrapport (skjer automatisk på søndager)
--elite=0.1         Andel som beholdes som elite
--verbose           Detaljert logg
--<kvote>=<n>       Overstyr enkeltkvote: research, repos, mvps, songs,
                    lyrics, images, videos, products, tasks
```

---

## HTTP-API

Montert på `/api/hermes` av `server.js`. Dashbord på `/hermes`.

| Metode | Rute | Gjør |
|---|---|---|
| GET | `/agents` | Alle agenter med avhengigheter |
| GET | `/plan?date=` | Utførelsesplanen |
| GET | `/latest` | Siste syklus (dashboard, KPI, topp 10, to-do) |
| GET | `/cycles` | Datoer det finnes sykluser for |
| GET | `/cycle/:date` | Hele syklusen |
| GET | `/cycle/:date/summary` | Uten agentenes rådata |
| GET | `/cycle/:date/agent/:agent` | Elementer fra én agent, paginert (`?top=1`) |
| GET | `/report/:date` | Daglig rapport som markdown |
| GET | `/report/:date/weekly` | Ukesrapport som markdown |
| POST | `/run` | Kjør en syklus (`{date, seed, only, quick}`) |

`POST /run` tillater kun én kjøring om gangen — to samtidige sykluser ville
skrevet over hverandre på disk.

---

## Filstruktur

```
hermes/
├── index.js              CLI
├── master.js             Master Agent: plan, orkestrering, rangering, KPI
├── registry.js           Agentregister og bølgeberegning
├── server.js             Express-router
├── agents/               De 12 agentene
├── core/
│   ├── rng.js            Seedet RNG
│   ├── dedupe.js         Shingles + Jaccard
│   ├── scoring.js        Seks akser, korpusbasert originalitet
│   ├── refine.js         Iterasjonsloopen
│   ├── provider.js       Korpus eller modell
│   ├── anthropic.js      API-klient med retry og fallback
│   ├── github.js         Live repo-metrikker
│   └── store.js          Lesing/skriving av sykluser
├── data/                 Korpus: forskning, repos, kreativt, produkt, oppgaver
└── reports/              Daglig og ukentlig rapport
```

Output havner i `output/<dato>/` (gitignorert — reproduserbart fra dato + seed):
`cycle.json`, én JSON per agent, `daglig-rapport.md`, og `ukentlig-rapport.md`
på søndager.
