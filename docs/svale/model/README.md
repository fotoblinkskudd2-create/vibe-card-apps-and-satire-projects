# SVALE — kjørbar holdbarhetsmodell

Referanseimplementasjon av kinetikken som er beskrevet i
[konseptdokumentet](../README.md), kapittel 3.7. Formålet er at tallene i dokumentet skal
kunne etterprøves og kritiseres, ikke bare leses.

```bash
node docs/svale/model/demo.js
```

Ingen avhengigheter. Ren ES-modul, kjører på Node 16+.

## Filer

| Fil | Innhold |
|---|---|
| `kinetics.js` | Ratemodellen: Q₁₀, Michaelis-Menten-atmosfære, etylen, fuktighet, kondens, kuldeskade. Egen modell for bakervarer |
| `profiles.js` | Matvareprofiler og typiske lagringsscenarioer |
| `demo.js` | Fire utskrifter: holdbarhet per matvare, brød, en integrert uke, og respirasjonsmåling |

## Modellen

Nedbrytningsraten skaleres multiplikativt av uavhengige faktorer, og holdbarhet er tiden
til integralet når 1,0:

```
forbrukt liv = ∫ (1 / L_ref) · Q10^((T − T_ref)/10) · f_atm · f_etylen · f_rf · f_kondens · f_kulde  dt
```

Referansebetingelsene per matvare er definert slik at alle faktorene er nøyaktig 1,0:
profilens referansetemperatur, vanlig luft, optimal RF, null etylen, ingen kondens.
`referenceLifeDays` er altså holdbarheten under de betingelsene.

### Valg som er verdt å legge merke til

**Atmosfæregulvet.** Rå Michaelis-Menten-kinetikk sier at 3 % O₂ / 15 % CO₂ mer enn
halverer nedbrytningen. Det stemmer for respirasjonen, men ikke for produktet — vanntap,
membransenescens og mikrobiell vekst bryr seg lite om oksygenet. `applyAtmosphereFloor`
legger derfor inn en andel av forringelsen som atmosfæren ikke kan røre. Uten den gir
modellen tre ukers spinat, og det er tull.

**Kuldeskade snur temperaturlogikken.** For basilikum, tomat og avokado er `chillingThresholdC`
satt, og under den terskelen øker raten når temperaturen synker. Dette er den kinetiske
begrunnelsen for at systemet i det hele tatt har en 12–14 °C-sone.

**Kondens er ikke det samme som høy RF.** Bær trenger 92 % RF, men fritt vann på skallet gir
*Botrytis* på timer. Derfor er `condensation` et eget flagg med egen straff, ikke bare et
punkt langt oppe på fuktighetskurven.

**Brød har sin egen funksjon.** Mugg og staling har motsatt temperaturavhengighet, så én
felles rate ville skjult hele poenget. `breadShelfLife` returnerer begge grensene og hvilken
som binder — og det er den funksjonen som avdekket at muggkontroll alene ikke er nok.

**Sikkerhetssperrene overstyrer kinetikken.** `maxProgramHours` på kjøtt og rester er en hard
grense uavhengig av hva modellen sier. Se konseptdokumentet 8.2 om *C. botulinum*.

## Kalibrering og hva modellen ikke er

Parameterne er satt mot publiserte intervaller for kjøle- og MA-lagring, hovedsakelig Kaders
*Postharvest Technology of Horticultural Crops* (UC Davis) og kommersielle
MAP-spesifikasjoner, samt Peppelenbos & van 't Leven (1996) for respirasjonskinetikken.

**Ingen av tallene kommer fra egne målinger.** Modellen er et konstruksjonsverktøy for å
sammenligne designvalg mot hverandre og for å avdekke hvilken sviktmodus som binder. Den er
ikke en kilde til produktpåstander. Den overestimerer systematisk i den lange enden, fordi
den ikke modellerer at nye sviktmodus overtar etter hvert. Derfor er påstandskolonnen i
konseptdokumentets kapittel 5.1 satt bevisst lavere enn modellutdataene, og valideringsplanen
i kapittel 9 er en forutsetning før noe av dette publiseres.
