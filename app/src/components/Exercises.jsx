import { useEffect, useMemo, useRef, useState } from 'react';
import { speak } from '../lib/speech.js';
import { normalise } from '../lib/generate.js';

/**
 * Every exercise is a controlled component: the Lesson owns `value` and
 * decides when an answer is committed, so keyboard handling and grading live
 * in one place instead of being reimplemented six times.
 */
export function Exercise({ exercise, lang, value, onChange, onCommit, status, settings }) {
  const props = { exercise, lang, value, onChange, onCommit, status, settings };
  switch (exercise.type) {
    case 'choice': return <ChoiceExercise {...props} />;
    case 'cloze': return <ClozeExercise {...props} />;
    case 'bank': return <BankExercise {...props} />;
    case 'listen': return <ListenExercise {...props} />;
    case 'type': return <TypeExercise {...props} />;
    case 'match': return <MatchExercise {...props} />;
    default: return <RevealExercise {...props} />;
  }
}

export const EXERCISE_TITLES = {
  choice: 'Velg riktig betydning',
  cloze: 'Fyll inn ordet som mangler',
  bank: 'Bygg setningen',
  listen: 'Lytt og skriv',
  type: 'Skriv svaret',
  match: 'Koble parene',
  reveal: 'Husk dette',
};

function ChoiceGrid({ choices, value, onChange, onCommit, status, answer }) {
  useEffect(() => {
    function onKey(event) {
      const index = Number(event.key) - 1;
      if (Number.isInteger(index) && index >= 0 && index < choices.length && status === 'idle') {
        event.preventDefault();
        onChange(choices[index]);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choices, onChange, status]);

  return (
    <div className="choice-grid">
      {choices.map((choice, i) => {
        const selected = value === choice;
        const isAnswer = status !== 'idle' && normalise(choice) === normalise(answer);
        const isMiss = status === 'wrong' && selected && !isAnswer;
        return (
          <button
            key={`${choice}-${i}`}
            type="button"
            className={`choice ${selected ? 'is-selected' : ''} ${isAnswer ? 'is-answer' : ''} ${isMiss ? 'is-miss' : ''}`}
            onClick={() => status === 'idle' && onChange(choice)}
            onDoubleClick={() => status === 'idle' && onCommit(choice)}
            disabled={status !== 'idle'}
          >
            <kbd>{i + 1}</kbd>
            <span>{choice}</span>
          </button>
        );
      })}
    </div>
  );
}

function ChoiceExercise({ exercise, ...rest }) {
  return (
    <>
      <p className="prompt prompt--lead">{exercise.prompt}</p>
      <ChoiceGrid choices={exercise.choices} answer={exercise.answer} {...rest} />
    </>
  );
}

function ClozeExercise({ exercise, ...rest }) {
  const [before, after] = exercise.prompt.split('____');
  return (
    <>
      <p className="prompt prompt--cloze">
        {before}
        <span className={`blank ${rest.value ? 'is-filled' : ''} ${rest.status !== 'idle' ? `is-${rest.status}` : ''}`}>
          {rest.status === 'wrong' ? exercise.answer : (rest.value || '·····')}
        </span>
        {after}
      </p>
      <ChoiceGrid choices={exercise.choices} answer={exercise.answer} {...rest} />
    </>
  );
}

function BankExercise({ exercise, value, onChange, onCommit, status }) {
  const picked = useMemo(() => (value ? value.split(' ').filter(Boolean) : []), [value]);
  const remaining = useMemo(() => {
    const pool = [...exercise.tokens];
    for (const token of picked) {
      const idx = pool.indexOf(token);
      if (idx > -1) pool.splice(idx, 1);
    }
    return pool;
  }, [exercise.tokens, picked]);

  useEffect(() => {
    function onKey(event) {
      if (status !== 'idle') return;
      const index = Number(event.key) - 1;
      if (Number.isInteger(index) && index >= 0 && index < remaining.length) {
        event.preventDefault();
        onChange([...picked, remaining[index]].join(' '));
      }
      if (event.key === 'Backspace' && picked.length && event.target.tagName !== 'INPUT') {
        event.preventDefault();
        onChange(picked.slice(0, -1).join(' '));
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked, remaining, onChange, status]);

  return (
    <>
      <p className="prompt prompt--lead">{exercise.prompt}</p>
      <div className={`bank-line ${status !== 'idle' ? `is-${status}` : ''}`}>
        {picked.length === 0 && <span className="bank-placeholder">Trykk på ordene i riktig rekkefølge</span>}
        {picked.map((token, i) => (
          <button
            key={`${token}-${i}`}
            type="button"
            className="token token--picked"
            disabled={status !== 'idle'}
            onClick={() => onChange(picked.filter((_, j) => j !== i).join(' '))}
          >
            {token}
          </button>
        ))}
      </div>
      <div className="bank-tray">
        {remaining.map((token, i) => (
          <button
            key={`${token}-${i}`}
            type="button"
            className="token"
            disabled={status !== 'idle'}
            onClick={() => onChange([...picked, token].join(' '))}
          >
            <kbd>{i + 1}</kbd>{token}
          </button>
        ))}
        {remaining.length === 0 && status === 'idle' && (
          <button type="button" className="token token--go" onClick={() => onCommit(picked.join(' '))}>
            Sjekk ↵
          </button>
        )}
      </div>
      {status === 'wrong' && <p className="solution">Riktig: {exercise.answer}</p>}
    </>
  );
}

function TextAnswer({ exercise, value, onChange, onCommit, status, placeholder }) {
  const ref = useRef(null);
  useEffect(() => {
    if (status === 'idle') ref.current?.focus();
  }, [status, exercise.id]);

  return (
    <>
      <input
        ref={ref}
        className={`answer-input ${status !== 'idle' ? `is-${status}` : ''}`}
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        disabled={status !== 'idle'}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && status === 'idle') onCommit(value);
        }}
      />
      {status === 'wrong' && <p className="solution">Riktig: {exercise.answer}</p>}
    </>
  );
}

function TypeExercise({ exercise, ...rest }) {
  return (
    <>
      <p className="prompt prompt--lead">{exercise.prompt}</p>
      <TextAnswer exercise={exercise} placeholder="Skriv svaret …" {...rest} />
    </>
  );
}

function ListenExercise({ exercise, lang, settings, ...rest }) {
  const [rate, setRate] = useState(0.95);
  const play = (speed = rate) => speak(exercise.speak, lang, { rate: speed });

  useEffect(() => {
    if (settings.speech) play(0.95);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id]);

  return (
    <>
      <div className="listen-row">
        <button type="button" className="speaker" onClick={() => play()} aria-label="Spill av">
          <span className="speaker__icon">🔊</span>
          <span className="speaker__wave" />
        </button>
        <button
          type="button"
          className="speaker speaker--slow"
          onClick={() => { setRate(0.6); play(0.6); }}
          aria-label="Spill av sakte"
        >
          🐢
        </button>
      </div>
      <TextAnswer exercise={exercise} placeholder="Skriv det du hørte …" {...rest} />
    </>
  );
}

function RevealExercise({ exercise, onCommit, status }) {
  return (
    <>
      <p className="prompt prompt--lead">{exercise.prompt}</p>
      {status === 'idle' ? (
        <button type="button" className="reveal-btn" onClick={() => onCommit('__reveal__')}>
          Vis svaret
        </button>
      ) : (
        <p className="prompt prompt--answer">{exercise.answer}</p>
      )}
    </>
  );
}

/** Self-contained: grades itself once every pair is placed. */
function MatchExercise({ exercise, onCommit, status }) {
  const [left, setLeft] = useState(null);
  const [done, setDone] = useState({});
  const [misses, setMisses] = useState(0);
  const [shake, setShake] = useState(null);

  const rights = useMemo(
    () => [...exercise.pairs].sort(() => Math.random() - 0.5),
    [exercise.id], // eslint-disable-line react-hooks/exhaustive-deps
  );

  function choose(side, pair) {
    if (status !== 'idle' || done[pair.id]) return;
    if (side === 'left') { setLeft(pair.id); return; }
    if (!left) return;

    if (left === pair.id) {
      const next = { ...done, [pair.id]: true };
      setDone(next);
      setLeft(null);
      if (Object.keys(next).length === exercise.pairs.length) {
        setTimeout(() => onCommit(misses === 0 ? '__match_perfect__' : '__match_ok__'), 260);
      }
    } else {
      setMisses((m) => m + 1);
      setShake(pair.id);
      setTimeout(() => { setShake(null); setLeft(null); }, 320);
    }
  }

  const matched = Object.keys(done).length;

  return (
    <>
      <p className="prompt prompt--lead">
        {exercise.prompt} <span className="prompt--count">{matched}/{exercise.pairs.length}</span>
      </p>
      <div className="match-grid">
        <div className="match-col">
          {exercise.pairs.map((pair) => (
            <button
              key={`l-${pair.id}`}
              type="button"
              className={`match-cell ${left === pair.id ? 'is-active' : ''} ${done[pair.id] ? 'is-done' : ''}`}
              onClick={() => choose('left', pair)}
            >
              {pair.left}
            </button>
          ))}
        </div>
        <div className="match-col">
          {rights.map((pair) => (
            <button
              key={`r-${pair.id}`}
              type="button"
              className={`match-cell ${done[pair.id] ? 'is-done' : ''} ${shake === pair.id ? 'is-shake' : ''}`}
              onClick={() => choose('right', pair)}
            >
              {pair.right}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
