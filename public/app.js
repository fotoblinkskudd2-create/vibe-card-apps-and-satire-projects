const cardForm = document.getElementById('cardForm');
const userInput = document.getElementById('userInput');
const generateBtn = document.getElementById('generateBtn');
const cardsContainer = document.getElementById('cardsContainer');
const systemsList = document.getElementById('systemsList');
const shuffleForm = document.getElementById('shuffleForm');
const shuffleInput = document.getElementById('shuffleInput');
const shuffleBtn = document.getElementById('shuffleBtn');

let cards = [];

// Load systems info on page load
document.addEventListener('DOMContentLoaded', () => {
  loadSystems();
});

async function loadSystems() {
  try {
    const response = await fetch('/api/systems');
    const data = await response.json();

    systemsList.innerHTML = data.systems
      .map(
        system => `
        <div class="system-card">
          <h4>${system.name}</h4>
          <p>${system.description}</p>
        </div>
      `
      )
      .join('');
  } catch (error) {
    console.error('Error loading systems:', error);
    systemsList.innerHTML = '<p>Error loading systems</p>';
  }
}

cardForm.addEventListener('submit', async e => {
  e.preventDefault();

  const input = userInput.value.trim();
  if (!input) return;

  generateBtn.disabled = true;
  generateBtn.innerHTML = '<span class="loading"></span> Generating...';

  try {
    const response = await fetch('/api/card', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ input })
    });

    if (!response.ok) {
      throw new Error('Failed to generate card');
    }

    const card = await response.json();
    cards.unshift(card);

    renderCards();
    userInput.value = '';
    userInput.focus();
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to generate card. Please try again.');
  } finally {
    generateBtn.disabled = false;
    generateBtn.innerHTML = '✨ Generate Card';
  }
});

shuffleForm.addEventListener('submit', async e => {
  e.preventDefault();

  const input = shuffleInput.value.trim();
  if (!input) return;

  shuffleBtn.disabled = true;
  shuffleBtn.innerHTML = '<span class="loading"></span> Monetizing your feelings...';

  try {
    const response = await fetch('/api/shuffle', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ input })
    });

    if (!response.ok) {
      throw new Error('Failed to generate smart shuffle');
    }

    const shuffled = await response.json();
    shuffled.isShuffle = true;
    cards.unshift(shuffled);

    renderCards();
    shuffleInput.value = '';
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to enhance your thoughts with ads. They remain tragically authentic.');
  } finally {
    shuffleBtn.disabled = false;
    shuffleBtn.innerHTML = '🎧 Enhance With Ads';
  }
});

function renderCards() {
  if (cards.length === 0) {
    cardsContainer.innerHTML =
      '<p class="empty-state">No cards generated yet. Try entering an input above!</p>';
    return;
  }

  cardsContainer.innerHTML = cards
    .map(card => (card.isShuffle ? renderShuffleCard(card) : renderSatireCard(card)))
    .join('');
}

function renderSatireCard(card) {
  return `
    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title">Generated Card</div>
          <span class="card-input">"${escapeHtml(card.input)}"</span>
        </div>
        <div class="card-time">${formatTime(card.timestamp)}</div>
      </div>
      <div class="card-content">
        ${escapeHtml(card.card)}
      </div>
      <div class="card-sources">
        <div class="source">${card.sources.weather}</div>
        <div class="source">${card.sources.news}</div>
        <div class="source">${card.sources.crypto}</div>
        <div class="source">${card.sources.joke}</div>
      </div>
    </div>
  `;
}

function renderShuffleCard(card) {
  const segments = card.segments
    .map(segment =>
      segment.type === 'ad'
        ? `
        <div class="shuffle-ad">
          <div class="shuffle-ad-label">Sponsored · woven in by Smart Shuffle™</div>
          <p>${escapeHtml(segment.text)}</p>
          <p class="shuffle-ad-sponsor">${escapeHtml(segment.sponsor)}</p>
        </div>`
        : `<p class="shuffle-original">${escapeHtml(segment.text)}</p>`
    )
    .join('');

  return `
    <div class="card shuffle-card">
      <div class="card-header">
        <div>
          <div class="card-title">🎧 Smart Shuffle™ Enhanced</div>
          <span class="card-input shuffle-badge">${escapeHtml(card.stats.authenticityScore)}</span>
        </div>
        <div class="card-time">${formatTime(card.timestamp)}</div>
      </div>
      <div class="card-content shuffle-content">
        ${segments}
      </div>
      <div class="shuffle-premium">
        ⭐ ${escapeHtml(card.premium.pitch)} <strong>${escapeHtml(card.premium.price)}</strong>
      </div>
      <div class="card-sources">
        <div class="source">${card.sources.ads}</div>
        <div class="source">${card.sources.premium}</div>
      </div>
    </div>
  `;
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffSecs = Math.floor(diffMs / 1000);

  if (diffSecs < 60) return 'just now';
  if (diffSecs < 3600) return `${Math.floor(diffSecs / 60)}m ago`;
  if (diffSecs < 86400) return `${Math.floor(diffSecs / 3600)}h ago`;

  return date.toLocaleDateString();
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
