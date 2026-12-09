import React, { useCallback, useEffect, useState } from 'react';
import { SQL_CHAPTERS } from '../data/sqlChaptersData.js';
import { RichText } from '../utils/formatRichText.jsx';
import { SqlSchemaExplorer } from './SqlSchemaExplorer.jsx';
import { SqlMagicWidget } from './SqlMagicWidget.jsx';
import { formatVoiceLabel, isSpeechSupported, speakQuestionSlide, stopSpeaking } from '../utils/naturalVoice.js';

const SQL_PROGRESS_KEY = 'washi_sql_mastered_chapters_v1';

function loadMastered() {
  try {
    const raw = window.localStorage.getItem(SQL_PROGRESS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function OracleSqlStudio({
  chapterId,
  onSelectChapter,
  voices = [],
  selectedVoice = '',
  playbackRate = 0.9,
  onSelectVoice,
  onChangeRate
}) {
  const [schemaOpen, setSchemaOpen] = useState(false);
  const [ranLabs, setRanLabs] = useState({});
  const [copiedLab, setCopiedLab] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [masteredIds, setMasteredIds] = useState(loadMastered);
  const [isSpeakingChapter, setIsSpeakingChapter] = useState(false);
  const [voiceMenuOpen, setVoiceMenuOpen] = useState(false);

  const chapterIdx = Math.max(
    0,
    SQL_CHAPTERS.findIndex((c) => c.id === chapterId)
  );
  const chapter = SQL_CHAPTERS[chapterIdx] || SQL_CHAPTERS[0];

  useEffect(() => {
    setRanLabs({});
    setIsSpeakingChapter(false);
    stopSpeaking();
  }, [chapter.id]);

  useEffect(() => () => stopSpeaking(), []);

  const toggleMastered = useCallback((id) => {
    setMasteredIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(SQL_PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const handleToggleListenChapter = () => {
    if (isSpeakingChapter) {
      stopSpeaking();
      setIsSpeakingChapter(false);
      return;
    }
    const pseudoQuestion = {
      title: chapter.fullTitle,
      spoken: chapter.voiceSummary,
      example: chapter.tagline
    };
    const started = speakQuestionSlide(pseudoQuestion, {
      startIdx: 0,
      voiceName: selectedVoice,
      rate: playbackRate,
      pitch: 0.96,
      includeExample: false,
      onEnd: () => setIsSpeakingChapter(false)
    });
    if (started) setIsSpeakingChapter(true);
  };

  const handleCopySql = (idx, sql) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(sql).catch(() => {});
      setCopiedLab(idx);
      setTimeout(() => setCopiedLab(null), 1500);
    }
  };

  const toggleRunLab = (idx) => {
    setRanLabs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const masteredPct = Math.round((masteredIds.length / SQL_CHAPTERS.length) * 100);
  const isChapterMastered = masteredIds.includes(chapter.id);

  return (
    <div className="sql-studio-shell">
      {/* Expandable 4-Table Reference Schema Inspector */}
      <SqlSchemaExplorer open={schemaOpen} onToggle={() => setSchemaOpen((v) => !v)} />

      {/* Mobile Compact Chapter Dropdown */}
      <div className="sql-mobile-chapter-bar">
        <span className="topic-kanji" style={{ fontSize: 12, padding: '4px 8px' }}>
          {chapter.seal}
        </span>
        <select
          aria-label="Select SQL Chapter"
          className="mobile-topic-select"
          value={chapter.id}
          onChange={(e) => onSelectChapter(e.target.value)}
        >
          {SQL_CHAPTERS.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {masteredIds.includes(ch.id) ? '✓ ' : ''}
              {ch.numLabel} · {ch.shortTitle}
            </option>
          ))}
        </select>
        <span className="sql-mobile-prog">
          {masteredIds.length}/{SQL_CHAPTERS.length}
        </span>
      </div>

      <div className="sql-studio-grid">
        {/* Desktop Left Chapter Rail */}
        <aside className="sql-chapter-rail" aria-label="Oracle SQL Chapters">
          <div className="sql-rail-header">
            <div>
              <div className="sql-rail-title">All 12 Chapters (00–12)</div>
              <div className="sql-rail-sub">
                Mastered {masteredIds.length} / {SQL_CHAPTERS.length} ({masteredPct}%)
              </div>
            </div>
            <div className="sql-rail-bar-bg">
              <div className="sql-rail-bar-fill" style={{ width: `${masteredPct}%` }} />
            </div>
          </div>

          <div className="sql-rail-list">
            {SQL_CHAPTERS.map((ch) => {
              const active = ch.id === chapter.id;
              const done = masteredIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`sql-rail-item ${active ? 'active' : ''}`}
                  onClick={() => onSelectChapter(ch.id)}
                >
                  <span className="sql-rail-seal" style={{ borderColor: ch.accent, color: active ? '#fff' : ch.accent, background: active ? ch.accent : undefined }}>
                    {ch.seal}
                  </span>
                  <span className="sql-rail-text">
                    <span className="sql-rail-num">{ch.numLabel}</span>
                    <span className="sql-rail-name">{ch.shortTitle}</span>
                  </span>
                  {done && <span className="sql-done-tick">✓</span>}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Active Chapter Workspace */}
        <main className="sql-chapter-main" key={chapter.id}>
          {/* Chapter Hero Header */}
          <div className="sql-ch-hero" style={{ borderLeftColor: chapter.accent }}>
            <div className="sql-ch-hero-top">
              <span className="cat-pill" style={{ background: chapter.accent }}>
                {chapter.numLabel} · 4-Table Schema
              </span>

              <div className="sql-ch-hero-actions">
                {isSpeechSupported() && (
                  <div className="listen-group">
                    <button
                      type="button"
                      className={`voice-btn ${isSpeakingChapter ? 'speaking' : ''}`}
                      onClick={handleToggleListenChapter}
                    >
                      {isSpeakingChapter ? '⏹ Stop Summary' : '🔊 Listen Chapter'}
                    </button>
                    {voices.length > 0 && (
                      <button
                        type="button"
                        className={`voice-picker-toggle ${voiceMenuOpen ? 'open' : ''}`}
                        onClick={() => setVoiceMenuOpen((v) => !v)}
                        title="Choose Voice & Speed"
                      >
                        ▾
                      </button>
                    )}
                    {voiceMenuOpen && voices.length > 0 && (
                      <div className="listen-options-pill">
                        <select
                          aria-label="Select SQL chapter voice"
                          className="slide-voice-select"
                          value={selectedVoice}
                          onChange={(e) => onSelectVoice?.(e.target.value)}
                        >
                          {voices.slice(0, 20).map((v) => (
                            <option key={v.name} value={v.name}>
                              {formatVoiceLabel(v)}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="slide-rate-chip"
                          onClick={() => onChangeRate?.(playbackRate >= 1.5 ? 0.9 : Number((playbackRate + 0.25).toFixed(2)))}
                        >
                          {playbackRate}x
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  className={`w-btn ${isChapterMastered ? 'sql-mastered-btn' : ''}`}
                  onClick={() => toggleMastered(chapter.id)}
                >
                  {isChapterMastered ? '✓ Mastered' : '○ Mark Done'}
                </button>
              </div>
            </div>

            <h1 className="sql-ch-title">{chapter.fullTitle}</h1>
            <p className="sql-ch-tagline">{chapter.tagline}</p>
          </div>

          {/* Easy Concept Cards */}
          <div className="sql-concepts-grid">
            {chapter.concepts.map((group) => (
              <section key={group.heading} className="sql-concept-card">
                <h2 className="sql-concept-heading">{group.heading}</h2>
                <ul className="sql-concept-list">
                  {group.items.map((item, idx) => (
                    <li key={idx}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Comparison Table (when chapter has one) */}
          {chapter.comparisonTable && (
            <section className="sql-cmp-card">
              <div className="sql-cmp-title">⚖️ {chapter.comparisonTable.title}</div>
              <div className="sql-table-scroll">
                <table className="sql-data-table">
                  <thead>
                    <tr>
                      {chapter.comparisonTable.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chapter.comparisonTable.rows.map((r, rIdx) => (
                      <tr key={rIdx}>
                        {r.map((cell, cIdx) => (
                          <td key={cIdx}>
                            {cIdx === 0 ? <strong>{cell}</strong> : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Chapter-Specific Magic Interactive Visualizer */}
          <SqlMagicWidget widget={chapter.magicWidget} />

          {/* Practical Query Labs + Interactive Output Simulator */}
          <div className="sql-labs-stack">
            {chapter.labs.map((lab, labIdx) => {
              const isShown = !!ranLabs[labIdx];
              const codeLines = lab.sql.split('\n');
              return (
                <section key={labIdx} className="sql-lab-card">
                  <div className="sql-lab-head">
                    <div>
                      <div className="sql-lab-title">🧪 Practical Query — {lab.title}</div>
                      <div className="sql-lab-note">{lab.note}</div>
                    </div>
                  </div>

                  <div className="sumi-terminal">
                    <div className="sumi-term-bar">
                      <div className="term-dots">
                        <span className="term-dot" style={{ background: '#C84B31' }} />
                        <span className="term-dot" style={{ background: '#D4A338' }} />
                        <span className="term-dot" style={{ background: '#4F775A' }} />
                        <span style={{ marginLeft: 8, color: '#94a3b8', fontWeight: 700 }}>
                          oracle_4_tables.sql
                        </span>
                      </div>

                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className={`sql-run-btn ${isShown ? 'active' : ''}`}
                          onClick={() => toggleRunLab(labIdx)}
                        >
                          {isShown ? '▾ Hide Output' : '▶ Run Query'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopySql(labIdx, lab.sql)}
                          className="sql-copy-btn"
                        >
                          {copiedLab === labIdx ? 'Copied ✓' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className="sumi-term-code" style={{ padding: '10px 12px', fontSize: 12.5, lineHeight: 1.46 }}>
                      {codeLines.map((line, lineIdx) => (
                        <div key={lineIdx} className="code-line">
                          <span style={{ color: '#64748b', marginRight: 10, userSelect: 'none' }}>
                            {lineIdx + 1}
                          </span>
                          <span>{line || ' '}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {isShown && (
                    <div className="sql-sim-output">
                      <div className="sql-sim-out-head">
                        <span>✓ {lab.resultTitle}</span>
                        <span className="sql-sim-badge">{lab.rows.length} rows</span>
                      </div>
                      <div className="sql-table-scroll">
                        <table className="sql-data-table">
                          <thead>
                            <tr>
                              {lab.columns.map((c) => (
                                <th key={c}>{c}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {lab.rows.map((r, rIdx) => (
                              <tr key={rIdx}>
                                {r.map((cell, cIdx) => (
                                  <td key={cIdx} className={cell === 'NULL' ? 'is-null-cell' : ''}>
                                    {String(cell)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Quick Interview Check Quiz */}
          {chapter.quiz?.length > 0 && (
            <section className="sql-quiz-card">
              <div className="sql-quiz-head">🎯 Quick Interview Check — {chapter.numLabel}</div>
              {chapter.quiz.map((qObj, qIdx) => {
                const qKey = `${chapter.id}-${qIdx}`;
                const picked = quizAnswers[qKey];
                const answered = picked !== undefined;
                return (
                  <div key={qKey} className="sql-quiz-item">
                    <div className="sql-quiz-q">{qObj.q}</div>
                    <div className="sql-quiz-opts">
                      {qObj.options.map((opt, oIdx) => {
                        let cls = 'sql-quiz-opt';
                        if (answered) {
                          if (oIdx === qObj.answerIdx) cls += ' is-correct';
                          else if (oIdx === picked) cls += ' is-wrong';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            className={cls}
                            onClick={() => setQuizAnswers((p) => ({ ...p, [qKey]: oIdx }))}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className={`sql-quiz-why ${picked === qObj.answerIdx ? 'ok' : 'bad'}`}>
                        {picked === qObj.answerIdx ? '✓ Spot on! ' : '✗ Watch out: '}
                        {qObj.why}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          )}

          {/* Bottom Chapter Stepper */}
          <footer className="sql-ch-footer">
            <button
              type="button"
              className="w-btn"
              disabled={chapterIdx === 0}
              onClick={() => onSelectChapter(SQL_CHAPTERS[Math.max(0, chapterIdx - 1)].id)}
            >
              ← Prev Chapter
            </button>

            <span className="sql-ch-counter">
              Chapter {chapterIdx + 1} / {SQL_CHAPTERS.length} ({chapter.numLabel})
            </span>

            <button
              type="button"
              className="w-btn w-btn-primary"
              disabled={chapterIdx >= SQL_CHAPTERS.length - 1}
              onClick={() =>
                onSelectChapter(SQL_CHAPTERS[Math.min(SQL_CHAPTERS.length - 1, chapterIdx + 1)].id)
              }
            >
              Next Chapter →
            </button>
          </footer>
        </main>
      </div>
    </div>
  );
}
