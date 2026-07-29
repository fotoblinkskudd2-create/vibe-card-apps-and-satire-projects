import { useMemo } from 'react';
import { actions, useStore, dayKey } from '../lib/store.js';
import { deckSummary, retention } from '../lib/srs.js';
import { ALL_MODES, MODE_LABELS } from '../lib/generate.js';

export default function Stats({ course, onBack, onDeleteCourse }) {
  const profile = useStore((s) => s.profile);
  const settings = useStore((s) => s.settings);
  const cards = useStore((s) => (course ? s.cards[course.id] || {} : {}));

  const summary = useMemo(() => deckSummary(cards), [cards]);
  const weakest = useMemo(() => {
    if (!course) return [];
    const byId = Object.fromEntries(course.atoms.map((a) => [a.id, a]));
    return Object.values(cards)
      .map((card) => ({ card, atom: byId[card.atomId], recall: retention(card) }))
      .filter((row) => row.atom)
      .sort((a, b) => (a.card.strength - b.card.strength) || (a.recall - b.recall))
      .slice(0, 24);
  }, [cards, course]);

  const days = useMemo(() => lastDays(84, profile.history), [profile.history]);
  const accuracy = profile.answers ? profile.correct / profile.answers : 0;

  return (
    <div className="stats">
      <header className="stats__head">
        <div>
          <p className="eyebrow">Profil</p>
          <h2>Slik ligger du an</h2>
        </div>
        <button type="button" className="btn btn--ghost" onClick={onBack}>← Tilbake</button>
      </header>

      <section className="kpi-row">
        <Kpi icon="🔥" value={profile.streak} label="dagers rekke" />
        <Kpi icon="⭐" value={profile.xp.toLocaleString('nb-NO')} label="XP totalt" />
        <Kpi icon="🎯" value={`${Math.round(accuracy * 100)}%`} label="treffsikkerhet" />
        <Kpi icon="⚡" value={`${profile.bestCombo}×`} label="beste rekke" />
      </section>

      <section className="card">
        <h3>Aktivitet siste 12 uker</h3>
        <div className="heatmap">
          {days.map((day) => (
            <span
              key={day.key}
              className="heatmap__cell"
              style={{ '--level': day.level }}
              title={`${day.key}: ${day.xp} XP`}
            />
          ))}
        </div>
      </section>

      {course && (
        <section className="card">
          <h3>{course.name} · {Math.round(summary.mastery * 100)} % mestring</h3>
          <div className="bar">
            <span className="bar__fill" style={{ '--v': summary.mastery }} />
          </div>
          <p className="muted">
            {summary.due} kort forfaller nå · {summary.learned} av {summary.total} er lært.
          </p>

          <h4 className="subhead">Svakeste kort</h4>
          <ul className="strength-list">
            {weakest.map(({ atom, card, recall }) => (
              <li key={atom.id}>
                <span className="strength-list__front">{atom.front}</span>
                <span className="strength-list__meter" style={{ '--v': card.strength }} />
                <span className="strength-list__pct">{Math.round(recall * 100)}%</span>
              </li>
            ))}
            {weakest.length === 0 && <li className="muted">Ingen data ennå — kjør en leksjon.</li>}
          </ul>
        </section>
      )}

      <section className="card">
        <h3>Innstillinger</h3>
        <div className="settings">
          <Switch
            label="Uendelige hjerter"
            hint="Feil koster ingenting. Anbefalt når du haster gjennom stoffet."
            value={settings.infiniteHearts}
            onChange={(v) => actions.updateSettings({ infiniteHearts: v })}
          />
          <Switch
            label="Gå videre automatisk"
            hint="Riktig svar hopper rett til neste oppgave."
            value={settings.autoAdvance}
            onChange={(v) => actions.updateSettings({ autoAdvance: v })}
          />
          <Switch
            label="Lyd og tale"
            hint="Effekter og opplesning via nettleserens stemmer."
            value={settings.speech}
            onChange={(v) => actions.updateSettings({ speech: v })}
          />
          <div className="setting">
            <div>
              <strong>Øvingstyper</strong>
              <em>Gjelder nye økter.</em>
            </div>
            <div className="mode-toggles">
              {ALL_MODES.map((mode) => {
                const on = settings.modes.includes(mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    className={`toggle ${on ? 'is-on' : ''}`}
                    onClick={() => actions.updateSettings({
                      modes: on
                        ? settings.modes.filter((m) => m !== mode)
                        : [...settings.modes, mode],
                    })}
                  >
                    {MODE_LABELS[mode]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="card card--danger">
        <h3>Faresone</h3>
        <div className="row">
          {course && (
            <button
              type="button"
              className="btn btn--danger"
              onClick={() => {
                if (confirm(`Slette kurset «${course.name}» og all fremgang på det?`)) onDeleteCourse(course.id);
              }}
            >
              Slett dette kurset
            </button>
          )}
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => { if (confirm('Nullstille alt — kurs, XP og rekke?')) actions.resetAll(); }}
          >
            Nullstill alt
          </button>
        </div>
      </section>
    </div>
  );
}

function Kpi({ icon, value, label }) {
  return (
    <div className="kpi">
      <span className="kpi__icon">{icon}</span>
      <strong>{value}</strong>
      <em>{label}</em>
    </div>
  );
}

function Switch({ label, hint, value, onChange }) {
  return (
    <div className="setting">
      <div>
        <strong>{label}</strong>
        <em>{hint}</em>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={label}
        className={`switch ${value ? 'is-on' : ''}`}
        onClick={() => onChange(!value)}
      >
        <span />
      </button>
    </div>
  );
}

function lastDays(count, history) {
  const out = [];
  for (let i = count - 1; i >= 0; i -= 1) {
    const key = dayKey(new Date(Date.now() - i * 86_400_000));
    const xp = history[key] || 0;
    out.push({ key, xp, level: xp === 0 ? 0 : Math.min(Math.ceil(xp / 60), 4) });
  }
  return out;
}
