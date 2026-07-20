/* CalmCore – all logikk. Alt lagres lokalt (localStorage). Ingen sporing, ingen reklame. */

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem('calmcore.' + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch { return fallback; }
  },
  set(key, value) {
    localStorage.setItem('calmcore.' + key, JSON.stringify(value));
  }
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ---------- Navigasjon ---------- */
function goto(page) {
  $$('.page').forEach(p => p.classList.remove('active'));
  $('#page-' + page).classList.add('active');
  $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.goto === page));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page !== 'breathe') stopBreathing();
}
$$('[data-goto]').forEach(btn => btn.addEventListener('click', () => goto(btn.dataset.goto)));

/* ---------- Tema (lys/mørk) ---------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('#themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
  store.set('theme', theme);
}
$('#themeToggle').addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});
applyTheme(store.get('theme',
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

/* ---------- Hjem: hilsen og dato ---------- */
const now = new Date();
const hour = now.getHours();
$('#greeting').textContent =
  hour < 5 ? 'God natt 🌙' :
  hour < 10 ? 'God morgen ☀️' :
  hour < 18 ? 'Hei, godt å se deg 💚' : 'God kveld 🌆';
$('#todayDate').textContent = now.toLocaleDateString('no-NO', {
  weekday: 'long', day: 'numeric', month: 'long'
});

/* ---------- Hjem: mood-slider ---------- */
const moodEmojis = ['😞', '😔', '😕', '😐', '🙂', '🙂', '😊', '😊', '😄', '🤩'];
const moodTexts = ['Veldig tungt', 'Tungt', 'Litt nede', 'Så som så', 'Helt ok',
  'Helt ok', 'Ganske bra', 'Bra', 'Veldig bra', 'Fantastisk'];

const moodSlider = $('#moodSlider');
function renderMood() {
  const v = Number(moodSlider.value);
  $('#moodEmoji').textContent = moodEmojis[v - 1];
  $('#moodLabel').textContent = `${v} – ${moodTexts[v - 1]}`;
}
moodSlider.addEventListener('input', renderMood);

const todayKey = now.toISOString().slice(0, 10);

$('#saveMood').addEventListener('click', () => {
  const moods = store.get('moods', {});
  moods[todayKey] = Number(moodSlider.value);
  store.set('moods', moods);
  $('#moodSavedMsg').textContent = 'Lagret 💚 Takk for at du sjekker inn med deg selv.';
  renderMoodHistory();
});

function renderMoodHistory() {
  const moods = store.get('moods', {});
  const wrap = $('#moodHistory');
  wrap.innerHTML = '';
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const value = moods[key];
    const day = d.toLocaleDateString('no-NO', { weekday: 'short' }).slice(0, 2);
    const bar = document.createElement('div');
    bar.className = 'mood-bar-wrap';
    bar.innerHTML = `
      <div class="mood-bar" style="height:${value ? value * 6 : 6}px;opacity:${value ? 1 : 0.25}"></div>
      <span class="tiny muted">${day}</span>`;
    wrap.appendChild(bar);
  }
  const saved = moods[todayKey];
  if (saved) {
    moodSlider.value = saved;
    renderMood();
  }
}

/* ---------- Hjem: affirmasjoner ---------- */
const affirmations = [
  'Du trenger ikke fikse alt i dag. Det holder å puste.',
  'Du har kommet deg gjennom hver eneste vanskelige dag så langt. Det er 100 %.',
  'Ro er ikke noe du finner – det er noe du lager, ett pust om gangen.',
  'Det du føler er lov. Alt sammen.',
  'Små skritt teller også. Spesielt de små.',
  'Du er ikke tankene dine. Du er den som legger merke til dem.',
  'Akkurat nå er du trygg. Akkurat nå er nok.',
  'Å hvile er ikke å gi opp. Det er å lade.',
  'Du fortjener samme varme som du gir andre.',
  'Denne følelsen er et vær som passerer. Du er himmelen.',
  'Du gjør så godt du kan med det du har i dag – og det er nok.',
  'Ett pust inn. Ett pust ut. Du klarer dette.',
  'Det er mot i å være ærlig med seg selv. Du har det motet.',
  'I dag trenger du bare å være. Ikke prestere.'
];

let affirmationIndex = (now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate()) % affirmations.length;
function showAffirmation() {
  $('#affirmationText').textContent = '«' + affirmations[affirmationIndex] + '»';
}
$('#newAffirmation').addEventListener('click', () => {
  affirmationIndex = (affirmationIndex + 1 + Math.floor(Math.random() * (affirmations.length - 1))) % affirmations.length;
  showAffirmation();
});

/* ---------- Breathe: øvelser ---------- */
const exercises = {
  '147': {
    name: '1-4-7',
    phases: [
      { label: 'Pust inn', secs: 1, scale: 1.45 },
      { label: 'Hold', secs: 4, scale: 1.45 },
      { label: 'Pust ut', secs: 7, scale: 1.0 }
    ],
    info: 'Kort innpust, hold, og en laaang utpust. Utpusten roer nervesystemet.'
  },
  '478': {
    name: '4-7-8',
    phases: [
      { label: 'Pust inn', secs: 4, scale: 1.45 },
      { label: 'Hold', secs: 7, scale: 1.45 },
      { label: 'Pust ut', secs: 8, scale: 1.0 }
    ],
    info: 'Klassikeren for søvn og uro. Pust inn gjennom nesen, ut gjennom munnen.'
  },
  'box': {
    name: 'Box breathing',
    phases: [
      { label: 'Pust inn', secs: 4, scale: 1.45 },
      { label: 'Hold', secs: 4, scale: 1.45 },
      { label: 'Pust ut', secs: 4, scale: 1.0 },
      { label: 'Hold', secs: 4, scale: 1.0 }
    ],
    info: 'Fire like sider, som en boks. Brukes av alle fra yogier til marinejegere.'
  }
};

let currentExercise = '147';
let breathing = false;
let breathTimers = [];

$$('.exercise-btn').forEach(btn => btn.addEventListener('click', () => {
  $$('.exercise-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentExercise = btn.dataset.exercise;
  stopBreathing();
  $('#breathInfo').textContent = exercises[currentExercise].info;
}));

function clearBreathTimers() {
  breathTimers.forEach(t => clearTimeout(t));
  breathTimers = [];
}

function runPhase(phaseIdx, cycle) {
  if (!breathing) return;
  const ex = exercises[currentExercise];
  const phase = ex.phases[phaseIdx % ex.phases.length];
  const circle = $('#breathCircle');

  $('#breathPhase').textContent = phase.label;
  $('#cycleInfo').textContent = `Runde ${cycle} · ${ex.name}`;
  circle.style.transitionDuration = phase.secs + 's';
  circle.style.transform = `scale(${phase.scale})`;

  // Nedtelling sekund for sekund
  let remaining = phase.secs;
  $('#breathCount').textContent = remaining;
  for (let s = 1; s < phase.secs; s++) {
    breathTimers.push(setTimeout(() => {
      if (breathing) $('#breathCount').textContent = remaining - s;
    }, s * 1000));
  }

  breathTimers.push(setTimeout(() => {
    const nextIdx = (phaseIdx + 1) % ex.phases.length;
    runPhase(nextIdx, nextIdx === 0 ? cycle + 1 : cycle);
  }, phase.secs * 1000));
}

$('#breathStart').addEventListener('click', () => {
  breathing = true;
  $('#breathStart').disabled = true;
  $('#breathStop').disabled = false;
  $('#breathInfo').textContent = 'Følg sirkelen. Du gjør det helt riktig.';
  runPhase(0, 1);
});

function stopBreathing() {
  if (!breathing && breathTimers.length === 0) return;
  breathing = false;
  clearBreathTimers();
  const circle = $('#breathCircle');
  circle.style.transitionDuration = '1s';
  circle.style.transform = 'scale(1)';
  $('#breathPhase').textContent = 'Klar?';
  $('#breathCount').textContent = '';
  $('#cycleInfo').textContent = '';
  $('#breathStart').disabled = false;
  $('#breathStop').disabled = true;
}
$('#breathStop').addEventListener('click', () => {
  stopBreathing();
  $('#breathInfo').textContent = 'Godt jobbet 💚 Kjenn etter – litt roligere nå?';
});

/* ---------- Journal ---------- */
const journalQuestions = [
  'Hva har tatt mest plass i hodet ditt i dag?',
  'Hva er én liten ting som gikk bra i dag?',
  'Hvis kroppen din kunne snakke akkurat nå, hva ville den sagt?',
  'Hva ville du sagt til en god venn som hadde dagen din i dag?',
  'Hva trenger du mer av denne uken? Og mindre av?',
  'Er det noe du bærer på som du ikke har sagt høyt til noen?',
  'Hva gleder du deg bittelitt til, selv om det er noe lite?',
  'Hvilken følelse har vært sterkest i dag – og hvor kjenner du den i kroppen?',
  'Hva ville "fremtids-deg" takket deg for å gjøre i dag?'
];

let questionIdx = Math.floor(Math.random() * journalQuestions.length);
function showQuestion() {
  $('#journalQuestion').textContent = journalQuestions[questionIdx];
}
$('#newQuestion').addEventListener('click', () => {
  questionIdx = (questionIdx + 1 + Math.floor(Math.random() * (journalQuestions.length - 1))) % journalQuestions.length;
  showQuestion();
});

const journalReplies = [
  'Takk for at du delte dette med meg. Det du skriver er viktig – og det at du setter ord på det, er allerede et skritt. {ekko} Vær like snill med deg selv som du ville vært med en venn. 💚',
  'Jeg leser det du skriver, og jeg vil at du skal vite: det er helt lov å ha det sånn. {ekko} Du trenger ikke løse alt i kveld. Kanskje et par runder med pust kan gi hodet litt pause?',
  'Så fint at du tok deg tid til dette. {ekko} Følelser er som vær – de passerer, selv de tunge. Jeg er her når du trenger å skrive mer. 🌱',
  'Det krever mot å være ærlig, selv med seg selv. {ekko} Husk: du gjør så godt du kan, og det er nok. Vil du prøve en pusteøvelse etterpå?',
  'Jeg hører deg. {ekko} Prøv å legge merke til én ting rundt deg akkurat nå som er helt ok – en lyd, et lys, en varm kopp. Små ankre hjelper. 💛'
];

function localAgentReply(text, templates) {
  const t = templates[Math.floor(Math.random() * templates.length)];
  const words = text.trim().split(/\s+/);
  const ekko = words.length > 6
    ? 'Jeg merker meg spesielt det du skriver om «' + words.slice(0, 6).join(' ') + '…».'
    : '';
  return t.replace('{ekko}', ekko).replace(/\s+/g, ' ').trim();
}

function renderJournalHistory() {
  const entries = store.get('journal', []);
  const wrap = $('#journalHistory');
  if (entries.length === 0) return;
  wrap.innerHTML = '';
  entries.slice(-5).reverse().forEach(e => {
    const div = document.createElement('div');
    div.className = 'entry';
    div.innerHTML = `<span class="tiny muted">${e.date}</span><p></p>`;
    div.querySelector('p').textContent = e.text;
    wrap.appendChild(div);
  });
}

$('#journalSubmit').addEventListener('click', async () => {
  const text = $('#journalText').value.trim();
  if (!text) return;
  const entries = store.get('journal', []);
  entries.push({
    date: now.toLocaleDateString('no-NO', { day: 'numeric', month: 'short' }),
    question: journalQuestions[questionIdx],
    text
  });
  store.set('journal', entries);
  renderJournalHistory();
  $('#journalText').value = '';

  $('#journalReplyCard').classList.remove('hidden');
  $('#journalReply').textContent = 'CalmClaw leser… 🦀';
  const reply = await agentRespond(text, 'journal');
  $('#journalReply').textContent = reply;
});

/* ---------- Support: chat med CalmClaw ---------- */
const chatReplies = [
  'Jeg er her 💚 Fortell meg gjerne mer – hva kjennes tyngst akkurat nå?',
  'Det høres ut som mye å stå i. Husk at du ikke må bære alt på en gang. Hva er den aller minste tingen som kunne gjort i dag 1 % lettere?',
  'Takk for at du deler. Skal vi ta tre rolige pust sammen først? Pust inn… hold… og saaakte ut. Bedre? Litt teller også.',
  'Jeg hører deg, og det du føler gir mening. Vil du skrive litt mer om det i journalen, eller bare prate her?',
  'Du trenger ikke ha svarene nå. Bare det at du sjekker inn her viser at du tar vare på deg selv. 🌱',
  'Hm, la meg tenke med deg. Hvis en god venn sa det samme til deg – hva ville du svart dem?'
];

function addBubble(text, who) {
  const b = document.createElement('div');
  b.className = 'bubble ' + who;
  b.textContent = text;
  $('#chatWindow').appendChild(b);
  $('#chatWindow').scrollTop = $('#chatWindow').scrollHeight;
  return b;
}

/* Svar-motor: bruker OpenClaw-endepunkt hvis konfigurert, ellers innebygd CalmClaw. */
async function agentRespond(text, mode) {
  const endpoint = store.get('endpoint', '');
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agent: 'CalmClaw', mode, message: text })
      });
      if (res.ok) {
        const data = await res.json();
        const reply = data.reply || data.message || data.text;
        if (reply) return reply;
      }
    } catch { /* faller tilbake til lokal CalmClaw */ }
  }
  await new Promise(r => setTimeout(r, 700 + Math.random() * 800));
  return mode === 'journal'
    ? localAgentReply(text, journalReplies)
    : chatReplies[Math.floor(Math.random() * chatReplies.length)];
}

$('#chatForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = $('#chatInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addBubble(text, 'user');
  const typing = addBubble('CalmClaw skriver…', 'agent typing');
  const reply = await agentRespond(text, 'chat');
  typing.classList.remove('typing');
  typing.textContent = reply;
  $('#chatWindow').scrollTop = $('#chatWindow').scrollHeight;
});

/* Endepunkt-innstilling */
$('#agentEndpoint').value = store.get('endpoint', '');
$('#saveEndpoint').addEventListener('click', () => {
  store.set('endpoint', $('#agentEndpoint').value.trim());
  $('#chatStatus').textContent = $('#agentEndpoint').value.trim()
    ? 'Koblet mot OpenClaw-endepunkt'
    : 'Her for deg – alltid';
});
if (store.get('endpoint', '')) {
  $('#chatStatus').textContent = 'Koblet mot OpenClaw-endepunkt';
}

/* ---------- Init ---------- */
renderMood();
renderMoodHistory();
showAffirmation();
showQuestion();
addBubble('Hei! Jeg er CalmClaw 🦀💚 Jeg er her for å lytte – uten dømming, uten stress. Hvordan har du det egentlig i dag?', 'agent');

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
