import React, { useEffect, useState } from 'react';
import { SQL_CHAPTERS } from '../data/sqlChaptersData.js';
import { RichText } from '../utils/formatRichText.jsx';
import { SqlSchemaExplorer } from './SqlSchemaExplorer.jsx';
import { formatVoiceLabel, isSpeechSupported, speakQuestionSlide, stopSpeaking } from '../utils/naturalVoice.js';

const SQL_KW_RE =
  /\b(CREATE|USER|IDENTIFIED|TABLESPACE|QUOTA|UNLIMITED|ALTER|SESSION|CONTAINER|GRANT|CONNECT|RESOURCE|TABLE|CONSTRAINT|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|NOT|NULL|CHECK|DEFAULT|ON|DELETE|SET|CASCADE|SELECT|FROM|WHERE|AND|OR|IN|BETWEEN|LIKE|IS|ORDER|BY|ASC|DESC|NULLS|LAST|FIRST|DISTINCT|FETCH|NEXT|ROWS|ONLY|OFFSET|PERCENT|INSERT|INTO|VALUES|UPDATE|TRUNCATE|DROP|ADD|MODIFY|RENAME|COLUMN|TO|FLASHBACK|BEFORE|PURGE|GROUP|HAVING|ROLLUP|CUBE|INNER|LEFT|RIGHT|FULL|OUTER|JOIN|CROSS|UNION|ALL|INTERSECT|MINUS|EXISTS|ANY|WITH|AS|OVER|PARTITION|CASE|WHEN|THEN|ELSE|END|MERGE|USING|MATCHED|COMMIT|ROLLBACK|SAVEPOINT|REVOKE|VIEW|SYNONYM|SEQUENCE|START|INCREMENT|MAXVALUE|INDEX|EXPLAIN|PLAN|FOR|DESC|SHOW|RECYCLEBIN|NOVALIDATE|DISABLE|ENABLE)\b/g;

function renderSqlLine(line, lineKey) {
  if (!line) return ' ';
  const commentIdx = line.indexOf('--');
  const main = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const comment = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const strTokens = [];
  const withPlaceholders = main.replace(/'([^']*)'/g, (m) => {
    const idx = strTokens.push(m) - 1;
    return `\u0000S${idx}\u0000`;
  });

  const parts = [];
  const tokenRe = /(\u0000S\d+\u0000)/g;
  let last = 0;
  let match;
  let k = 0;

  const pushHighlightedKeywords = (chunk) => {
    let kLast = 0;
    let km;
    SQL_KW_RE.lastIndex = 0;
    while ((km = SQL_KW_RE.exec(chunk)) !== null) {
      if (km.index > kLast) parts.push(chunk.slice(kLast, km.index));
      parts.push(
        <span key={`${lineKey}-kw-${k++}`} className="sql-hl-kw">
          {km[0]}
        </span>
      );
      kLast = SQL_KW_RE.lastIndex;
    }
    if (kLast < chunk.length) parts.push(chunk.slice(kLast));
  };

  while ((match = tokenRe.exec(withPlaceholders)) !== null) {
    if (match.index > last) {
      pushHighlightedKeywords(withPlaceholders.slice(last, match.index));
    }
    const idx = Number(match[0].slice(2, -1));
    parts.push(
      <span key={`${lineKey}-str-${k++}`} className="sql-hl-str">
        {strTokens[idx]}
      </span>
    );
    last = tokenRe.lastIndex;
  }
  if (last < withPlaceholders.length) {
    pushHighlightedKeywords(withPlaceholders.slice(last));
  }

  if (comment) {
    parts.push(
      <span key={`${lineKey}-cmt`} className="sql-hl-cmt">
        {comment}
      </span>
    );
  }
  return parts;
}

export function OracleSqlStudio({
  chapterId,
  schemaOpen,
  onCloseSchema,
  masteredIds = [],
  onToggleMastered,
  voices = [],
  selectedVoice = '',
  playbackRate = 0.9,
  onSelectVoice,
  onChangeRate
}) {
  const [copiedLab, setCopiedLab] = useState(null);
  const [isSpeakingChapter, setIsSpeakingChapter] = useState(false);
  const [voiceMenuOpen, setVoiceMenuOpen] = useState(false);

  const chapterIdx = Math.max(
    0,
    SQL_CHAPTERS.findIndex((c) => c.id === chapterId)
  );
  const chapter = SQL_CHAPTERS[chapterIdx] || SQL_CHAPTERS[0];

  useEffect(() => {
    setIsSpeakingChapter(false);
    stopSpeaking();
  }, [chapter.id]);

  useEffect(() => () => stopSpeaking(), []);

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

  const isChapterMastered = masteredIds.includes(chapter.id);

  return (
    <div className="sql-studio-shell">
      <SqlSchemaExplorer open={schemaOpen} onClose={onCloseSchema} />

      <main className="sql-chapter-main" key={chapter.id}>
        <div className="sql-ch-hero" style={{ '--ch-accent': chapter.accent }}>
          <div className="sql-ch-watermark" aria-hidden="true">
            {chapter.seal}
          </div>
          <div className="sql-ch-hero-top">
            <span className="cat-pill" style={{ background: chapter.accent }}>
              {chapter.numLabel} · 4-Table Company Schema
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
                        onClick={() =>
                          onChangeRate?.(playbackRate >= 1.5 ? 0.9 : Number((playbackRate + 0.25).toFixed(2)))
                        }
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
                onClick={() => onToggleMastered?.(chapter.id)}
              >
                {isChapterMastered ? '✓ Mastered' : '○ Mark Done'}
              </button>
            </div>
          </div>

          <h1 className="sql-ch-title">{chapter.fullTitle}</h1>
          <p className="sql-ch-tagline">{chapter.tagline}</p>
        </div>

        <div className="sql-concepts-grid">
          {chapter.concepts.map((group, gIdx) => (
            <section key={group.heading} className="sql-concept-card">
              <div className="sql-concept-header-bar">
                <span className="sql-concept-idx" style={{ background: chapter.accent }}>
                  {String(gIdx + 1).padStart(2, '0')}
                </span>
                <h2 className="sql-concept-heading">{group.heading}</h2>
              </div>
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
                        <td key={cIdx}>{cIdx === 0 ? <strong>{cell}</strong> : cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <div className="sql-labs-stack">
          {chapter.labs.map((lab, labIdx) => {
            const codeLines = lab.sql.split('\n');
            return (
              <section key={labIdx} className="sql-lab-card">
                <div className="sql-lab-head">
                  <div className="sql-lab-title">🧪 Practical Query — {lab.title}</div>
                  <div className="sql-lab-note">{lab.note}</div>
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

                    <button
                      type="button"
                      onClick={() => handleCopySql(labIdx, lab.sql)}
                      className="sql-copy-btn"
                    >
                      {copiedLab === labIdx ? 'Copied ✓' : 'Copy'}
                    </button>
                  </div>

                  <div className="sumi-term-code" style={{ padding: '12px 14px', fontSize: 12.6, lineHeight: 1.52 }}>
                    {codeLines.map((line, lineIdx) => (
                      <div key={lineIdx} className="code-line">
                        <span style={{ color: '#475569', marginRight: 12, userSelect: 'none' }}>
                          {String(lineIdx + 1).padStart(2, ' ')}
                        </span>
                        <span>{renderSqlLine(line, `l-${labIdx}-${lineIdx}`)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
