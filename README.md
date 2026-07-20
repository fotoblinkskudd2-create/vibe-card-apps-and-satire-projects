# 🎴 Vibe Card Apps & Satire Projects

**Multi-System Input Fetcher for Satirical Card Generation**

Generate hilarious, satirical cards by combining data from four different mock systems: Weather, News, Crypto, and Jokes.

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

### `POST /api/shuffle`
Smart Shuffle™: weaves sponsored content into any heartfelt text you provide.
Because nothing you feel should go unmonetized.

**Request:**
```json
{
  "input": "I paint with blood and sweat. Art is not a product."
}
```

**Response:**
```json
{
  "id": 1234567890,
  "input": "I paint with blood and sweat. Art is not a product.",
  "segments": [
    { "type": "original", "text": "I paint with blood and sweat." },
    { "type": "original", "text": "Art is not a product." },
    {
      "type": "ad",
      "text": "Your inner monologue will resume after these messages.",
      "sponsor": "VibeCommerce™ — the platform that keeps your rebellion scalable"
    }
  ],
  "stats": {
    "originalSentences": 2,
    "adsWoven": 1,
    "authenticityScore": "31% you, 69% sponsors"
  },
  "premium": {
    "pitch": "Go Premium and we'll remove these ads. New ads sold separately.",
    "price": "$14.23/mo"
  },
  "timestamp": "2024-01-15T10:30:00.000Z",
  "sources": {
    "ads": "SmartShuffle™ Ad Network",
    "premium": "SmartShuffle™ Premium Desk"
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

### Smart Shuffle™ System
- Splits your text into sentences and weaves an ad break after every couple of them
- Sponsored interruptions from a rotating cast of fake brands
- Authenticity score tracking how much of your message is still yours
- Premium upsell that removes nothing

## 🔧 Development

### Project Structure
```
vibe-card-apps-and-satire-projects/
├── server.js                    # Main server
├── lib/
│   ├── cardGenerator.js        # Card generation logic
│   ├── smartShuffle.js         # Smart Shuffle™ ad-weaving logic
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
