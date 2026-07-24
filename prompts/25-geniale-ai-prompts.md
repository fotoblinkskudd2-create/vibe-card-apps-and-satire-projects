# 25 Geniale AI-Prompts – Praktiske verktøy klare til bruk

Et kuratert bibliotek med 25 originale, gjennomarbeidede prompts fordelt på fire kategorier.
Hver prompt er selvforklarende: kopier teksten under **Prompt:**, lim inn i din foretrukne
AI-assistent, fyll inn feltene i `[klammer]` – og kjør.

---

## Kategori 1: Analyse og forskning

### 1. Djevelens Advokat-Protokollen

**Beskrivelse:** Tvinger AI-en til å angripe din egen konklusjon fra tre uavhengige vinkler før den får lov til å være enig med deg.

**Bruksområde:** Du har bestemt deg for en strategi, et produktvalg eller en hypotese – og vil vite hva du overser før det koster deg penger eller tid.

**Prompt:**
```
Jeg har konkludert med følgende: [din konklusjon/beslutning].
Grunnlaget mitt er: [dine viktigste argumenter/data].

Din oppgave er IKKE å bekrefte meg. Gjennomfør i stedet denne protokollen:

STEG 1 – Tre angrep: Formuler de tre sterkeste motargumentene fra tre ulike
perspektiver: (a) en skeptisk fagekspert, (b) en konkurrent som tjener på at
jeg tar feil, og (c) en statistiker som kun ser på datagrunnlaget mitt.

STEG 2 – Sårbarhetsranking: Ranger motargumentene etter hvor sannsynlig det
er at de faktisk velter konklusjonen min (høy/middels/lav), med begrunnelse.

STEG 3 – Falsifiseringstest: For det farligste motargumentet, beskriv nøyaktig
hvilken informasjon jeg kan innhente i løpet av én uke som ville avgjort saken.

STEG 4 – Revidert dom: Først nå får du gi din egen vurdering: står konklusjonen,
bør den justeres, eller bør den forkastes? Vær konkret om hva som bør endres.
```

---

### 2. Patentlandskap-Kartleggeren

**Beskrivelse:** Strukturerer et komplett forarbeid før patentsøk: nøkkelbegreper, klassifikasjonskoder, sannsynlige blokkeringer og hvite felt i landskapet.

**Bruksområde:** Du har en oppfinnelse eller produktidé og vil vite hva som finnes fra før – uten å betale en patentfullmektig for den innledende kartleggingen.

**Prompt:**
```
Jeg vurderer å patentere følgende oppfinnelse: [beskriv oppfinnelsen: hva den
gjør, hvordan den virker, og hva som er nytt].

Lag en patentlandskap-kartlegging i fem deler:

1. SØKESTRENGER: Generer 10–15 søkestrenger for Espacenet og Google Patents,
   inkludert synonymer, engelske fagtermer og boolske operatorer.
2. KLASSIFIKASJON: Foreslå de mest relevante CPC/IPC-klassene med forklaring
   på hvorfor hver klasse treffer.
3. SANNSYNLIGE HINDRE: Beskriv hvilke typer eksisterende patenter som mest
   sannsynlig blokkerer meg, og hvilke aktører som typisk eier slike.
4. OMGÅELSESROM: Identifiser hvilke aspekter av ideen som trolig er de mest
   patenterbare (det "hvite feltet"), og hvilke som trolig er kjent teknikk.
5. NESTE STEG: En prioritert sjekkliste for hva jeg bør verifisere manuelt
   før jeg kontakter patentfullmektig, med estimert tidsbruk per punkt.

Merk tydelig hva som er kvalifisert antakelse og hva jeg må verifisere selv.
```

---

### 3. Kildekritikk-Røntgen

**Beskrivelse:** Kjører en rapport, artikkel eller studie gjennom en systematisk troverdighetsanalyse og gir deg en «tillitsscore» med begrunnelse.

**Bruksområde:** Du skal sitere en kilde i en rapport, et styredokument eller en oppgave – og har ikke tid til å lese metodekapittelet med lupe selv.

**Prompt:**
```
Her er en tekst/studie jeg vurderer å bruke som kilde: [lim inn tekst eller
sammendrag, inkludert forfatter/utgiver hvis kjent].

Gjennomfør en kildekritisk røntgen:

1. AVSENDER: Hvem tjener på at dette blir trodd? Identifiser mulige
   interessekonflikter ut fra utgiver, finansiering og ordvalg.
2. METODE: Hvilke metodiske valg svekker eller styrker funnene?
   (utvalgsstørrelse, seleksjon, korrelasjon vs. kausalitet, tidsperiode)
3. RETORIKK: Marker formuleringer som er mer overbevisende enn presise –
   sitér dem ordrett og forklar hva som mangler.
4. UTELATELSER: Hva ville en kritiker forvente å finne i teksten som ikke
   er der?
5. DOM: Gi en tillitsscore fra 1–10, og formuler én setning jeg trygt kan
   sitere fra kilden – og én påstand fra kilden jeg IKKE bør videreformidle
   uten ytterligere belegg.
```

---

### 4. Produktutviklings-Obduksjonen

**Beskrivelse:** Gjennomfører en «pre-mortem»: later som produktet ditt floppet om 18 måneder, og jobber seg baklengs til årsakene.

**Bruksområde:** Du er i tidlig fase av produktutvikling og vil avdekke de fatale svakhetene mens de fortsatt er billige å fikse.

**Prompt:**
```
Produktet mitt: [beskriv produktet, målgruppen og forretningsmodellen].

Scenario: Det er 18 måneder frem i tid. Produktet er lagt ned. Skriv
obduksjonsrapporten:

1. DØDSÅRSAK: De tre mest sannsynlige hovedårsakene til at det gikk galt,
   rangert etter sannsynlighet. Vær brutalt spesifikk – ikke "dårlig
   markedsføring", men nøyaktig hvilken antakelse som sviktet.
2. TIDLIGE SYMPTOMER: For hver dødsårsak: hvilket målbart varselsignal
   ville vist seg først, og når?
3. VITNEFORKLARINGER: Skriv tre korte sitater fra hhv. en skuffet kunde,
   en tidligere ansatt og en konkurrent som forklarer hva de så.
4. VAKSINEN: For hver dødsårsak, foreslå ett konkret, billig eksperiment
   jeg kan kjøre de neste 30 dagene for å teste om risikoen er reell.

Avslutt med den ene setningen du ville skrevet på gravsteinen til produktet.
```

---

### 5. Litteratur-Syntetisatoren

**Beskrivelse:** Omdanner en bunke kilder til én strukturert kunnskapssyntese med enighet, uenighet og kunnskapshull tydelig adskilt.

**Bruksområde:** Du skal skrive en rapport, masteroppgave eller beslutningsnotat og drukner i PDF-er som delvis motsier hverandre.

**Prompt:**
```
Jeg gir deg nå sammendrag/utdrag fra flere kilder om temaet [tema]:
[lim inn kildene, nummerert]

Lag en kunnskapssyntese med følgende struktur:

1. KONSENSUS: Hva er alle/de fleste kildene enige om? Angi hvilke kilder
   (med nummer) som støtter hvert punkt.
2. KONFLIKTLINJER: Hvor er kildene uenige? Beskriv hver uenighet som en
   påstand mot en motpåstand, med kildehenvisning, og vurder hvem som har
   best belegg.
3. KUNNSKAPSHULL: Hvilke åpenbare spørsmål besvarer ingen av kildene?
4. TIDSDIMENSJON: Er noen funn trolig utdaterte? Hvilke?
5. ETT AVSNITT: Skriv til slutt et sammenhengende avsnitt på maks 150 ord
   som ærlig oppsummerer kunnskapsstatus – som jeg kan lime rett inn i
   dokumentet mitt.
```

---

### 6. Ekspertintervju-Simulatoren

**Beskrivelse:** Lar deg intervjue en simulert fagekspert som svarer presist, sier tydelig fra når den er usikker, og utfordrer premissene i spørsmålene dine.

**Bruksområde:** Du trenger en times sparring med en spesialist du ikke har tilgang til – før et møte, en investering eller et valg av teknisk løsning.

**Prompt:**
```
Du er nå en erfaren [rolle, f.eks. "regulatorisk rådgiver innen medisinsk
utstyr" eller "logistikkdirektør i dagligvarebransjen"] med 20 års praksis.

Jeg skal intervjue deg om: [tema/problemstilling].

Regler for samtalen:
- Svar som en praktiker, ikke som et leksikon: bruk konkrete eksempler,
  tommelfingerregler og tall fra bransjen der det er naturlig.
- Hvis spørsmålet mitt bygger på en feil antakelse, korriger premisset
  FØR du svarer.
- Marker tydelig med [USIKKER] der kunnskapen din er tynn eller utdatert,
  og si hva jeg burde sjekke hos en ekte kilde.
- Avslutt hvert svar med ett motspørsmål som en ekte ekspert ville stilt meg.

Mitt første spørsmål: [ditt spørsmål]
```

---

## Kategori 2: Aksjer, ideer og finansiell analyse

### 7. Fundamental-Dissekereren

**Beskrivelse:** Systematisk fundamental analyse av et selskap etter en fast mal: forretningsmodell, vollgrav, tall, ledelse og verdsettelse – med bear-caset innebygd.

**Bruksområde:** Du vurderer å kjøpe en aksje og vil ha en strukturert gjennomgang i stedet for magefølelse og overskrifter.

**Prompt:**
```
Analyser selskapet [selskapsnavn/ticker] fundamentalt. Her er nøkkeltall og
informasjon jeg har samlet: [lim inn regnskapstall, nøkkeltall, siste
kvartalsrapport-høydepunkter].

Strukturer analysen slik:

1. FORRETNINGSMODELL PÅ 60 SEKUNDER: Hvordan tjener selskapet faktisk penger?
   Hvem betaler, for hva, og hvor ofte?
2. VOLLGRAVEN: Hvilke varige konkurransefortrinn finnes (byttekostnader,
   nettverkseffekter, merkevare, kostnadsledelse)? Scor hver 1–5 og begrunn.
3. TALLENES TALE: Vurder marginutvikling, gjeldsgrad, kontantstrøm vs.
   rapportert resultat, og kapitalavkastning (ROIC). Flagg regnskapsposter
   som fortjener et kritisk blikk.
4. LEDELSEN: Hva sier kapitalallokeringen (oppkjøp, tilbakekjøp, utbytte,
   investeringer) om ledelsens disiplin?
5. BEAR-CASET: Skriv det mest overbevisende argumentet for å IKKE eie aksjen,
   som om du var en kritisk hedgefondanalytiker.
6. KONKLUSJON: Hva må jeg tro på for at dette skal være en god investering?
   List de 3 kritiske antakelsene eksplisitt.

Dette er analyse til egen læring – ikke finansiell rådgivning.
```

---

### 8. Teknisk Analyse-Tolken

**Beskrivelse:** Oversetter et prisbilde til en strukturert teknisk vurdering med nivåer, scenarioer og – viktigst – hvor analysen blir ugyldig.

**Bruksområde:** Du ser på en graf og vil ha en disiplinert lesning med definert risiko i stedet for ønsketenkning.

**Prompt:**
```
Her er den tekniske situasjonen for [instrument/ticker]:
- Nåværende kurs: [kurs]
- Relevante nivåer jeg ser: [støtte/motstand du har identifisert]
- Trend siste 200/50 dager: [beskrivelse eller glidende snitt-verdier]
- Volum-observasjoner: [økende/fallende/spikes]
- Andre indikatorer: [RSI, MACD e.l. hvis tilgjengelig]

Gi meg en teknisk tolkning i fire deler:

1. STRUKTUR: Hvilken fase er instrumentet i (akkumulasjon, trend,
   distribusjon, bunn-/toppformasjon)? Begrunn ut fra dataene over.
2. TO SCENARIOER: Beskriv ett bullish og ett bearish scenario, hver med
   utløsende signal, målnivå og sannynlighetsvurdering.
3. UGYLDIGHETSPUNKT: Nøyaktig hvilket nivå/hendelse gjør hele analysen
   ugyldig? (Dette er det viktigste punktet – vær presis.)
4. RISK/REWARD: Gitt scenarioene, regn ut forholdet mellom potensiell
   gevinst og tap, og vurder om oppsettet i det hele tatt er verdt å ta.

Ingen anbefaling om kjøp/salg – kun strukturert tolkning av prisbildet.
```

---

### 9. Investerings-Tesen på Én Side

**Beskrivelse:** Presser en hel investeringsidé ned til én disiplinert side: tese, katalysator, verdsettelse, risiko og exit-kriterier.

**Bruksområde:** Du vil tvinge deg selv til klarhet før du setter penger i noe – eller presentere ideen ryddig for en investeringsklubb eller partner.

**Prompt:**
```
Hjelp meg å formulere en investeringstese på maks én side for: [selskap/idé].
Det jeg vet og tror: [dine notater, tall og antakelser i stikkordsform].

Bruk nøyaktig denne malen:

TESEN (maks 3 setninger): Hva tror jeg som markedet ikke priser inn?
KATALYSATOR: Hvilken konkret hendelse vil få markedet til å innse det,
og innen når?
VERDSETTELSE: Hva er aksjen/eiendelen verdt hvis jeg har rett (basiscase),
og hva impliserer dagens pris av forventninger?
DE TRE RISIKOENE: De tre mest sannsynlige måtene jeg taper penger på,
med tidlige varselsignaler for hver.
EXIT-KRITERIER: Under hvilke betingelser selger jeg – både med gevinst
(tesen innfridd) og med tap (tesen motbevist)? Formuler dem så konkret at
en annen person kunne håndhevet dem for meg.
STØRRELSE: Gitt risikoen, foreslå en fornuftig posisjonsstørrelse som
andel av portefølje, med begrunnelse.

Vær streng: Stryk alt jeg har skrevet som er håp forkledd som analyse.
```

---

### 10. Kvartalsrapport-Destillatoren

**Beskrivelse:** Koker en kvartalsrapport ned til det som faktisk endrer investeringscaset – og skiller ledelsens spinn fra substans.

**Bruksområde:** Rapportsesongen er i gang, du eier eller følger flere selskaper, og har 10 minutter per rapport – ikke 2 timer.

**Prompt:**
```
Her er innholdet fra kvartalsrapporten/presentasjonen til [selskap]:
[lim inn tallene og hovedpunktene, eller hele meldingen]

Destiller den slik:

1. TRE TALL SOM BETYR NOE: Velg de tre tallene som faktisk endrer eller
   bekrefter investeringscaset, og forklar hvorfor akkurat disse.
2. SPINN-DETEKTOR: Sitér formuleringer der ledelsen pynter på virkeligheten
   (f.eks. "justert for engangseffekter", endrede nøkkeltallsdefinisjoner,
   fokus-skifte fra forrige kvartal), og oversett til klartekst.
3. STILLE ENDRINGER: Hva er nytt eller fjernet sammenlignet med hva
   selskaper typisk rapporterer – guiding trukket? Segment slått sammen?
4. SPØRSMÅLET: Formuler det ene spørsmålet en skarp analytiker burde stille
   på presentasjonen.
5. DOMMEN: Ett av tre stempler – "Caset styrket", "Caset uendret" eller
   "Caset svekket" – med to setningers begrunnelse.
```

---

### 11. Porteføljens Stresstest-General

**Beskrivelse:** Utsetter porteføljen din for fem konkrete kriseszenarier og avdekker skjulte konsentrasjoner og korrelasjoner.

**Bruksområde:** Porteføljen din føles diversifisert – men du mistenker at alt egentlig er samme veddemål i forkledning.

**Prompt:**
```
Min portefølje: [list posisjoner med omtrentlig vekt i prosent, f.eks.
"30 % globalt indeksfond, 20 % Selskap A, 15 % Selskap B, 10 % bitcoin..."]

Gjennomfør en stresstest:

1. SKJULTE KONSENTRASJONER: Grupper posisjonene etter underliggende
   risikofaktor (rentefølsomhet, USD-eksponering, samme sluttmarked,
   samme teknologitrend). Hvor stor andel av porteføljen er i praksis
   samme veddemål?
2. FEM SCENARIOER: Estimer grovt hvordan porteføljen påvirkes av:
   (a) rente opp 2 prosentpoeng, (b) resesjon i USA, (c) kraftig
   NOK-styrkelse, (d) teknologisektor-korreksjon på 30 %,
   (e) [eget scenario du frykter].
3. AKILLESHÆLEN: Hvilket enkeltscenario rammer meg hardest, og hvilken
   posisjon er den svakeste lenken?
4. BILLIG FORSIKRING: Foreslå 2–3 justeringer som reduserer den største
   risikoen mest, med minst mulig endring av porteføljen.

Bruk grove estimater og si tydelig fra om antakelsene. Ikke rådgivning –
en strukturert tankeøvelse.
```

---

### 12. Idé-til-Business-Validatoren

**Beskrivelse:** Tar en forretningsidé gjennom en beinhard førstevalidering: betalingsvilje, marked, distribusjon og «hvorfor akkurat deg».

**Bruksområde:** Du har fått en idé i dusjen og vil vite om den fortjener 100 timer av livet ditt – før du bruker de 100 timene.

**Prompt:**
```
Forretningsidéen min: [beskriv ideen, hvem den er for, og hvordan du ser
for deg å tjene penger].

Valider den i seks steg – og vær ærlig, ikke oppmuntrende:

1. PROBLEMSTYRKE: Er dette et "hårete problem" folk aktivt leter etter
   løsning på, eller en "fin å ha"? Begrunn med hvordan målgruppen løser
   problemet I DAG (dagens alternativ er alltid hovedkonkurrenten).
2. BETALINGSVILJE: Hvem har budsjett for dette, og hva betaler de allerede
   for nærliggende løsninger? Anslå en realistisk prispunkt-korridor.
3. MARKEDSMATTE: Regn ut en grov "bottom-up" markedsstørrelse (antall
   realistiske kunder x pris), ikke en "top-down" fantasi.
4. DISTRIBUSJON: Hvordan får jeg de 10 første kundene – konkret kanal og
   budskap? (Ideer dør oftere av distribusjon enn av produkt.)
5. URETTFERDIG FORDEL: Hvorfor er akkurat jeg posisjonert til å vinne
   dette? Hvis svaret er "ingen grunn", si det rett ut.
6. DØDSDOM ELLER GRØNT LYS: Konkluder med enten "Ikke verdt 100 timer,
   fordi..." eller "Verdt å teste – her er det billigste eksperimentet
   som kan bevise/motbevise antakelse nr. 1 innen 2 uker."
```

---

## Kategori 3: Kryptoanalyse og politisk økonomi

### 13. Tokenomics-Obdusenten

**Beskrivelse:** Dissekerer et kryptoprosjekts tokenøkonomi og avdekker hvem som egentlig tjener på at du kjøper.

**Bruksområde:** Du vurderer et kryptoprosjekt og vil forstå insentivstrukturen bak tokenet før du blir exit-likviditet for innsidere.

**Prompt:**
```
Analyser tokenøkonomien til [prosjekt/token]. Her er det jeg vet:
[lim inn: total forsyning, sirkulerende forsyning, fordeling (team/VC/
community), vesting-planer, emisjonsrate, brenn-mekanismer, staking-APY]

Gjennomfør obduksjonen:

1. FORSYNINGSSJOKK-KALENDER: Når låses store tokenmengder opp (vesting-
   klipper), og hvor stor prosentandel av sirkulerende forsyning utgjør
   hver opplåsing? Dette er salgspress-kalenderen min.
2. HVEM EIER HVA: Hvor stor andel kontrolleres av team, VC-er og de 10
   største lommebøkene? Hva betalte innsiderne per token vs. dagens pris?
3. ETTERSPØRSELS-ÆRLIGHET: Finnes det organisk etterspørsel etter tokenet
   utover spekulasjon og staking-belønninger betalt i samme token?
   (Sistnevnte er å betale utbytte med nytrykte aksjer.)
4. DØDSSPIRAL-TEST: Beskriv mekanismen som utløses hvis prisen faller 70 %:
   holder insentivene, eller kollapser sikkerheten/likviditeten?
5. KONKLUSJON: Hvem er dette tokenet designet for å berike – brukerne,
   eller de som var der før brukerne? Begrunn med tallene over.

Analyse for læring – ikke finansiell rådgivning.
```

---

### 14. Regulatorisk Radar

**Beskrivelse:** Kartlegger hvordan regulatoriske vinder i USA, EU og Asia treffer en spesifikk kryptoeiendel eller -sektor.

**Bruksområde:** Du eier eller vurderer krypto og vil forstå den største risikofaktoren ingen chart viser: lovgiverne.

**Prompt:**
```
Vurder regulatorisk risiko for [kryptoeiendel/sektor, f.eks. "staking-
tjenester", "stablecoins", "DeFi-lending"] basert på situasjonen per
[dato/din kunnskap].

1. TRE JURISDIKSJONER: Oppsummer gjeldende holdning og pågående prosesser
   i (a) USA (SEC/CFTC/Kongressen), (b) EU (MiCA og videre), (c) en
   relevant asiatisk jurisdiksjon. Marker tydelig hva som er vedtatt vs.
   foreslått vs. spekulasjon.
2. KLASSIFISERINGSSPØRSMÅLET: Hva er sannsynligheten for at eiendelen
   klassifiseres som verdipapir/e-penger/annet i hver jurisdiksjon,
   og hva ville hver klassifisering bety i praksis?
3. PRESEDENS-SPEILET: Hvilke historiske reguleringssaker (i krypto eller
   tradisjonell finans) ligner mest, og hvordan endte de?
4. SCENARIO-MATRISE: Sett opp beste, verste og mest sannsynlige
   regulatoriske utfall de neste 24 månedene, med grov konsekvens for
   eiendelen i hvert utfall.
5. VARSELLAMPER: Hvilke 3–5 konkrete hendelser (høringer, rettssaker,
   ikrafttredelsesdatoer) bør jeg sette i kalenderen?

Vær eksplisitt på hvor kunnskapen din kan være utdatert.
```

---

### 15. Makro-Oversetteren

**Beskrivelse:** Oversetter en makroøkonomisk hendelse til konkrete transmisjonsmekanismer: hvordan den faktisk forplanter seg til dine eiendeler.

**Bruksområde:** Rentemøte, inflasjonstall eller geopolitisk sjokk – og du vil forstå kjeden fra nyhet til portefølje i stedet for å gjette.

**Prompt:**
```
Makrohendelsen: [f.eks. "Fed hever renten 50 bp", "Kina devaluerer",
"oljepris over 120 USD", "USA innfører toll på X"].
Mine eksponeringer: [aksjer/sektorer/krypto/valuta/eiendom du eier eller følger].

Forklar transmisjonen:

1. KJEDEN: Tegn årsakskjeden i 3–5 ledd fra hendelsen til hver av mine
   eksponeringer (f.eks. hendelse → dollarlikviditet → risikoappetitt →
   kryptopriser). Ett ledd per linje, med retning (+/-).
2. TIMING: Hvilke effekter kommer på dager, hvilke på måneder, hvilke
   på år? Hva har markedet trolig allerede priset inn?
3. ANDREORDENSEFFEKTER: Hva er den ikke-opplagte konsekvensen de fleste
   overser? (Det er ofte der pengene tapes eller tjenes.)
4. HISTORISK RIM: Finn 1–2 historiske episoder som ligner, hva skjedde
   da – og hvorfor kan det bli annerledes denne gangen?
5. HVA VILLE ENDRET ALT: Hvilken oppfølgingshendelse ville snudd hele
   analysen på hodet?
```

---

### 16. On-Chain Detektiven

**Beskrivelse:** Strukturerer tolkningen av on-chain-data slik at du leser blokkjeden som en atferdsanalytiker, ikke en gambler.

**Bruksområde:** Du har tilgang til on-chain-tall (børsstrømmer, hvalbevegelser, aktive adresser) og vil vite hva de faktisk sier – og ikke sier.

**Prompt:**
```
Her er on-chain-data for [kryptoeiendel] siste [periode]:
[lim inn: netto børsinnstrømming/utstrømming, endring i hval-adresser,
aktive adresser, MVRV/SOPR eller andre målinger du har, store enkelt-
transaksjoner]

Tolk som en atferdsanalytiker:

1. HVEM GJØR HVA: Hvilke aktørgrupper (langsiktige holdere, kortsiktige
   spekulanter, børser, minere/validatorer) endrer atferd, og i hvilken
   retning?
2. HISTORISK KONTEKST: Hvordan ser disse nivåene ut mot tidligere
   sykluser – topp-, bunn- eller midtsyklus-signatur?
3. STØY-FILTER: Hvilke av datapunktene mine kan ha uskyldige forklaringer
   (børs som flytter egne midler, wrapping, internhandel)? Ranger
   datapunktene etter pålitelighet.
4. SAMLET FORTELLING: Skriv den mest sannsynlige historien dataene
   forteller, i tre setninger – og den nest mest sannsynlige alternative
   historien.
5. FALSIFISERING: Hvilket on-chain-signal ville motbevist hovedfortellingen
   i løpet av de neste ukene?
```

---

### 17. Geopolitisk Sjakkbrett-Analytikeren

**Beskrivelse:** Analyserer en geopolitisk konflikt eller allianse gjennom aktørenes faktiske insentiver – og utleder de økonomiske konsekvensene.

**Bruksområde:** Du vil forstå hva en handelskrig, sanksjon eller valutapolitisk manøver egentlig handler om, og hvem som betaler regningen.

**Prompt:**
```
Situasjonen: [beskriv den geopolitiske situasjonen, f.eks. "sanksjoner mot
land X", "handelsavtale mellom Y og Z", "sentralbank i land W selger
statsobligasjoner"].

Analyser som en politisk økonom:

1. AKTØRKART: List hovedaktørene og – viktigst – hva hver av dem faktisk
   optimaliserer for innenrikspolitisk. (Utenrikspolitikk er som regel
   innenrikspolitikk med eksport.)
2. UTTALT VS. REELT: For hver aktør: hva sier de at de vil, og hva tyder
   handlingene deres på at de egentlig vil?
3. HVEM BETALER: Følg pengene. Hvilke grupper, sektorer og land bærer
   kostnaden i hvert sannsynlig utfall?
4. SPILLTEORI: Er dette et spill der begge kan vinne, eller et nullsum-
   spill? Hva er hver aktørs beste trekk gitt motpartens sannsynlige svar,
   og finnes det en stabil likevekt?
5. MARKEDSKOBLING: Hvilke tre eiendelsklasser (valuta, råvarer, sektorer,
   krypto) er mest sensitive for utfallet, og i hvilken retning?
6. TIDLIGVARSLING: Hvilke tre observerbare hendelser vil røpe hvilken vei
   det går, før det står i overskriftene?
```

---

### 18. Stablecoin-Stresstesteren

**Beskrivelse:** Gransker en stablecoins faktiske dekning, avviklingsmekanikk og bristepunkt – med lærdommene fra historiske kollapser innebygd.

**Bruksområde:** Du bruker eller parkerer verdier i en stablecoin og vil vite nøyaktig hva som skal til for at «stabil» slutter å være sant.

**Prompt:**
```
Vurder stabiliteten til [stablecoin]. Det jeg vet om den:
[lim inn: type (fiat-backet/krypto-overpantsatt/algoritmisk), rapporterte
reserver, attestasjoner/revisjoner, innløsningsmekanisme, utsteder]

Stresstest i fem runder:

1. DEKNINGSKVALITET: Hva består reservene faktisk av, og hvor raskt kan
   de omgjøres til dollar i en krise? Ranger reservekomponentene fra mest
   til minst likvid, og flagg alt som er "attestert" men ikke revidert.
2. INNLØSNINGS-NÅLØYET: Hvem kan faktisk innløse direkte hos utsteder,
   til hvilken minstestørrelse, og hva skjer med alle andre når det
   virkelig hastes? Beskriv køen i en bank-run.
3. HISTORIENS SPEIL: Sammenlign mekanismen med tidligere avsporinger
   (f.eks. UST-kollapsen, USDC-depeg i mars 2023) – hvilke likheter og
   forskjeller er relevante?
4. BRISTEPUNKTET: Konstruer det konkrete scenariet som mest sannsynlig
   knekker peggen: hvilken hendelse, hvilken rekkefølge, hvilke dominoer.
5. MIN EKSPONERING: Gitt at jeg holder [beløp/andel] – hva er en fornuftig
   grense for hvor mye jeg lar ligge her, og hvilke varselsignaler bør
   utløse umiddelbar exit?
```

---

## Kategori 4: Kreativ kunstnerisk stil

### 19. Satire-Speilvenderen

**Beskrivelse:** Lager skarp satire ved å beskrive det normale med dødelig alvor fra en utenforståendes perspektiv – teknikken bak all god samfunnssatire.

**Bruksområde:** Du skal skrive en spalte, tale, sketsj eller sosiale medier-post som får folk til å le først og tenke etterpå.

**Prompt:**
```
Tema jeg vil satirisere: [fenomen, f.eks. "åpne kontorlandskap",
"LinkedIn-kultur", "boligmarkedet i Oslo"].

Skriv en satirisk tekst på [lengde] med "antropolog fra en fremmed
sivilisasjon"-teknikken:

- Beskriv fenomenet som om du er en forsker som observerer en eksotisk
  stamme for første gang, i tørt, vitenskapelig språk.
- Regelen: ALDRI si at noe er dumt. Beskriv det bare så presist at
  absurditeten avslører seg selv.
- Bruk ekte detaljer fra fenomenet (ritualer, fraser, statussymboler) –
  satire biter bare når den er nøyaktig.
- Inkluder minst tre "feltnotater" der forskeren feiltolker noe på en måte
  som avslører en ubehagelig sannhet.
- Avslutt med én setning der forskeren konkluderer med noe rørende feil –
  eller rørende riktig.

Tone: [f.eks. BBC-naturdokumentar, offentlig utredning, David Attenborough]
```

---

### 20. Stilfusjon-Laboratoriet

**Beskrivelse:** Genererer detaljerte bildeprompts ved å krysse to uforenlige estetikker og styre kollisjonen med presisjon.

**Bruksområde:** Du lager visuell kunst med bildegeneratorer og er lei av generisk «trending on artstation»-estetikk – du vil ha noe ingen har sett før.

**Prompt:**
```
Lag 5 detaljerte bildegenererings-prompts som fusjonerer disse to
estetikkene: [estetikk A, f.eks. "sovjetisk propagandaplakat"] og
[estetikk B, f.eks. "japansk ukiyo-e-tresnitt"].

Motivet skal være: [motiv, f.eks. "en hverdagsscene fra et moderne kontor"].

Regler for hver prompt:
- Angi eksplisitt hvilke elementer som hentes fra A (f.eks. komposisjon,
  fargepalett) og hvilke fra B (f.eks. linjeføring, tekstur) – ikke bare
  "bland dem".
- Spesifiser: hovedmotiv, forgrunn/bakgrunn, lyssetting, fargepalett med
  3–4 konkrete farger, materialfølelse og billedutsnitt.
- Én bevisst "feil" per prompt: et element som ikke hører hjemme i noen av
  stilene, som gir bildet friksjon og originalitet.
- Varier de 5 promptene langs én akse (f.eks. fra 90 % A / 10 % B til
  10 % A / 90 % B), slik at jeg kan velge riktig blandingsforhold.

Skriv promptene på engelsk (for bildegeneratoren), forklaringene på norsk.
```

---

### 21. Den Upålitelige Fortelleren

**Beskrivelse:** Skriver en tekst der fortelleren gradvis avslører noe annet enn det de tror de forteller – litteraturens mest elegante verktøy, på bestilling.

**Bruksområde:** Du vil skrive en novelle, monolog eller karaktertekst med ekte litterær dybde – noe som belønner andre gangs lesning.

**Prompt:**
```
Skriv en [tekstlengde, f.eks. "novelle på 800 ord" / "monolog på 400 ord"]
med en upålitelig forteller.

Oppsett:
- Fortelleren tror historien handler om: [overflatehistorien, f.eks.
  "hvorfor naboen er umulig å ha med å gjøre"].
- Det historien egentlig avslører: [den skjulte sannheten, f.eks.
  "at fortelleren selv er ensom og misunnelig"].

Håndverksregler:
- Sannheten skal ALDRI sies rett ut. Den lekker gjennom detaljer
  fortelleren nevner i forbifarten, bortforklaringer som er litt for
  omstendelige, og ting fortelleren påfallende ikke kommenterer.
- Legg inn nøyaktig tre "sprekker": øyeblikk der leseren kan ane sannheten.
  Plasser dem ved ca. 25 %, 60 % og 90 % av teksten, med økende styrke.
- Fortelleren skal være sympatisk – leseren skal gjenkjenne seg selv i
  selvbedraget, ikke se ned på det.
- Siste setning skal kunne leses på to måter: én slik fortelleren mener
  den, én slik leseren nå forstår den.

Stemme og tone: [f.eks. "tørrvittig kontorist", "hjertelig bestemor"]
```

---

### 22. Konseptkunst-Manifestet

**Beskrivelse:** Utvikler et komplett kunstprosjekt fra én idé: konsept, manifest, tre verk og utstillingstekst – med kunstverdenens eget språk vridd akkurat passe.

**Bruksområde:** Du vil lage et kunstprosjekt, en utstilling eller et satirisk kunstnerisk statement, og trenger hele den konseptuelle overbygningen.

**Prompt:**
```
Utgangspunkt: [din idé eller det du vil kommentere, f.eks. "hvordan vi
fotograferer maten vår i stedet for å spise den"].

Utvikle et komplett konseptkunstprosjekt:

1. TITTEL: Ett til tre ord. Skal kunne bety to ting samtidig.
2. MANIFEST (maks 120 ord): Skriv i kunstverdenens høystemte språk – men
   hver påstand skal faktisk være sann og treffende. Grensen mellom
   parodi og alvor skal være umulig å plassere.
3. TRE VERK: Beskriv tre konkrete verk i ulike medier (f.eks. installasjon,
   video, performance). For hvert verk: fysisk beskrivelse, hva publikum
   gjør/opplever, og den ene detaljen som gjør det minneverdig.
4. UTSTILLINGSTEKST: Veggteksten til inngangspartiet, 60–80 ord, som tar
   prosjektet 100 % på alvor.
5. KRITIKKEN: Skriv to korte anmeldersitater – ett fra en begeistret
   kritiker som har forstått alt, og ett fra en som slakter det og
   dermed ufrivillig beviser prosjektets poeng.
```

---

### 23. Sjanger-Transplantasjonen

**Beskrivelse:** Flytter et hverdagslig innhold inn i en totalt fremmed sjangers form – og lar kollisjonen gjøre komikk- eller poesijobben.

**Bruksområde:** Du vil lage minneverdige tekster til taler, invitasjoner, interne meldinger eller sosiale medier – tekster folk faktisk leser ferdig og deler.

**Prompt:**
```
Innholdet (det kjedelige): [f.eks. "referat fra borettslagets dugnad",
"beskjed om at oppvaskmaskinen på jobb må tømmes", "min katts dagsrytme"].

Sjangeren (den fremmede formen): [f.eks. "nordisk kriminalroman",
"UFC-pressekonferanse", "norrøn saga", "børsmelding", "værmelding"]

Skriv teksten med disse reglene:
- Sjangerens form skal følges 100 % lojalt: struktur, faste fraser,
  dramaturgi og typisk vokabular. Ingen blunking til leseren.
- ALT innholdet fra originalen skal med – ingen fakta ofres for vitsen.
- Komikken skal ligge i fallhøyden mellom form og innhold, aldri i at
  teksten selv sier at den er morsom.
- Legg inn minst to sjangertro detaljer som bare de som kjenner sjangeren
  godt vil fange opp (belønn kjennere).
- Lengde: [ønsket lengde].

Lever to versjoner: én der sjangeren er [sjanger], og én der jeg får se
hva du velger selv – overrask meg med en enda bedre kollisjon.
```

---

### 24. Persona-Penselen

**Beskrivelse:** Bygger en komplett kunstnerisk persona – biografi, stilregler, signaturuttrykk og verkeksempler – som du kan skape gjennom over tid.

**Bruksområde:** Du vil gi et kreativt prosjekt (Instagram-konto, diktsamling, AI-kunstserie, satirisk spalte) en konsistent og gjenkjennelig stemme.

**Prompt:**
```
Jeg vil skape gjennom en kunstnerisk persona. Retning/følelse jeg er ute
etter: [f.eks. "melankolsk humor om teknologi", "rasende presis
hverdagsobservasjon", "naivistisk undring over byråkrati"].

Bygg personaen komplett:

1. NAVN OG ETTERMÆLE: Kunstnernavn + den ene setningen folk vil bruke for
   å beskrive vedkommende for andre.
2. BIOGRAFI (100 ord): En bakgrunn som FORKLARER stilen – hvert
   biografiske element skal begrunne et kunstnerisk valg.
3. STILREGLER: 5 ufravikelige regler for alt personaen lager (f.eks.
   "aldri adjektiver", "alltid fugleperspektiv", "signaturfargen er
   støvet rosa"). Regler skaper gjenkjennelighet.
4. TABUER: 3 ting personaen ALDRI gjør – like viktig som reglene.
5. SIGNATUR: Et fast element som går igjen i hvert verk (en frase, et
   objekt, en avslutningsformel).
6. TRE VERKEKSEMPLER: Lag tre korte verk i personaens stil ([format,
   f.eks. dikt/bildetekster/mikronoveller]) som demonstrerer stemmen.
7. STARTPAKKE: 10 verkidéer i stikkordsform jeg kan lage fremover.
```

---

### 25. Absurditets-Eskalatoren

**Beskrivelse:** Skriver komedie med den klassiske eskaleringsteknikken: start pinlig normalt, og hev absurditeten ett troverdig hakk om gangen til leseren plutselig befinner seg et helt vilt sted.

**Bruksområde:** Du vil skrive sketsjer, humorposter eller festtaler som bygger seg opp i stedet for å skyte fra hofta og dø etter første poeng.

**Prompt:**
```
Utgangssituasjon (helt normal): [f.eks. "en kunde vil bytte en genser
uten kvittering", "et foreldremøte om skolens juleavslutning"].

Skriv en komisk tekst på [lengde] med eskaleringsteknikken:

- STEG-REGELEN: Del teksten i 5–6 eskaleringstrinn. Hvert trinn skal være
  bare LITT rarere enn forrige – og følge logisk av det, gitt premissene
  som allerede er etablert. Leseren skal aldri kunne peke på stedet der
  det ble absurd.
- FORPLIKTELSEN: Karakterene tar hvert nye absurde element dønn seriøst.
  Ingen får si "dette er jo galskap" – de tilpasser seg profesjonelt.
- CALLBACK: Minst én detalj fra trinn 1 skal komme tilbake i siste trinn
  med ny, absurd betydning.
- SISTE TRINN: Slutten skal være både det villeste punktet OG en logisk
  konsekvens av åpningen – helst med en replikk som ville vært helt
  normal i trinn 1, men som nå er vanvittig.

Tone: [f.eks. "norsk kontortørt", "overdrevent høflig", "byråkratisk"]
```

---

## Slik bruker du biblioteket

1. **Fyll inn klammene:** Hver `[klamme]` er et felt du erstatter med din egen kontekst. Jo mer konkret input, jo bedre output.
2. **Kjør i runder:** De beste resultatene kommer når du følger opp – be AI-en utdype punktet som traff best.
3. **Kombiner prompts:** Kjør f.eks. *Idé-til-Business-Validatoren* (nr. 12) og deretter *Produktutviklings-Obduksjonen* (nr. 4) på samme idé.
4. **Ansvarsforbehold:** Promptene i kategori 2 og 3 er verktøy for strukturert tenkning og læring – ikke finansiell rådgivning. Verifiser alltid tall og fakta mot primærkilder.
