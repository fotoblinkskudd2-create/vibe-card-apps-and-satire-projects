const cardForm = document.getElementById('cardForm');
const userInput = document.getElementById('userInput');
const generateBtn = document.getElementById('generateBtn');
const cardsContainer = document.getElementById('cardsContainer');
const systemsList = document.getElementById('systemsList');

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

function renderCards() {
  if (cards.length === 0) {
    cardsContainer.innerHTML =
      '<p class="empty-state">No cards generated yet. Try entering an input above!</p>';
    return;
  }

  cardsContainer.innerHTML = cards
    .map(
      card => `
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
  `
    )
    .join('');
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
