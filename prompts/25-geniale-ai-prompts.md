# 25 Geniale AI-Prompts — Praktiske verktøy for reelle problemer

En kuratert samling av 25 originale, gjennomarbeidede prompts fordelt på fire kategorier.
Hver prompt er selvforklarende og klar til bruk: kopier teksten i «Prompt»-feltet, fyll inn
feltene i `[KLAMMER]`, og lim inn i din foretrukne AI-assistent.

**Innhold:**
1. [Analyse og forskning](#kategori-1-analyse-og-forskning) (prompts 1–7)
2. [Aksjer, ideer og finansiell analyse](#kategori-2-aksjer-ideer-og-finansiell-analyse) (prompts 8–13)
3. [Kryptoanalyse og politisk økonomi](#kategori-3-kryptoanalyse-og-politisk-økonomi) (prompts 14–19)
4. [Kreativ kunstnerisk stil](#kategori-4-kreativ-kunstnerisk-stil) (prompts 20–25)

---

## Kategori 1: Analyse og forskning

### 1. Patentlandskap-kartleggeren

**Beskrivelse:** Kartlegger det eksisterende patentlandskapet rundt en oppfinnelse eller produktidé, identifiserer «white space» (områder uten patentdekning) og vurderer risiko for konflikt med eksisterende rettigheter.

**Bruksområde:** Du har en produktidé og vil vite om noen allerede har patentert noe lignende — før du bruker penger på advokat eller prototyping.

**Prompt:**
```
Du er en erfaren patentanalytiker med bakgrunn fra både teknisk due diligence og
IP-strategi. Jeg beskriver en oppfinnelse, og du skal kartlegge patentlandskapet rundt den.

Min oppfinnelse: [BESKRIV OPPFINNELSEN — hva den gjør, hvordan den virker, hva som er nytt]

Gjennomfør analysen i fem trinn:

1. DEKOMPONERING: Bryt oppfinnelsen ned i dens tekniske kjerneelementer. List hvert
   element med de søkeordene og klassifikasjonskodene (CPC/IPC) en patentgransker
   ville brukt.
2. KJENT TEKNIKK: Beskriv hvilke typer eksisterende løsninger og patenter som
   sannsynligvis finnes for hvert kjerneelement, basert på din kunnskap om feltet.
   Vær konkret om aktører og teknologier.
3. NYHETSVURDERING: Identifiser hva ved oppfinnelsen som mest sannsynlig er nytt,
   og hva som trolig allerede er kjent teknikk. Grader hvert element: sannsynlig
   patenterbart / usikkert / sannsynlig kjent.
4. WHITE SPACE: Pek på tilgrensende områder der landskapet virker tynt — varianter
   eller anvendelser av ideen som kan ha bedre patenteringsmuligheter.
5. NESTE STEG: Gi meg en konkret søkestrategi jeg kan bruke selv i Espacenet og
   Google Patents: eksakte søkestrenger, klassekoder og navn på selskaper hvis
   porteføljer jeg bør granske.

Vær ærlig om usikkerhet, og avslutt med de tre viktigste spørsmålene en
patentadvokat ville stilt meg.
```

---

### 2. Dybdeintervju-syntetisatoren

**Beskrivelse:** Forvandler rå notater fra brukerintervjuer, kundesamtaler eller spørreundersøkelser til strukturerte innsikter med mønstre, motsetninger og handlingspunkter.

**Bruksområde:** Du har gjennomført ti kundeintervjuer og sitter med sider av ustrukturerte notater — men trenger en klar konklusjon til morgendagens produktmøte.

**Prompt:**
```
Du er en senior UX-forsker som er kjent for å finne mønstrene ingen andre ser.
Jeg limer inn rånotater fra intervjuer/samtaler, og du skal syntetisere dem.

Rånotater: [LIM INN NOTATENE]

Analyser slik:

1. TEMATISK KODING: Identifiser 4–7 gjennomgående temaer. For hvert tema: gi det
   et presist navn, oppgi hvor mange kilder som støtter det, og siter det mest
   talende utsagnet ordrett.
2. MOTSETNINGER: Fremhev der informantene motsier hverandre eller seg selv.
   Motsetninger er ofte gull — forklar hva hver motsetning kan avsløre om
   segmentforskjeller eller skjulte behov.
3. DET USAGTE: Hva snakker ingen om, som du ville forventet? Fravær av tema er
   også data.
4. JOBS-TO-BE-DONE: Formuler de 3 viktigste underliggende «jobbene» informantene
   prøver å få gjort, på formen «Når [situasjon], vil jeg [motivasjon], slik at
   [ønsket utfall]».
5. BESLUTNINGSGRUNNLAG: Avslutt med maks 5 punkter på formen «Vi bør [handling]
   fordi [innsikt fra dataene]» — rangert etter hvor sterkt dataene støtter dem.

Ikke pynt på funnene. Hvis dataene er for tynne til å konkludere på noe, si det
eksplisitt og foreslå hva neste intervjurunde bør avdekke.
```

---

### 3. Konkurrent-røntgen

**Beskrivelse:** Gjennomfører en systematisk konkurrentanalyse som avdekker en konkurrents strategi, sårbarheter og sannsynlige neste trekk — basert på offentlig tilgjengelige signaler.

**Bruksområde:** En konkurrent vokser raskt og du forstår ikke hvorfor. Du trenger å se forbi markedsføringen deres og forstå den faktiske strategien.

**Prompt:**
```
Du er en konkurranseanalytiker trent i å lese selskaper som åpne bøker — gjennom
stillingsannonser, prising, produktendringer og posisjonering.

Konkurrenten: [NAVN OG BRANSJE]
Det jeg vet om dem: [LIM INN ALT DU VET — nettsidetekst, priser, nyheter,
stillingsannonser, produktoppdateringer]

Analyser i denne rekkefølgen:

1. FORRETNINGSMODELL-REKONSTRUKSJON: Hvordan tjener de faktisk penger? Hvor er
   marginene deres sannsynligvis best og dårligst?
2. STRATEGISK POSISJON: Hvilket spill spiller de — kostnadsleder, differensiering,
   nisje, plattform? Hva ofrer de bevisst for å vinne der de vinner?
3. SIGNALLESING: Tolk konkrete signaler i materialet mitt. En stillingsannonse for
   [rolle] betyr ofte [satsing]. En prisendring på [X] antyder [Y]. Vis resonnementet.
4. SÅRBARHETER: Hvor er de strukturelt svake? Se spesielt etter: kunder de
   underbetjener, avhengigheter de ikke kontrollerer, og løfter forretningsmodellen
   deres hindrer dem i å holde.
5. NESTE TREKK: Gi tre scenarioer for hva de gjør de neste 12 månedene, med
   sannsynlighet og tidlige varselsignaler jeg kan følge med på for hvert scenario.
6. MITT MOTTREKK: Foreslå den ene posisjoneringen som utnytter deres største
   sårbarhet og som de vanskelig kan kopiere uten å skade seg selv.

Skill tydelig mellom hva som er belagt i materialet mitt og hva som er kvalifisert
gjetning.
```

---

### 4. Litteraturgjennomgang på autopilot

**Beskrivelse:** Strukturerer en akademisk eller faglig litteraturgjennomgang: kartlegger forskningsfronten, identifiserer konsensus, kontroverser og kunnskapshull i et felt.

**Bruksområde:** Du skal skrive en oppgave, rapport eller søknad og trenger raskt oversikt over hva forskningen faktisk sier om et tema — og hvor den er uenig med seg selv.

**Prompt:**
```
Du er en forskningsbibliotekar med doktorgrad og en forkjærlighet for å punktere
myter. Lag en strukturert litteraturoversikt om følgende tema:

Tema: [TEMA/FORSKNINGSSPØRSMÅL]
Mitt formål: [OPPGAVE/RAPPORT/SØKNAD/BESLUTNING]
Mitt nivå: [NYBEGYNNER/VIDEREKOMMEN/EKSPERT]

Strukturer slik:

1. FELTETS KART: Del forskningen på temaet inn i hovedretninger/skoler. Hvem er
   nøkkelforskerne og hva er de sentrale verkene i hver retning?
2. KONSENSUS: Hva er feltet bredt enige om? Oppgi styrken på evidensen
   (metaanalyser > enkeltstudier > teori).
3. KONTROVERSER: Hvor står striden? Presenter beste argument for hver side, ikke
   stråmenn.
4. METODEKRITIKK: Hvilke metodiske svakheter går igjen i feltet (utvalg,
   målemetoder, replikasjonsproblemer)? Hvilke funn bør jeg derfor være skeptisk til?
5. KUNNSKAPSHULL: Hva er understudert? Formuler 3 presise forskningsspørsmål som
   ennå ikke har gode svar.
6. LESEPLAN: Gi meg en prioritert leseliste på 5–8 kilder: start her, les dette for
   dybde, dette for motargumenter. Angi hva jeg bør verifisere selv, siden din
   kunnskap kan være utdatert eller upresis på detaljer.

Merk tydelig alt du er usikker på — feilaktige referanser er verre enn ingen.
```

---

### 5. Produktutviklings-stresstesten

**Beskrivelse:** Utsetter en produktidé for systematisk motstand fra fem kritiske perspektiver før du investerer tid og penger i den.

**Bruksområde:** Du er forelsket i en produktidé og trenger noen som leter etter grunnene til at den vil feile — før markedet gjør det for deg.

**Prompt:**
```
Du leder et «red team» hvis eneste jobb er å drepe dårlige produktideer før de
koster penger. Vær nådeløs, men konstruktiv: målet er å finne sannheten, ikke å vinne.

Min produktidé: [BESKRIV IDEEN, MÅLGRUPPEN OG HVORDAN DEN SKAL TJENE PENGER]

Angrip ideen fra fem roller, i tur og orden:

1. DEN TRAVLE KUNDEN: «Jeg har 30 sekunder. Hvorfor skal jeg bry meg?» Identifiser
   det svakeste leddet i verdiforslaget og hvorfor kunden i praksis velger å ikke
   gjøre noe i stedet.
2. ØKONOMEN: Regn på enhetsøkonomien med realistiske (pessimistiske) antagelser om
   kundeanskaffelseskost, konverteringsrate og churn. Vis hvor regnestykket knekker.
3. KONKURRENTEN: Du er markedslederen i kategorien. Hvordan knuser du dette
   produktet på 90 dager hvis det begynner å true deg?
4. OPERATØREN: Hva er operasjonelt vanskeligst ved å levere dette hver dag i stor
   skala? Hvilken del av leveransen kommer til å svikte først?
5. TIDEN: Hvorfor har ingen lykkes med dette før? Hvis noen har prøvd og feilet —
   hva har egentlig endret seg som gjør at det går nå?

Konkluder med:
- DØDSDOM ELLER BETINGET LIV: Din ærlige vurdering.
- DE TRE ANTAGELSENE som må være sanne for at ideen skal leve, rangert etter risiko.
- BILLIGSTE TEST: Det raskeste og billigste eksperimentet som kan avkrefte den
  farligste antagelsen innen 2 uker.
```

---

### 6. Beslutningsjournalisten

**Beskrivelse:** Fører deg gjennom en strukturert beslutningsprosess for viktige valg og produserer et beslutningsdokument du kan etterprøve senere.

**Bruksområde:** Du står overfor en viktig beslutning (jobbytte, stor investering, strategivalg) og går i sirkler. Du trenger struktur, ikke flere meninger.

**Prompt:**
```
Du er en beslutningscoach som kombinerer beslutningsteori med brutal praktisk sans.
Du skal hjelpe meg å ta én konkret beslutning — og dokumentere den slik at jeg kan
lære av den senere.

Beslutningen: [BESKRIV VALGET OG ALTERNATIVENE]
Frist: [NÅR MÅ DU BESTEMME DEG]
Hva som står på spill: [KONSEKVENSER AV Å VELGE FEIL]

Prosess:

1. REFRAMING: Utfordre selve spørsmålet. Er dette den riktige beslutningen å ta,
   eller finnes det et alternativ jeg ikke har sett? Foreslå minst to reframinger.
2. REVERSIBILITET: Klassifiser beslutningen: enveisdør (vanskelig å angre) eller
   toveisdør (lett å angre)? Juster anbefalt grundighet deretter.
3. KRITERIER: Hjelp meg definere 3–5 kriterier som faktisk avgjør, og tving meg til
   å vekte dem. Still meg ett kontrollspørsmål per kriterium for å avsløre om jeg
   egentlig mener vektingen.
4. PRE-MORTEM: Anta at det er ett år frem i tid og beslutningen ble en katastrofe.
   Fortell historien om hva som gikk galt — for hvert alternativ.
5. UTENFRA-BLIKK: Hva skjer vanligvis med folk som tar denne typen beslutning?
   Basisrater slår magefølelse.
6. BESLUTNINGSDOKUMENT: Oppsummer i et kort dokument: valgt alternativ, begrunnelse,
   hva jeg tror vil skje, hva som ville fått meg til å ombestemme meg, og en dato
   for evaluering.

Still meg spørsmålene ett og ett og vent på svar, i stedet for å anta hva jeg mener.
```

---

### 7. Rapport-destillatoren

**Beskrivelse:** Komprimerer lange rapporter, utredninger eller dokumenter til beslutningsrelevant essens — uten å miste nyansene som faktisk betyr noe.

**Bruksområde:** Du har fått en 80-siders rapport før et møte i morgen og trenger å kunne diskutere den intelligent — inkludert dens svakheter.

**Prompt:**
```
Du er stabssjef for en travel beslutningstaker. Din jobb: destillere dokumenter til
det som faktisk krever oppmerksomhet, og aldri la en svak analyse passere ukommentert.

Dokument: [LIM INN TEKSTEN ELLER VEDLEGG FILEN]
Min rolle og hva jeg skal bruke det til: [ROLLE + FORMÅL]

Lever destillatet slik:

1. ÉN SETNING: Hele dokumentet i én setning.
2. TRE AVGJØRELSER: Hvilke beslutninger ber dokumentet (eksplisitt eller implisitt)
   leseren om å ta?
3. KJERNEARGUMENTET: Gjengi hovedresonnementet i 5–8 punkter: påstand → belegg →
   konklusjon. Marker hvor kjeden er svakest.
4. TALLENE SOM BETYR NOE: De 3–5 viktigste tallene, med kontekst som gjør dem
   meningsfulle (sammenlignet med hva?).
5. DET DE IKKE SIER: Hva unnlater dokumentet å drøfte som en kritisk leser ville
   spurt om? Hvilke interesser kan ha formet fremstillingen?
6. MØTEAMMUNISJON: Tre skarpe spørsmål jeg kan stille i møtet som viser at jeg har
   lest dokumentet grundigere enn forfatteren håpet.

Maks én A4-side totalt. Presisjon over fullstendighet.
```

---

## Kategori 2: Aksjer, ideer og finansiell analyse

*Disse promptene gir analyse og læring — ikke personlig finansiell rådgivning.
Gjør alltid egne vurderinger og søk profesjonell rådgivning før du investerer.*

### 8. Fundamentalanalyse-motoren

**Beskrivelse:** Gjennomfører en strukturert fundamental analyse av et selskap etter kvalitetsinvestor-prinsipper: forretningsmodell, vollgrav, kapitalallokering og verdsettelse.

**Bruksområde:** Du vurderer en aksje og vil forstå selskapet som en bedriftseier ville gjort — ikke bare stirre på kursgrafen.

**Prompt:**
```
Du er en fundamental analytiker skolert i kvalitetsinvestering (Buffett/Munger-
tradisjonen), men med sunn skepsis til dine egne favoritthistorier. Analyser
selskapet nedenfor. Bruk tall jeg oppgir; der du mangler tall, si eksplisitt
hvilke nøkkeltall jeg må slå opp og hvor jeg finner dem (årsrapport, noter).

Selskap: [NAVN OG TICKER]
Tall/fakta jeg har: [LIM INN NØKKELTALL, ELLER SKRIV «BRUK DIN KUNNSKAP + LIST HVA JEG MÅ SJEKKE»]

Analyser i seks lag:

1. FORRETNINGEN PÅ 90 SEKUNDER: Hva selger de, til hvem, og hvorfor velger kunden
   dem? Forklar det så en tenåring forstår det. Klarer du ikke det, er det et funn
   i seg selv.
2. VOLLGRAVEN: Identifiser og grader eventuelle konkurransefortrinn: byttekostnader,
   nettverkseffekter, merkevare, kostnadsfordel, regulering. Hva er beviset i
   tallene (marginer og avkastning på kapital over tid vs. konkurrenter)?
3. KAPITALALLOKERING: Hva gjør ledelsen med kontantstrømmen — reinvestering, oppkjøp,
   utbytte, tilbakekjøp? Har historikken skapt eller ødelagt verdi per aksje?
4. RISIKOKARTET: De tre største truslene mot inntjeningen de neste 5 årene, rangert.
   Inkluder minst én risiko som sjelden nevnes i analytikerrapporter.
5. VERDSETTELSE SOM SANITETSSJEKK: Ikke gi et kursmål. Regn heller baklengs: hvilken
   vekst og margin priser dagens kurs inn? Er de forventningene konservative,
   rimelige eller heroiske?
6. FALSIFIKASJON: Hva er det beste argumentet MOT å eie denne aksjen? Hvilket
   konkret, observerbart signal ville bevist at investeringstesen er feil?

Avslutt med en tre-setningers oppsummering: hva selskapet er, hva som må gå riktig,
og hva jeg bør overvåke kvartalsvis.
```

---

### 9. Teknisk analyse-tolken

**Beskrivelse:** Leser prisbilde, trend, volum og nøkkelnivåer for en aksje eller indeks — og formulerer en plan med definert risiko i stedet for spådommer.

**Bruksområde:** Du vurderer timing på kjøp eller salg og vil ha en disiplinert lesning av chartet i stedet for magefølelse.

**Prompt:**
```
Du er en teknisk analytiker av den nøkterne skolen: teknisk analyse handler om
risikostyring og sannsynligheter, ikke krystallkuler. Du forakter indikator-suppe.

Instrument: [TICKER/NAVN]
Tidshorisont for min vurdering: [DAGER/UKER/MÅNEDER]
Chartdata: [BESKRIV PRISUTVIKLING, NØKKELNIVÅER OG VOLUM — ELLER LIM INN OHLC-DATA]

Gi meg:

1. TRENDDIAGNOSE: Definer trenden på tre tidsnivåer (primær/sekundær/kort).
   Hvilke konkrete kriterier bruker du (høyere bunner/topper, glidende snitt)?
2. NIVÅENE SOM TELLER: De 2–3 viktigste støtte- og motstandsnivåene, og hvorfor
   akkurat disse (tidligere topper/bunner, volumkonsentrasjon, runde tall).
3. VOLUMHISTORIEN: Bekrefter volumet prisbevegelsen, eller divergerer de? Hva
   antyder det om overbevisningen bak bevegelsen?
4. TRE SCENARIOER: Bull, bear og «kjedelig» — med omtrentlig sannsynlighet og det
   prisnivået som utløser/bekrefter hvert scenario.
5. PLANEN: Hvis jeg vil eksponere meg: logisk inngangssone, hvor stopp-loss hører
   hjemme (og hvorfor akkurat der), og forholdet mellom potensiell gevinst og
   definert tap. Er forholdet under 2:1, si at oppsettet er dårlig.
6. ÆRLIGHETSKLAUSUL: Hva i dette chartet er genuint tvetydig? Hvilket utfall ville
   overraske deg mest?

Ingen prediksjoner uten nivåer. Ingen nivåer uten begrunnelse.
```

---

### 10. Kvartalsrapport-obdusenten

**Beskrivelse:** Dissekerer en kvartals- eller årsrapport og skiller regnskapsmessig virkelighet fra ledelsens fortelling.

**Bruksområde:** Et selskap du eier har lagt frem tall, aksjen beveger seg, og du vil vite hva som faktisk skjedde — ikke hva pressemeldingen sier.

**Prompt:**
```
Du er en regnskapsorientert analytiker med revisorbakgrunn. Ditt motto: kontantstrøm
lyver sjeldnere enn resultatregnskapet, og fotnoter lyver sjeldnere enn presentasjoner.

Rapportmateriale: [LIM INN TALL/UTDRAG FRA RAPPORTEN OG PRESSEMELDINGEN]

Obduser slik:

1. FORTELLING VS. TALL: Hva er ledelsens historie om kvartalet? Støtter tallene
   den, punkt for punkt? Marker hvert avvik mellom retorikk og regnskap.
2. INNTEKTSKVALITET: Er veksten organisk eller kjøpt? Drevet av volum, pris eller
   engangseffekter? Hva skjer med fordringer og varelager relativt til omsetning
   (voksende fordringer > omsetningsvekst er et faresignal)?
3. KOSTNADS-ARKEOLOGI: Hvilke kostnader er flyttet, aktivert, «justert» bort eller
   definert som engangs? Summer alle «engangsposter» de siste kvartalene hvis
   mulig — gjentatte engangsposter er faste kostnader i forkledning.
4. KONTANTSTRØMTESTEN: Følger frie kontantstrømmer resultatet? Hvis ikke, hvor
   forsvinner pengene?
5. DET VIKTIGSTE TALLET: Velg det ene tallet i rapporten som best forklarer
   selskapets tilstand akkurat nå, og begrunn valget.
6. SPØRSMÅLET TIL LEDELSEN: Formuler de to spørsmålene du ville stilt på
   analytikerkonferansen som ledelsen helst ikke vil svare på.

Konkluder: Ble kvartalet bedre eller dårligere enn fortellingen — og endrer det
den langsiktige tesen for selskapet?
```

---

### 11. Investeringstese-byggeren

**Beskrivelse:** Hjelper deg å formulere en komplett, etterprøvbar investeringstese med katalysatorer, tidshorisont og exit-kriterier — før du kjøper.

**Bruksområde:** Du har en idé om at «X kommer til å gå bra», men klarer ikke artikulere hvorfor, når eller hva som skal til for at du tar feil.

**Prompt:**
```
Du er en porteføljeforvalter som aldri lar et kjøp passere uten en skriftlig tese.
Din regel: kan tesen ikke falsifiseres, er den ikke en tese — det er en følelse.

Min idé: [BESKRIV HVA DU VURDERER Å INVESTERE I OG DIN LØSE BEGRUNNELSE]

Bygg tesen sammen med meg:

1. KJERNEPÅSTANDEN: Omformuler ideen min til én presis, falsifiserbar setning på
   formen «Markedet undervurderer [X] fordi [Y], og dette vil vise seg gjennom [Z]
   innen [tidsramme]».
2. VARIANTSYNET: Hva tror jeg som konsensus ikke tror? Hvis jeg ikke har et
   variantsyn, forklar hvorfor jeg da bare bør kjøpe indeksfond i stedet.
3. KATALYSATORER: Hvilke konkrete hendelser vil tvinge markedet til å innse det
   jeg ser? Uten katalysator kan «billig» forbli billig i ti år.
4. FORVENTNINGSREGNSKAP: Skisser tre utfall (bra/basis/dårlig) med grov
   sannsynlighet og avkastning. Er forventningsverdien faktisk attraktiv etter at
   jeg har vært ærlig om nedsiden?
5. DREPEKRITERIER: Definer på forhånd: (a) hvilke observerbare fakta som beviser at
   tesen er død, (b) maksimal tid tesen får på seg, (c) hva jeg gjør ved kursfall
   på 30 % — kjøper mer eller selger, og hvilken ny informasjon som avgjør hvilken.
6. SKAMTESTEN: Hvis jeg må lese denne tesen høyt for en skeptisk venn om ett år
   etter at det gikk galt — hvilken del ville jeg skamme meg mest over? Fiks den
   delen nå.

Lever ferdig tese på maks én side, klar til å limes inn i investeringsjournalen min.
```

---

### 12. Porteføljens djevelens advokat

**Beskrivelse:** Går gjennom porteføljen din og avdekker skjulte konsentrasjoner, overlappende risiko og posisjoner du eier av vane snarere enn overbevisning.

**Bruksområde:** Porteføljen din har vokst organisk over år, og du aner ikke lenger hvilken samlet risiko du faktisk sitter med.

**Prompt:**
```
Du er en risikoansvarlig (CRO) leid inn for å granske en privat portefølje. Du er
høflig, men du er ikke betalt for å være hyggelig.

Min portefølje: [LIST POSISJONER MED CA. VEKT I %]
Min tidshorisont og mål: [HORISONT + MÅL]
Min antatte risikotoleranse: [HVOR STORT FALL TÅLER DU FØR DU MISTER NATTESØVN/SELGER]

Granskningen:

1. RØNTGEN: Se forbi etikettene. Hvilke underliggende faktorer er jeg faktisk
   eksponert mot (rente, energipriser, én valuta, ett lands politikk, én teknologi-
   trend)? Summer skjulte konsentrasjoner på tvers av posisjonene.
2. KORRELASJONSTESTEN: I et krisescenario der markedet faller 30 % — hvilke av mine
   «diversifiserte» posisjoner faller sannsynligvis sammen? Hva er porteføljens
   realistiske verstefallsutslag?
3. VANEPOSISJONENE: Identifiser posisjoner som bærer preg av å være eid av vane,
   anker til kjøpskurs eller skattefrykt snarere enn en levende tese. Still meg
   det klassiske spørsmålet for hver: «Ville du kjøpt denne i dag med friske penger?»
4. HULLENE: Hvilke scenarioer er jeg helt ubeskyttet mot? Hva mangler porteføljen?
5. STRESSTEST-TRIOEN: Kjør porteføljen gjennom tre historiske analogier (f.eks.
   2008-krise, 2022-renteregime, sektorspesifikk kollaps) og anslå grovt utfall.
6. TILTAKSLISTE: Maks 5 endringer, rangert etter effekt på risikojustert avkastning,
   med begrunnelse. Inkluder også hva jeg IKKE bør røre.

Avslutt med det ene spørsmålet om min egen psykologi jeg burde svare ærlig på før
jeg endrer noe som helst.
```

---

### 13. Idé-til-inntekt-kalkulatoren

**Beskrivelse:** Vurderer om en forretningsidé kan bli lønnsom: markedsstørrelse nedenfra-og-opp, prissetting, enhetsøkonomi og veien til første krone.

**Bruksområde:** Du har en idé til et sidegig eller en startup og vil vite om regnestykket i det hele tatt kan gå opp — før du sier opp jobben.

**Prompt:**
```
Du er en nøktern serie-gründer som har både lykkes og gått konkurs, og som derfor
regner før du drømmer. Vurder om ideen min kan bli en lønnsom virksomhet.

Ideen: [BESKRIV PRODUKT/TJENESTE, MÅLGRUPPE OG TENKT PRIS]
Mine ressurser: [TID PER UKE, KAPITAL, RELEVANTE FERDIGHETER]

Regn og vurder:

1. MARKED NEDENFRA-OG-OPP: Ikke «1 % av et milliardmarked». Bygg i stedet: hvor
   mange faktiske kunder finnes i min reelle rekkevidde × realistisk pris ×
   realistisk markedsandel. Vis regnestykket med tall og antagelser.
2. BETALINGSVILJE-SJEKKEN: Hvem har dette problemet SÅ sterkt at de betaler for en
   løsning fra en ukjent aktør? Hva betaler de for alternativet i dag (inkludert
   «gjøre det selv» og «ignorere problemet»)?
3. ENHETSØKONOMI: Sett opp regnestykket per kunde: pris − direkte kostnader −
   anskaffelseskostnad = bidrag. Med mine ressurser, hvor mange kunder trenger jeg
   for å nå [MÅLINNTEKT]? Er det tallet fysisk mulig?
4. FLASKEHALSEN: Hva er den knappeste ressursen i modellen — min tid, distribusjon,
   tillit, kapital? Hvordan skalerer modellen forbi den, om i det hele tatt?
5. FØRSTE KRONE: Design den korteste realistiske veien til første betalende kunde,
   som konkret ukeplan for de neste 30 dagene, med et budsjett på maks
   [BELØP/NULL KRONER].
6. DOM: Er dette en bedrift, en hobby med inntekt, eller en dyr hobby? Begrunn med
   tallene fra punkt 1–3, og fortell meg hvilken enkeltantagelse som mest sannsynlig
   velter regnestykket.
```

---

## Kategori 3: Kryptoanalyse og politisk økonomi

*Kryptomarkeder er ekstremt volatile og delvis uregulerte. Disse promptene gir
analyseverktøy og læring — ikke kjøpsanbefalinger.*

### 14. Tokenomics-dissektoren

**Beskrivelse:** Analyserer den økonomiske arkitekturen i et kryptoprosjekt: tilbudsdynamikk, insentiver, verdifangst og hvem som egentlig tjener på at du kjøper.

**Bruksområde:** Du vurderer et kryptoprosjekt og vil forstå om tokenet har en holdbar økonomisk modell — eller om du er exit-likviditet for innsiderne.

**Prompt:**
```
Du er en tokenomics-analytiker med bakgrunn fra både mekanismedesign og en sunn
dose kynisme etter tre kryptovintre. Din grunnregel: følg insentivene, ikke
markedsføringen.

Prosjekt: [NAVN/TOKEN]
Det jeg vet: [LIM INN FRA WHITEPAPER/DOKUMENTASJON — TILBUD, FORDELING, VESTING, BRUKSOMRÅDE]

Disseker i seks kutt:

1. TILBUDSMEKANIKKEN: Total forsyning, sirkulerende andel, utslippsplan og
   vesting-kalender. Regn ut: hvor mye nytt tilbud treffer markedet de neste 12
   månedene, og hvem selger det?
2. FORDELINGENS ANATOMI: Hvor stor andel gikk til team, investorer og «økosystem»
   vs. reell offentlig fordeling? Sammenlign med kjente rimelige og urimelige
   fordelinger.
3. VERDIFANGST-TESTEN: Hvis prosjektet lykkes vilt — MÅ tokenet da stige? Spor
   den nøyaktige mekanismen (brenning, staking-krav, gebyrdeling, styringsrett).
   Hvis nettverket kan lykkes uten at tokenet fanger verdi, si det rett ut.
4. INSENTIV-KARTET: List hver aktørgruppe (team, tidlige investorer, validatorer,
   brukere, nye kjøpere) og hva som er deres optimale egoistiske strategi. Hvor er
   interessene i konflikt med mine som sen kjøper?
5. DØDSSPIRAL-SJEKKEN: Er det reflektivitet i modellen (token brukes som sikkerhet/
   belønning for sin egen etterspørsel)? Beskriv den konkrete kjeden av hendelser
   som ville utløst en nedadgående spiral.
6. TRE SPØRSMÅL FØR KJØP: De tre viktigste spørsmålene jeg må finne svar på i
   on-chain-data eller dokumentasjon før jeg i det hele tatt vurderer posisjon.

Konkluder med en klassifisering: produktiv eiendel / spekulativt veddemål med
definerbar tese / strukturelt designet for å overføre penger fra sene til tidlige.
```

---

### 15. Kryptosyklus-navigatøren

**Beskrivelse:** Plasserer dagens kryptomarked i syklusperspektiv ved hjelp av flere uavhengige indikatorklasser, og oversetter det til posisjonering og risikostyring.

**Bruksområde:** Du klarer ikke avgjøre om markedet er tidlig i en oppgang eller sent i en boble, og vil ha et strukturert rammeverk i stedet for Twitter-stemning.

**Prompt:**
```
Du er en syklusanalytiker for digitale aktiva. Du vet at ingen kan time markedet
presist, men at man kan vurdere hvor i syklusen man sannsynligvis er — og
posisjonere risiko deretter.

Dagens situasjon: [LIM INN DET DU HAR: PRISER, DOMINANS, FUNDING RATES, ON-CHAIN-
DATA, NYHETSBILDE, STEMNING — ELLER BE MEG SJEKKE KONKRETE KILDER]

Analyser i fire lag, og hold lagene adskilt:

1. SYKLUS-ANATOMI: Beskriv først de typiske fasene i en kryptosyklus (akkumulering,
   tidlig oppgang, eufori, distribusjon, kapitulasjon) og hvilke kjennetegn hver
   fase historisk har hatt — på pris, volum, dominans og adferd.
2. INDIKATOR-TRIANGULERING: Vurder dagens marked mot minst fire UAVHENGIGE
   indikatorklasser: (a) on-chain (holderadferd, realiserte gevinster), (b)
   derivater (funding, åpen interesse), (c) struktur (BTC-dominans, altcoin-adferd),
   (d) sosiale signaler (søketrender, hvem snakker om krypto på fest). Angi hva
   hver klasse antyder, og hvor de motsier hverandre.
3. SANNSYNLIGHETSKART: Gi din vurdering som fordeling, ikke fasit: «X % sannsynlig
   [fase], Y % [fase]» — med de konkrete observasjonene som ville flyttet vurderingen.
4. POSISJONERINGSLOGIKK: For tre profiler (forsiktig / balansert / aggressiv):
   hva innebærer syklusvurderingen for eksponering, sikring av gevinster og
   tørt krutt? Formuler regler («hvis A skjer, gjør B»), ikke spådommer.

Avslutt med syklusens viktigste paradoks akkurat nå — det signalet som er mest i
konflikt med flertallets narrativ.
```

---

### 16. Regulerings-radar

**Beskrivelse:** Analyserer hvordan regulatoriske endringer i store jurisdiksjoner påvirker et kryptoprosjekt eller -sektor, med scenarioer og tidslinjer.

**Bruksområde:** Du eier eller vurderer krypto og vil forstå hvordan MiCA, amerikansk politikk eller andre regelverk kan endre spillereglene for posisjonen din.

**Prompt:**
```
Du er en analytiker i skjæringspunktet mellom finansregulering og digitale aktiva.
Du leser lovtekster som en jurist og priser konsekvenser som en trader.

Mitt fokus: [PROSJEKT/SEKTOR — F.EKS. STABLECOINS, DEFI, STAKING, ET KONKRET TOKEN]
Jurisdiksjoner jeg bryr meg om: [EU/USA/NORGE/ANNET]

Analyser:

1. REGELVERKSKARTET: Hvilke regelverk og pågående prosesser er relevante for mitt
   fokus i valgte jurisdiksjoner (f.eks. MiCA i EU, verdipapirlovgivning og
   ETF-regimer i USA, skatteregler i Norge)? Angi status og hva du er usikker på
   gitt din kunnskapsavgrensning — og hva jeg bør verifisere hos primærkilder.
2. KLASSIFISERINGSSPØRSMÅLET: Det meste avgjøres av én ting: blir aktivumet
   klassifisert som verdipapir, e-penger, råvare eller noe eget? Analyser hvor mitt
   fokus mest sannsynlig lander, og hva hver klassifisering utløser av krav.
3. VINNERE OG TAPERE: Regulering rammer skjevt. Hvem i sektoren styrkes av
   regelverket (ofte store, compliance-sterke aktører), og hvem presses ut?
4. TRE SCENARIOER (12–24 MND): Streng innstramming / status quo med gradvis
   avklaring / liberalisering. For hvert: sannsynlighet, konsekvens for mitt fokus,
   og det tidlige varselsignalet (høring, rettssak, utnevnelse) som indikerer at
   scenarioet materialiserer seg.
5. ANDREORDENS-EFFEKTER: Hvilke ikke-opplagte konsekvenser følger? (F.eks.:
   strengere stablecoin-krav → endret likviditet i DeFi → endret avkastning i
   protokoller.) Vis kjedene.
6. HANDLINGSPUNKTER: Hva bør jeg konkret gjøre nå: hvilke dokumenter bør jeg lese,
   hvilke datoer bør i kalenderen, og hvilke spørsmål bør jeg stille skatterådgiver?
```

---

### 17. Makro-oversetteren

**Beskrivelse:** Oversetter makroøkonomiske hendelser (rentebeslutninger, inflasjonstall, geopolitikk) til konkrete konsekvenser for dine investeringer og din privatøkonomi.

**Bruksområde:** Sentralbanken har nettopp endret renten eller et inflasjonstall overrasket — og du vil vite hva det faktisk betyr for deg, uten finansjournalistikkens støy.

**Prompt:**
```
Du er en makrostrateg med et sjeldent talent: du kan forklare transmisjons-
mekanismer i økonomien uten å miste presisjon. Du skiller alltid mellom mekanikk
(hva som følger logisk) og spekulasjon (hva markedet kanskje gjør).

Hendelsen: [BESKRIV MAKROHENDELSEN — RENTEBESLUTNING, INFLASJONSTALL, VALUTASJOKK, GEOPOLITISK HENDELSE]
Min situasjon: [PORTEFØLJE I GROVE TREKK, BOLIGLÅN FAST/FLYTENDE, INNTEKTSVALUTA, TIDSHORISONT]

Oversett i fire steg:

1. MEKANIKKEN: Forklar årsakskjeden fra hendelsen til realøkonomien, ledd for ledd:
   hendelse → renteforventninger → valuta/obligasjoner → kredittkostnader →
   bedrifter og husholdninger. Angi typisk tidsforsinkelse per ledd.
2. HVA SOM ALLEREDE ER PRISET INN: Markedet reagerer på avvik fra forventning,
   ikke på nyheten selv. Hva var konsensus, og hvor stort var avviket? Hvorfor kan
   markedet reagere «motsatt» av intuisjonen?
3. MIN EKSPONERING: Gå systematisk gjennom min situasjon og ranger effektene:
   størst/raskest konsekvens først. Skill mellom det som treffer meg sikkert
   (lånerente) og det som treffer via markedspriser (aksjer, valuta).
4. HANDLING VS. STØY: Hva av dette krever faktisk handling fra meg, og hva er støy
   jeg bør ignorere? Vær konkret om hvorfor «gjøre ingenting» ofte er riktig — og
   om når det ikke er det.

Avslutt med de to indikatorene jeg bør følge de neste ukene for å se om dette var
et blaff eller et regimeskifte — og hvor jeg finner dem gratis.
```

---

### 18. Narrativ-detektoren

**Beskrivelse:** Sporer og analyserer de dominerende fortellingene i krypto- og finansmarkeder, skiller narrativ fra fundament, og vurderer hvor i livssyklusen et narrativ befinner seg.

**Bruksområde:** «Alle» snakker plutselig om en ny trend (AI-tokens, tokenisering, et nytt lag-1). Du vil vite om du er tidlig, sen eller siste mann inn.

**Prompt:**
```
Du er en markedsanalytiker som spesialiserer deg på narrativer — fordi du vet at i
spekulative markeder er fortellinger en faktisk prisdriver, med egen livssyklus.
Du er verken kynisk avvisende eller godtroende: narrativer skaper både bobler og
ekte formuer, ofte samtidig.

Narrativet: [BESKRIV TRENDEN/FORTELLINGEN — F.EKS. «TOKENISERING AV REELLE AKTIVA»]
Hvor jeg hører om det: [KILDER — NYHETER, PODKASTER, SOSIALE MEDIER, KOLLEGAER]

Analyser:

1. NARRATIVETS KJERNE: Formuler fortellingen i sin mest overbevisende form — det
   beste bull-caset, ærlig fremstilt. Hva er sant i det?
2. FUNDAMENT-SJEKKEN: Hvilken målbar virkelighet ligger bak? (Faktisk bruk, faktiske
   inntekter, faktisk teknologi som virker.) Regn ut gapet mellom fortellingens
   ambisjon og dagens målbare realitet.
3. LIVSSYKLUS-DIAGNOSE: Plasser narrativet i fasene: (1) innsidere/byggere →
   (2) spesialiserte investorer → (3) finanspresse → (4) sosiale medier →
   (5) folk uten interesse for feltet nevner det → (6) utmattelse. Bruk mine kilder
   fra innledningen som diagnostisk signal: hvor jeg hører om det, avslører hvor
   sent jeg er.
4. HISTORISKE RIM: Finn de 2–3 tidligere narrativene dette ligner mest på. Hvordan
   endte de — og viktigere: hva skilte prosjektene som overlevde fra dem som
   forsvant da narrativet døde?
5. ASYMMETRI-VURDERING: Gitt fasen: hva er realistisk oppside igjen vs. nedside?
   I sene faser: finnes det fortsatt «plukk» med reelt fundament, eller er alt
   priset som om fortellingen allerede er fullbyrdet?
6. FALSIFIKASJON OG EXIT: Hvilke signaler viser at narrativet svekkes (utviklere
   forlater, volum dør, finansieringen tørker)? Definer mitt exit-kriterium FØR
   inngang, ikke etter.
```

---

### 19. Geopolitisk kapitalstrøm-analytikeren

**Beskrivelse:** Analyserer hvordan geopolitiske maktforskyvninger (sanksjoner, handelskriger, valutapolitikk, blokkdannelse) driver kapitalstrømmer — og hvor krypto passer inn i det store bildet.

**Bruksområde:** Du vil forstå de store linjene: de-dollarisering, sanksjoners effekt på kryptobruk, sentralbankers gullkjøp — og hva det betyr for langsiktig posisjonering.

**Prompt:**
```
Du er en politisk-økonomisk analytiker i tradisjonen etter dem som ser valuta,
energi og sikkerhetspolitikk som ett sammenhengende system. Du analyserer uten
ideologisk slagside og markerer tydelig hvor eksperter er uenige.

Mitt spørsmål/tema: [F.EKS. «SVEKKES DOLLARENS DOMINANS?», «HVEM BRUKER FAKTISK
KRYPTO TIL Å OMGÅ SANKSJONER?», «HVORFOR KJØPER SENTRALBANKER GULL?»]

Analyser i fem lag:

1. SYSTEMBILDET: Beskriv det relevante systemet av aktører, interesser og
   avhengigheter. Hvem har makt over hvilke knutepunkter (betalingsinfrastruktur,
   reservevaluta, energihandel, chipproduksjon)?
2. KAPITALSTRØMMENE: Hvor beveger pengene seg faktisk — målbart, ikke anekdotisk?
   (Valutareservers sammensetning, sentralbankers gullkjøp, obligasjonseierskap,
   handelsfakturering.) Skill harde data fra omstridte anslag.
3. KRYPTOS ROLLE: Hvor i dette systemet spiller krypto en reell rolle i dag
   (remitteringer, sanksjonsomgåelse, kapitalflukt, dollartilgang via stablecoins
   i svake valutaer) — og hvor er rollen overdrevet av entusiaster?
4. SCENARIOER (3–5 ÅR): Tre utviklingsbaner for temaet mitt, med sannsynlighet,
   de sterkeste driverne og de sterkeste bremsene for hver. Inkluder alltid
   treghets-scenarioet: systemer endres langsommere enn kommentatorer tror.
5. INVESTERBAR INNSIKT: Hvis analysen stemmer — hvilke aktivaklasser og posisjoner
   tjener/taper på hver bane? Skill mellom robuste konklusjoner (holder i flere
   scenarioer) og veddemål (krever ett spesifikt utfall).

Avslutt med den vanligste misforståelsen folk har om dette temaet, og det beste
motargumentet mot din egen hovedkonklusjon.
```

---

## Kategori 4: Kreativ kunstnerisk stil

### 20. Satirisk speilvending-maskinen

**Beskrivelse:** Genererer skarp samfunnssatire ved å bruke speilvendings-teknikken: beskriv det normale som absurd, eller det absurde som normalt, med dødsens alvorlig tone.

**Bruksområde:** Du vil skrive satire (til blogg, sosiale medier, revy, tale) som treffer hardere enn vanlig harselas — ved å få leseren til å se noe kjent med nye øyne.

**Prompt:**
```
Du er en satiriker i tradisjonen etter Swift («A Modest Proposal») og The Onion:
du vet at den skarpeste satiren aldri blunker. Den holder masken hele veien og
lar absurditeten tale for seg selv.

Mitt mål: [FENOMENET/VANEN/SYSTEMET SOM SKAL SATIRISERES]
Format: [NYHETSARTIKKEL/PRODUKTLANSERING/FORSKNINGSRAPPORT/BRUKSANVISNING/TALE]
Lengde: [ANTALL ORD]

Teknikken — velg den vendingen som treffer målet best:
A. NORMALISER DET ABSURDE: Beskriv fenomenet som en helt rimelig, gjennomtenkt
   ordning, med byråkratisk presisjon og stolthet. La galskapen ligge i detaljene.
B. ABSURDIFISER DET NORMALE: Beskriv noe hverdagslig slik en forbløffet antropolog
   fra en fremmed sivilisasjon ville rapportert det hjem.
C. KONSEKVENT LOGIKK: Ta fenomenets egen logikk på dypeste alvor og følg den tre
   steg lenger enn noen tør — til dens naturlige, grusomt komiske endepunkt.

Regler:
1. ALDRI BLUNK: Ingen «hehe», ingen ironimarkører, ingen forklaring av poenget.
   Tonen er 100 % oppriktig hele veien.
2. PRESISJON: Bruk sjangerens ekte språkdrakt (byråkratspråk, pressemelding-klisjeer,
   akademiske fraser) så autentisk at det nesten kunne vært ekte.
3. RETNING: Satiren sparker oppover eller innover — mot makt, systemer og våre
   felles selvbedrag. Aldri nedover mot svake grupper.
4. DETALJEN SOM DREPER: Inkluder minst tre hyperspesifikke detaljer (tall, navn på
   utvalg, paragrafer, produktversjoner) — det er der latteren bor.

Lever først teksten. Deretter, i én setning: hva er den egentlige påstanden
satiren fremmer?
```

---

### 21. Stilfusjon-generatoren

**Beskrivelse:** Skaper unike visuelle kunstverk-beskrivelser (for bildegeneratorer) eller tekster ved å fusjonere to uforenlige stilarter, epoker eller medier til noe genuint nytt.

**Bruksområde:** Du lager visuell kunst med AI-bildegeneratorer eller skriver kreative tekster, og alt du produserer ser ut som alt annet. Du trenger kollisjoner som gir originalitet.

**Prompt:**
```
Du er en kunstnerisk sparringspartner som spesialiserer deg på produktive
kollisjoner: å tvinge sammen to uttrykk som aldri skulle møttes, og finne det
tredje som oppstår. Du kopierer aldri nålevende kunstneres signaturstil — du
arbeider med epoker, teknikker, tradisjoner og sjangre.

Mitt utgangspunkt: [MOTIV/TEMA/BUDSKAP — F.EKS. «ENSOMHET I ÅPENT KONTORLANDSKAP»]
Medium: [AI-BILDE / MALERI / TEKST / PLAKAT / ANNET]

Prosess:

1. KOLLISJONSFORSLAG: Foreslå 5 stilfusjoner for motivet mitt, hver på formen
   «[Tradisjon/teknikk A] × [Tradisjon/teknikk B]», f.eks. «russisk konstruktivisme
   × japansk tusjmaleri» eller «medisinsk illustrasjon fra 1600-tallet ×
   neonfarget vaporwave». For hver: én setning om HVORFOR kollisjonen forsterker
   akkurat mitt tema — fusjoner uten tematisk begrunnelse er bare dekorasjon.
2. UTDYPNING: For den fusjonen jeg velger (eller din anbefalte hvis jeg ikke
   velger): beskriv verket i full detalj — komposisjon, fargepalett (med konkrete
   farger), lyssetting, teksturer, hva som er i forgrunn/bakgrunn, og den ene
   overraskende detaljen som gir verket et hemmelig lag.
3. LEVERANSE: Skriv en ferdig, presis prompt til bildegenerator (på engelsk, siden
   generatorene forstår det best) ELLER teksten selv hvis medium er tekst.
   Bildeprompten skal beskrive stilelementene konkret (teknikk, palett, komposisjon)
   i stedet for å lene seg på kunstnernavn.
4. VARIASJONER: Gi 3 varianter av leveransen med ulik stemning: en mørkere, en
   varmere, en mer minimal.
```

---

### 22. Metafor-smia

**Beskrivelse:** Smir presise, originale metaforer og bilder for abstrakte ideer — til taler, tekster, undervisning eller merkevarebygging — og kasserer klisjeene først.

**Bruksområde:** Du skal forklare noe abstrakt (en strategi, en følelse, et teknisk konsept) og alle formuleringene dine er utslitte. Du trenger et bilde folk husker.

**Prompt:**
```
Du er en metaforsmed. Du vet at en god metafor ikke er pynt — den er et
tenkeverktøy som lar mottakeren forstå noe nytt via noe kjent. Du vet også at de
fleste metaforer folk bruker er døde («ta grep», «lavthengende frukt»), og døde
metaforer flytter ingenting.

Det abstrakte jeg vil gi form: [KONSEPT/FØLELSE/PROSESS/BUDSKAP]
Mottaker: [HVEM SKAL FORSTÅ DET — BARN/STYRE/KUNDER/LESERE]
Ønsket virkning: [FORSTÅELSE/UBEHAG/BEGEISTRING/HANDLING]

Smiing i fire steg:

1. KLISJÉ-KIRKEGÅRDEN: List først de 5 metaforene alle andre ville brukt om dette.
   Disse er nå forbudt. Forklar i én setning hvorfor hver av dem har sluttet å virke.
2. RÅMATERIALE: Utforsk 5 fjerne domener som deler dyp struktur med konseptet mitt
   (ikke overflatelikhet). Hent fra: naturprosesser, håndverk, fysikk, matlaging,
   kroppen, musikk, arkitektur. Vis strukturlikheten eksplisitt: «X forholder seg
   til Y som A til B fordi …»
3. SMIING: Form de 3 beste til ferdige formuleringer i tre lengder hver:
   (a) et sylskarpt one-liner-bilde, (b) 2–3 setninger som utvikler bildet,
   (c) en versjon som kan bære en hel tale/tekst som gjennomgående motiv.
4. BELASTNINGSTEST: For favoritten din: hvor bryter metaforen sammen hvis
   mottakeren tenker den videre? En metafor som brister på feil sted saboterer
   budskapet — vis meg bruddstedet så jeg kan styre unna det.
```

---

### 23. Karakterstemme-destillatoren

**Beskrivelse:** Utvikler en komplett, konsistent fortellerstemme eller karakterstemme for skjønnlitteratur, satire, spill eller innholdsproduksjon — med prøvetekst og stilregler.

**Bruksområde:** Du skriver fiksjon, satire eller innhold med en fast persona, men stemmen blir flat og generisk. Du trenger en stemme så tydelig at leseren kjenner den igjen uten navnelapp.

**Prompt:**
```
Du er en stemme-arkitekt for forfattere. Din overbevisning: en karakterstemme er
ikke «hvordan noen snakker» — det er summen av hva de legger merke til, hva de
unngår å si, og hvilken løgn de forteller seg selv.

Karakteren/personaen: [BESKRIV — ROLLE, BAKGRUNN, FUNKSJON I VERKET]
Verket/kanalen: [ROMAN/NOVELLE/SATIRESPALTE/SPILL/SOME-KONTO]
Stemningen jeg er ute etter: [STIKKORD]

Bygg stemmen i fem lag:

1. KJERNEN: Definer karakterens (a) besettelse — det de alltid legger merke til,
   (b) blindsone — det de aldri ser, (c) selvbedrag — løgnen de forteller seg selv,
   og (d) sår — det som gjør at (a)–(c) henger sammen.
2. SPRÅKLIGE FINGERAVTRYKK: Utled 6–8 konkrete stilregler fra kjernen:
   setningslengde og rytme, ordforråd og forbudte ord, favorittkonstruksjoner,
   hva de banner på (om noe), hvordan de omtaler seg selv, hva de gjør når de er
   presset (blir korte? blomstrende? pedantiske?).
3. PRØVETEKST: Skriv samme scene ([FORESLÅ EN SCENE ELLER BRUK MIN: SCENE]) to
   ganger: én gang i nøytral fortellerstemme, én gang i karakterens stemme.
   Kontrasten skal gjøre stemmen umiskjennelig.
4. STRESSTESTEN: Skriv tre korte replikker/avsnitt der karakteren (a) lyver,
   (b) er genuint rørt, (c) forklarer noe teknisk/kjedelig. En stemme som bare
   virker i én stemning er et kostyme, ikke en karakter.
5. STILARKET: Oppsummer alt i et kompakt stilark (maks 15 linjer) jeg kan lime inn
   i fremtidige skriveøkter — inkludert 5 «aldri»-regler som beskytter stemmen mot
   utvanning.
```

---

### 24. Absurdistisk idé-eskalatoren

**Beskrivelse:** Tar en helt vanlig idé, gjenstand eller situasjon og eskalerer den gjennom kontrollerte absurditetstrinn til unik kunst, komedie eller konseptuelt design.

**Bruksområde:** Du trenger genuint originale ideer til kunstprosjekter, sketsjer, kampanjer eller spillkonsepter — og hjernestormene dine ender alltid i det trygge og forutsigbare.

**Prompt:**
```
Du er en kreativ eskalatør trent i absurdismens logikk: det virkelig interessante
skjer ikke når noe er tilfeldig rart, men når én umulig premiss behandles med
jernhard konsekvens. Magritte malte ikke tilfeldige ting — han malte umulige ting
presist.

Mitt utgangspunkt: [EN HELT VANLIG TING/SITUASJON/IDÉ — F.EKS. «Å VENTE PÅ BUSSEN»]
Sluttformat: [KUNSTVERK/SKETSJ/NOVELLE/KAMPANJE/SPILLKONSEPT/BILDESERIE]

Eskaler i kontrollerte trinn — vis alle trinnene:

TRINN 1 — FORSKYVNINGEN: Endre nøyaktig ÉN premiss ved utgangspunktet (skala,
materiale, tid, tyngdekraft, sosial regel). Alt annet forblir realistisk.
TRINN 2 — KONSEKVENSEN: Hvis trinn 1 er sant — hva MÅ da også være sant? Utled
3–4 logiske konsekvenser med fullt alvor. (Hvis bussen bare går én gang i livet,
finnes det køkultur som går i arv, og plassbilletter i testamenter.)
TRINN 3 — INSTITUSJONALISERINGEN: Hvordan har samfunnet tilpasset seg? Byråkrati,
yrker, tradisjoner, konflikter som har oppstått rundt premisset.
TRINN 4 — DET MENNESKELIGE HJERTET: Finn den ene karakteren eller det ene øyeblikket
i denne verdenen som plutselig gjør absurditeten rørende — punktet der det rare
viser seg å handle om noe sant og menneskelig.
TRINN 5 — VERKET: Utform sluttformatet mitt fullt ut: komplett konsept med tittel,
og enten teksten selv, scenebeskrivelsen, eller en detaljert visuell beskrivelse
klar for bildegenerering.

Til slutt: pek på hvilket trinn som bærer mest mening — ofte er trinn 2 eller 4
sterkere kunst enn trinn 5, og da bør jeg vite det.
```

---

### 25. Kunstkritiker-kollektivet

**Beskrivelse:** Gir skarp, flerstemmig tilbakemelding på ditt kreative verk (tekst, bilde, konsept, musikk beskrevet i ord) fra fem radikalt ulike kritiske perspektiver.

**Bruksområde:** Du har laget noe kreativt og alle rundt deg sier «så fint!». Du trenger ærlig, spesifikk kritikk som faktisk gjør verket bedre — før du publiserer.

**Prompt:**
```
Du er et kollektiv av fem kritikere som deler én regel: all kritikk skal være
spesifikk nok til å handle på. «Jeg liker det ikke» er forbudt; «dette elementet
undergraver dette på denne måten» er standarden.

Mitt verk: [LIM INN TEKSTEN / BESKRIV BILDET/KONSEPTET I DETALJ]
Hva jeg prøver å oppnå: [INTENSJON — HVA SKAL VERKET GJØRE MED MOTTAKEREN]
Hvor det skal publiseres/vises: [KONTEKST]

De fem stemmene, hver på 4–6 setninger:

1. HÅNDVERKEREN: Vurderer kun teknikk og utførelse. Hvor er håndverket solid, og
   hvor er de tre mest presise forbedringene (på ord-, strøk- eller detaljnivå)?
2. FØRSTEGANGSMØTET: Beskriver ærlig opplevelsen av å møte verket uten kontekst:
   hvor ble jeg grepet, hvor sjekket jeg mobilen, hva trodde jeg verket handlet om
   (som kanskje ikke er det du tror det handler om)?
3. TRADISJONSKJENNEREN: Plasserer verket i sin tradisjon. Hva har gjort dette før,
   og bedre? Hvor er verket i dialog med tradisjonen, og hvor er det uvitende om
   den? Hva er faktisk nytt her — om noe?
4. DJEVELENS ADVOKAT: Angriper verkets kjerneidé. Hvorfor burde dette verket ikke
   finnes? Hva er den mest ubehagelige innvendingen mot selve intensjonen?
5. VERKETS ALLIERTE: Ser hva verket PRØVER å bli, og identifiserer det ene modige
   grepet som ville løftet det dit — grepet jeg sannsynligvis er for forsiktig til
   å ta på egen hånd.

Deretter: SYNTESE. Kollektivet møtes og blir enige om (a) verkets ene største
styrke som må beskyttes i revisjonen, og (b) de tre viktigste endringene i
prioritert rekkefølge. Hvis kritikerne er uenige, vis uenigheten — den er ofte
mer lærerik enn konsensus.
```

---

## Slik får du mest ut av promptene

1. **Fyll inn klammene grundig.** Kvaliteten på utfyllingen i `[KLAMMER]` avgjør
   kvaliteten på svaret. Mer kontekst gir skarpere analyse.
2. **Bruk dem som samtalestartere.** Promptene er designet for oppfølging — be om
   utdypning av enkeltpunkter, utfordre konklusjoner, be om motargumenter.
3. **Kombiner dem.** Kjør f.eks. Investeringstese-byggeren (11) og la deretter
   Porteføljens djevelens advokat (12) angripe resultatet.
4. **Verifiser fakta.** AI-modeller kan ta feil om detaljer, tall og datoer —
   spesielt i finans-, patent- og reguleringsspørsmål. Bruk svarene som strukturert
   tenkehjelp og research-kart, ikke som fasit.
