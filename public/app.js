const cardForm = document.getElementById('cardForm');
const userInput = document.getElementById('userInput');
const generateBtn = document.getElementById('generateBtn');
const cardsContainer = document.getElementById('cardsContainer');
const systemsList = document.getElementById('systemsList');
const statsBar = document.getElementById('statsBar');

let cards = [];

document.addEventListener('DOMContentLoaded', () => {
  loadSystems();
  loadHistory();
  loadStats();
});

async function loadSystems() {
  try {
    const response = await fetch('/api/systems');
    const data = await response.json();

    systemsList.innerHTML = data.systems
      .map(
        system => `
        <div class="system-card">
          <h4>${escapeHtml(system.name)}</h4>
          <p>${escapeHtml(system.description)}</p>
        </div>
      `
      )
      .join('');
  } catch (error) {
    console.error('Error loading systems:', error);
    systemsList.innerHTML = '<p>Error loading systems</p>';
  }
}

async function loadHistory() {
  try {
    const response = await fetch('/api/cards?limit=50');
    const data = await response.json();
    cards = data.cards || [];
    renderCards();
  } catch (error) {
    console.error('Error loading card history:', error);
  }
}

async function loadStats() {
  try {
    const response = await fetch('/api/stats');
    const stats = await response.json();
    renderStats(stats);
  } catch (error) {
    console.error('Error loading stats:', error);
  }
}

function renderStats(stats) {
  if (!statsBar) return;

  const rarityOrder = ['legendary', 'epic', 'rare', 'common'];
  const rarityChips = rarityOrder
    .filter(r => stats.byRarity[r])
    .map(r => `<span class="stat-chip rarity-${r}">${r}: ${stats.byRarity[r]}</span>`)
    .join('');

  statsBar.innerHTML = `
    <span class="stat-chip">🎴 Total: ${stats.totalCards}</span>
    ${rarityChips}
  `;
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
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input })
    });

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || 'Failed to generate card');
    }

    cards.unshift(payload);
    renderCards();
    loadStats();
    userInput.value = '';
    userInput.focus();
  } catch (error) {
    console.error('Error:', error);
    alert(error.message || 'Failed to generate card. Please try again.');
  } finally {
    generateBtn.disabled = false;
    generateBtn.innerHTML = '✨ Generate Card';
  }
});

async function deleteCard(id) {
  try {
    const response = await fetch(`/api/cards/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (response.ok || response.status === 404) {
      cards = cards.filter(card => card.id !== id);
      renderCards();
      loadStats();
    }
  } catch (error) {
    console.error('Error deleting card:', error);
  }
}

async function copyCard(id, button) {
  const card = cards.find(c => c.id === id);
  if (!card) return;
  try {
    await navigator.clipboard.writeText(card.card);
    button.textContent = '✅ Copied';
    setTimeout(() => { button.textContent = '📋 Copy'; }, 1500);
  } catch (error) {
    console.error('Clipboard unavailable:', error);
  }
}

function renderCards() {
  if (cards.length === 0) {
    cardsContainer.innerHTML =
      '<p class="empty-state">No cards generated yet. Try entering an input above!</p>';
    return;
  }

  cardsContainer.innerHTML = cards
    .map(
      card => `
    <div class="card rarity-border-${escapeHtml(card.rarity || 'common')}" data-id="${escapeHtml(card.id)}">
      <div class="card-header">
        <div>
          <div class="card-title">
            ${card.rarityEmoji || '🎴'} ${escapeHtml(card.rarity || 'common')}
            ${card.category && card.category !== 'generic' ? `<span class="card-category">${escapeHtml(card.category)}</span>` : ''}
          </div>
          <span class="card-input">"${escapeHtml(card.input)}"</span>
        </div>
        <div class="card-meta">
          <div class="card-time">${formatTime(card.timestamp)}</div>
          <div class="card-actions">
            <button class="btn-icon" data-action="copy" title="Copy card text">📋 Copy</button>
            <button class="btn-icon" data-action="delete" title="Delete card">🗑️</button>
          </div>
        </div>
      </div>
      <div class="card-content">
        ${escapeHtml(card.card)}
      </div>
      ${renderDegraded(card)}
      <div class="card-sources">
        <div class="source">${escapeHtml(card.sources.weather)}</div>
        <div class="source">${escapeHtml(card.sources.news)}</div>
        <div class="source">${escapeHtml(card.sources.crypto)}</div>
        <div class="source">${escapeHtml(card.sources.joke)}</div>
      </div>
    </div>
  `
    )
    .join('');
}

function renderDegraded(card) {
  if (!card.degraded || card.degraded.length === 0) return '';
  return `<div class="card-degraded">⚠️ Degraded sources: ${card.degraded.map(escapeHtml).join(', ')}</div>`;
}

// Event delegation for card action buttons
cardsContainer.addEventListener('click', e => {
  const button = e.target.closest('button[data-action]');
  if (!button) return;
  const id = button.closest('.card')?.dataset.id;
  if (!id) return;

  if (button.dataset.action === 'delete') deleteCard(id);
  if (button.dataset.action === 'copy') copyCard(id, button);
});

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
  return String(text).replace(/[&<>"']/g, m => map[m]);
}
