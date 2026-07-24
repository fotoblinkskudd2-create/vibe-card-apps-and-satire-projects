/**
 * SVALE — kinetisk holdbarhetsmodell
 *
 * Beregner forbrukt og gjenværende holdbarhet ved å integrere en
 * nedbrytningsrate over tid. Raten skaleres av uavhengige faktorer:
 *
 *   rate(t) = (1 / L_ref) · Q10^((T - T_ref)/10) · f_atm · f_etylen · f_rf · f_kondens
 *
 * Modellen er en tid-temperatur-integrator (TTI) utvidet med atmosfære-,
 * etylen-, fuktighets- og kondensfaktorer. Parameterne er kalibrert mot
 * publiserte intervaller for MA- og kjølelagring, ikke mot egne målinger.
 * Tallene er estimater og skal etterprøves før de brukes som produktpåstander.
 *
 * Ingen avhengigheter. Kjør demo med: node docs/svale/model/demo.js
 */

/**
 * Relativ respirasjonsrate under modifisert atmosfære.
 *
 * Michaelis-Menten med kompetitiv CO2-hemming (Peppelenbos & van 't Leven,
 * 1996). Returnerer raten relativt til luft, slik at 1,0 = ubehandlet.
 *
 * @param {number} o2Kpa   Partialtrykk O2 i kPa (luft = 20,9)
 * @param {number} co2Kpa  Partialtrykk CO2 i kPa (luft = 0,04)
 * @param {number} km      Michaelis-konstant for O2, kPa
 * @param {number} ki      Hemmingskonstant for CO2, kPa
 */
export function atmosphereFactor(o2Kpa, co2Kpa, km = 2.0, ki = 10.0) {
  const rate = (po2, pco2) => po2 / (km * (1 + pco2 / ki) + po2);
  return rate(o2Kpa, co2Kpa) / rate(20.9, 0.04);
}

/**
 * Bare en del av forringelsen er respirasjonsdrevet. Resten — membransenescens,
 * vanntap, mikrobiell vekst — lar seg ikke bremse av atmosfæren uansett hvor
 * lav O2 er. Uten dette gulvet overestimerer modellen MA-effekten grovt ved
 * lange lagringstider.
 *
 * @param {number} fAtm   Rå atmosfærefaktor
 * @param {number} floor  Andel av forringelsen som er upåvirket av atmosfæren
 */
export function applyAtmosphereFloor(fAtm, floor) {
  return floor + (1 - floor) * fAtm;
}

/**
 * Akselerasjon fra etyleneksponering.
 *
 * Metningskurve: effekten flater ut fordi reseptorene mettes. Klimakteriske og
 * etylenfølsomme produkter (brokkoli, agurk, bladgrønt) har høy `maxBoost`;
 * ufølsomme (bær, rotgrønnsaker) har lav.
 *
 * @param {number} ppm       Etylenkonsentrasjon i hodevolumet
 * @param {number} maxBoost  Maksimal rateøkning, f.eks. 1,0 = opptil doblet rate
 * @param {number} halfPpm   Konsentrasjonen som gir halv maksimal effekt
 */
export function ethyleneFactor(ppm, maxBoost = 1.0, halfPpm = 0.05) {
  if (ppm <= 0) return 1.0;
  return 1 + (maxBoost * ppm) / (halfPpm + ppm);
}

/**
 * Straff for feil relativ fuktighet.
 *
 * For tørt gir transpirasjonstap (visning, rynking); for fuktig gir langsommere
 * uttørking men høyere muggrisiko. Kvadratisk straff rundt optimum, asymmetrisk
 * fordi de to feilene har ulik alvorlighet per prosentpoeng.
 */
export function humidityFactor(rh, optimalRh, dryPenalty = 0.00028, wetPenalty = 0.0009) {
  const delta = rh - optimalRh;
  const k = delta < 0 ? dryPenalty : wetPenalty;
  return 1 + k * delta * delta;
}

/** Q10-temperaturfaktor. Q10 = 2,5 betyr at raten øker 2,5x per 10 °C. */
export function temperatureFactor(tempC, refTempC, q10) {
  return Math.pow(q10, (tempC - refTempC) / 10);
}

/**
 * Samlet ratefaktor for ett sett lagringsforhold.
 *
 * Segmentfelter: tempC, o2Kpa, co2Kpa, rh, ethylenePpm, condensation, sanitised
 */
export function conditionFactors(profile, seg) {
  const fT = temperatureFactor(seg.tempC, profile.referenceTempC, profile.q10);
  const fAtmRaw = atmosphereFactor(seg.o2Kpa ?? 20.9, seg.co2Kpa ?? 0.04);
  const fAtm = applyAtmosphereFloor(fAtmRaw, profile.atmosphereFloor ?? 0.35);
  const fEth = ethyleneFactor(seg.ethylenePpm ?? 0, profile.ethyleneSensitivity);
  const fRh = humidityFactor(seg.rh ?? profile.optimalRh, profile.optimalRh);

  // Fritt vann på overflaten er en egen sviktmodus, ikke bare "høy RF".
  // Kondensdråper på bær gir mugg på timer, uavhengig av luftfuktigheten.
  const fCond = seg.condensation ? (profile.condensationPenalty ?? 1.0) : 1.0;

  // Overflatedesinfeksjon (UV-C eller innelukket ozon) reduserer startkimtallet
  // og forlenger lagfasen. Virker på oppstarten, ikke på vekstraten.
  const fSan = seg.sanitised ? (profile.sanitationFactor ?? 1.0) : 1.0;

  // Kuldeskade: under en produktspesifikk terskel gir kjøling membranskade,
  // mørkfarging og aromatap i stedet for bevaring. Dette er grunnen til at
  // Q10-logikken snur for basilikum, tomat, agurk og avokado — og hele
  // begrunnelsen for at systemet har en 12 °C-sone.
  const threshold = profile.chillingThresholdC;
  const fChill = threshold != null && seg.tempC < threshold
    ? 1 + (profile.chillingPenaltyPerDegree ?? 0.3) * (threshold - seg.tempC)
    : 1.0;

  const combined = fT * fAtm * fEth * fRh * fCond * fSan * fChill;
  return { fT, fAtm, fEth, fRh, fCond, fSan, fChill, combined };
}

/**
 * Integrerer kvalitetstap over en sekvens av lagringsforhold.
 *
 * @param {object} profile          Matvareprofil fra profiles.js
 * @param {Array<object>} segments  Perioder med `hours` + betingelser
 */
export function integrateShelfLife(profile, segments) {
  const refLifeHours = profile.referenceLifeDays * 24;
  let consumed = 0;
  let totalHours = 0;
  const breakdown = [];

  for (const seg of segments) {
    const f = conditionFactors(profile, seg);
    const segmentLoss = ((1 / refLifeHours) * f.combined) * seg.hours;

    consumed += segmentLoss;
    totalHours += seg.hours;
    breakdown.push({
      label: seg.label ?? '',
      hours: seg.hours,
      fT: round(f.fT),
      fAtm: round(f.fAtm),
      fEth: round(f.fEth),
      fRh: round(f.fRh),
      fChill: round(f.fChill),
      combined: round(f.combined),
      lossPct: round(segmentLoss * 100, 1)
    });
  }

  // Gjenværende dager dersom siste segments betingelser holdes videre.
  const last = breakdown[breakdown.length - 1];
  const remainingHours = last && last.combined > 0
    ? ((1 - consumed) * refLifeHours) / last.combined
    : 0;

  return {
    consumed: round(consumed, 3),
    remainingDays: round(Math.max(0, remainingHours) / 24, 1),
    totalHours,
    breakdown
  };
}

/** Total holdbarhet i dager under konstante forhold. */
export function shelfLifeDays(profile, conditions) {
  const { combined } = conditionFactors(profile, conditions);
  return round(profile.referenceLifeDays / combined, 1);
}

/**
 * Bakervarer modelleres separat: mugg og staling har motsatt
 * temperaturavhengighet, så én felles rate ville skjult hele poenget.
 */
export function breadShelfLife({ tempC, co2Pct = 0.04, ethanolEmitter = false, sealed = false }) {
  const p = {
    baseMoldFreeDaysAt20C: 4.0,
    moldQ10: 2.2
  };

  // Muggvekst: hemmes av CO2 over ~20 % og av etanoldamp i hodevolumet.
  // Under frysepunktet vokser ikke muggen i det hele tatt — Q10-ekstrapolasjon
  // ville gitt et endelig tall der virkeligheten er full stans.
  const fTemp = Math.pow(p.moldQ10, (tempC - 20) / 10);
  const fCo2 = 1 / (1 + 0.055 * Math.max(0, co2Pct - 2));
  const fEthanol = ethanolEmitter ? 0.35 : 1.0;
  const fSealed = sealed ? 0.85 : 1.0;
  const moldFreeDays = tempC < -2
    ? 365
    : p.baseMoldFreeDaysAt20C / (fTemp * fCo2 * fEthanol * fSealed);

  // Staling: retrogradering av amylopektin går RASKEST ved 0-5 °C og saktere
  // både over og under. Under ca. -5 °C stopper den praktisk talt opp fordi
  // systemet er under glasstemperaturen.
  const stalingRate = tempC < -5
    ? 0.025
    : Math.exp(-Math.pow(tempC - 4, 2) / (2 * Math.pow(14, 2)));
  const acceptableStalingDays = 3.0 / stalingRate;

  // Uttørking dominerer i åpen luft; forsegling fjerner den som sviktmodus.
  const dryingDays = sealed ? 365 : 3.5;

  const limiting = Math.min(moldFreeDays, acceptableStalingDays, dryingDays);
  let limitedBy = 'mugg';
  if (acceptableStalingDays === limiting) limitedBy = 'staling';
  if (dryingDays === limiting) limitedBy = 'uttørking';

  return {
    moldFreeDays: round(moldFreeDays, 1),
    stalingLimitDays: round(acceptableStalingDays, 1),
    dryingLimitDays: sealed ? null : dryingDays,
    usableDays: round(limiting, 1),
    limitedBy
  };
}

/**
 * Estimerer respirasjonsrate fra CO2-stigning i et lukket hodevolum.
 *
 * Dette er målingen som gjør "dager igjen" til noe observert framfor gjettet:
 * dCO2/dt over kjent volum og masse gir mL CO2/(kg·t) direkte.
 */
export function respirationRate(co2StartPct, co2EndPct, hours, headspaceL, massKg) {
  const deltaVolumeMl = ((co2EndPct - co2StartPct) / 100) * headspaceL * 1000;
  return round(deltaVolumeMl / (massKg * hours), 1);
}

/**
 * Oversetter respirasjonsrate til en holdbarhetsklasse.
 * Terskler etter Kader, Postharvest Technology of Horticultural Crops.
 */
export function respirationClass(mlCo2PerKgPerHour) {
  if (mlCo2PerKgPerHour < 5) return { klasse: 'svært lav', forventetLiv: 'uker til måneder' };
  if (mlCo2PerKgPerHour < 10) return { klasse: 'lav', forventetLiv: '2-4 uker' };
  if (mlCo2PerKgPerHour < 20) return { klasse: 'moderat', forventetLiv: '1-2 uker' };
  if (mlCo2PerKgPerHour < 40) return { klasse: 'høy', forventetLiv: '4-8 dager' };
  if (mlCo2PerKgPerHour < 60) return { klasse: 'svært høy', forventetLiv: '2-5 dager' };
  return { klasse: 'ekstrem', forventetLiv: 'under 3 dager' };
}

function round(n, decimals = 2) {
  const f = Math.pow(10, decimals);
  return Math.round(n * f) / f;
}
