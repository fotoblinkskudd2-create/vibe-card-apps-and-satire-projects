# 🎴 Vibe Card Apps & Satire Projects

**Multi-System Input Fetcher for Satirical Card Generation**

Generate hilarious, satirical cards by combining data from four different mock systems: Weather, News, Crypto, and Jokes — now with input intelligence, a rarity system, and persistent card storage.

## 🎯 Features

- **Multi-System Integration**: Fetches data from 4 concurrent systems with per-system fallbacks — one system failing never sinks the card
- **Input Intelligence**: Every input is analyzed for category (crypto/tech/weather/finance/existential), intensity, and given a deterministic seed so satire matches what you typed
- **Rarity System**: Cards roll common 🎴, rare 💠, epic 🔮, or legendary 🌟
- **Persistent Storage**: Cards survive restarts via a JSON-file-backed store with capped size
- **Rate Limiting**: Sliding-window limiter protects the API (30 req/min per client by default)
- **Interactive Web UI**: History, live stats, rarity styling, copy and delete actions
- **Zero-dependency test suite**: 27 tests on `node:test`

## 🏗️ Architecture

### Backend (Node.js/Express)
- `server.js` — Express app factory + entrypoint
- `lib/cardGenerator.js` — resilient multi-system fetch + rarity-based card generation
- `lib/analyzer.js` — input analysis: category detection, intensity, seeded RNG
- `lib/systemFetchers.js` — input-aware fetchers for each system
- `lib/databases.js` — mock data, category content, offline fallbacks
- `lib/store.js` — JSON-file-backed card store with serialized writes
- `lib/rateLimiter.js` — sliding-window in-memory rate limiter
- `lib/config.js` — env-driven configuration

### Frontend (HTML/CSS/JS)
- `public/index.html` — Main UI
- `public/style.css` — Responsive styling incl. rarity themes
- `public/app.js` — Client-side logic: history, stats, card actions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (ES modules + global fetch)

### Installation

```bash
npm install
```

### Running the Server

```bash
npm run dev
```

The server starts on `http://localhost:3000` (override with `PORT`).

### Running Tests

```bash
npm test
```

### Configuration (environment variables)

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP port |
| `HOST` | `0.0.0.0` | Bind address |
| `DATA_DIR` | `./data` | Where cards are persisted |
| `RATE_LIMIT_MAX` | `30` | Max API requests per minute per client |

## 📡 API Endpoints

### `POST /api/card`
Generates a satirical card and persists it. Input is required, max 200 characters.

**Request:** `{ "input": "Your input text here" }`

**Response (201):**
```json
{
  "id": "7c12a0a1-f00c-4b44-99c3-8fc7511a4469",
  "input": "Bitcoin AI startup",
  "card": "🚀 Product launch: \"Bitcoin AI startup\" 2.0 — ...",
  "rarity": "common",
  "rarityEmoji": "🎴",
  "category": "tech",
  "intensity": 0.1,
  "degraded": [],
  "timestamp": "2026-07-21T13:25:33.529Z",
  "sources": {
    "weather": "WeatherVibe™ API",
    "news": "NewsBlitz™ Feed",
    "crypto": "CryptoSatire™ Exchange",
    "joke": "JokeDB™ v3.14"
  }
}
```

### `GET /api/cards?limit=50&offset=0`
Returns persisted card history, newest first: `{ "cards": [...], "total": 12 }`

### `DELETE /api/cards/:id`
Deletes a card. `204` on success, `404` if unknown.

### `GET /api/stats`
Collection aggregates: totals, counts by rarity and category, newest/oldest timestamps.

### `GET /api/analyze?input=...`
Previews how an input will be analyzed (category, intensity, word count) without generating a card.

### `GET /api/systems`
Returns information about all connected systems.

### `GET /api/health`
Health check with uptime and stored-card count.

## 🎨 How It Works

1. **User Input**: User enters text in the web UI
2. **Analysis**: Input is hashed to a deterministic seed; category and intensity are detected
3. **Multi-System Fetch**: All 4 systems are queried in parallel with `Promise.allSettled()` — a failing system is replaced by its offline fallback and reported in `degraded`
4. **Card Generation**: Templates are pooled (category-matched templates get double weight), one is picked with the seeded RNG, and a rarity is rolled
5. **Persistence**: The card is saved to the JSON store (capped at 500 cards)
6. **Display**: Card renders in the UI with rarity styling, sources, and actions

## 🔧 Development

### Project Structure
```
vibe-card-apps-and-satire-projects/
├── server.js                    # App factory + entrypoint
├── lib/
│   ├── analyzer.js             # Input intelligence
│   ├── cardGenerator.js        # Fetch orchestration + generation
│   ├── systemFetchers.js       # System fetch functions
│   ├── databases.js            # Mock data + fallbacks
│   ├── store.js                # Persistent card store
│   ├── rateLimiter.js          # Rate limiting middleware
│   └── config.js               # Configuration
├── public/
│   ├── index.html              # Frontend
│   ├── style.css               # Styling
│   └── app.js                  # Client logic
├── test/                        # node:test suite
│   ├── analyzer.test.js
│   ├── cardGenerator.test.js
│   ├── store.test.js
│   ├── rateLimiter.test.js
│   └── api.test.js
├── package.json
└── README.md
```

### Adding New Systems

1. Add data (and an offline fallback) to `lib/databases.js`
2. Create a fetcher function in `lib/systemFetchers.js`
3. Add the system to `SYSTEMS` and the `Promise.allSettled` list in `lib/cardGenerator.js`
4. Add satire templates in `buildTemplates()`
5. List the system in `server.js` `/api/systems`

### Adding New Categories

1. Add keywords to `CATEGORY_KEYWORDS` in `lib/analyzer.js`
2. Add category headlines in `lib/databases.js` and templates in `lib/cardGenerator.js`

## 🎭 Example Outputs

```
🚀 Product launch: "Bitcoin AI startup" 2.0 — now with cloudy with a 100% chance of confusion. Early reviews: "cautiously optimistic". Roadmap: things will happen.

📉 "DOGE" analysis complete: HODL at $69420, hype level "maximum FOMO". Recommendation: TO THE MOON 🚀. Not financial advice. Definitely not.

🕳️ Deep thought: "the meaning of life". The universe responds with chaotic neutral. Forecast: probability remains constant at 50/50.
```

## 📝 License

MIT

## 🙏 Credits

Built with sarcasm and multiple APIs ⚡
