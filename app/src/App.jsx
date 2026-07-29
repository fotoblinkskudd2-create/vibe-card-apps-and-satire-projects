import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Ingest from './components/Ingest.jsx';
import Forge from './components/Forge.jsx';
import Path from './components/Path.jsx';
import Lesson from './components/Lesson.jsx';
import Stats from './components/Stats.jsx';
import { parseSource } from './lib/parse.js';
import { buildAtoms, buildLessons } from './lib/generate.js';
import { actions, getState, useStore } from './lib/store.js';

/** Wrap a state change in a view transition when the browser has them. */
function transition(update) {
  if (typeof document !== 'undefined' && document.startViewTransition) {
    document.startViewTransition(() => update());
  } else {
    update();
  }
}

export default function App() {
  const courses = useStore((s) => s.courseOrder.map((id) => s.courses[id]).filter(Boolean));
  const activeCourseId = useStore((s) => s.activeCourseId);
  const activeCourse = useStore((s) => (s.activeCourseId ? s.courses[s.activeCourseId] : null));

  const [view, setView] = useState(() => (activeCourseId ? 'path' : 'ingest'));
  const [draft, setDraft] = useState(null);
  const [session, setSession] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { actions.syncHearts(); }, []);

  const go = useCallback((next) => transition(() => setView(next)), []);

  const handleBuild = useCallback(({ raw, name, format }) => {
    setBusy(true);
    // Yield a frame so the button can paint its busy state before we block
    // the main thread on extraction.
    setTimeout(() => {
      try {
        const parsed = parseSource(raw, format);
        const { lang, sentences, atoms } = buildAtoms(parsed);
        setDraft({ name, format, lang, sentences, atoms, parsed });
        go('forge');
      } finally {
        setBusy(false);
      }
    }, 30);
  }, [go]);

  const handleConfirm = useCallback(({ atoms, lang, modes, lessonSize }) => {
    const id = `c_${Date.now().toString(36)}`;
    actions.createCourse({
      id,
      name: draft.name,
      format: draft.format,
      lang,
      atoms,
      lessons: buildLessons(atoms, { size: lessonSize }),
      createdAt: Date.now(),
    });
    actions.updateSettings({ modes, lessonSize });
    setDraft(null);
    go('path');
  }, [draft, go]);

  const handleStart = useCallback((payload) => {
    setSession(payload);
    go('lesson');
  }, [go]);

  const exitLesson = useCallback(() => {
    setSession(null);
    go('path');
  }, [go]);

  const handleDeleteCourse = useCallback((id) => {
    actions.deleteCourse(id);
    setDraft(null);
    // Land on the next course if there is one, otherwise back to a blank page.
    transition(() => setView(getState().activeCourseId ? 'path' : 'ingest'));
  }, []);

  const showHeader = view !== 'lesson';

  const body = useMemo(() => {
    if (view === 'lesson' && session && activeCourse) {
      return (
        <Lesson
          course={activeCourse}
          lesson={session.lesson}
          atoms={session.atoms}
          mode={session.mode}
          onExit={exitLesson}
        />
      );
    }
    if (view === 'forge' && draft) {
      return <Forge draft={draft} onConfirm={handleConfirm} onCancel={() => go('ingest')} />;
    }
    if (view === 'stats') {
      return (
        <Stats
          course={activeCourse}
          onBack={() => go(activeCourse ? 'path' : 'ingest')}
          onDeleteCourse={handleDeleteCourse}
        />
      );
    }
    if (view === 'path' && activeCourse) {
      return <Path course={activeCourse} onStart={handleStart} onStats={() => go('stats')} />;
    }
    return <Ingest onBuild={handleBuild} busy={busy} />;
  }, [view, session, activeCourse, draft, busy, exitLesson, handleConfirm, handleStart, handleBuild, handleDeleteCourse, go]);

  return (
    <div className="app">
      <div className="aurora" aria-hidden="true" />
      {showHeader && (
        <Header
          courses={courses}
          activeId={activeCourseId}
          onNew={() => { setDraft(null); go('ingest'); }}
          onStats={() => go('stats')}
          onPick={() => go('path')}
          compact={view === 'ingest'}
        />
      )}
      <main className="shell">{body}</main>
      {showHeader && (
        <footer className="footer">
          <span>Alt kjører lokalt i nettleseren · <kbd>1–4</kbd> velger · <kbd>↵</kbd> sjekker · <kbd>Esc</kbd> avslutter</span>
        </footer>
      )}
    </div>
  );
}
