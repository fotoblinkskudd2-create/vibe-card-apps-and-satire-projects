import { useEffect, useMemo, useRef, useState } from 'react';
import { detectFormat, parseSource } from '../lib/parse.js';
import { detectLanguage, LANG_NAMES } from '../lib/lang.js';
import { SAMPLES } from '../lib/samples.js';

const FORMAT_LABELS = {
  srt: 'SubRip-undertekst',
  vtt: 'WebVTT-undertekst',
  glossary: 'Ordliste (to kolonner)',
  plain: 'Løpende tekst',
};

const ACCEPTED = '.srt,.vtt,.txt,.md,.csv,.tsv,text/plain';

export default function Ingest({ onBuild, busy }) {
  const [raw, setRaw] = useState('');
  const [name, setName] = useState('Ny kilde');
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState(null);
  const fileRef = useRef(null);

  const preview = useMemo(() => {
    const trimmed = raw.trim();
    if (trimmed.length < 20) return null;
    const format = detectFormat(raw);
    const parsed = parseSource(raw, format);
    const lang = detectLanguage(parsed.text);
    const words = (parsed.text.match(/\p{L}+/gu) || []).length;
    return { format, parsed, lang, words, lines: parsed.lines.length, pairs: parsed.pairs.length };
  }, [raw]);

  async function readFiles(fileList) {
    const files = [...fileList].filter((f) => f.size < 4_000_000);
    if (!files.length) { setError('Filen er for stor (maks 4 MB).'); return; }
    try {
      const texts = await Promise.all(files.map((f) => f.text()));
      setRaw((prev) => (prev.trim() ? `${prev}\n\n${texts.join('\n\n')}` : texts.join('\n\n')));
      setName(files[0].name.replace(/\.[^.]+$/, ''));
      setError(null);
    } catch {
      setError('Klarte ikke å lese filen.');
    }
  }

  useEffect(() => {
    function onPaste(event) {
      const file = [...(event.clipboardData?.files || [])][0];
      if (file) { event.preventDefault(); readFiles([file]); }
    }
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, []);

  function useSample(sample) {
    setRaw(sample.text);
    setName(sample.name.replace(/\.[^.]+$/, ''));
    setError(null);
  }

  return (
    <div className="ingest">
      <div className="hero">
        <h1 className="hero__title">
          Lim inn <em>hva som helst</em>.<br />Få en Duolingo tilbake.
        </h1>
        <p className="hero__sub">
          Notater, undertekster fra film, ordlister. Appen finner ordene som bærer teksten,
          bygger leksjoner og planlegger repetisjonen for deg.
        </p>
      </div>

      <div
        className={`dropzone ${dragging ? 'is-dragging' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); readFiles(e.dataTransfer.files); }}
      >
        <textarea
          className="dropzone__input"
          value={raw}
          spellCheck={false}
          placeholder={'Skriv eller lim inn her …\n\nDra inn en .srt fra filmen, eller lim inn notatene dine.'}
          onChange={(e) => setRaw(e.target.value)}
        />

        <div className="dropzone__foot">
          <button type="button" className="btn btn--ghost" onClick={() => fileRef.current?.click()}>
            📎 Velg fil
          </button>
          <input
            ref={fileRef}
            type="file"
            accept={ACCEPTED}
            multiple
            hidden
            onChange={(e) => readFiles(e.target.files)}
          />
          {raw && (
            <button type="button" className="btn btn--ghost" onClick={() => setRaw('')}>Tøm</button>
          )}
          <span className="spacer" />
          <span className="counter">{raw.length.toLocaleString('nb-NO')} tegn</span>
        </div>

        {dragging && <div className="dropzone__overlay">Slipp filen her 🎬</div>}
      </div>

      {error && <p className="error">{error}</p>}

      <div className="samples">
        <span className="samples__label">Prøv:</span>
        {SAMPLES.map((sample) => (
          <button key={sample.id} type="button" className="chip" onClick={() => useSample(sample)}>
            <span className="chip__emoji">{sample.emoji}</span>
            <span>
              <strong>{sample.label}</strong>
              <em>{sample.blurb}</em>
            </span>
          </button>
        ))}
      </div>

      {preview && (
        <div className="analysis">
          <div className="analysis__chips">
            <Chip label="Format" value={FORMAT_LABELS[preview.format]} />
            <Chip label="Språk" value={LANG_NAMES[preview.lang] || preview.lang} />
            <Chip label="Linjer" value={preview.lines} />
            <Chip label="Ord" value={preview.words.toLocaleString('nb-NO')} />
            {preview.pairs > 0 && <Chip label="Par" value={preview.pairs} />}
          </div>

          <label className="field">
            <span>Navn på kurset</span>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>

          <button
            type="button"
            className="btn btn--primary btn--wide btn--xl"
            disabled={busy}
            onClick={() => onBuild({ raw, name: name.trim() || 'Ny kilde', format: preview.format })}
          >
            {busy ? 'Smir kurset …' : 'Smi kurset ⚡'}
          </button>
        </div>
      )}
    </div>
  );
}

function Chip({ label, value }) {
  return (
    <div className="analysis__chip">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
