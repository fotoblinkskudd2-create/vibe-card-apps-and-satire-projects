/**
 * Forskningskorpus for Agent 1 (Deep Research).
 *
 * 20 domener × 5 fronter = 100 temaer per syklus. Hvert domene bærer sitt eget
 * vokabular for problem, mulighet og teknologistack, slik at generert innhold
 * er domenespesifikt og ikke generisk fyll.
 */

export const researchDomains = [
  {
    id: 'ai',
    name: 'AI',
    frontiers: [
      'Lange kontekstvinduer og hukommelse over tid',
      'Agenter som planlegger over dager, ikke sekunder',
      'Små modeller som kjører lokalt på telefon',
      'Verifiserbar resonnering med sporbare mellomsteg',
      'Syntetiske treningsdata uten modellkollaps'
    ],
    problems: [
      'evaluering er svakere enn kapabiliteten som måles',
      'kostnad per nyttig handling er fortsatt uforutsigbar',
      'hallusinasjoner oppdages først hos sluttbruker',
      'ingen standard for å revidere hva en agent faktisk gjorde',
      'datalisensiering er uavklart i store deler av verdikjeden'
    ],
    opportunities: [
      'domenespesifikke evaluatorer som selges som abonnement',
      'observability-lag for agenter, ikke bare for modeller',
      'lokal inferens som personvernargument i offentlig sektor',
      'verktøy som gjør sporbarhet til et salgbart compliance-produkt',
      'orkestrering av mange billige modeller framfor én dyr'
    ],
    stack: ['LLM', 'vector-db', 'eval-harness', 'tracing', 'inference-server']
  },
  {
    id: 'robotikk',
    name: 'Robotikk',
    frontiers: [
      'Manipulasjon med lav datamengde per oppgave',
      'Sim-to-real uten omfattende kalibrering',
      'Rimelige kraftfølsomme griperne',
      'Mobile roboter i uryddige innemiljøer',
      'Delt autonomi med menneske i sløyfa'
    ],
    problems: [
      'datainnsamling koster mer enn modelltreningen',
      'sikkerhetssertifisering bremser iterasjon til måneder',
      'maskinvarefeil maskerer seg som programvarefeil',
      'hver installasjon blir et engangsprosjekt',
      'reservedelslogistikk dreper marginen'
    ],
    opportunities: [
      'teleoperasjon som datainnsamlingsforretning',
      'standardiserte griper-moduler med åpen driver',
      'fjerndiagnostikk som ettermarkedstjeneste',
      'robot-as-a-service for små verksteder',
      'simuleringsmiljø solgt til integratorer'
    ],
    stack: ['ROS2', 'MuJoCo', 'realsense', 'CAN-bus', 'edge-GPU']
  },
  {
    id: 'helse',
    name: 'Helse',
    frontiers: [
      'Ambient journalføring i konsultasjonsrommet',
      'Tidlig deteksjon fra passive sensordata',
      'Persontilpasset dosering styrt av respons',
      'Desentraliserte kliniske studier',
      'Triagestøtte i legevakt og akuttmottak'
    ],
    problems: [
      'journaldata er fragmentert på tvers av systemer',
      'klinisk validering tar lengre tid enn finansieringsvinduet',
      'personvern og samtykke er ikke maskinlesbart',
      'klinikere stoler ikke på ugjennomsiktige anbefalinger',
      'refusjonskoder finnes ikke for nye tjenestetyper'
    ],
    opportunities: [
      'dokumentasjonsavlastning solgt per klinikertime spart',
      'strukturering av eksisterende journaltekst som API',
      'samtykkeinfrastruktur som fellesgode med betalt drift',
      'beslutningsstøtte med obligatorisk begrunnelseslogg',
      'studiemodulær plattform for mindre forskningsmiljøer'
    ],
    stack: ['FHIR', 'DICOM', 'de-identifisering', 'edge-ASR', 'audit-log']
  },
  {
    id: 'psykologi',
    name: 'Psykologi',
    frontiers: [
      'Digitale intervensjoner med målt effektstørrelse',
      'Søvn som inngangsport til bredere behandling',
      'Adferdsdesign uten mørke mønstre',
      'Språkmodeller som strukturert refleksjonsverktøy',
      'Måling av vaner uten selvrapportering'
    ],
    problems: [
      'frafall i digitale programmer er brutalt høyt',
      'effekt vises i studie, forsvinner i felt',
      'grensen mot behandling er juridisk uklar',
      'motivasjon måles ikke, den gjettes',
      'kriseeskalering håndteres dårlig av automatikk'
    ],
    opportunities: [
      'retensjonsmotor som selges til eksisterende apper',
      'strukturerte protokoller framfor fri samtale',
      'arbeidsgiverfinansiert forebygging med målbar KPI',
      'sensorbasert vanemåling uten dagbokføring',
      'eskaleringsrutiner som sertifiserbar modul'
    ],
    stack: ['ESM-sampling', 'wearables', 'RCT-verktøy', 'personvern', 'nudging']
  },
  {
    id: 'klima',
    name: 'Klima',
    frontiers: [
      'Måling, rapportering og verifisering (MRV) med satellitt',
      'Karbonregnskap på leverandørkjedenivå',
      'Klimatilpasning av bygg og infrastruktur',
      'Metanlekkasjedeteksjon i sanntid',
      'Kvalitetssikring av karbonkreditter'
    ],
    problems: [
      'utslippsdata er selvrapportert og uverifisert',
      'scope 3 er i praksis gjetning',
      'kreditter uten additionalitet forgifter markedet',
      'tilpasningstiltak mangler finansieringsmodell',
      'lokale data er for grovmasket for beslutninger'
    ],
    opportunities: [
      'uavhengig verifisering som betalt tredjepartstjeneste',
      'leverandørdata-innhenting automatisert som SaaS',
      'risikoprising av fysisk klimarisiko for eiendom',
      'lekkasjedeteksjon solgt per anlegg',
      'åpne referansedatasett med betalt API-lag'
    ],
    stack: ['sentinel-data', 'GIS', 'tidsserie-db', 'LCA', 'remote-sensing']
  },
  {
    id: 'energi',
    name: 'Energi',
    frontiers: [
      'Fleksibilitet på forbrukssiden som handelsvare',
      'Batterier i andrelivssyklus',
      'Nettkøen som flaskehals for ny produksjon',
      'Varmegjenvinning fra datasentre',
      'Mikronett med lokal balansering'
    ],
    problems: [
      'nettilknytning tar år, ikke måneder',
      'prissignaler når ikke fram til sluttbruker i tide',
      'måledata er innelåst hos nettselskapet',
      'investeringsbeslutninger mangler lokale lastprofiler',
      'aggregering av småforbrukere er regulatorisk tungvint'
    ],
    opportunities: [
      'automatisert lastflytting for SMB med garantert besparelse',
      'analyse av nettkapasitet som beslutningsverktøy',
      'andrelivsbatteri-sertifisering som tjeneste',
      'spillvarme matchet med lokale avtakere',
      'aggregatorlisens som plattformforretning'
    ],
    stack: ['AMS-data', 'OCPP', 'prognosemodeller', 'SCADA', 'markedsAPI']
  },
  {
    id: 'materialteknologi',
    name: 'Materialteknologi',
    frontiers: [
      'Maskinlæringsdrevet materialsøk',
      'Selvhelbredende belegg',
      'Erstatning for kritiske råvarer',
      'Resirkulerbare kompositter',
      'Additiv produksjon i metall med kontrollert mikrostruktur'
    ],
    problems: [
      'gapet fra laboratorium til produksjonsvolum er enormt',
      'karakteriseringsdata er ustandardisert',
      'sertifisering av nye materialer tar mange år',
      'resirkulering forutsetter demonterbarhet ingen designer for',
      'leverandørkjeden for spesialmaterialer er sårbar'
    ],
    opportunities: [
      'datamotor for materialkarakterisering som abonnement',
      'oppskaleringstjeneste mellom lab og fabrikk',
      'designverktøy som optimaliserer for demontering',
      'sertifiseringsdokumentasjon automatisert',
      'markedsplass for restmaterialstrømmer'
    ],
    stack: ['DFT', 'ML-potensialer', 'LIMS', 'metrologi', 'CAD-integrasjon']
  },
  {
    id: 'patenter',
    name: 'Patenter',
    frontiers: [
      'Semantisk søk i patentlitteratur',
      'Kartlegging av frihet til å operere',
      'Automatisk generering av krav-utkast',
      'Landskapsanalyse for teknologiområder',
      'Overvåking av konkurrenters porteføljer'
    ],
    problems: [
      'nyhetssøk er dyrt og krever spesialist',
      'kravspråk er utilgjengelig for oppfinneren selv',
      'oversettelser skjuler relevant kjent teknikk',
      'små aktører oppdager kollisjoner for sent',
      'kostnaden ved nasjonale faser overrasker alltid'
    ],
    opportunities: [
      'forhåndssøk til fast pris for gründere',
      'overvåkingsvarsler som lavterskelabonnement',
      'kravutkast som forberedelse før advokattime',
      'landskapsrapporter solgt til investorer',
      'oversettelsesdekning som differensiator'
    ],
    stack: ['EPO-OPS', 'CPC-klassifisering', 'embeddings', 'PDF-parsing', 'varsling']
  },
  {
    id: 'fremtidstrender',
    name: 'Fremtidstrender',
    frontiers: [
      'Demografisk vending i arbeidsmarkedet',
      'Energipris som styrende for teknologivalg',
      'Regionalisering av leverandørkjeder',
      'Tillit som knapphetsgode i digitale kanaler',
      'Arbeidstid og produktivitet frikoblet'
    ],
    problems: [
      'trendrapporter er upresise og uetterprøvbare',
      'signal og støy skilles for sent',
      'organisasjoner reagerer på trender de ikke kan påvirke',
      'ingen kobling mellom trend og konkret beslutning',
      'tidshorisonter blandes sammen i samme dokument'
    ],
    opportunities: [
      'trendovervåking koblet til konkrete beslutningspunkt',
      'scenarioverktøy med eksplisitte antakelser',
      'indikatorsett per bransje solgt som abonnement',
      'etterprøvbare prognoser med offentlig treffhistorikk',
      'briefingtjeneste for styrer og ledergrupper'
    ],
    stack: ['signalsamling', 'scenariomodeller', 'indikator-db', 'prognosescoring', 'publisering']
  },
  {
    id: 'oppfinnelser',
    name: 'Oppfinnelser',
    frontiers: [
      'Rask prototyping med rimelig verktøy',
      'Modulær maskinvare med åpne grensesnitt',
      'Reparerbarhet som designkrav',
      'Sensorfusjon i småskalaprodukter',
      'Produksjon i små serier lokalt'
    ],
    problems: [
      'veien fra prototype til sertifisert produkt er ukjent for de fleste',
      'komponentvalg låser deg til én leverandør',
      'testing mot standarder oppdages for sent',
      'produksjonsklare tegninger mangler ofte helt',
      'kostnadsestimater bommer med en faktor'
    ],
    opportunities: [
      'sertifiseringsveiviser for maskinvaregründere',
      'komponentbibliotek med dokumentert alternativ',
      'testtjeneste for førsertifisering',
      'designgjennomgang som fastprisleveranse',
      'produksjonsformidling til lokale verksteder'
    ],
    stack: ['KiCad', 'FreeCAD', 'BOM-verktøy', 'EMC-test', 'DFM']
  },
  {
    id: 'automasjon',
    name: 'Automasjon',
    frontiers: [
      'Dokumentflyt uten manuell punching',
      'Prosessgjenkjenning fra faktiske klikkstrømmer',
      'Robuste integrasjoner mot gamle systemer',
      'Menneskelig godkjenning som førsteklasses steg',
      'Selvreparerende automatiseringer'
    ],
    problems: [
      'automatisering ryker når skjermbildet endres',
      'prosessen er ikke dokumentert før noen forsøker å automatisere den',
      'gevinsten måles aldri etter innføring',
      'unntakshåndtering utgjør mesteparten av arbeidet',
      'eierskap forsvinner når konsulenten drar'
    ],
    opportunities: [
      'prosesskartlegging som forprosjekt med fast pris',
      'unntakshåndtering som eget produkt',
      'gevinstmåling innebygd og rapportert månedlig',
      'integrasjonsadaptere mot vanlige norske fagsystemer',
      'vedlikeholdsabonnement med SLA på oppetid'
    ],
    stack: ['workflow-motor', 'kø-system', 'OCR', 'API-adaptere', 'observability']
  },
  {
    id: 'programmering',
    name: 'Programmering',
    frontiers: [
      'Kodegenerering med verifisert byggesteg',
      'Typedrevet refaktorering i stor skala',
      'Inkrementelle byggesystemer',
      'Testgenerering fra faktisk produksjonstrafikk',
      'Migrering mellom rammeverk som verktøystøttet prosess'
    ],
    problems: [
      'gjennomgang av generert kode blir flaskehalsen',
      'flakete tester undergraver tilliten til CI',
      'avhengighetsgrafer er umulige å revidere manuelt',
      'dokumentasjon divergerer fra koden umiddelbart',
      'ytelsesregresjoner oppdages i produksjon'
    ],
    opportunities: [
      'gjennomgangsverktøy som prioriterer risikofylte differ',
      'flakethetsdeteksjon som CI-tillegg',
      'migreringsverktøy solgt per rammeverkspar',
      'dokumentasjon generert fra tester som kontrakt',
      'ytelsesbudsjett håndhevet i pipeline'
    ],
    stack: ['AST-verktøy', 'CI', 'coverage', 'benchmark-harness', 'LSP']
  },
  {
    id: 'open-source',
    name: 'Open Source',
    frontiers: [
      'Bærekraftig finansiering av vedlikeholdere',
      'Forsyningskjedesikkerhet med signerte artefakter',
      'Lisensendringer og gafler som mønster',
      'Styringsmodeller som overlever grunnleggeren',
      'Dokumentasjon som førstelinjes produktflate'
    ],
    problems: [
      'kritiske biblioteker vedlikeholdes av én person',
      'sikkerhetsvarsler drukner i støy',
      'bidrag krever kontekst nykommere ikke har',
      'lisenskompatibilitet forstås ikke av brukerne',
      'kommersielle aktører høster uten å bidra'
    ],
    opportunities: [
      'støttet distribusjon av populære biblioteker',
      'triagering av sikkerhetsvarsler som tjeneste',
      'onboarding-verktøy for nye bidragsytere',
      'lisensrevisjon automatisert for bedrifter',
      'vedlikeholdsavtaler formidlet gjennom plattform'
    ],
    stack: ['SBOM', 'sigstore', 'CI-matriser', 'docs-as-code', 'sponsing']
  },
  {
    id: 'sikkerhet',
    name: 'Sikkerhet',
    frontiers: [
      'Identitet for maskiner og agenter',
      'Forsyningskjedeangrep mot byggesystemer',
      'Deteksjon basert på adferd framfor signaturer',
      'Post-kvante kryptografi i praksis',
      'Sikkerhet for modell- og promptlag'
    ],
    problems: [
      'legitimasjon lekker gjennom logger og verktøy',
      'varselmengden overgår kapasiteten til å svare',
      'små virksomheter har ingen sikkerhetsfunksjon i det hele tatt',
      'tredjepartsrisiko kartlegges med spørreskjema',
      'gjenoppretting testes aldri før den trengs'
    ],
    opportunities: [
      'hemmelighetsrotasjon som administrert tjeneste',
      'varseltriagering med målt falsk positiv-rate',
      'sikkerhetsgrunnpakke for SMB til fast månedspris',
      'kontinuerlig leverandørovervåking framfor årlig skjema',
      'gjenopprettingsøvelser som abonnement'
    ],
    stack: ['SIEM', 'OIDC', 'mTLS', 'SBOM', 'hemmelighetsstyring']
  },
  {
    id: 'romfart',
    name: 'Romfart',
    frontiers: [
      'Nedlink og prosessering av jordobservasjonsdata',
      'Prosessering om bord for båndbreddesparing',
      'Sporing av romsøppel',
      'Smallsat-konstellasjoner for nisjeformål',
      'Bakkestasjon som skytjeneste'
    ],
    problems: [
      'rådata er ubrukelige uten tung forbehandling',
      'nedlinkkapasitet er den reelle begrensningen',
      'frekvenskoordinering er treg og byråkratisk',
      'tidsserier fra ulike sensorer er ikke sammenlignbare',
      'oppskytingsvinduer styrer hele prosjektplanen'
    ],
    opportunities: [
      'analyseklare datasett solgt per bruksområde',
      'prosessering om bord som lisensiert programvare',
      'kollisjonsvarsling for mindre operatører',
      'kalibreringstjeneste på tvers av sensorer',
      'delt bakkestasjonkapasitet'
    ],
    stack: ['CCSDS', 'GDAL', 'STAC', 'orbitmekanikk', 'edge-prosessering']
  },
  {
    id: 'biologi',
    name: 'Biologi',
    frontiers: [
      'Proteindesign med generative modeller',
      'Miljø-DNA for artsovervåking',
      'Presisjonsfermentering',
      'Laboratorieautomasjon i småskala',
      'Bioinformatikk med reproduserbare pipelines'
    ],
    problems: [
      'våtlabbsyklusen begrenser iterasjonshastigheten',
      'reproduserbarhet svikter mellom laboratorier',
      'protokoller lever i fritekst og hoder',
      'datamengder overgår lokal lagringskapasitet',
      'regulatorisk vei for nye organismer er uklar'
    ],
    opportunities: [
      'protokoller som maskinlesbart format',
      'eDNA-overvåking solgt til forvaltning',
      'reproduserbarhetsrevisjon som tjeneste',
      'pipelinehosting for mindre forskningsgrupper',
      'automatisering av rutineoppgaver i småskalalab'
    ],
    stack: ['Nextflow', 'AlphaFold-derivater', 'LIMS', 'sekvensdb', 'labrobotikk']
  },
  {
    id: 'nevrovitenskap',
    name: 'Nevrovitenskap',
    frontiers: [
      'Ikke-invasive grensesnitt med praktisk båndbredde',
      'Søvnstadier målt utenfor laboratoriet',
      'Nevromodulering med lukket sløyfe',
      'Storskala kartlegging av nevrale kretser',
      'Kognitiv belastning målt i arbeidssituasjon'
    ],
    problems: [
      'signalkvalitet utenfor labben er ustabil',
      'individuelle forskjeller dominerer gruppeeffekter',
      'markedsføringspåstander løper foran evidensen',
      'kalibrering per bruker er for tidkrevende',
      'langtidsdata mangler nesten helt'
    ],
    opportunities: [
      'kalibreringsfri signalbehandling som lisens',
      'evidensvurdering av forbrukerprodukter',
      'søvnmåling for arbeidshelse i skiftarbeid',
      'plattform for langtidsstudier',
      'åpne referansedatasett med betalt verktøylag'
    ],
    stack: ['EEG', 'signalbehandling', 'MNE', 'sanntidsfiltre', 'studiedesign']
  },
  {
    id: 'okonomi',
    name: 'Økonomi',
    frontiers: [
      'Sanntidsindikatorer fra transaksjonsdata',
      'Prisdynamikk under vedvarende inflasjon',
      'Betalingsinfrastruktur på tvers av landegrenser',
      'Kredittvurdering med alternative data',
      'Måling av produktivitetseffekter fra automatisering'
    ],
    problems: [
      'offisiell statistikk kommer med for lang forsinkelse',
      'mikrodata er utilgjengelig for små aktører',
      'modeller feiler ved regimeskifter',
      'alternative data har skjeve utvalg',
      'transparens ofres for prediktiv kraft'
    ],
    opportunities: [
      'ledende indikatorer solgt til bransjeorganisasjoner',
      'prisovervåking som konkurranseverktøy',
      'kredittmodeller med forklaringsplikt innebygd',
      'benchmarking for SMB mot egen bransje',
      'datadeling med personvernbevarende aggregering'
    ],
    stack: ['tidsserie', 'panel-økonometri', 'ETL', 'anonymisering', 'visualisering']
  },
  {
    id: 'smabedrifter',
    name: 'Småbedrifter',
    frontiers: [
      'Automatisert bokføring fra kildebilag',
      'Prising basert på faktisk lønnsomhet per kunde',
      'Rekruttering uten HR-avdeling',
      'Digital tilstedeværelse som vedlikeholdes selv',
      'Likviditetsstyring med kort horisont'
    ],
    problems: [
      'administrasjon spiser fakturerbar tid',
      'systemer snakker ikke sammen',
      'ingen ser lønnsomhet per oppdrag før året er omme',
      'innkjøpsbeslutninger tas uten sammenligningsgrunnlag',
      'kompetanse forsvinner når én person slutter'
    ],
    opportunities: [
      'lønnsomhet per oppdrag som enkelt dashbord',
      'integrasjonspakke mellom vanlige norske SMB-systemer',
      'tilbudsgenerator med innebygd kalkyle',
      'dokumentert arbeidsprosess som leveranse',
      'likviditetsvarsling koblet mot bankdata'
    ],
    stack: ['regnskaps-API', 'PSD2', 'e-faktura', 'CRM', 'rapportering']
  },
  {
    id: 'kunst',
    name: 'Kunst',
    frontiers: [
      'Generative verktøy i profesjonell produksjonsflyt',
      'Proveniens og attribusjon for digitale verk',
      'Stedsspesifikke installasjoner med sensorikk',
      'Publikumsdata uten overvåkning',
      'Distribusjon utenom plattformmonopolene'
    ],
    problems: [
      'opphavsrett til treningsdata er uavklart',
      'inntektsfordeling favoriserer plattformen',
      'oppdagelse skjer gjennom algoritmer kunstneren ikke styrer',
      'arkivering av digitale verk er ikke løst',
      'produksjonskostnad synker, oppmerksomhet blir knapphetsgodet'
    ],
    opportunities: [
      'proveniensmerking som verktøy for gallerier',
      'direktesalgskanal med lave gebyrer',
      'produksjonsverktøy tilpasset små studioer',
      'arkivtjeneste for digitale verk',
      'kuratering som betalt redaksjonell tjeneste'
    ],
    stack: ['C2PA', 'diffusjonsmodeller', 'fargestyring', 'DAM', 'betalingsløsning']
  }
];

/** Verdikategorier brukt av Master Agent til å balansere dagens portefølje. */
export const researchAngles = [
  { id: 'now', label: 'Hva skjer nå', horizon: '0-6 mnd' },
  { id: 'gap', label: 'Åpent gap', horizon: '6-18 mnd' },
  { id: 'contrarian', label: 'Kontrært syn', horizon: '12-36 mnd' },
  { id: 'infra', label: 'Infrastrukturbehov', horizon: '6-24 mnd' },
  { id: 'regulatory', label: 'Regulatorisk driver', horizon: '12-48 mnd' }
];
