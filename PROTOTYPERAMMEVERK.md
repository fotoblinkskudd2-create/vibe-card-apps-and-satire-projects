# 🛠️ Prototyperammeverk: Fra idé til testbar prototype

Dette er arbeidsmetoden for alle idéer, oppfinnelser, produktkonsepter og
kunstprosjekter i dette repoet. Hver idé får sin egen fil i `ideer/`
(nummerert, f.eks. `001-vibe-card-generator.md`) som følger strukturen under.
Kopier `ideer/TEMPLATE.md` for å starte en ny idé.

---

## Fase 1: Strukturering av idéen

| Spørsmål | Hva vi skal svare på |
|---|---|
| **Kjernekonsept** | Hva ER dette, i én setning? Hva er formålet? |
| **Målgruppe** | Hvem skal bruke/oppleve det? Primær og sekundær gruppe. |
| **Unike selgingspunkter** | Hvorfor dette fremfor alternativene? Maks 3 punkter. |
| **Suksesskriterium** | Hvordan vet vi at prototypen "virker"? Definer FØR bygging. |

**Regel:** Hvis kjernekonseptet ikke kan formuleres i én setning, er idéen
ikke klar for prototyping — den er klar for mer strukturering.

## Fase 2: Prototypeutvikling

1. **Definer minste testbare versjon (MTP)** — den minste tingen som kan
   bekrefte eller avkrefte suksesskriteriet fra fase 1. Alt annet kuttes.
2. **List materialer og verktøy** — for programvare: språk, rammeverk,
   API-er, datakilder. For fysiske/kunstprosjekter: materialer, verktøy,
   maskiner, lokale.
3. **Identifiser kritiske designelementer** — de 2–4 tingene som avgjør om
   prototypen lykkes. Disse bygges og testes først.
4. **Planlegg iterasjoner** — nummererte versjoner (v0.1, v0.2, ...) der hver
   iterasjon har ett tydelig mål.

## Fase 3: Praktisk implementering

1. **Byggetrinn** — nummererte, konkrete instruksjoner. Hvert trinn skal
   kunne fullføres og verifiseres separat.
2. **Utfordringer og løsninger** — kjente risikoer listes med en konkret
   plan B for hver.
3. **Testing og validering** — hvordan testes prototypen mot
   suksesskriteriet? Både teknisk test (virker det?) og brukertest
   (vil noen ha det?).

## Fase 4: Utdata og neste steg

- Alle idéfiler avsluttes med en **"Neste steg"**-seksjon: maks 5 punkter,
  sortert etter prioritet, der punkt 1 alltid kan startes på i dag.
- Visualiseringer beskrives i tekst (eller legges som skisser/mockups i
  `ideer/assets/`).

---

## Prinsipper

1. **Bygg for å lære, ikke for å imponere.** Prototypen skal svare på ett
   spørsmål — ikke være ferdig produkt.
2. **Kutt til beinet.** Alt som ikke tester kjernekonseptet utsettes.
3. **Én iterasjon, ett mål.** Aldri "fiks alt" i samme runde.
4. **Test tidlig med ekte mennesker.** Tre brukere som prøver v0.1 er verdt
   mer enn ti nye features.
5. **Dokumenter beslutninger.** Hvorfor-et er verdt mer enn hva-et når du
   kommer tilbake om tre måneder.
