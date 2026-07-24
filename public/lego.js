const legoForm = document.getElementById('legoForm');
const tasksContainer = document.getElementById('tasksContainer');
const generateBtn = document.getElementById('generateBtn');

legoForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const theme = document.getElementById('theme').value;
  const difficulty = document.getElementById('difficulty').value;

  generateBtn.disabled = true;
  generateBtn.textContent = '🧱 Byggjer oppgåve...';

  try {
    const response = await fetch('/api/lego-task', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ theme, difficulty })
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Klarte ikkje å generere oppgåve');
    }

    const task = await response.json();
    renderTask(task);
  } catch (error) {
    alert(error.message);
  } finally {
    generateBtn.disabled = false;
    generateBtn.textContent = '🎲 Generer oppgåve';
  }
});

function renderTask(task) {
  const emptyState = tasksContainer.querySelector('.empty-state');
  if (emptyState) {
    emptyState.remove();
  }

  const card = document.createElement('div');
  card.className = 'card';

  const constraints = task.constraints.map(c => `<li>${escapeHtml(c)}</li>`).join('');
  const scoring = task.scoring
    .map(s => `<li><strong>${escapeHtml(s.name)}</strong> (${s.maxPoints}p): ${escapeHtml(s.description)}</li>`)
    .join('');

  card.innerHTML = `
    <div class="card-header">
      <span class="card-title">${escapeHtml(task.title)}</span>
      <span class="card-time">${new Date(task.timestamp).toLocaleTimeString()}</span>
    </div>
    <div class="card-content">
      <p>⏱️ <strong>${task.timeLimitMinutes} minutt</strong> · 🧱 maks <strong>${task.maxBricks} klossar</strong> · 📶 ${escapeHtml(task.difficulty)}</p>
      <p><strong>Reglar:</strong></p>
      <ul>${constraints}</ul>
      <p><strong>🌀 Vri:</strong> ${escapeHtml(task.twist)}</p>
      <p><strong>🏆 Poengkriterium:</strong></p>
      <ul>${scoring}</ul>
    </div>
    <div class="card-sources">
      <span class="source">${escapeHtml(task.source)}</span>
    </div>
  `;

  tasksContainer.prepend(card);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
