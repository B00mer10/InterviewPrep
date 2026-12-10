import React, { useRef, useState } from 'react';
import { renderExcelLine } from '../utils/codeHighlighter.jsx';
import { formatVoiceLabel, isSpeechSupported, speakQuestionSlide, stopSpeaking } from '../utils/naturalVoice.js';

export function ExcelFormulaSlides({
  slides = [],
  voices = [],
  selectedVoice = '',
  playbackRate = 0.9,
  onSelectVoice,
  onChangeRate
}) {
  const groups = Array.from(new Set(slides.map((s) => s.group)));
  const [selectedGroup, setSelectedGroup] = useState(groups[0] || '');
  const [slideIdx, setSlideIdx] = useState(0);
  const [animKey, setAnimKey] = useState(1);
  const [copied, setCopied] = useState(false);
  const [isSpeakingSlide, setIsSpeakingSlide] = useState(false);
  const touchStartRef = useRef(null);

  if (!slides || slides.length === 0) return null;

  const visibleSlides = selectedGroup ? slides.filter((s) => s.group === selectedGroup) : slides;
  const safeIdx = Math.min(slideIdx, Math.max(0, visibleSlides.length - 1));
  const slide = visibleSlides[safeIdx] || slides[0];

  const handleSelectGroup = (grp) => {
    stopSpeaking();
    setIsSpeakingSlide(false);
    setSelectedGroup(grp);
    setSlideIdx(0);
    setAnimKey((k) => k + 1);
  };

  const selectSlide = (nextIdx) => {
    stopSpeaking();
    setIsSpeakingSlide(false);
    setSlideIdx(nextIdx);
    setAnimKey((k) => k + 1);
  };

  const goPrevSlide = () => {
    if (safeIdx > 0) selectSlide(safeIdx - 1);
  };

  const goNextSlide = () => {
    if (safeIdx < visibleSlides.length - 1) selectSlide(safeIdx + 1);
  };

  const handleCopyFormula = () => {
    if (navigator?.clipboard && slide?.formula) {
      navigator.clipboard.writeText(slide.formula).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    }
  };

  const handleTouchStart = (e) => {
    if (e.target.closest('.sumi-term-code')) {
      touchStartRef.current = null;
      return;
    }
    const t = e.touches?.[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) >= 58 && Math.abs(dy) < 48) {
      if (dx < 0) goNextSlide();
      else goPrevSlide();
    }
  };

  const toggleListenSlide = () => {
    if (isSpeakingSlide) {
      stopSpeaking();
      setIsSpeakingSlide(false);
      return;
    }
    const paramText = slide.params.map((p) => `${p.arg}: ${p.desc}`).join('. ');
    const pseudoQuestion = {
      title: slide.name,
      spoken: `${slide.what} Parameters: ${paramText}`,
      example: `Common trap: ${slide.trap}`
    };
    const started = speakQuestionSlide(pseudoQuestion, {
      startIdx: 0,
      voiceName: selectedVoice,
      rate: playbackRate,
      pitch: 0.96,
      includeExample: true,
      onEnd: () => setIsSpeakingSlide(false)
    });
    if (started) setIsSpeakingSlide(true);
  };

  const formulaLines = (slide.formula || '').split('\n');

  return (
    <section className="xl-washi-deck-wrap" aria-label="Excel Formula Slides">
      {/* 4 Formula Section Group Tabs */}
      <div className="xl-group-tabs-bar" role="tablist" aria-label="Select Formula Section">
        {groups.map((grp) => {
          const count = slides.filter((s) => s.group === grp).length;
          const isActive = grp === selectedGroup;
          return (
            <button
              key={grp}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`washi-filter-chip ${isActive ? 'active' : ''}`}
              onClick={() => handleSelectGroup(grp)}
            >
              {grp} ({count})
            </button>
          );
        })}
      </div>

      {/* Clean Dropdown Selector Above Slide */}
      <div className="unified-selector-bar">
        <span className="topic-kanji" style={{ fontSize: 12.5, padding: '5px 8px' }}>
          式
        </span>
        <span className="selector-bar-label hide-xs">Formula:</span>
        <select
          aria-label="Select Excel Formula Slide"
          className="unified-selector-select"
          value={safeIdx}
          onChange={(e) => selectSlide(Number(e.target.value))}
        >
          {visibleSlides.map((s, idx) => (
            <option key={s.id} value={idx}>
              {s.name}
            </option>
          ))}
        </select>
        <span className="selector-count-pill">
          {safeIdx + 1} / {visibleSlides.length}
        </span>
      </div>

      {/* True 2-Column Interview-Style Washi Slide Stage with Flanking Arrows */}
      <main className="deck-workspace" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <button
          type="button"
          className="side-nav-arrow"
          onClick={goPrevSlide}
          disabled={safeIdx === 0}
          aria-label="Previous Formula"
          title="Previous Formula"
        >
          ‹
        </button>

        <article className="slide-stage xl-washi-slide-stage" aria-live="polite">
          <div>
            <div className="slide-header">
              <div className="slide-meta-pills">
                <span className="cat-pill">{slide.badge}</span>
              </div>

              <div className="slide-header-right">
                {isSpeechSupported() && (
                  <div className="listen-group">
                    <button
                      type="button"
                      className={`voice-btn ${isSpeakingSlide ? 'speaking' : ''}`}
                      onClick={toggleListenSlide}
                    >
                      {isSpeakingSlide ? '⏹ Stop' : '🔊 Listen'}
                    </button>
                    {isSpeakingSlide && voices.length > 0 && (
                      <div className="listen-options-pill">
                        <select
                          aria-label="Select voice"
                          className="slide-voice-select"
                          value={selectedVoice}
                          onChange={(e) => onSelectVoice?.(e.target.value)}
                        >
                          {voices.slice(0, 15).map((v) => (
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
                  className="w-btn w-btn-vermilion"
                  onClick={() => setAnimKey((k) => k + 1)}
                  title="Replay Animation"
                >
                  ↻ Replay
                </button>

                <div className="hanko-badge">
                  <span>式</span>
                  <span>
                    {safeIdx + 1} / {visibleSlides.length}
                  </span>
                </div>
              </div>
            </div>

            <h2 className="question-title">{slide.name}</h2>
          </div>

          <div className="slide-grid">
            {/* LEFT COLUMN: What It Does + Every Parameter Explained + Trap */}
            <section className="panel-card panel-left">
              <div className="panel-body">
                <div className="panel-heading" style={{ color: '#355070' }}>
                  <span>What Does It Do & Parameters</span>
                  <span style={{ fontSize: 12, color: '#55514a', fontWeight: 600 }}>
                    {slide.group}
                  </span>
                </div>

                <p className="spoken-text" style={{ fontSize: 15 }}>
                  {slide.what}
                </p>

                <div className="xl-param-list">
                  {slide.params.map((p, idx) => (
                    <div key={idx} className="xl-param-row">
                      <code className="xl-param-arg">{p.arg}</code>
                      <span className="xl-param-desc">{p.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="example-box">
                <div className="example-label">⚠ Pro Rule / Common Trap</div>
                <div>{slide.trap}</div>
              </div>
            </section>

            {/* RIGHT COLUMN: Animated Washi Syntax Terminal + Sample Input → Output */}
            <section key={`${slide.id}-${animKey}`} className="panel-card panel-right">
              <div className="sumi-terminal" style={{ flex: 1, display: 'flex', flexDirection: 'column', margin: '12px 12px 10px' }}>
                <div className="sumi-term-bar">
                  <div className="term-dots">
                    <span className="term-dot" style={{ background: '#C84B31' }} />
                    <span className="term-dot" style={{ background: '#D4A338' }} />
                    <span className="term-dot" style={{ background: '#4F775A' }} />
                    <span style={{ marginLeft: 8, color: '#94a3b8', fontWeight: 700 }}>
                      excel_formula_syntax.xlsx
                    </span>
                  </div>
                  <button type="button" onClick={handleCopyFormula} className="sql-copy-btn">
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>

                <div className="sumi-term-code" style={{ flex: 1, padding: '14px', fontSize: 13.2, lineHeight: 1.6 }}>
                  {formulaLines.map((line, i) => (
                    <div key={i} className="code-line">
                      <span style={{ color: '#475569', marginRight: 10, userSelect: 'none' }}>
                        {String(i + 1).padStart(2, ' ')}
                      </span>
                      <span>{renderExcelLine(line, `xlf-${slide.id}-${i}`)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="xl-io-preview">
                <div className="xl-io-line is-in">
                  <strong>Input Cells:</strong> {slide.sampleInput}
                </div>
                <div className="xl-io-line is-out">
                  <strong>Output Result:</strong> {slide.sampleOutput}
                </div>
              </div>
            </section>
          </div>

          <footer className="slide-footer">
            <span>Made by Girish Sabale · Washi Ink Edition</span>
            <span className="desktop-hint">Switch Group Tabs or Dropdown Above · Use ‹ / › Arrows</span>
            <span className="mobile-hint">Choose group & formula above or swipe ‹ / ›</span>
          </footer>
        </article>

        <button
          type="button"
          className="side-nav-arrow"
          onClick={goNextSlide}
          disabled={safeIdx >= visibleSlides.length - 1}
          aria-label="Next Formula"
          title="Next Formula"
        >
          ›
        </button>
      </main>
    </section>
  );
}
