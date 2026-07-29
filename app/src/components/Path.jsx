import { useMemo } from 'react';
import { useStore } from '../lib/store.js';
import { deckSummary, pickDue } from '../lib/srs.js';

const NODE_ICONS = ['⚡', '🎬', '🧠', '🔥', '🎯', '💡', '🛰️', '🧪', '🎴', '🚀'];

export default function Path({ course, onStart, onStats }) {
  const cards = useStore((s) => s.cards[course.id] || {});
  const progress = useStore((s) => s.progress);

  const summary = useMemo(() => deckSummary(cards), [cards]);
  const dueCards = useMemo(() => pickDue(cards, 12), [cards]);
  const atomById = useMemo(
    () => Object.fromEntries(course.atoms.map((a) => [a.id, a])),
    [course.atoms],
  );

  function startLesson(lesson) {
    onStart({ lesson, atoms: lesson.atomIds.map((id) => atomById[id]).filter(Boolean), mode: 'lesson' });
  }

  function startReview() {
    const atoms = dueCards.map((c) => atomById[c.atomId]).filter(Boolean);
    if (!atoms.length) return;
    onStart({ lesson: { id: `review_${Date.now()}`, title: 'Repetisjon' }, atoms, mode: 'lesson' });
  }

  function startBlitz() {
    const pool = [...course.atoms].sort(() => Math.random() - 0.5).slice(0, 40);
    onStart({ lesson: { id: `blitz_${Date.now()}`, title: 'Blitz' }, atoms: pool, mode: 'blitz' });
  }

  return (
    <div className="path">
      <section className="course-head">
        <div>
          <p className="eyebrow">{course.format === 'srt' || course.format === 'vtt' ? '🎬 Fra film' : '📚 Fra tekst'}</p>
          <h2>{course.name}</h2>
        </div>
        <div className="mastery">
          <div className="mastery__ring" style={{ '--v': summary.mastery }}>
            <span>{Math.round(summary.mastery * 100)}%</span>
          </div>
          <div className="mastery__meta">
            <div><strong>{summary.learned}</strong> lært</div>
            <div><strong>{summary.mastered}</strong> sitter</div>
            <div><strong>{summary.total}</strong> kort</div>
          </div>
        </div>
      </section>

      <section className="quick-actions">
        <button type="button" className="action action--review" onClick={startReview} disabled={!dueCards.length}>
          <span className="action__icon">🔁</span>
          <span>
            <strong>Repeter nå</strong>
            <em>{dueCards.length ? `${dueCards.length} kort forfaller` : 'Ingenting forfaller — bra jobbet'}</em>
          </span>
        </button>
        <button type="button" className="action action--blitz" onClick={startBlitz}>
          <span className="action__icon">⚡</span>
          <span>
            <strong>Blitz 60s</strong>
            <em>Så mange treff du rekker</em>
          </span>
        </button>
        <button type="button" className="action" onClick={onStats}>
          <span className="action__icon">📊</span>
          <span>
            <strong>Styrkekart</strong>
            <em>Se hva som sitter</em>
          </span>
        </button>
      </section>

      <ol className="track">
        {course.lessons.map((lesson, i) => {
          const state = progress[lesson.id] || { crowns: 0, runs: 0, bestAccuracy: 0 };
          const prev = i === 0 ? null : progress[course.lessons[i - 1].id];
          const locked = i > 0 && !(prev?.runs > 0);
          const lessonMastery = averageStrength(lesson.atomIds, cards);

          return (
            <li key={lesson.id} className="track__item" style={{ '--i': i }}>
              <button
                type="button"
                className={`node ${locked ? 'is-locked' : ''} ${state.crowns > 0 ? 'is-done' : ''}`}
                style={{ '--v': lessonMastery }}
                disabled={locked}
                onClick={() => startLesson(lesson)}
                title={locked ? 'Fullfør forrige leksjon først' : lesson.title}
              >
                <span className="node__ring" />
                <span className="node__icon">{locked ? '🔒' : NODE_ICONS[i % NODE_ICONS.length]}</span>
                {state.crowns > 0 && <span className="node__crowns">{'👑'.repeat(Math.min(state.crowns, 3))}</span>}
              </button>
              <div className="track__label">
                <strong>{lesson.title}</strong>
                <em>{lesson.atomIds.length} kort{state.runs ? ` · ${Math.round(state.bestAccuracy * 100)}% best` : ''}</em>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function averageStrength(atomIds, cards) {
  if (!atomIds?.length) return 0;
  const total = atomIds.reduce((sum, id) => sum + (cards[id]?.strength || 0), 0);
  return total / atomIds.length;
}
