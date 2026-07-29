/**
 * Frøkorpus for Agent 2 (GitHub Hunter).
 *
 * Dette er reelle, eksisterende repositories. Vi lagrer bevisst IKKE stjernetall
 * eller aktivitetstall her — de ville vært utdaterte i det øyeblikket filen ble
 * skrevet. `tier` er en grov, menneskesatt forventning som brukes til sortering
 * kun når live-metrikker mangler, og resultatet merkes da `estimated: true`.
 *
 * Når GitHub API er tilgjengelig (se core/github.js) overskrives tier-sortering
 * av faktiske stars/pushed_at/åpne issues.
 */

/** tier: 1 = fundament i sitt økosystem, 2 = etablert, 3 = spesialisert/nyere */
export const repoSeeds = [
  // --- Voice ---
  { slug: 'openai/whisper', category: 'Voice', tier: 1, note: 'Referansemodell for transkripsjon' },
  { slug: 'ggerganov/whisper.cpp', category: 'Voice', tier: 1, note: 'Whisper i C/C++, kjører på CPU og edge' },
  { slug: 'SYSTRAN/faster-whisper', category: 'Voice', tier: 2, note: 'CTranslate2-reimplementasjon, mye raskere' },
  { slug: 'coqui-ai/TTS', category: 'Voice', tier: 2, note: 'Talesyntese med stemmekloning' },
  { slug: 'rhasspy/piper', category: 'Voice', tier: 2, note: 'Rask lokal TTS for små enheter' },
  { slug: 'alphacep/vosk-api', category: 'Voice', tier: 2, note: 'Offline gjenkjenning, mange språk' },
  { slug: 'm-bain/whisperX', category: 'Voice', tier: 3, note: 'Ordnivå-tidsstempler og diarisering' },
  { slug: 'speechbrain/speechbrain', category: 'Voice', tier: 2, note: 'Forskningsverktøykasse for tale' },

  // --- Speech (samtale/sanntid) ---
  { slug: 'pipecat-ai/pipecat', category: 'Speech', tier: 3, note: 'Rammeverk for sanntids taleagenter' },
  { slug: 'espnet/espnet', category: 'Speech', tier: 2, note: 'End-to-end talebehandling' },
  { slug: 'pyannote/pyannote-audio', category: 'Speech', tier: 2, note: 'Talerdiarisering' },
  { slug: 'snakers4/silero-vad', category: 'Speech', tier: 3, note: 'Lettvekts stemmeaktivitetsdeteksjon' },

  // --- Vision (generativ bilde) ---
  { slug: 'comfyanonymous/ComfyUI', category: 'Vision', tier: 1, note: 'Nodebasert pipeline for bildegenerering' },
  { slug: 'Stability-AI/stablediffusion', category: 'Vision', tier: 2, note: 'Referanseimplementasjon' },
  { slug: 'huggingface/diffusers', category: 'Vision', tier: 1, note: 'Diffusjonsmodeller som bibliotek' },
  { slug: 'AUTOMATIC1111/stable-diffusion-webui', category: 'Vision', tier: 1, note: 'Bredt brukt grensesnitt' },
  { slug: 'danielgatis/rembg', category: 'Vision', tier: 3, note: 'Bakgrunnsfjerning som verktøy' },
  { slug: 'facebookresearch/segment-anything', category: 'Vision', tier: 1, note: 'Segmentering uten finjustering' },

  // --- Computer Vision (deteksjon/geometri) ---
  { slug: 'opencv/opencv', category: 'Computer Vision', tier: 1, note: 'Grunnmuren i praktisk bildebehandling' },
  { slug: 'ultralytics/ultralytics', category: 'Computer Vision', tier: 1, note: 'YOLO-familien, ferdig treningsløype' },
  { slug: 'roboflow/supervision', category: 'Computer Vision', tier: 2, note: 'Verktøy rundt deteksjon og sporing' },
  { slug: 'IDEA-Research/GroundingDINO', category: 'Computer Vision', tier: 3, note: 'Deteksjon styrt av tekst' },
  { slug: 'open-mmlab/mmdetection', category: 'Computer Vision', tier: 2, note: 'Modellbibliotek for deteksjon' },
  { slug: 'cvat-ai/cvat', category: 'Computer Vision', tier: 2, note: 'Annotering i produksjonskvalitet' },
  { slug: 'albumentations-team/albumentations', category: 'Computer Vision', tier: 2, note: 'Augmentering med god ytelse' },
  { slug: 'colmap/colmap', category: 'Computer Vision', tier: 2, note: 'Structure-from-motion' },
  { slug: 'graphdeco-inria/gaussian-splatting', category: 'Computer Vision', tier: 3, note: '3D-rekonstruksjon i sanntid' },

  // --- Agents ---
  { slug: 'langchain-ai/langchain', category: 'Agents', tier: 1, note: 'Bredt økosystem, tung abstraksjon' },
  { slug: 'langchain-ai/langgraph', category: 'Agents', tier: 2, note: 'Grafbasert kontrollflyt for agenter' },
  { slug: 'microsoft/autogen', category: 'Agents', tier: 2, note: 'Multi-agent samtalemønstre' },
  { slug: 'crewAIInc/crewAI', category: 'Agents', tier: 2, note: 'Rollebaserte agentteam' },
  { slug: 'Significant-Gravitas/AutoGPT', category: 'Agents', tier: 2, note: 'Tidlig autonom agent, stort community' },
  { slug: 'geekan/MetaGPT', category: 'Agents', tier: 3, note: 'Agenter med programvareroller' },
  { slug: 'All-Hands-AI/OpenHands', category: 'Agents', tier: 2, note: 'Agent som utvikler i eget miljø' },
  { slug: 'SWE-agent/SWE-agent', category: 'Agents', tier: 3, note: 'Agent-grensesnitt mot kodebaser' },
  { slug: 'browser-use/browser-use', category: 'Agents', tier: 3, note: 'Nettleserstyring for agenter' },
  { slug: 'BerriAI/litellm', category: 'Agents', tier: 2, note: 'Ett API mot mange modellleverandører' },

  // --- Automation ---
  { slug: 'n8n-io/n8n', category: 'Automation', tier: 1, note: 'Arbeidsflyt med mange integrasjoner' },
  { slug: 'activepieces/activepieces', category: 'Automation', tier: 3, note: 'Åpent alternativ til lukkede flyter' },
  { slug: 'windmill-labs/windmill', category: 'Automation', tier: 3, note: 'Skript som interne verktøy' },
  { slug: 'apache/airflow', category: 'Automation', tier: 1, note: 'Standard for batch-orkestrering' },
  { slug: 'PrefectHQ/prefect', category: 'Automation', tier: 2, note: 'Dataflyt med god feilhåndtering' },
  { slug: 'temporalio/temporal', category: 'Automation', tier: 2, note: 'Holdbare arbeidsflyter' },
  { slug: 'microsoft/playwright', category: 'Automation', tier: 1, note: 'Nettleserautomasjon og test' },
  { slug: 'puppeteer/puppeteer', category: 'Automation', tier: 2, note: 'Chromium-styring' },
  { slug: 'huginn/huginn', category: 'Automation', tier: 3, note: 'Agenter som overvåker og varsler' },

  // --- OCR ---
  { slug: 'tesseract-ocr/tesseract', category: 'OCR', tier: 1, note: 'Klassikeren, mange språk' },
  { slug: 'PaddlePaddle/PaddleOCR', category: 'OCR', tier: 1, note: 'Sterk på tabeller og layout' },
  { slug: 'JaidedAI/EasyOCR', category: 'OCR', tier: 2, note: 'Enkel API-flate' },
  { slug: 'mindee/doctr', category: 'OCR', tier: 3, note: 'Dokumentforståelse ende-til-ende' },
  { slug: 'VikParuchuri/surya', category: 'OCR', tier: 3, note: 'Layoutanalyse og lesorden' },
  { slug: 'VikParuchuri/marker', category: 'OCR', tier: 3, note: 'PDF til markdown med struktur' },
  { slug: 'opendatalab/MinerU', category: 'OCR', tier: 3, note: 'Uthenting fra vitenskapelige PDF-er' },
  { slug: 'ocrmypdf/OCRmyPDF', category: 'OCR', tier: 2, note: 'Legger søkbart tekstlag i PDF' },

  // --- Search ---
  { slug: 'meilisearch/meilisearch', category: 'Search', tier: 1, note: 'Rask, enkel å drifte' },
  { slug: 'typesense/typesense', category: 'Search', tier: 2, note: 'Typotolerant søk' },
  { slug: 'quickwit-oss/quickwit', category: 'Search', tier: 3, note: 'Søk over objektlagring' },
  { slug: 'elastic/elasticsearch', category: 'Search', tier: 1, note: 'Bransjestandard, tung drift' },
  { slug: 'opensearch-project/OpenSearch', category: 'Search', tier: 2, note: 'Apache-lisensiert gaffel' },
  { slug: 'valeriansaliou/sonic', category: 'Search', tier: 3, note: 'Minimal ressursbruk' },
  { slug: 'zincsearch/zincsearch', category: 'Search', tier: 3, note: 'Lettvekts alternativ' },

  // --- LLM ---
  { slug: 'ggml-org/llama.cpp', category: 'LLM', tier: 1, note: 'Lokal inferens overalt' },
  { slug: 'ollama/ollama', category: 'LLM', tier: 1, note: 'Enkleste vei til lokale modeller' },
  { slug: 'vllm-project/vllm', category: 'LLM', tier: 1, note: 'Gjennomstrømning i produksjon' },
  { slug: 'huggingface/transformers', category: 'LLM', tier: 1, note: 'Modellhub-integrasjon' },
  { slug: 'sgl-project/sglang', category: 'LLM', tier: 3, note: 'Strukturert generering og ytelse' },
  { slug: 'unslothai/unsloth', category: 'LLM', tier: 3, note: 'Finjustering med lite minne' },
  { slug: 'hiyouga/LLaMA-Factory', category: 'LLM', tier: 2, note: 'Treningsoppsett uten mye kode' },
  { slug: 'mudler/LocalAI', category: 'LLM', tier: 2, note: 'Drop-in API lokalt' },
  { slug: 'oobabooga/text-generation-webui', category: 'LLM', tier: 2, note: 'Eksperimentgrensesnitt' },

  // --- RAG ---
  { slug: 'run-llama/llama_index', category: 'RAG', tier: 1, note: 'Indeksering og spørring' },
  { slug: 'qdrant/qdrant', category: 'RAG', tier: 1, note: 'Vektordatabase i Rust' },
  { slug: 'chroma-core/chroma', category: 'RAG', tier: 2, note: 'Lav terskel for prototyper' },
  { slug: 'weaviate/weaviate', category: 'RAG', tier: 2, note: 'Hybrid søk innebygd' },
  { slug: 'pgvector/pgvector', category: 'RAG', tier: 1, note: 'Vektorer der dataene allerede er' },
  { slug: 'deepset-ai/haystack', category: 'RAG', tier: 2, note: 'Pipelines med evaluering' },
  { slug: 'infiniflow/ragflow', category: 'RAG', tier: 3, note: 'Dokumentforståelse foran henting' },
  { slug: 'Mintplex-Labs/anything-llm', category: 'RAG', tier: 3, note: 'Ferdig applikasjon over egne data' },
  { slug: 'mem0ai/mem0', category: 'RAG', tier: 3, note: 'Hukommelseslag for agenter' },

  // --- Swift ---
  { slug: 'pointfreeco/swift-composable-architecture', category: 'Swift', tier: 1, note: 'Testbar tilstandshåndtering' },
  { slug: 'vapor/vapor', category: 'Swift', tier: 2, note: 'Server-side Swift' },
  { slug: 'Alamofire/Alamofire', category: 'Swift', tier: 1, note: 'Nettverkslag, svært utbredt' },
  { slug: 'apple/swift-nio', category: 'Swift', tier: 2, note: 'Asynkron nettverksmotor' },
  { slug: 'realm/SwiftLint', category: 'Swift', tier: 1, note: 'Stilhåndheving i CI' },
  { slug: 'ml-explore/mlx-swift', category: 'Swift', tier: 3, note: 'Maskinlæring på Apple silicon' },
  { slug: 'huggingface/swift-transformers', category: 'Swift', tier: 3, note: 'Modeller på enhet' },

  // --- React ---
  { slug: 'facebook/react', category: 'React', tier: 1, note: 'Selve rammeverket' },
  { slug: 'vercel/next.js', category: 'React', tier: 1, note: 'Full-stack standardvalg' },
  { slug: 'TanStack/query', category: 'React', tier: 1, note: 'Serverstate uten boilerplate' },
  { slug: 'pmndrs/zustand', category: 'React', tier: 2, note: 'Minimal tilstandshåndtering' },
  { slug: 'shadcn-ui/ui', category: 'React', tier: 1, note: 'Komponenter du eier selv' },
  { slug: 'vitejs/vite', category: 'React', tier: 1, note: 'Byggverktøy med rask HMR' },
  { slug: 'react-hook-form/react-hook-form', category: 'React', tier: 2, note: 'Skjema med få rerender' },
  { slug: 'remix-run/react-router', category: 'React', tier: 1, note: 'Ruting og datainnlasting' },

  // --- Python ---
  { slug: 'astral-sh/ruff', category: 'Python', tier: 1, note: 'Linting i millisekunder' },
  { slug: 'astral-sh/uv', category: 'Python', tier: 1, note: 'Pakke- og miljøhåndtering' },
  { slug: 'fastapi/fastapi', category: 'Python', tier: 1, note: 'API-er med typevalidering' },
  { slug: 'pydantic/pydantic', category: 'Python', tier: 1, note: 'Datamodellering og validering' },
  { slug: 'pola-rs/polars', category: 'Python', tier: 1, note: 'Dataframes med god ytelse' },
  { slug: 'streamlit/streamlit', category: 'Python', tier: 2, note: 'Rask vei til datagrensesnitt' },
  { slug: 'pytest-dev/pytest', category: 'Python', tier: 1, note: 'Testrammeverket' },
  { slug: 'django/django', category: 'Python', tier: 1, note: 'Batteries-included web' },

  // --- Rust ---
  { slug: 'BurntSushi/ripgrep', category: 'Rust', tier: 1, note: 'Søk som satte ny standard' },
  { slug: 'tokio-rs/tokio', category: 'Rust', tier: 1, note: 'Asynkron kjøretid' },
  { slug: 'tokio-rs/axum', category: 'Rust', tier: 2, note: 'Web-rammeverk på tokio' },
  { slug: 'tauri-apps/tauri', category: 'Rust', tier: 1, note: 'Skrivebordsapper med lite fotavtrykk' },
  { slug: 'serde-rs/serde', category: 'Rust', tier: 1, note: 'Serialisering, brukt overalt' },
  { slug: 'clap-rs/clap', category: 'Rust', tier: 1, note: 'CLI-argumenter' },
  { slug: 'sharkdp/fd', category: 'Rust', tier: 2, note: 'Filsøk med god standardoppførsel' },
  { slug: 'rustdesk/rustdesk', category: 'Rust', tier: 2, note: 'Fjernskrivebord, selvhostet' },

  // --- MCP ---
  { slug: 'modelcontextprotocol/servers', category: 'MCP', tier: 1, note: 'Referanseservere' },
  { slug: 'modelcontextprotocol/python-sdk', category: 'MCP', tier: 1, note: 'Python-implementasjon' },
  { slug: 'modelcontextprotocol/typescript-sdk', category: 'MCP', tier: 1, note: 'TypeScript-implementasjon' },
  { slug: 'modelcontextprotocol/inspector', category: 'MCP', tier: 2, note: 'Feilsøking av servere' },
  { slug: 'punkpeye/awesome-mcp-servers', category: 'MCP', tier: 3, note: 'Oversikt over økosystemet' }
];

/** Vurderingsakser fra oppdraget, med vekt brukt i sorteringen. */
export const repoRankingAxes = [
  { id: 'stars', label: 'Stars', weight: 0.15 },
  { id: 'activity', label: 'Aktivitet', weight: 0.25 },
  { id: 'community', label: 'Community', weight: 0.15 },
  { id: 'license', label: 'Lisens', weight: 0.15 },
  { id: 'docs', label: 'Dokumentasjon', weight: 0.10 },
  { id: 'prototype', label: 'Prototype-potensial', weight: 0.20 }
];

/** Lisenser rangert etter hvor fritt vi kan bygge kommersielt oppå. */
export const licensePermissiveness = {
  MIT: 1.0,
  'Apache-2.0': 1.0,
  'BSD-3-Clause': 0.95,
  'BSD-2-Clause': 0.95,
  ISC: 0.95,
  'MPL-2.0': 0.7,
  'LGPL-3.0': 0.55,
  'GPL-3.0': 0.35,
  'AGPL-3.0': 0.2,
  'BUSL-1.1': 0.15,
  UNKNOWN: 0.4
};
