# SVALE — modulært bevaringssystem for hjemmekjøkkenet

**Konseptdesign · versjon 0.9 · juli 2026**

> *Svale* (adj.): kjølig, mildt. Også fuglen som varsler at maten holder seg.

---

## 0. Sammendrag

SVALE er et modulært system av forseglede oppbevaringspods med et felles «lokk-modul»-hode
og en liten base­stasjon. Hver pod skaper et kontrollert mikroklima tilpasset én matvareklasse
— atmosfære, fuktighet, etylen og temperatur — og måler matens faktiske metabolske aktivitet
i stedet for å lese en trykt dato.

Kjerneideen er ikke å bygge et lite kjøleskap. Det er å **utnytte fysikken som allerede er
gratis** (matens egen respirasjon, kjøleskapets kulde, romtemperatur, fordampning) og bruke
strøm kun på de få stedene der det gir stor effekt: en fotokatalytisk etylenfeller på 0,4 W,
en ventil som åpner én gang i timen, og — for den ene sonen norske kjøkken mangler helt —
en 12 °C-pod på 2–4 W.

Målbildet: **3–5× lengre holdbarhet for bladgrønt, bær og urter, 2–4× for bakervarer**, til
en systemkostnad på 1 990 kr og et energiforbruk på 26–44 kWh/år — mot en matsvinnkostnad
på 8 644 kr/år for en norsk firepersonsfamilie.

Dokumentet er en gjennomarbeidet konseptleveranse, ikke en validert produktspesifikasjon.
Alle holdbarhetstall er modellestimater kalibrert mot publisert litteratur, og
[valideringsplanen i kapittel 9](#9-valideringsplan--slik-beviser-vi-påstandene) beskriver
hvordan de må etterprøves før de brukes i markedsføring.

---

## 1. Problemet, presist formulert

### 1.1 Hvor svinnet faktisk oppstår

Globalt kastet verden **1,05 milliarder tonn mat i 2022 — 19 % av all mat tilgjengelig for
forbruker**. Husholdningene sto for **631 millioner tonn, altså 60 %** av dette
([UNEP Food Waste Index Report 2024](https://www.unep.org/resources/publication/food-waste-index-report-2024)).
Svinnet er altså ikke primært et logistikkproblem lenger. Det skjer på kjøkkenbenken.

I Norge kastet hver innbygger ca. **35 kg spiselig mat i 2023**, tilsvarende mat for
**8 644 kr i året for en familie på fire**
([Matvett / NORSUS kartleggingsrapport for forbrukerleddet](https://www.matvett.no/uploads/documents/OR.28.24-Kartleggingsrapport-for-forbrukerleddet.pdf)).
Fordelingen er avgjørende for designet:

| Kategori | Andel av husholdningssvinnet | Kan SVALE gjøre noe? |
|---|---|---|
| Brød og bakervarer | **20 %** | **Ja** — muggvekst og staling er begge angripelige |
| Ferske grønnsaker og salater | **15 %** | **Ja** — respirasjon, transpirasjon, etylen |
| Flytende meieriprodukter | **15 %** | **Nei, ikke fysisk.** Kun via programvare (datomerking, «spis først») |
| Frukt, middagsrester, kjøtt, øvrig | resten | Delvis |

Denne tabellen er hele produktstrategien. **35 % av svinnet ligger i to kategorier som er
fysisk løsbare med atmosfærekontroll.** Meieri er en tredjedel så stort igjen, men er
begrenset av kontaminering ved åpning og av konservativ datomerking — det er et
informasjonsproblem, ikke et bevaringsproblem, og skal derfor løses i appen og ikke med
maskinvare. Å være ærlig om denne grensen er en designbeslutning, ikke en unnskyldning.

### 1.2 Rabattmarkedet: et etterspørselsproblem forkledd som et bevaringsproblem

Oppgaven peker på markedet for varer nær utløpsdato. Her ligger den skarpeste innsikten:

> Butikkjedene har allerede rabatthyllene. Flaskehalsen er ikke tilbudet — det er at
> forbrukeren regner ut at 40 % rabatt på noe som ryker om ett døgn er en dårlig handel.

En vare med tre dagers gjenværende liv som forbrukeren realistisk rekker å spise på én dag,
har en *effektiv* rabatt nær null. SVALE endrer regnestykket ved å gjøre gjenværende liv
lengre **og forutsigbart**. Det gjør produktet interessant for dagligvarekjedene på en måte
ren miljøappell aldri blir: det **øker gjennomsalget i rabatthyllen**. Se kapittel 10.

### 1.3 Hvorfor kjøleskapet ikke er svaret

Det vanlige kjøleskapet er et kompromiss som er feil for nesten alt det inneholder:

- **For kaldt for mye.** Tomat, agurk, avokado, sitrus, basilikum, potet og banan får
  kuldeskade under ca. 10–13 °C — membranskade, melethet, mørkfarging, tap av aroma.
- **Katastrofalt for brød.** Staling er retrogradering av amylopektin, og den prosessen går
  *raskest* rundt 0–7 °C. Brød i kjøleskap blir tørt flere ganger fortere enn brød på benken.
  Kjøleskapet stopper mugg og fremskynder staling — feil bytte for de fleste brød.
- **For tørt.** 30–50 % RF trekker vann ut av bladgrønt og urter. Salat mister spenst ved
  3–5 % massetap.
- **Én felles luft.** Etylen fra epler, bananer og tomat sirkulerer fritt og modner alt annet.

Det finnes ingen 12 °C-sone i et norsk kjøkken. Det er et hull SVALE fyller for under 4 watt.

---

## 2. Konseptet

### 2.1 Systemarkitektur

```mermaid
graph TB
    subgraph Benk["Benkeplate — romtemperatur / 12 °C-sone"]
        K["<b>SVALE Kjerne</b><br/>hub, e-papir, hjul<br/>ladedokk"]
        B["<b>Bakst-pod</b><br/>forseglet, RF-bufret<br/>etanol-emitter"]
        S["<b>Sval-pod</b><br/>12–14 °C, VIP-isolert<br/>Peltier 2–4 W"]
    end
    subgraph Kjol["Kjøleskap — 4 °C"]
        R["<b>Skinne</b><br/>strømførende hyllematte"]
        G1["<b>Grønt-pod</b><br/>EMAP-membran<br/>PCO-etylenfelle"]
        G2["<b>Bær-pod</b><br/>høy RF, antikondens"]
        P["<b>Protein-pod</b><br/>mildt vakuum<br/>temperatur­sperre"]
    end
    K -. BLE .-> G1 & G2 & P & B & S
    R --- G1 & G2 & P
    K -->|Wi-Fi| APP["SVALE-app<br/>«spis først»-kø"]
    style K fill:#2d6a4f,color:#fff
    style APP fill:#40916c,color:#fff
```

Tre fysiske deler:

1. **Kjerne** — navet. E-papirskjerm, ett dreiehjul, Wi-Fi/BLE, ladedokk for én pod.
   Står på benken eller magnetisk på kjøleskapssiden. Ca. 0,3 W.
2. **Pods** — glasskropp + avtakbar **lokk-modul** som inneholder all elektronikk. Fem
   varianter deler samme lokkgrensesnitt og samme fotavtrykk.
3. **Skinne** — en 5 mm strømførende silikonmatte som legges på en kjøleskapshylle. Pods
   dokker med fjærpinner. Strøm inn via en 0,3 mm flat FFC-kabel som passerer under
   dørpakningen uten å bryte tetningen.

### 2.2 Det bærende designprinsippet: gjør ingenting som maten kan gjøre selv

Frukt og grønt puster. I en tett beholder forbruker respirasjonen O₂ og produserer CO₂ helt
av seg selv. Med en membran med riktig gassgjennomgang stabiliserer atmosfæren seg på
5 % O₂ / 8–12 % CO₂ i løpet av 6–20 timer — **uten pumpe, uten gassflaske, uten strøm.**
Dette er equilibrium modified atmosphere packaging (EMAP), veletablert industrielt, og det
er hele grunnen til at Grønt-poden bruker 12 milliwatt i stedet for 12 watt.

Prinsippet gjentar seg gjennom hele designet:

| I stedet for | Bruker SVALE |
|---|---|
| Kompressor eller Peltier i hver pod | Kjøleskapets kulde, poden korrigerer bare atmosfæren |
| Gassflaske med nitrogen | Matens egen respirasjon (EMAP) |
| Vifte som går kontinuerlig | Diffusjon; vifte 2 min hver 2. time |
| Forbrukbart etylenfilter | Fotokatalyse som regenererer seg selv i UV-lyset |
| Aktiv avfukting | Hydrogel-buffer som tar opp ved høy RF og avgir ved lav |

### 2.3 Hva brukeren faktisk gjør

Legg maten i. Lukk lokket. Vri lokkringen til riktig ikon. Ferdig.

Ringen er en mekanisk ring med følbare hakk og fem ikoner: **blad / bær / brød / protein /
rest**. Å vri den er samtidig valg av program, tetting av pakningen og start av syklusen.
Det er én bevegelse, den er fysisk, den fungerer uten telefon, og den er umulig å glemme
fordi den er den samme bevegelsen som å lukke boksen.

Appen er valgfri. Den er der for «spis først»-køen, varsler og statistikk — ikke for å få
poden til å virke.

---

## 3. Teknologiske prinsipper og vitenskapelig begrunnelse

De fire nedbrytningsveiene som dominerer husholdningssvinn, og hva som faktisk bremser dem.

### 3.1 Respirasjon — modifisert atmosfære (MA)

Etter høsting fortsetter planteceller å puste. Respirasjonsraten er den **direkte
determinanten for holdbarhet**: kortlivede produkter som spinat og brokkoli puster 10–20×
raskere enn langlivede som løk og potet. Bremser du respirasjonen, bremser du alt annet
— stivelsesnedbrytning, klorofylltap, mykning, vitamin C-tap.

Respirasjonsraten som funksjon av gassammensetning følger en Michaelis–Menten-form med
kompetitiv CO₂-hemming (Peppelenbos & van 't Leven, 1996):

$$RR = \frac{RR_{max} \cdot p_{O_2}}{K_m\left(1 + \frac{p_{CO_2}}{K_i}\right) + p_{O_2}}$$

Med typiske verdier $K_m \approx 2$ kPa og $K_i \approx 10$ kPa for bladgrønt:

| Atmosfære | Relativ respirasjonsrate |
|---|---|
| Luft (20,9 % O₂, 0,04 % CO₂) | 1,00 |
| 5 % O₂, 10 % CO₂ | **0,61** |
| 3 % O₂, 15 % CO₂ | **0,44** |

Altså 40–55 % reduksjon i metabolsk hastighet — betydelig, men ikke magi. Dette er grunnen
til at MA alene gir ca. 1,8–2,3× holdbarhet, og at MA **kombinert** med etylenfjerning,
stabil temperatur og riktig fuktighet er det som gir 3–5×. Effektene multipliseres.

**Den harde grensen: aldri under 2 % O₂.** Under det punktet går vevet over til anaerob
gjæring — acetaldehyd og etanol bygger seg opp, produktet får off-flavour og mykner raskt.
Dette er også en mattrygghetsgrense, se 3.5.

**Hvordan poden treffer riktig atmosfære uten sensorstyrt gassinnsprøytning:** en
membrankassett i lokket med definert O₂-gjennomgang (OTR). Membranen er en mikroperforert
OPP-film eller en PDMS-silikonflekk; arealet velges slik at innstrømmen av O₂ balanserer
forbruket ved måltemperatur. Poden justerer i tillegg finmasket med en **bistabil
låseventil** (holder posisjon uten strøm, bruker ~0,2 J per skifte) styrt av
NDIR-CO₂-målingen. Dette er den eneste aktive atmosfærereguleringen, og den koster
mikrowatt i snitt.

### 3.2 Etylen — fotokatalytisk oksidasjon (PCO)

Etylen (C₂H₄) er plantens modningshormon og virker allerede ved **0,1–1 ppb**. Et enkelt
eple i et lukket kjøleskap holder etylennivået høyt nok til å gulne brokkoli, spire poteter,
gjøre agurk bløt og bittergjøre gulrot. Etylenkontroll er den mest undervurderte
enkeltfaktoren i hjemmelagring.

Tre metoder ble vurdert:

| Metode | Virkning | Vurdering |
|---|---|---|
| **KMnO₄ på alumina** | Oksiderer C₂H₄, skifter farge lilla→brun | Effektivt og billig, men **forbruksvare** og et sterkt oksidasjonsmiddel i et kjøkken. Avvist som standard. |
| **Fotokatalyse (TiO₂ + UV-A)** | UV-A eksiterer TiO₂ → •OH-radikaler → C₂H₄ → CO₂ + H₂O | **Valgt.** Regenererer seg selv, ingen forbruksvare, 365 nm LED på 0,4 W. |
| **1-MCP** | Blokkerer etylenreseptoren | Svært effektivt, men regulert som plantevernmiddel og i praksis kun for kommersiell bruk. Avvist. |

**PCO-cellen** i lokket: en TiO₂-belagt retikulert skumkjerne (~15 cm² frontareal), en
365 nm UV-A LED, og en 15 mm aksialvifte. Kjøres 2 minutter hver 2. time — nok fordi det
totale etylenbudsjettet i en 4 L pod er mikrogram, og dødtiden mellom syklusene er kort
sammenlignet med modningens tidskonstant. Gjennomsnittseffekt: **9 mW**.

To ærlige forbehold, begge håndtert i designet:
- **Fuktighet konkurrerer om katalysatorsetene.** Ved 95 % RF faller PCO-effektiviteten
  betydelig. Kompenseres med lengre syklustid i høy-RF-programmene (blad, bær) og et
  hydrofobt SiO₂-sjikt på katalysatoren.
- **Delvis oksidasjon kan gi mellomprodukter** — acetaldehyd, formaldehyd. Derfor sitter
  det et lite aktivt kull-etterfilter nedstrøms i luftløpet, og biproduktmåling er et
  eksplisitt punkt i valideringsplanen.

### 3.3 Mikrobiell vekst — og hvorfor ozon **ikke** slippes ut i kjøkkenet

Oppgaven foreslår ozonbehandling. Det er en teknologi som virker, og det er nettopp derfor
den fortjener en presis vurdering framfor entusiasme.

**Ozon som antimikrobielt middel:** O₃ er en kraftig oksidant som bryter ned cellemembraner
hos bakterier, gjærsopp og muggsporer. Ved 1–2 ppm i 10 minutter ved høy RF reduseres
overflatekimtallet typisk med 1–2 log₁₀. Det gir en forlenget *lagfase* før synlig vekst —
verdifullt for bær og bladgrønt der begynnende mugg ofte er det som avgjør holdbarheten.

**Hvorfor det likevel ikke skal ut i rommet:**

1. **Helse.** Ozon er en luftveisirritant. Arbeidsmiljøgrenser ligger rundt 0,1 ppm som
   8-timers snitt, og i California er innendørs luftrensere som avgir over 0,05 ppm forbudt.
   Konsentrasjonene som virker på mat ligger over det som er trygt å puste inn.
2. **Skade på maten.** Ozon gir rustflekker på salat, groper på bær og oksiderer fett og
   aromastoffer. Overdosering ødelegger produktet det skal redde.
3. **Skade på produktet.** O₃ bryter ned elastomerer. En silikonpakning i kontinuerlig
   ozonatmosfære sprekker.

**Designbeslutningen:** ozon tilbys som en *tilvalgsmodul* som kun kan brukes **innelukket,
med tvungen destruksjon og mekanisk sperre**:

```
Sanitetssyklus (Bær-pod / Grønt-pod, tilvalg):
  1. Lokket låses av en solenoidsperre. Poden er nå et lukket system.
  2. Korona-cellen produserer 1–2 ppm O₃ i podens hodevolum. 10 min ved >90 % RF.
  3. Cellen stopper. MnO₂-katalysatoren i luftløpet destruerer O₃ → O₂. 5 min.
  4. En elektrokjemisk O₃-sensor må måle < 0,05 ppm i tre påfølgende avlesninger.
  5. Først da frigjør sperren lokket. Feiler sensoren, forblir lokket låst
     og ringen lyser rødt til syklusen er fullført eller poden kobles fra.
```

Sperren er ikke en programvarekontroll som kan omgås — den er en fysisk låsepinne som
holdes av strømmen fra sensorkretsen.

**Standardvalget er likevel ikke ozon, men UV-C.** En 275 nm UV-C LED som pulser inne i en
lystett pod gir overflatereduksjon uten kjemi, uten rest og uten forbruksvare. Begrensningen
er at UV-C krever fri sikt — den virker på det den ser, ikke inni en salathode. Det er en
ærlig begrensning, og for de fleste husholdninger et bedre bytte enn ozon.

**For bakervarer** er mekanismen en annen: mugg (*Penicillium*, *Aspergillus*, *Rhizopus*)
er aerob og hemmes kraftig av CO₂ over ~20 % eller av etanoldamp. Se 3.6.

### 3.4 Transpirasjon og kondens — fuktighet er per matvare, ikke per skap

Vanntap er den vanligste årsaken til at grønnsaker *ser* ferdige ut lenge før de er det.
Salat er visuelt uakseptabel ved 3–5 % massetap. Drivkraften er vanndampunderskuddet (VPD)
mellom produktet og lufta.

Men optimal RF spriker voldsomt:

| Produkt | Optimal RF | Begrunnelse |
|---|---|---|
| Bladgrønt, urter, brokkoli | 95–98 % | Stort overflate/volum-forhold, taper vann raskt |
| Rotgrønnsaker, kål | 90–95 % | Moderat transpirasjon |
| Bær | 90–95 % **uten kondens** | Trenger fuktighet, men fritt vann på skallet = mugg på timer |
| Løk, hvitløk, gresskar | 65–70 % | Høy RF gir råte og spiring |
| Brød | 75–85 % | Under: tørker ut. Over: mykner skorpen og gir mugg |

Løsningen er passiv og materialbasert, ikke aktiv:

- Et **hydrogel-/cellulosebufferelement** i lokket demper svingninger — tar opp vanndamp når
  RF stiger over settpunktet og avgir når den faller. Ingen strøm, ingen forbruksvare,
  vaskes i oppvaskmaskin.
- Grovreguleringen skjer med **den samme bistabile ventilen** som styrer atmosfæren, mot en
  SHT4x-måling.
- **Antikondens i Bær-poden**: en 0,2 W varmetråd i lokkets innerflate holder taket 0,5 °C
  over produkttemperaturen, slik at duggpunktet ligger på et sted uten mat. Kondensdråper
  som faller ned på bær er den enkeltårsaken som ødelegger flest bringebær i norske
  kjøleskap.

### 3.5 Temperatur — og hvor det faktisk lønner seg å bruke strøm

Nedbrytningshastighet følger tilnærmet Arrhenius/Q₁₀-kinetikk. For fersk mat ligger Q₁₀
typisk mellom 2 og 3: **hver 10 °C reduksjon halverer til tredeler nedbrytningsraten.**

SVALE bygger derfor ikke kjøling der kulde allerede finnes, men fyller hullet i midten:

| Sone | Hvor | Hva | Strøm |
|---|---|---|---|
| 0–4 °C | Kjøleskapet | Grønt-, Bær-, Protein-pods bruker eksisterende kulde | **0 W** kjøling |
| **12–14 °C** | **Sval-poden på benken** | **Tomat, agurk, avokado, sitrus, basilikum, banan, potet, løk** | **2–4 W** |
| 18–22 °C | Bakst-poden på benken | Brød — staling går *saktest* her | **0 W** |

**Energibudsjett for Sval-poden**, 6 L, vakuumisolerte paneler:
med U ≈ 0,3 W/m²K og A ≈ 0,2 m² gir ΔT = 10 K et varmeinnsiv på ~0,6 W. Et Peltier-element
i dette lille ΔT-området har COP rundt 0,5, altså ~1,2 W elektrisk, pluss ~0,3 W vifte.
**Snitt ~2 W, konservativt 4 W med lokkåpninger og termisk masse.** Det er 17–35 kWh/år,
eller 25–50 kr i året. Med billigere PU-skum i stedet for VIP dobles tallet og det er
fortsatt under 8 W.

Podene har dessuten **termisk masse i veggen** (en faseskiftende parafinkapsel, smeltepunkt
tilpasset sonen). Den demper temperatursvingningene fra kjøleskapsdøren, som i praksis er
den største kilden til akkumulert kvalitetstap i et travelt kjøkken.

### 3.6 Bakervarer — der to prosesser trekker i hver sin retning

Brød er 20 % av svinnet og det mest lærerike designproblemet i hele systemet, fordi de to
nedbrytningsveiene har **motsatt** temperaturavhengighet:

- **Mugg** vokser raskere i varme. Kjøling hjelper.
- **Staling** (retrogradering av amylopektin, Avrami-kinetikk) går **raskest ved 0–7 °C** og
  saktere både over og under. Kjøling skader.

Kjøleskapet velger feil side av dette byttet. Riktig strategi er å **holde temperaturen oppe
og angripe muggen kjemisk i stedet**:

**Bakst-poden: forseglet, 18–22 °C, RF-bufret til 80 %, med muggkontroll.**

| Muggkontroll | Effekt | Vurdering |
|---|---|---|
| **Etanoldamp-emitter** (vekst hemmes ved ~1 % w/w etanol i hodevolumet) | 2–4× muggfri tid | **Standard.** Bredt brukt industrielt i Japan. Etanolen fordamper ved risting. Krever avklaring mot EU-regelverk og skal kunne slås av. |
| **CO₂-kartusj** (>20 % CO₂ hemmer aerob mugg) | 3–5× muggfri tid | **Tilvalg.** ~8 g CO₂ ved førstegangsfylling, ~1 g per etterfylling. En 425 g refillbar sylinder holder ~2 måneder. Driftskostnad 2–3 kr/dag — marginalt lønnsomt, derfor tilvalg og ikke standard. |
| Vakuum | Liten effekt, skorpen mykner | Avvist |

**Men her stopper maskinvaren opp — og det er et funn, ikke en fotnote.** Kjør
`node docs/svale/model/demo.js`, avsnitt 2:

```
Betingelse                          Muggfritt   Staling  Brukbart  Begrenses av
Brødboks, 21 °C                         3.7 d     6.3 d     3.5 d  uttørking
Kjøleskap, 4 °C                        16.6 d     3.0 d     3.0 d  staling
SVALE Bakst, 21 °C, forseglet           4.3 d     6.3 d     4.3 d  mugg
SVALE Bakst + etanol-emitter           12.4 d     6.3 d     6.3 d  staling
SVALE Bakst + 40 % CO2                 13.4 d     6.3 d     6.3 d  staling
```

Legg merke til hvordan den begrensende faktoren **bytter plass**. Uten muggkontroll ryker
brødet av mugg på dag 4. Med muggkontroll flyttes muggrensen til dag 12–13 — og da er det
stalingen på dag 6 som avgjør. **Å legge til mer CO₂ etter dette punktet kjøper null
ekstra spiselige dager.** Det er nyttig å vite før man bygger inn en gassflaske.

Konklusjonen er at brødproblemet ikke kan løses ferdig i maskinvare, og at den siste halve
uken må komme fra **programvare**: poden veier brødet med lastcellen, ser forbruksraten, og
sier på dag 1 «dere spiser ca. 110 g om dagen — skjær opp og frys de 340 grammene dere ikke
rekker». Frysing er det eneste som virkelig stopper begge prosessene samtidig. Varselet er
altså ikke en ekstrafunksjon oppå bevaringsteknologien; det er det fysikken krever for å
komme forbi dag 6.

### 3.7 Måling: maten forteller sin egen alder

Alt over gjør nedbrytningen langsommere. Sensorpakken gjør den **synlig** — og dette er
funksjonen som endrer brukeratferd mest.

| Sensor | Måler | Hva den brukes til |
|---|---|---|
| **NDIR CO₂** (SCD41-klasse) | CO₂-akkumulering i hodevolumet | **Respirasjonsraten direkte.** dCO₂/dt over kjent volum og masse = mL CO₂/kg·t = metabolsk hastighet = nedbrytningshastighet. Dette er den ene målingen som gjør systemet ærlig. |
| **MOX-gassensor** (BME688-klasse) | VOC-indeks | Forråtnelsesmarkører: etanol og etylacetat (gjæring), dimetylsulfid (kål), ammoniakk og aminer (protein). Utløser «sjekk denne»-varsel. |
| **SHT4x** | T og RF | Regulering + Q₁₀-integrasjon |
| **Lastcelle** | Masse (±1 g) | Massetap (transpirasjon) + forbruksrate + registrerer at noe er tatt ut |
| **Elektrokjemisk O₃** | Ozon | Kun i sanitetsmodulen, som sikkerhetssperre |

Etylen måles **ikke** direkte — pålitelige ppb-etylensensorer koster mer enn hele produktet.
Systemet estimerer i stedet etyleneksponering fra matvareklassene som står i samme
kjøleskap, og fra PCO-cellens driftstid. Det er en tilnærming, og den er dokumentert som en
tilnærming.

**Gjenværende holdbarhet** beregnes som en integrert kvalitetstapsmodell:

$$\text{Forbrukt liv} = \int_0^t \frac{1}{L_{ref}} \cdot Q_{10}^{\frac{T(\tau)-T_{ref}}{10}} \cdot f_{atm} \cdot f_{C_2H_4} \cdot f_{RF}\; d\tau$$

Dette er en klassisk tid–temperatur-integrator utvidet med atmosfære- og etylenfaktorer.
Se [`model/`](model/) for en kjørbar referanseimplementasjon:

```bash
node docs/svale/model/demo.js
```

---

## 4. Fysisk form og grensesnitt

### 4.1 Formspråk

Glass og børstet aluminium. Ingen skjerm på selve poden utover et lite e-papirfelt.
Innholdet skal være det synlige — hvis du ikke ser maten, glemmer du den, og glemsel er den
egentlige årsaken til svinn.

### 4.2 Podens oppbygning

```
                    ╔═══════════════════════╗
                    ║   PROGRAMRING          ║  ← mekanisk, med hakk
   e-papir-etikett →║  🌿  🍓  🍞  🥩  ♻️     ║     og distinkte ikonformer
   «Spinat          ║                        ║     (ikke bare farge)
    6 dager igjen»  ╚═══════╤═══════════════╝
                            │
   ┌────────────────────────┴────────────────────────┐
   │  LOKK-MODUL  (all elektronikk sitter her)       │  h = 22 mm
   │  ┌──────────┐ ┌──────────┐ ┌─────────────────┐ │
   │  │ PCO-celle│ │ Membran- │ │ Sensorbrett     │ │
   │  │ TiO₂+UVA │ │ kassett  │ │ CO₂·VOC·T·RF    │ │
   │  └──────────┘ └──────────┘ └─────────────────┘ │
   │  ┌──────────┐ ┌──────────┐ ┌─────────────────┐ │
   │  │ Bistabil │ │ RF-buffer│ │ LiFePO₄ 1000mAh │ │
   │  │ ventil   │ │ hydrogel │ │ (skiftbar)      │ │
   │  └──────────┘ └──────────┘ └─────────────────┘ │
   ├─────────────────────────────────────────────────┤
   │ ◄──── HALO-RING, indirekte lys nedover ────►    │
   ╞═════════════════════════════════════════════════╡
   │           silikonpakning (avtakbar)             │
   │                                                 │
   │            BOROSILIKATGLASS                     │  h = 90 / 140 / 200 mm
   │            2,2 / 3,8 / 5,6 L                    │  → oppvaskmaskin
   │                                                 │
   │        [ perforert hylle, hever maten           │
   │          over eventuelt kondensvann ]           │
   └──────┬──────────────────────────────────┬───────┘
       ○ ○│  kontaktpinner mot Skinnen       │○ ○
   ════════╧══════════════════════════════════╧═══════
        SKINNE — strømførende hyllematte, 5 mm
```

**Fotavtrykk 200 × 140 mm** for alle varianter — tre pods får plass ved siden av hverandre
på en standard 60 cm kjøleskapshylle, og de stables.

### 4.3 Halo-ringen: statusinformasjon uten skjerm

En lysring under lokkkanten kaster indirekte lys ned langs glasset. Fire tilstander:

| Farge | Betydning | Puls |
|---|---|---|
| Hvit, svakt pustende | Programmet kjører | 0,2 Hz |
| Grønn | Fersk, god margin | Av etter 30 s |
| Gul | Spis snart — under 30 % gjenværende liv | Av etter 30 s |
| Rød | Spis i dag, eller sjekk. VOC-avvik eller temperaturbrudd | Blink 0,5 Hz |

Ringen er **mørk i normaltilstand** og lyser opp når noen nærmer seg (PIR i Kjernen) eller
når kjøleskapsdøren åpnes. Et kjøkken skal ikke gløde om natten.

### 4.4 Kjernen

180 × 110 × 40 mm kile i børstet resirkulert aluminium. 2,9" e-papir. Ett anodisert dreiehjul
med trykk. Skjermen viser «spis først»-køen — aldri mer enn tre linjer:

```
┌────────────────────────────────┐
│  SPIS FØRST                    │
│                                │
│  ●  Bringebær      i dag       │
│  ●  Kyllingfilet   i morgen    │
│  ●  Spinat         3 dager     │
│                                │
│  5 pods · alt vel         ⌂    │
└────────────────────────────────┘
```

E-papir fordi det bruker null strøm mellom oppdateringer, er lesbart på skrå fra
kjøkkenbordet, og ikke ser ut som enda en telefon.

### 4.5 Appen — support, ikke hovedgrensesnitt

Tre skjermbilder, ikke tretti:

1. **Kjøkkenet** — alle pods, gjenværende dager, sortert etter hastverk.
2. **Redde** — skann rabattklistremerket. Poden foreslår program og forteller ny anslått
   dato *før* du kjøper. Dette er skjermbildet som gjør rabatthyllen attraktiv.
3. **Bruk opp** — oppskriftsforslag som starter fra det som haster, ikke fra hva du har lyst
   på.

Varsler er sjeldne og handlingsrettede. «Bringebærene bør spises i dag» klokka 16, ikke
klokka 23. Systemet varsler maks én gang per dag. Et system som maser blir slått av, og et
system som er slått av redder ingen mat.

### 4.6 Universell utforming

- Programvalg er **form + posisjon + hakk**, ikke farge — fungerer ved fargeblindhet.
- Halo-ringens tilstander skiller seg også på **pulsmønster**, ikke bare farge.
- E-papir med høy kontrast, minimum 18 pt.
- Lokket åpnes med håndflatetrykk, ikke pinsettgrep — brukbart med redusert håndfunksjon
  og med våte hender.
- Full talebasert status via appen.

### 4.7 Materialvalg og bærekraft

En bevaringsboks som selv har et stort fotavtrykk er et selvmotsigende produkt. Regnestykket
må gå opp.

| Del | Materiale | Begrunnelse |
|---|---|---|
| Podkropp | Borosilikatglass | Inert, ingen migrasjon til mat, tåler oppvaskmaskin, uendelig resirkulerbart, viser innholdet |
| Lokkhus | PP-homopolymer, 30 % resirkulert | Ett polymer, ingen fyllstoff, glassklar resirkuleringsvei. Ingen ABS/PC-blanding |
| Pakning | Platinaherdet silikon, LFGB | Matgodkjent, ozonbestandig, avtakbar for rengjøring |
| Isolasjon (Sval) | VIP med fumed silica, **alternativ: ekspandert kork** | VIP gir best W/K; kork er biobasert og fullt komposterbart mot ~2,5× veggtykkelse. Begge tilbys |
| Batteri | LiFePO₄, skiftbar | Ingen termisk løping, 2 000 sykluser, byttes med skrutrekker |
| Kretskort | Ett 4-lags kort, 6 Torx-skruer, **ingen lim** | Demonterbart på under to minutter |

Forpliktelser i produktdefinisjonen: **ti års reservedeler**, publiserte koblingsskjemaer,
og frigivelse av fastvaren som åpen kildekode ved end-of-life slik at podene ikke blir
elektronisk avfall den dagen skytjenesten legges ned.

**Klimaregnskap, konservativt anslag:** innkapslet CO₂e for Kjerne + 4 pods ≈ 40–60 kg,
amortisert over 10 år ≈ 5 kg/år. Drift 26–44 kWh/år ≈ 0,5 kg CO₂e/år på norsk strømmiks,
~9 kg på EU-miks. Unngått matsvinn på 25 kg/år ≈ 55–65 kg CO₂e. **Netto klimagevinst
4–8× selv med de pessimistiske forutsetningene, og karbontilbakebetaling på 4–8 måneder.**

### 4.8 Verdig degradering

Hvis batteriet er tomt, skyen er nede eller selskapet ikke finnes lenger, sitter du igjen med
en **meget god lufttett glassbeholder med silikonpakning**. Membranen og RF-bufferen er
passive og virker uansett. Ingen funksjon som brukeren er avhengig av krever internett.

---

## 5. Bruksscenarioer og forventede resultater

### 5.1 Forventet holdbarhet

Tallene under er **modellutdata**, ikke måledata. Kolonnen «Påstand» er bevisst satt lavere
enn modellen: den kinetiske modellen fanger ikke sviktmodusene som overtar ved lange
lagringstider (strukturell kollaps, mikrobiell vekst etter lagfasen, akkumulerte
gjæringsprodukter), og den overestimerer derfor MA-effekten i den lange enden. **Det er
påstandskolonnen som eventuelt går i markedsføring — og bare etter kapittel 9.**

Kjør `node docs/svale/model/demo.js` for å reprodusere modellkolonnene.

| Matvare | Referanse | Modell: vanlig | Modell: SVALE | Faktor | **Påstand** | Dominerende mekanisme |
|---|---|---|---|---|---|---|
| Bladspinat | Vanlig kjøleskap | 3,9 d | 15,8 d | 4,1× | **11–14 d** | MA + høy RF + etylenfjerning |
| Ruccola | Vanlig kjøleskap | 3,2 d | 12,9 d | 4,0× | **9–12 d** | Som over |
| Brokkoli | Vanlig kjøleskap | 6,1 d | 22,5 d | 3,7× | **14–18 d** | Etylenfjerning dominerer |
| Bringebær | Tett plastboks | 2,4 d | 8,0 d | 3,3× | **6–8 d** | Antikondens + MA + UV-C |
| Jordbær | Tett plastboks | 3,1 d | 9,6 d | 3,1× | **7–9 d** | Som over |
| Basilikum | Vanlig kjøleskap | 3,2 d | 17,3 d | 5,4× | **10–14 d** | **Ikke kjøle den.** 13 °C-sonen |
| Tomat | Vanlig kjøleskap | 3,5 d | 14,2 d | 4,1× | **8–12 d** | 13 °C + kontrollert modning |
| Avokado, moden | Åpent på benken | 1,3 d | 11,9 d | 9,2× | **5–7 d** | 13 °C + lav O₂ |
| Rå kylling | Vanlig kjøleskap | 1,4 d | **4,0 d (sperre)** | 2,9× | **3 d** | Mildt vakuum, hard tidssperre (8.2) |
| Middagsrester | Vanlig kjøleskap | 1,9 d | 5,0 d | 2,6× | **4–5 d** | Vakuum + stabil temperatur |
| Brød | Brødboks | 3,5 d | 6,3 d spiselig | 1,8× | **6 d spiselig / 12 d muggfritt** | Se 3.6 — to ulike tall |
| Oppskåret eple, avokado | Åpent | timer | — | — | **2–3 d** | Lav O₂ hemmer polyfenoloksidase |
| **Melk, yoghurt** | — | — | — | **1,0×** | **ingen fysisk effekt** | Kun «spis først»-kø |

Avokadoraden viser hvorfor modeller trenger å leses med hodet på: 9,2× er sant for en
*spiseklar* avokado som ellers ville ligget åpent på en 21-graders benk, og er en helt
misvisende overskrift å bruke i markedsføring.

**Modellen fant også noe vi ikke hadde regnet med, se 3.6:** når muggen først er under
kontroll, er det stalingen — ikke muggen — som avgjør når brødet er ferdig. 12 muggfrie
dager gir ikke 12 spiselige dager.

### 5.2 Scenario: rabatthyllen på torsdag

Kari kjøper spinat med «best før i morgen» til 40 % avslag. Hun skanner klistremerket i
appen **i butikken**. Appen svarer før hun legger den i kurven:

> **Spinat, 250 g — best før i morgen**
> I Grønt-pod, blad-program: **anslått 8 dager**, altså til fredag neste uke.
> Effektiv pris etter forventet svinn: 14 kr/kg mot 31 kr/kg for fullpris.

Hjemme: pod, lokk, vri til 🌿. Poden kjører 10 min UV-C-syklus, forsegler, og lar
respirasjonen bygge atmosfæren. Etter 14 timer måler CO₂-sensoren likevekt på 9 %.
Fredagen etter er spinaten fortsatt mørkegrønn og sprø.

Det avgjørende er ikke spinaten. Det er at Kari **kjøpte den** fordi hun visste svaret på
forhånd.

### 5.3 Scenario: brødet som ikke ble kastet

Familien kjøper et surdeigsbrød på lørdag. Bakst-poden veier det: 800 g. Etter to dager har
den sett at forbruket er ~110 g/dag. Kjernen viser på mandag:

> **Brødet holder seg muggfritt til neste torsdag, men blir tørt fra fredag.**
> Dere spiser ~110 g/dag → 340 g blir igjen når det begynner å bli tørt.
> Skjær opp og frys de 340 grammene nå.

Poden ga tre ekstra dager før tørrheten. Beskjeden ga resten — og den er formulert med to
datoer nettopp fordi modellen viste at muggfritt og spiselig ikke er samme dag.

### 5.4 Scenario: etylenet som forsvant

Epler i fruktkurven, brokkoli i kjøleskapet. Uten pods gulner brokkolien på fem dager.
Med Grønt-poden er brokkolien i sitt eget lukkede volum, og PCO-cellen oksiderer det lille
etylenet den selv produserer. Appen sier i tillegg:

> Eplene ligger åpent. Flytt dem til en Sval-pod — de modner tre ganger raskere ved 20 °C,
> og de fremskynder alt annet i kjøkkenet.

### 5.5 Realistisk husholdningseffekt

Ikke «halverer matsvinnet ditt» — her er det ærlige regnestykket:

```
Norsk husholdningssvinn                             35 kg/person/år
  × andel i kategorier SVALE påvirker fysisk (~35 %)  12,3 kg
  × realistisk fangstgrad (40–60 %)                    5–7 kg
  + programvareeffekt på øvrige kategorier
    («spis først», datoveiledning, frys-varsler)       2–4 kg
  ────────────────────────────────────────────────────────────
  Sum                                              7–11 kg/person/år
                                                     = 20–31 %
```

For en firepersonsfamilie: **1 700 – 2 700 kr spart i året**, mot 40–70 kr i strøm.
Tilbakebetalingstid på 1 990 kr-pakken: **9–14 måneder.**

---

## 6. Systemvarianter

| Pod | Volum | Plassering | Nøkkelteknologi | Snitteffekt | Pris |
|---|---|---|---|---|---|
| **Grønt** | 3,8 L | Kjøleskap | EMAP-membran + PCO + RF-buffer | 12 mW | 590 kr |
| **Bær** | 2,2 L | Kjøleskap | Antikondens + UV-C + høy RF | 45 mW | 690 kr |
| **Bakst** | 5,6 L | Benk | Forsegling + RF-buffer + etanol/CO₂ | 10 mW | 490 kr |
| **Protein** | 2,2 L | Kjøleskap | Mildt vakuum 400 mbar + temp.sperre | 30 mW | 690 kr |
| **Sval** | 5,6 L | Benk | VIP + Peltier 12–14 °C | 2–4 W | 1 290 kr |
| **Kjerne** | — | Benk/kjøleskapsside | Hub, e-papir, ladedokk | 0,3 W | 790 kr |
| **Skinne** | 3 plasser | Kjøleskapshylle | Kontaktstrøm via FFC | — | 390 kr |

**Startpakke** (Kjerne + Grønt + Bakst + Skinne): **1 990 kr.**

**Systemforbruk, typisk husholdning** (Kjerne + 2 kjøleskapspods + Bakst + Sval):
**3,0–5,0 W i snitt → 26–44 kWh/år → 40–70 kr/år.** Til sammenligning bruker et moderne
kjøleskap 150–250 kWh/år; SVALE legger på 15–20 %, og nesten alt er Sval-poden, som for
mange erstatter et vinskap på 100+ kWh/år.

---

## 7. Utviklingsløp

| Fase | Varighet | Innhold | Utfallskrav |
|---|---|---|---|
| **P0 Mule** | 3 mnd | 3D-printet Grønt-pod, løs elektronikk, ingen industriell design | EMAP-likevekt målt: 4–6 % O₂ innen 20 t. PCO fjerner ≥80 % C₂H₄ i 4 L på 2 t |
| **P1 EVT** | 4 mnd | Første integrerte lokk-modul, 20 enheter | 30 dagers uavbrutt drift. Batteri ≥30 d. Første holdbarhetsforsøk |
| **P2 DVT** | 5 mnd | Sprøytestøpte deler, sertifiseringsklar | EMC, LVD, LFGB-migrasjonstest, IP54. Uavhengig holdbarhetsvalidering |
| **P3 PVT** | 4 mnd | Produksjonsverktøy, 500 enheter, brukertest hjemme | 100 husholdninger × 8 uker. Faktisk målt svinnreduksjon |
| **Lansering** | mnd 20–24 | Norden først | — |

---

## 8. Risikoer og ærlige begrensninger

### 8.1 Det systemet ikke gjør

- **Det redder ikke mat som allerede er dårlig.** Alle mekanismer forlenger tiden før
  forringelse; ingen reverserer den.
- **Det er ikke et mattrygghetsprodukt.** *Listeria monocytogenes* og *Yersinia
  enterocolitica* vokser ved kjøleskapstemperatur og hemmes ikke nevneverdig av lav O₂.
  Kommunikasjonen må konsekvent si **kvalitet**, aldri **trygghet**. En bruker som tror
  poden gjør maten trygg, tar større risiko enn uten poden. Dette er den alvorligste
  produktrisikoen i hele konseptet.
- **Det gjør ingenting for flytende meieri** — 15 % av svinnet. Sies rett ut i
  markedsføringen.

### 8.2 *Clostridium botulinum* — den harde sikkerhetsgrensen

Lav O₂ i kombinasjon med lavsyre, fuktig mat og temperaturmisbruk er nettopp betingelsene
for ikke-proteolytisk *C. botulinum*, som kan vokse ned mot 3 °C. Konkurrerende aerob flora,
som normalt gjør maten synlig dårlig først, er undertrykt i MA. Dette må håndteres i
maskinvaren, ikke i en bruksanvisning:

```
Sperreregler, låst i fastvaren:
  · O₂ tillates aldri under 2 % i Protein- og Rest-programmene.
  · Overstiger poden 5 °C i mer enn 2 timer akkumulert, lufter ventilen
    automatisk til atmosfærisk luft, ringen går rød, og varen merkes
    «spis i dag eller kast».
  · Protein-programmet har hard tidsgrense: 96 timer, uansett måling.
  · Vakuumprogram er sperret for hjemmehermetikk, kokte grønnsaker i saus
    og olje-baserte tilberedninger.
```

### 8.3 Øvrige risikoer

| Risiko | Konsekvens | Tiltak |
|---|---|---|
| PCO-biprodukter (formaldehyd, acetaldehyd) | Helse, tillit | Aktivt kull-etterfilter; biproduktmåling som eksplisitt sertifiseringspunkt |
| Ozonlekkasje | Helse, omdømme | Innelukket drift, MnO₂-destruksjon, sensorverifisert mekanisk sperre. Tilvalg, ikke standard |
| Etanol-emitter mot EU-regelverk | Kan blokkere brødfunksjonen | Regulatorisk avklaring i P1; CO₂-varianten som reserveløsning; kan slås av |
| Overdrevne holdbarhetspåstander | Markedsføringslov, tapt tillit | Ingen tall publiseres før tredjepartsvalidering (kap. 9) |
| «Enda en dings i skuffen» | Lav faktisk bruk | Podene er fullverdige beholdere uten strøm; ett fysisk grep som hele grensesnittet |
| Prisfølsomhet | Lavt volum | Startpakke under 2 000 kr; kjedesubsidiering (kap. 10) |
| Rengjøringsfriksjon | Brukes ikke | Glass i oppvaskmaskin, avtakbar pakning, lokk-modul kun tørkes av |

---

## 9. Valideringsplan — slik beviser vi påstandene

Ingen tall i kapittel 5 skal ut i markedsføring før dette er gjennomført. Foreslåtte
partnere: Nofima, NMBU og SIFO/OsloMet.

**Design:** parvise forsøk, samme batch, samme høstedato. n = 30 enheter per betingelse per
matvare. Betingelser: (a) referanse i vanlig kjøleskap, (b) tett boks uten aktive
funksjoner, (c) full SVALE-pod. Betingelse (b) er nødvendig for å skille effekten av
teknologien fra effekten av bare å ha lokk på.

**Målinger:**

| Endepunkt | Metode |
|---|---|
| Massetap | Gravimetrisk, ± 0,01 g, daglig |
| Farge (klorofylltap) | CIE L\*a\*b\*, hue-vinkel h° |
| Fasthet | Instron, penetrometer |
| Mikrobiologi | Totalkimtall og gjær/mugg, log CFU/g, dag 0/3/7/14 |
| Muggfrie dager | Daglig visuell inspeksjon, blindet |
| Vitamin C | HPLC på utvalgte prøver |
| Sensorikk | Trekanttest, n = 24 utrente dommere, blindet |
| Gassammensetning | O₂/CO₂-hodevolumanalyse, kontinuerlig |
| PCO-biprodukter | GC-MS på hodevolum etter 7 døgn |

**Feltvalidering, P3:** 100 husholdninger × 8 uker, kryssoverdesign med 4 uker baseline.
Primært endepunkt er **veid faktisk kastet mat**, ikke selvrapportering — selvrapportert
matsvinn underrapporteres systematisk.

---

## 10. Marked og påvirkning

### 10.1 Markedsstørrelse

| Nivå | Definisjon | Antall husholdninger |
|---|---|---|
| TAM | EU + Norden + UK | ~210 mill. |
| SAM | Husholdninger som allerede kjøper vakuumpakkere, matbokssystemer eller aktivt handler rabattmat, i NO/SE/DK/DE/NL/UK | 12–15 mill. |
| SOM år 3 | 0,3 % av SAM | ~40 000 systemer |

Ved snittordre 2 400 kr gir det ~96 mill. kr i årsomsetning i år 3. Estimert COGS 38 %.

### 10.2 Den kommersielle nøkkelen: dagligvarekjedene, ikke forbrukeren

Rent forbrukersalg av bærekraftsutstyr er hardt — betalingsviljen kommer sent, og produktet
konkurrerer med gratis plastbokser. Den sterke kanalen er **B2B2C**:

> En dagligvarekjede har både bærekraftsforpliktelser *og* et konkret marginproblem: varer
> som må nedskrives 40–70 % eller kastes. Gjennomsalget i rabatthyllen begrenses av at
> kunden ikke tror hun rekker å spise varen.
>
> SVALE fjerner nettopp den barrieren. Kjeden har derfor en **direkte kommersiell grunn**
> til å subsidiere maskinvaren — ikke bare en omdømmegrunn.

Modellen: kjeden tilbyr startpakken til 990 kr for medlemmer, mot at «Redde»-skanneren i
appen er koblet mot kjedens nedskrivningsdata. Kjeden får høyere gjennomsalg og lavere
kastekostnad; brukeren får halv pris; produsenten får distribusjon og volum. Alle tre
partene tjener på den samme kilowattimen som ikke ble brukt på å produsere mat som ble kastet.

Sekundære kanaler: kommunale avfallsselskaper (matsvinn er en direkte kostnadspost i
renovasjonsbudsjettet), forsikring og bofellesskap/studentboliger.

### 10.3 Forretningsmodell

- **Maskinvare** er hovedinntekten. Pods selges enkeltvis — systemet vokser med brukeren.
- **Forbruksvarer holdes bevisst små.** PCO regenererer seg selv, RF-bufferen vaskes,
  CO₂-sylinderen fylles på nytt. Å bygge forretningsmodellen på filterabonnement ville vært
  i direkte konflikt med produktets eget bærekraftsløfte.
- **Ingen betalingsmur på kjernefunksjonen.** Et abonnement som slår av holdbarhetsvarslene
  ville føre til mer matsvinn — det er produktets motsetning.
- **Anonymiserte, aggregerte data** om faktiske holdbarhetskurver har reell verdi for
  produsenter og for arbeidet med å reformere datomerking. Kun med eksplisitt samtykke, kun
  aggregert.

### 10.4 Effekt

| Skala | Unngått matsvinn | CO₂e |
|---|---|---|
| Én husholdning (4 pers.) | 28–44 kg/år | 65–100 kg/år |
| 40 000 husholdninger (SOM år 3) | 1 100–1 800 tonn/år | 2 600–4 300 tonn/år |
| 1 % av norske husholdninger (~26 000) | 730–1 150 tonn/år | 1 700–2 800 tonn/år |

Til sammenligning: Norge har som mål å halvere matsvinnet innen 2030, og
[husholdningssvinnet sto stille i 2025](https://www.matvett.no/bransje/aktuelt/husholdningenes-matsvinn-p%C3%A5-stedet-hvil-i-2025)
etter flere år med nedgang. Nedgangen som var lettest å få — bedre planlegging og økt
bevissthet — er i stor grad tatt ut. Det som gjenstår er den **fysiske** grensen: mat som
faktisk blir dårlig før den blir spist. Det er den grensen dette produktet flytter.

---

## 11. Oppsummering av designbeslutningene

| Beslutning | Valg | Hvorfor |
|---|---|---|
| Kjøling | Ingen i kjøleskapspodene | Kulden finnes allerede. Strøm brukes bare på 12 °C-sonen som mangler |
| Atmosfære | Passiv EMAP, ikke gassinnsprøytning | Maten bygger atmosfæren selv. 0 W i stedet for kontinuerlig pumpedrift |
| Etylen | Fotokatalyse, ikke KMnO₄ | Ingen forbruksvare, ingen oksidasjonsmiddel i kjøkkenet, 9 mW |
| Ozon | Kun innelukket, med sperre. UV-C som standard | Effektivt, men helsefarlig i romluft og skadelig for produktet |
| Brød | Varmt og forseglet, ikke kaldt | Staling går raskest ved kjøleskapstemperatur. Muggen tas kjemisk i stedet |
| Fuktighet | Passiv hydrogelbuffer | Optimal RF spriker fra 65 % til 98 %. Buffer er billigere og mer robust enn regulering |
| Måling | Respirasjon via CO₂ | Den ene målingen som gjør «dager igjen» ærlig i stedet for gjettet |
| Grensesnitt | Vri lokkringen | Én bevegelse, fysisk, uten telefon, umulig å glemme |
| Materialer | Glass + ett polymer + skruer | Demonterbart, resirkulerbart, ingen migrasjon |
| Fallback | Fungerer som vanlig boks | Verdig degradering — ingen brukt elektronikk uten funksjon |
| Kanal | Dagligvarekjede subsidierer | Kjeden tjener på økt gjennomsalg i rabatthyllen |

---

## Kilder

- [UNEP Food Waste Index Report 2024](https://www.unep.org/resources/publication/food-waste-index-report-2024) — 1,05 mrd. tonn globalt, 631 Mt fra husholdninger (2022-data)
- [UNEP: World squanders over 1 billion meals a day](https://www.unep.org/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report)
- [Matvett / NORSUS: Matsvinn i norske husholdninger (OR.28.24)](https://www.matvett.no/uploads/documents/OR.28.24-Kartleggingsrapport-for-forbrukerleddet.pdf) — 35 kg/person, 8 644 kr/år for familie på fire, kategorifordeling
- [Matvett: Husholdningenes matsvinn på stedet hvil i 2025](https://www.matvett.no/bransje/aktuelt/husholdningenes-matsvinn-p%C3%A5-stedet-hvil-i-2025)
- [Matvett: 24 prosent reduksjon i matsvinnet i Norge](https://www.matvett.no/bransje/aktuelt/24-prosent-reduksjon-i-matsvinnet-i-norge)
- Peppelenbos & van 't Leven (1996), *Postharvest Biology and Technology* — Michaelis–Menten-modell med CO₂-hemming for respirasjon under MA
- Kader, A.A., *Postharvest Technology of Horticultural Crops*, UC Davis — Q₁₀-verdier, optimale lagringsbetingelser, kuldeskadeterskler

---

*Konseptdokument. Holdbarhetstall er modellestimater og krever validering før publisering.*
