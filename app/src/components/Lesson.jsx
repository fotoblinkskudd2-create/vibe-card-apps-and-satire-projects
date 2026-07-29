import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Exercise, EXERCISE_TITLES } from './Exercises.jsx';
import { buildExercises, isCorrect } from '../lib/generate.js';
import { actions, useStore, MAX_HEARTS } from '../lib/store.js';
import { sfx, speak, stopSpeaking } from '../lib/speech.js';
import Confetti from './Confetti.jsx';

const BLITZ_SECONDS = 60;

export default function Lesson({ course, lesson, atoms, onExit, mode = 'lesson' }) {
  const settings = useStore((s) => s.settings);
  const hearts = useStore((s) => s.profile.hearts);
  const blitz = mode === 'blitz';

  const exercises = useMemo(
    () => buildExercises(atoms, course.atoms, {
      modes: blitz ? settings.modes.filter((m) => m !== 'bank' && m !== 'type') : settings.modes,
    }),
    // Rebuilt only when the session identity changes — never mid-run.
    [lesson.id], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('idle'); // idle | correct | wrong | selfgrade
  const [combo, setCombo] = useState(0);
  const [results, setResults] = useState([]);
  const [queue, setQueue] = useState([]);       // wrong answers come back at the end
  const [timeLeft, setTimeLeft] = useState(BLITZ_SECONDS);
  const [finished, setFinished] = useState(false);
  const [burst, setBurst] = useState(0);
  const startedAt = useRef(Date.now());
  const shownAt = useRef(Date.now());

  const deck = useMemo(() => [...exercises, ...queue], [exercises, queue]);
  const current = deck[index];
  const outOfHearts = !settings.infiniteHearts && hearts <= 0 && !blitz;

  useEffect(() => { shownAt.current = Date.now(); setValue(''); }, [index]);
  useEffect(() => () => stopSpeaking(), []);

  useEffect(() => {
    if (!blitz || finished) return undefined;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { setFinished(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [blitz, finished]);

  const commit = useCallback((raw) => {
    if (!current || status !== 'idle') return;
    // Matching grades itself when the last pair lands. A stray Enter or a tap
    // on the footer must not count it as a miss.
    if (current.type === 'match' && raw == null) return;
    const answer = raw ?? value;

    if (current.type === 'reveal' && answer === '__reveal__') {
      setStatus('selfgrade');
      return;
    }

    const correct = current.type === 'match'
      ? answer === '__match_perfect__' || answer === '__match_ok__'
      : isCorrect(answer, current.answer);

    resolve(correct, current.type === 'match' && answer === '__match_ok__');
  }, [current, status, value]); // eslint-disable-line react-hooks/exhaustive-deps

  function resolve(correct, sloppy = false) {
    const latency = sloppy ? 12_000 : Date.now() - shownAt.current;
    const nextCombo = correct ? combo + 1 : 0;

    actions.recordAnswer({
      courseId: course.id,
      atomId: current.atomId,
      correct,
      latencyMs: latency,
      combo: nextCombo,
    });

    setCombo(nextCombo);
    setResults((r) => [...r, { id: current.id, correct, latency }]);
    setStatus(correct ? 'correct' : 'wrong');

    if (settings.speech) (correct ? sfx.correct(nextCombo) : sfx.wrong());
    if (correct && nextCombo > 0 && nextCombo % 5 === 0) setBurst((b) => b + 1);

    if (!correct) {
      // Requeue a fresh copy so the miss gets a second attempt this session.
      setQueue((q) => (q.length < 6 ? [...q, { ...current, id: `${current.id}_r${q.length}` }] : q));
    }

    if (correct && (settings.autoAdvance || blitz)) {
      setTimeout(advance, blitz ? 320 : 620);
    }
  }

  const advance = useCallback(() => {
    setStatus('idle');
    if (index + 1 >= deck.length) setFinished(true);
    else setIndex(index + 1);
  }, [index, deck.length]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') { onExit(); return; }
      if (event.key !== 'Enter') return;
      event.preventDefault();
      if (status === 'idle') commit();
      else if (status !== 'selfgrade') advance();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [status, commit, advance, onExit]);

  const answered = results.length;
  const correctCount = results.filter((r) => r.correct).length;
  const accuracy = answered ? correctCount / answered : 0;

  useEffect(() => {
    if (!finished) return;
    if (settings.speech) sfx.complete();
    actions.completeLesson({
      lessonId: lesson.id,
      accuracy,
      xpBonus: blitz ? 15 + correctCount * 2 : 20,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  if (finished) {
    return (
      <Results
        accuracy={accuracy}
        correct={correctCount}
        total={answered}
        seconds={Math.round((Date.now() - startedAt.current) / 1000)}
        combo={Math.max(...results.map((_, i) => streakAt(results, i)), 0)}
        blitz={blitz}
        onExit={onExit}
      />
    );
  }

  if (outOfHearts) {
    return (
      <div className="panel panel--center">
        <div className="big-emoji">💔</div>
        <h2>Tom for hjerter</h2>
        <p className="muted">De fylles på av seg selv — eller du slår på uendelige hjerter i innstillinger.</p>
        <div className="row">
          <button type="button" className="btn btn--primary" onClick={() => actions.refillHearts()}>Fyll opp nå</button>
          <button type="button" className="btn" onClick={onExit}>Tilbake</button>
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="panel panel--center">
        <h2>Ingenting å øve på her</h2>
        <button type="button" className="btn" onClick={onExit}>Tilbake</button>
      </div>
    );
  }

  const progress = Math.min(index / Math.max(deck.length, 1), 1);

  return (
    <div className={`lesson ${status !== 'idle' ? `lesson--${status}` : ''}`}>
      <Confetti trigger={burst} />

      <header className="lesson__bar">
        <button type="button" className="icon-btn" onClick={onExit} aria-label="Avslutt">✕</button>
        <div className="progress">
          <div className="progress__fill" style={{ '--p': progress }} />
        </div>
        {blitz ? (
          <div className={`timer ${timeLeft <= 10 ? 'is-low' : ''}`}>{timeLeft}s</div>
        ) : (
          <div className="hearts" title={`${hearts} hjerter`}>
            {settings.infiniteHearts ? '♾️' : '❤️'.repeat(Math.max(hearts, 0)) || '💔'}
            {!settings.infiniteHearts && hearts < MAX_HEARTS && <span className="hearts__count">{hearts}</span>}
          </div>
        )}
      </header>

      {combo >= 3 && <div className="combo" key={combo}>{combo}× på rad 🔥</div>}

      <main className="lesson__stage">
        <p className="eyebrow">{EXERCISE_TITLES[current.type]}</p>
        <Exercise
          key={current.id}
          exercise={current}
          lang={course.lang}
          value={value}
          onChange={setValue}
          onCommit={commit}
          status={status === 'selfgrade' ? 'idle' : status}
          settings={settings}
        />
        {current.type !== 'listen' && settings.speech && (current.context || current.answer) && status !== 'idle' && (
          <button
            type="button"
            className="link-btn"
            onClick={() => speak(current.answer || current.prompt, course.lang)}
          >
            🔊 Hør uttalen
          </button>
        )}
      </main>

      <footer className={`feedback feedback--${status}`}>
        {status === 'idle' && (current.type === 'match' ? (
          <p className="feedback__waiting">Koble alle parene for å gå videre</p>
        ) : (
          <button
            type="button"
            className="btn btn--primary btn--wide"
            disabled={!value && current.type !== 'reveal'}
            onClick={() => commit()}
          >
            Sjekk <kbd>↵</kbd>
          </button>
        ))}

        {status === 'selfgrade' && (
          <div className="row row--split">
            <button type="button" className="btn btn--soft" onClick={() => resolve(false)}>Ikke helt</button>
            <button type="button" className="btn btn--primary" onClick={() => resolve(true)}>Den satt</button>
          </div>
        )}

        {(status === 'correct' || status === 'wrong') && (
          <div className="feedback__inner">
            <div className="feedback__msg">
              <span className="feedback__badge">{status === 'correct' ? '✓' : '✕'}</span>
              <div>
                <strong>{status === 'correct' ? praise(combo) : 'Nesten'}</strong>
                {status === 'wrong' && <div className="feedback__answer">{current.answer}</div>}
                {status === 'correct' && current.hint && <div className="feedback__hint">{current.hint}</div>}
              </div>
            </div>
            <button type="button" className="btn btn--primary" onClick={advance}>
              Videre <kbd>↵</kbd>
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}

function streakAt(results, index) {
  let n = 0;
  for (let i = index; i >= 0 && results[i].correct; i -= 1) n += 1;
  return n;
}

const PRAISE = ['Riktig!', 'Perfekt!', 'Sitter!', 'Presist!', 'Der ja!', 'Kanon!'];
function praise(combo) {
  if (combo >= 10) return 'Uslåelig 🔥';
  if (combo >= 5) return 'På rekke og rad!';
  return PRAISE[Math.floor(Math.random() * PRAISE.length)];
}

function Results({ accuracy, correct, total, seconds, combo, blitz, onExit }) {
  const perMinute = seconds > 0 ? Math.round((total / seconds) * 60) : 0;
  return (
    <div className="panel panel--center results">
      <Confetti trigger={1} big />
      <div className="big-emoji">{accuracy >= 0.9 ? '🏆' : accuracy >= 0.7 ? '⚡' : '🌱'}</div>
      <h2>{blitz ? 'Blitz ferdig' : 'Leksjon fullført'}</h2>
      <div className="result-grid">
        <Stat label="Treff" value={`${correct}/${total}`} />
        <Stat label="Presisjon" value={`${Math.round(accuracy * 100)}%`} />
        <Stat label="Beste rekke" value={`${combo}×`} />
        <Stat label="Tempo" value={`${perMinute}/min`} />
      </div>
      <p className="muted">
        {accuracy >= 0.8
          ? 'Kortene er planlagt på nytt. De svakeste kommer tilbake først.'
          : 'De du bommet på ligger øverst i repetisjonskøen.'}
      </p>
      <button type="button" className="btn btn--primary btn--wide" onClick={onExit}>Fortsett</button>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="stat__value">{value}</div>
      <div className="stat__label">{label}</div>
    </div>
  );
}
