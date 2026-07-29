/**
 * Korpus for Agent 8-10 (Product Inventor, Patent Lab, Business Builder).
 */

/** Formfaktorer. `buildability` og `patentSurface` er utgangspunkt før scoring. */
export const productArchetypes = [
  { id: 'saas', name: 'SaaS-verktøy', buildability: 0.85, patentSurface: 0.25, capex: 'lav' },
  { id: 'api', name: 'API / datatjeneste', buildability: 0.8, patentSurface: 0.3, capex: 'lav' },
  { id: 'agent', name: 'Autonom agent', buildability: 0.7, patentSurface: 0.35, capex: 'lav' },
  { id: 'device', name: 'Fysisk enhet', buildability: 0.35, patentSurface: 0.8, capex: 'høy' },
  { id: 'sensor', name: 'Sensorsystem', buildability: 0.45, patentSurface: 0.75, capex: 'middels' },
  { id: 'marketplace', name: 'Markedsplass', buildability: 0.6, patentSurface: 0.15, capex: 'middels' },
  { id: 'plugin', name: 'Utvidelse til eksisterende plattform', buildability: 0.9, patentSurface: 0.15, capex: 'lav' },
  { id: 'process', name: 'Prosess / metode', buildability: 0.75, patentSurface: 0.55, capex: 'lav' },
  { id: 'material', name: 'Materiale eller formulering', buildability: 0.25, patentSurface: 0.9, capex: 'høy' },
  { id: 'dataset', name: 'Kuratert datasett', buildability: 0.7, patentSurface: 0.1, capex: 'middels' }
];

export const buyerSegments = [
  { id: 'smb', name: 'Småbedrift (1-20 ansatte)', budget: 'lav', cycle: 'dager', market: 'stort volum' },
  { id: 'mid', name: 'Mellomstor bedrift', budget: 'middels', cycle: 'uker', market: 'balansert' },
  { id: 'enterprise', name: 'Storkunde', budget: 'høy', cycle: 'måneder', market: 'få, store avtaler' },
  { id: 'public', name: 'Offentlig sektor', budget: 'middels', cycle: 'kvartaler', market: 'anbud' },
  { id: 'prosumer', name: 'Fagperson som kjøper selv', budget: 'lav', cycle: 'minutter', market: 'globalt' },
  { id: 'developer', name: 'Utvikler / team', budget: 'lav-middels', cycle: 'dager', market: 'globalt' },
  { id: 'clinic', name: 'Klinikk / helsevirksomhet', budget: 'middels', cycle: 'måneder', market: 'regulert' },
  { id: 'industry', name: 'Industri / anlegg', budget: 'høy', cycle: 'måneder', market: 'regulert' }
];

export const pricingModels = [
  { id: 'seat', name: 'Per bruker per måned', anchor: [149, 990], unit: 'bruker' },
  { id: 'usage', name: 'Forbruksbasert', anchor: [0.02, 2.5], unit: 'kall' },
  { id: 'tier', name: 'Pakker med tak', anchor: [490, 9900], unit: 'måned' },
  { id: 'outcome', name: 'Andel av dokumentert besparelse', anchor: [10, 25], unit: 'prosent' },
  { id: 'device', name: 'Enhetssalg + serviceavtale', anchor: [3900, 89000], unit: 'enhet' },
  { id: 'license', name: 'Årslisens per anlegg', anchor: [25000, 450000], unit: 'anlegg' },
  { id: 'freemium', name: 'Gratis kjerne, betalt team', anchor: [0, 490], unit: 'arbeidsområde' }
];

/** Aksene oppdraget ber om at produkter sorteres etter. Vektene summerer til 1. */
export const productRankingAxes = [
  { id: 'patentability', label: 'Patentmulighet', weight: 0.15 },
  { id: 'realProblem', label: 'Løser ekte problem', weight: 0.28 },
  { id: 'buildability', label: 'Byggbarhet', weight: 0.2 },
  { id: 'price', label: 'Pris / betalingsvilje', weight: 0.14 },
  { id: 'scalability', label: 'Skalerbarhet', weight: 0.13 },
  { id: 'globalMarket', label: 'Globalt marked', weight: 0.1 }
];

/** Patentstrategier med når de faktisk passer. */
export const patentStrategies = [
  {
    id: 'provisional-first',
    name: 'Prioritetssøknad først',
    fits: 'når teknikken er vist, men markedet ikke er bekreftet',
    cost: 'lav',
    note: 'Gir 12 måneder til å teste før kostbare nasjonale faser'
  },
  {
    id: 'trade-secret',
    name: 'Bedriftshemmelighet',
    fits: 'når oppfinnelsen ikke kan reverseres fra produktet',
    cost: 'svært lav',
    note: 'Ingen offentliggjøring, men ingen vern mot uavhengig oppfinnelse'
  },
  {
    id: 'defensive-publication',
    name: 'Defensiv publisering',
    fits: 'når du vil hindre at andre patenterer, uten selv å eie',
    cost: 'lav',
    note: 'Etablerer kjent teknikk og blokkerer konkurrentens krav'
  },
  {
    id: 'core-plus-picket',
    name: 'Kjernepatent med gjerde rundt',
    fits: 'når produktet har én kjerneidé og flere varianter',
    cost: 'høy',
    note: 'Krever budsjett til flere søknader og aktiv oppfølging'
  },
  {
    id: 'no-patent',
    name: 'Ingen patentering',
    fits: 'når verdien ligger i utførelse, data eller distribusjon',
    cost: 'ingen',
    note: 'Programvarelogikk uten teknisk effekt er sjelden patenterbar i Europa'
  }
];

export const patentRisks = [
  'kjent teknikk publisert i konferanseartikkel før prioritetsdato',
  'egen demo eller pitch regnes som nyhetsskadelig offentliggjøring',
  'krav formulert for bredt og faller på klarhetsinnvending',
  'ren forretningsmetode uten teknisk effekt (EPC art. 52)',
  'oppfinnelsen er i praksis en kjent kombinasjon uten overraskende virkning',
  'frihet til å operere kolliderer med aktiv portefølje hos etablert aktør',
  'kostnaden ved nasjonale faser overstiger forventet inntekt fra vernet'
];

export const gtmChannels = [
  { id: 'founder-sales', name: 'Grunnleggersalg', fits: ['smb', 'mid', 'clinic'], cac: 'lav-middels' },
  { id: 'content', name: 'Fagligt innhold og SEO', fits: ['prosumer', 'developer', 'smb'], cac: 'lav' },
  { id: 'oss', name: 'Åpen kjerne som distribusjon', fits: ['developer'], cac: 'svært lav' },
  { id: 'partner', name: 'Partner og forhandler', fits: ['enterprise', 'industry', 'public'], cac: 'høy' },
  { id: 'marketplace', name: 'Plattformmarkedsplass', fits: ['prosumer', 'smb', 'developer'], cac: 'lav' },
  { id: 'tender', name: 'Anbud og rammeavtale', fits: ['public', 'clinic'], cac: 'høy' },
  { id: 'community', name: 'Fagmiljø og konferanse', fits: ['clinic', 'industry', 'mid'], cac: 'middels' }
];

export const journeyStages = [
  'oppdager problemet selv',
  'søker etter noe som finnes',
  'prøver gratisversjon eller demo',
  'får første målbare resultat',
  'tar det i bruk i faktisk arbeidsflyt',
  'utvider til flere i teamet',
  'fornyer og anbefaler videre'
];
