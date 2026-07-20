# 🎴 Vibe Card Apps & Satire Projects

**Multi-System Input Fetcher for Satirical Card Generation**

Generate hilarious, satirical cards by combining data from four different mock systems: Weather, News, Crypto, and Jokes.

## 🧘 CalmCore (nytt!)

En rolig, minimalistisk stress-app (PWA) med fire sider – Hjem (mood-slider + affirmasjoner), Pust (1-4-7, 4-7-8 og box breathing med animasjon), Journal (med varm respons fra CalmClaw) og Støtte (chat). Dark/light-modus, all data lagres lokalt, fungerer offline.

- Kode: [`public/calmcore/`](public/calmcore/)
- Kjør: `npm run dev` og åpne `http://localhost:3000/calmcore/`
- Deploy: mappen er ren statisk HTML/CSS/JS og kan legges rett på Netlify, Vercel, GitHub Pages e.l.
- Valgfritt: koble chat/journal mot et ekte OpenClaw-endepunkt under «⚙️ Koble til OpenClaw» på Støtte-siden.

## 🦀 OpenClaw-prompter

Ferdige multi-agent-prompter (KlimaGuard Swarm, PowerSovereign Claw, VitalLegacy AI, GeoShield Intelligence, ResilientHub) ligger i [`openclaw-prompts/`](openclaw-prompts/), inkludert et Notion-klart samledokument: [`openclaw-prompts/mine-prototyper-uke-29.md`](openclaw-prompts/mine-prototyper-uke-29.md).

## 🎯 Features

- **Multi-System Integration**: Fetches data from 4 concurrent systems
- **Satirical Card Generation**: Creates random cards combining data from all sources
- **Real-time Processing**: Async/await pattern for non-blocking operations
- **Interactive Web UI**: Beautiful, responsive frontend built with vanilla JS
- **System Info Dashboard**: View all connected systems and their descriptions

## 🏗️ Architecture

### Backend (Node.js/Express)
- `server.js` - Main Express server with API endpoints
- `lib/cardGenerator.js` - Card generation logic
- `lib/systemFetchers.js` - Fetchers for each system
- `lib/databases.js` - Mock data for all systems

### Frontend (HTML/CSS/JS)
- `public/index.html` - Main UI
- `public/style.css` - Responsive styling
- `public/app.js` - Client-side logic

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ (with ES modules support)
- npm or yarn

### Installation

```bash
npm install
```

### Running the Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### `POST /api/card`
Generates a satirical card based on user input.

**Request:**
```json
{
  "input": "Your input text here"
}
```

**Response:**
```json
{
  "id": 1234567890,
  "input": "Your input text here",
  "card": "Generated satirical text combining all systems...",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "sources": {
    "weather": "WeatherVibe™ API",
    "news": "NewsBlitz™ Feed",
    "crypto": "CryptoSatire™ Exchange",
    "joke": "JokeDB™ v3.14"
  }
}
```

### `GET /api/systems`
Returns information about all connected systems.

**Response:**
```json
{
  "systems": [
    {
      "name": "weather",
      "description": "Global weather data simulator"
    },
    // ... more systems
  ]
}
```

### `GET /api/health`
Health check endpoint.

## 🎨 How It Works

1. **User Input**: User enters text in the web UI
2. **Multi-System Fetch**: 
   - Weather System fetches location/condition/vibe
   - News System fetches headline/sentiment
   - Crypto System fetches symbol/trend/level
   - Joke System fetches setup/punchline
3. **Concurrent Execution**: All 4 systems are queried in parallel using `Promise.all()`
4. **Card Generation**: A random satire template is selected and populated with fetched data
5. **Display**: Card is rendered in the UI with all source information

## 📊 System Details

### Weather System
- Random conditions and vibes
- Mock location data based on input
- Forecasts

### News System
- Headline generator using input keywords
- Sentiment analysis (simulated)
- Trend tracking

### Crypto System
- Random cryptocurrency symbols
- Hype levels
- Market trends

### Joke System
- Setup and punchline database
- Joke categories
- Meta-humor support

## 🔧 Development

### Project Structure
```
vibe-card-apps-and-satire-projects/
├── server.js                    # Main server
├── lib/
│   ├── cardGenerator.js        # Card generation logic
│   ├── systemFetchers.js       # System fetch functions
│   └── databases.js            # Mock data
├── public/
│   ├── index.html              # Frontend
│   ├── style.css               # Styling
│   └── app.js                  # Client logic
├── package.json
└── README.md
```

### Adding New Systems

1. Add data to `lib/databases.js`
2. Create fetcher function in `lib/systemFetchers.js`
3. Update `fetchFromMultipleSystems()` in `lib/cardGenerator.js`
4. Add satire template in `generateCard()` function
5. List system in `server.js` `/api/systems` endpoint

## 🎭 Example Outputs

```
"AI" spotted in JavaScript! Weather there is sunny with a chance of chaos. Coincidence? I think not.

BREAKING: "Bitcoin" trends on news. Markets react: DOGE TO THE MOON 🚀. Experts baffled.

URGENT: "Startup" detected. Current vibe: aggressively optimistic. News headline: "Breaking: 'Startup' Found to Be the Solution to Everything". The simulation is accelerating.
```

## 📝 License

MIT

## 🙏 Credits

Built with sarcasm and multiple APIs ⚡
