/**
 * SVALE — matvareprofiler
 *
 * `referenceLifeDays` er holdbarheten under REFERANSEBETINGELSENE:
 *   referanse­temperatur, vanlig luft (20,9 % O2), optimal RF,
 *   null etylen, ingen kondens, ingen desinfeksjon.
 * Alle faktorer i kinetics.js er da 1,0 per definisjon.
 *
 * Verdiene er kalibrert mot publiserte intervaller for kjøle- og MA-lagring
 * (Kader, UC Davis Postharvest Technology; kommersielle MAP-spesifikasjoner).
 * De er estimater, ikke måledata.
 */

export const profiles = {
  spinat: {
    navn: 'Bladspinat',
    referenceLifeDays: 11,
    referenceTempC: 4,
    q10: 2.5,
    optimalRh: 96,
    ethyleneSensitivity: 1.0,   // gulner tydelig av etylen
    atmosphereFloor: 0.35,
    sanitationFactor: 0.9,
    pod: 'Grønt'
  },

  ruccola: {
    navn: 'Ruccola',
    referenceLifeDays: 9,
    referenceTempC: 4,
    q10: 2.6,
    optimalRh: 96,
    ethyleneSensitivity: 1.0,
    atmosphereFloor: 0.35,
    sanitationFactor: 0.9,
    pod: 'Grønt'
  },

  brokkoli: {
    navn: 'Brokkoli',
    referenceLifeDays: 18,
    referenceTempC: 4,
    q10: 2.4,
    optimalRh: 95,
    ethyleneSensitivity: 1.2,   // blant de mest etylenfølsomme grønnsakene
    atmosphereFloor: 0.5,
    sanitationFactor: 0.95,
    pod: 'Grønt'
  },

  bringebaer: {
    navn: 'Bringebær',
    referenceLifeDays: 5,
    referenceTempC: 4,
    q10: 2.8,
    optimalRh: 92,
    ethyleneSensitivity: 0.2,   // ikke-klimakterisk, lite etylenfølsom
    atmosphereFloor: 0.40,
    condensationPenalty: 1.8,   // fritt vann på skallet = Botrytis på timer
    sanitationFactor: 0.85,
    pod: 'Bær'
  },

  jordbaer: {
    navn: 'Jordbær',
    referenceLifeDays: 6,
    referenceTempC: 4,
    q10: 2.8,
    optimalRh: 92,
    ethyleneSensitivity: 0.2,
    atmosphereFloor: 0.40,
    condensationPenalty: 1.7,
    sanitationFactor: 0.85,
    pod: 'Bær'
  },

  basilikum: {
    navn: 'Basilikum',
    referenceLifeDays: 14,
    referenceTempC: 13,          // referansen ER 12-14 °C-sonen
    q10: 2.2,
    optimalRh: 95,
    ethyleneSensitivity: 0.8,
    atmosphereFloor: 0.4,
    chillingThresholdC: 12,      // svartner raskt i kjøleskap
    chillingPenaltyPerDegree: 0.35,
    pod: 'Sval'
  },

  tomat: {
    navn: 'Tomat',
    referenceLifeDays: 12,
    referenceTempC: 13,
    q10: 2.3,
    optimalRh: 90,
    ethyleneSensitivity: 1.4,    // klimakterisk, autokatalytisk modning
    atmosphereFloor: 0.45,
    chillingThresholdC: 12,      // melethet og aromatap under 12 °C
    chillingPenaltyPerDegree: 0.22,
    pod: 'Sval'
  },

  avokado: {
    navn: 'Avokado, moden',
    referenceLifeDays: 10,
    referenceTempC: 13,
    q10: 2.4,
    optimalRh: 88,
    ethyleneSensitivity: 1.6,
    atmosphereFloor: 0.4,
    chillingThresholdC: 10,
    chillingPenaltyPerDegree: 0.3,
    pod: 'Sval'
  },

  kylling: {
    navn: 'Rå kylling',
    referenceLifeDays: 2.5,
    referenceTempC: 4,
    q10: 3.0,                    // mikrobiell vekst, sterk T-avhengighet
    optimalRh: 90,
    ethyleneSensitivity: 0,
    atmosphereFloor: 0.55,       // vakuum hjelper, men psykrotrofe bakterier vokser
    sanitationFactor: 1.0,       // INGEN desinfeksjon på rått kjøtt i denne modellen
    maxProgramHours: 96,         // hard sperre, se README kapittel 8.2
    pod: 'Protein'
  },

  middagsrester: {
    navn: 'Middagsrester',
    referenceLifeDays: 3,
    referenceTempC: 4,
    q10: 2.8,
    optimalRh: 85,
    ethyleneSensitivity: 0,
    atmosphereFloor: 0.5,
    maxProgramHours: 120,
    pod: 'Rest'
  }
};

/** Typiske betingelser, gjenbrukt i demo og i tester. */
export const scenarios = {
  vanligKjoleskap: {
    label: 'Vanlig kjøleskap',
    tempC: 5,
    rh: 45,
    o2Kpa: 20.9,
    co2Kpa: 0.04,
    ethylenePpm: 0.05
  },

  plastboks: {
    label: 'Tett plastboks i kjøleskap',
    tempC: 5,
    rh: 90,
    o2Kpa: 20.9,
    co2Kpa: 0.04,
    ethylenePpm: 0.01,
    condensation: true
  },

  svaleGront: {
    label: 'SVALE Grønt-pod',
    tempC: 4,
    rh: 96,
    o2Kpa: 5,
    co2Kpa: 10,
    ethylenePpm: 0.002,
    sanitised: true
  },

  svaleBaer: {
    label: 'SVALE Bær-pod',
    tempC: 4,
    rh: 92,
    o2Kpa: 5,
    co2Kpa: 15,
    ethylenePpm: 0.002,
    condensation: false,
    sanitised: true
  },

  svaleSval: {
    label: 'SVALE Sval-pod (13 °C)',
    tempC: 13,
    rh: 92,
    o2Kpa: 5,
    co2Kpa: 8,
    ethylenePpm: 0.002
  },

  benkeplate: {
    label: 'Åpent på benken',
    tempC: 21,
    rh: 40,
    o2Kpa: 20.9,
    co2Kpa: 0.04,
    ethylenePpm: 0.3
  },

  svaleProtein: {
    label: 'SVALE Protein-pod',
    tempC: 2,
    rh: 90,
    o2Kpa: 4,
    co2Kpa: 20,
    ethylenePpm: 0
  }
};
