import { useMemo, useState } from 'react';
import { LANG_NAMES } from '../lib/lang.js';
import { ALL_MODES, MODE_LABELS, buildLessons } from '../lib/generate.js';

const KIND_LABELS = { pair: 'Par', phrase: 'Frase', term: 'Ord', sentence: 'Setning' };

/**
 * The step between "we parsed your text" and "here is your course": the user
 * sees exactly what will be taught, drops what they don't care about, and can
 * type a meaning onto any atom the extractor could only guess at.
 */
export default function Forge({ draft, onConfirm, onCancel }) {
  const [excluded, setExcluded] = useState(() => new Set());
  const [meanings, setMeanings] = useState({});
  const [lessonSize, setLessonSize] = useState(6);
  const [modes, setModes] = useState(() => [...ALL_MODES]);
  const [lang, setLang] = useState(draft.lang);
  const [filter, setFilter] = useState('');

  const kept = useMemo(
    () => draft.atoms
      .filter((a) => !excluded.has(a.id))
      .map((a) => (meanings[a.id]?.trim() ? { ...a, back: meanings[a.id].trim(), kind: 'pair' } : a)),
    [draft.atoms, excluded, meanings],
  );

  const visible = useMemo(() => {
    const needle = filter.trim().toLowerCase();
    if (!needle) return draft.atoms;
    return draft.atoms.filter((a) => `${a.front} ${a.back || ''} ${a.context || ''}`.toLowerCase().includes(needle));
  }, [draft.atoms, filter]);

  const lessons = useMemo(() => buildLessons(kept, { size: lessonSize }), [kept, lessonSize]);

  function toggle(id) {
    setExcluded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  return (
    <div className="forge">
      <header className="forge__head">
        <div>
          <p className="eyebrow">Steg 2 · smia</p>
          <h2>{draft.name}</h2>
          <p className="muted">
            {kept.length} kort · {lessons.length} leksjoner · {draft.sentences.length} setninger analysert
          </p>
        </div>
        <button type="button" className="btn btn--ghost" onClick={onCancel}>← Ny kilde</button>
      </header>

      <div className="forge__controls">
        <label className="field">
          <span>Språk (styrer stoppord og uttale)</span>
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            {Object.entries(LANG_NAMES).map(([code, label]) => (
              <option key={code} value={code}>{label}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Kort per leksjon: <strong>{lessonSize}</strong></span>
          <input
            type="range"
            min="3"
            max="12"
            value={lessonSize}
            onChange={(e) => setLessonSize(Number(e.target.value))}
          />
        </label>

        <div className="field">
          <span>Øvingstyper</span>
          <div className="mode-toggles">
            {ALL_MODES.map((mode) => {
              const on = modes.includes(mode);
              return (
                <button
                  key={mode}
                  type="button"
                  className={`toggle ${on ? 'is-on' : ''}`}
                  onClick={() => setModes((m) => (on ? m.filter((x) => x !== mode) : [...m, mode]))}
                >
                  {MODE_LABELS[mode]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="forge__listhead">
        <input
          className="search"
          placeholder="Filtrer kortene …"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <span className="muted">{excluded.size > 0 ? `${excluded.size} ekskludert` : 'Alle med'}</span>
      </div>

      <ul className="atom-list">
        {visible.map((atom) => {
          const off = excluded.has(atom.id);
          return (
            <li key={atom.id} className={`atom ${off ? 'is-off' : ''}`}>
              <button
                type="button"
                className="atom__check"
                onClick={() => toggle(atom.id)}
                aria-label={off ? 'Ta med' : 'Utelat'}
              >
                {off ? '' : '✓'}
              </button>
              <div className="atom__body">
                <div className="atom__top">
                  <span className={`kind kind--${atom.kind}`}>{KIND_LABELS[atom.kind]}</span>
                  <strong className="atom__front">{atom.front}</strong>
                </div>
                {atom.back
                  ? <p className="atom__back">{atom.back}</p>
                  : (
                    <input
                      className="atom__meaning"
                      placeholder="Betydning / oversettelse (valgfritt)"
                      value={meanings[atom.id] || ''}
                      onChange={(e) => setMeanings((m) => ({ ...m, [atom.id]: e.target.value }))}
                    />
                  )}
                {atom.context && atom.context !== atom.front && (
                  <p className="atom__context">{atom.context}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="forge__foot">
        <button
          type="button"
          className="btn btn--primary btn--xl btn--wide"
          disabled={kept.length < 3 || modes.length === 0}
          onClick={() => onConfirm({ atoms: kept, lessons, lang, modes, lessonSize })}
        >
          Bygg kurset · {lessons.length} leksjoner 🚀
        </button>
      </div>
    </div>
  );
}
