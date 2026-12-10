import React, { useEffect, useState } from 'react';
import { RichText } from '../utils/formatRichText.jsx';
import { ExcelWashiCharts } from './ExcelWashiCharts.jsx';
import { ExcelFormulaSlides } from './ExcelFormulaSlides.jsx';
import { formatVoiceLabel, isSpeechSupported, speakQuestionSlide, stopSpeaking } from '../utils/naturalVoice.js';

export function ChapterStudio({
  chapters,
  chapterId,
  badgeSuffix,
  labHeadingPrefix,
  terminalFilename,
  renderCodeLine,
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
    chapters.findIndex((c) => c.id === chapterId)
  );
  const chapter = chapters[chapterIdx] || chapters[0];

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

  const handleCopyCode = (idx, codeText) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(codeText).catch(() => {});
      setCopiedLab(idx);
      setTimeout(() => setCopiedLab(null), 1500);
    }
  };

  const isChapterMastered = masteredIds.includes(chapter.id);

  return (
    <div className="sql-studio-shell">
      <main className="sql-chapter-main" key={chapter.id}>
        <div className="sql-ch-hero" style={{ '--ch-accent': chapter.accent }}>
          <div className="sql-ch-watermark" aria-hidden="true">
            {chapter.seal}
          </div>
          <div className="sql-ch-hero-top">
            <span className="cat-pill" style={{ background: chapter.accent }}>
              {chapter.numLabel} · {badgeSuffix}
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
                        aria-label="Select chapter voice"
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

        {chapter.concepts && chapter.concepts.length > 0 && (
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
        )}

        {chapter.formulaSlides && chapter.formulaSlides.length > 0 && (
          <ExcelFormulaSlides
            key={`f-${chapter.id}`}
            slides={chapter.formulaSlides}
            voices={voices}
            selectedVoice={selectedVoice}
            playbackRate={playbackRate}
            onSelectVoice={onSelectVoice}
            onChangeRate={onChangeRate}
          />
        )}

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

        {chapter.visualCharts && chapter.visualCharts.length > 0 && (
          <ExcelWashiCharts
            key={chapter.id}
            charts={chapter.visualCharts}
            chapterTitle={chapter.fullTitle}
            voices={voices}
            selectedVoice={selectedVoice}
            playbackRate={playbackRate}
            onSelectVoice={onSelectVoice}
            onChangeRate={onChangeRate}
          />
        )}

        {chapter.labs && chapter.labs.length > 0 && (
          <div className="sql-labs-stack">
            {chapter.labs.map((lab, labIdx) => {
            const rawCode = lab.sql ?? lab.code ?? '';
            const codeLines = rawCode.split('\n');
            return (
              <section key={labIdx} className="sql-lab-card">
                <div className="sql-lab-head">
                  <div className="sql-lab-title">
                    {labHeadingPrefix} — {lab.title}
                  </div>
                  <div className="sql-lab-note">{lab.note}</div>
                </div>

                <div className="sumi-terminal">
                  <div className="sumi-term-bar">
                    <div className="term-dots">
                      <span className="term-dot" style={{ background: '#C84B31' }} />
                      <span className="term-dot" style={{ background: '#D4A338' }} />
                      <span className="term-dot" style={{ background: '#4F775A' }} />
                      <span style={{ marginLeft: 8, color: '#94a3b8', fontWeight: 700 }}>
                        {terminalFilename}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyCode(labIdx, rawCode)}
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
                        <span>{renderCodeLine(line, `l-${labIdx}-${lineIdx}`)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
