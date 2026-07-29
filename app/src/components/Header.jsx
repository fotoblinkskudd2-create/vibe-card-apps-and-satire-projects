import { actions, useStore, MAX_HEARTS } from '../lib/store.js';

export default function Header({ courses, activeId, onNew, onStats, onPick, compact }) {
  const profile = useStore((s) => s.profile);
  const infinite = useStore((s) => s.settings.infiniteHearts);

  return (
    <header className={`topbar ${compact ? 'is-compact' : ''}`}>
      <div className="topbar__brand">
        <span className="logo" aria-hidden="true">🦉</span>
        <span className="wordmark">vibe<b>duo</b></span>
      </div>

      {courses.length > 0 && (
        <select
          className="course-picker"
          value={activeId || ''}
          onChange={(e) => {
            if (e.target.value === '__new__') onNew();
            else { actions.setActiveCourse(e.target.value); onPick?.(); }
          }}
        >
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          <option value="__new__">+ Ny kilde …</option>
        </select>
      )}

      <div className="topbar__stats">
        <span className="pill pill--streak" title="Dagsrekke">🔥 {profile.streak}</span>
        <span className="pill pill--xp" title="XP">⭐ {profile.xp.toLocaleString('nb-NO')}</span>
        <span className="pill pill--hearts" title="Hjerter">
          {infinite ? '♾️' : `❤️ ${profile.hearts}/${MAX_HEARTS}`}
        </span>
        <button type="button" className="icon-btn" onClick={onStats} aria-label="Profil og innstillinger">⚙️</button>
      </div>
    </header>
  );
}
