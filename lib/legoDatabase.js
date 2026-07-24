// Mock data for the LEGO build task generator

export const legoDatabase = {
  themes: [
    'eit romskip som kan lande på vatn',
    'ei bru som toler vekta av ein mobiltelefon',
    'eit dyr som ikkje finst',
    'ein robot med ein hemmeleg funksjon',
    'eit hus for framtida',
    'ei maskin som løyser eit kvardagsproblem',
    'eit tårn som overlever eit "jordskjelv" (rist bordet!)',
    'eit køyretøy for umogleg terreng'
  ],

  constraints: [
    'Bruk maks 30 klossar',
    'Minst 3 ulike fargar',
    'Ingen klossar større enn 2x4',
    'Bygget må stå på berre 4 knottar',
    'Alle klossane må vere synlege frå ei side',
    'Bruk minst éin bevegeleg del',
    'Bygg utan å sjå på klossane dei første 60 sekunda',
    'Bygget må kunne delast i to modular'
  ],

  twists: [
    'Byt éin kloss med naboen din halvvegs',
    'Etter 3 minutt: legg til noko som kan fly',
    'Bygget skal ha ein skjult overrasking',
    'Fortel ei 30-sekunds historie om bygget etterpå',
    'Snu bygget opp ned — det skal framleis stå',
    'Gi bygget eit namn før du startar å byggje'
  ],

  difficulties: {
    lett: { minutes: 10, bricks: 20, constraintCount: 1 },
    middels: { minutes: 15, bricks: 40, constraintCount: 2 },
    vanskeleg: { minutes: 20, bricks: 60, constraintCount: 3 }
  },

  scoringCriteria: [
    { name: 'Stabilitet', description: 'Står bygget støtt av seg sjølv?', maxPoints: 10 },
    { name: 'Kreativitet', description: 'Kor original er løysinga?', maxPoints: 10 },
    { name: 'Temabruk', description: 'Kor godt svarar bygget på temaet?', maxPoints: 10 },
    { name: 'Regeltruskap', description: 'Er alle avgrensingane følgde?', maxPoints: 10 }
  ]
};
