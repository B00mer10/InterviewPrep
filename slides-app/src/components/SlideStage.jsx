import React, { useState } from 'react';
import { RichText } from '../utils/formatRichText.jsx';
import { WashiSvgVisual } from './visuals/WashiSvgVisual.jsx';
import { SumiTerminal } from './SumiTerminal.jsx';
import { formatVoiceLabel, isSpeechSupported } from '../utils/naturalVoice.js';

const QUICK_RATES = [0.75, 0.9, 1, 1.25, 1.5, 1.75, 2];

export function SlideStage({
  question,
  animKey,
  topicIndex,
  topicTotal,
  topicSeal,
  isSpeaking,
  speakingPart,
  voices = [],
  selectedVoice = '',
  playbackRate = 0.9,
  onSelectVoice,
  onChangeRate,
  onToggleListen
}) {
  const [voicePickerOpen, setVoicePickerOpen] = useState(false);

  if (!question) return null;

  const showVoiceControls = (isSpeaking || voicePickerOpen) && voices.length > 0;

  const cycleQuickRate = () => {
    const idx = QUICK_RATES.findIndex((r) => Math.abs(r - playbackRate) < 0.01);
    const next = QUICK_RATES[(idx + 1) % QUICK_RATES.length];
    onChangeRate?.(next);
  };

  return (
    <article className="slide-stage" aria-live="polite">
      <div>
        <div className="slide-header">
          <div className="slide-meta-pills">
            <span className="cat-pill">
              {question.topicId} · {question.topicFull}
            </span>
          </div>

          <div className="slide-header-right">
            {isSpeechSupported() && (
              <div className="listen-group">
                <button
                  type="button"
                  className={`voice-btn ${isSpeaking ? 'speaking' : ''}`}
                  onClick={() => {
                    if (!isSpeaking) setVoicePickerOpen(true);
                    onToggleListen();
                  }}
                  aria-label={isSpeaking ? 'Stop reading slide' : 'Listen to Question, Answer and Example'}
                  title={isSpeaking ? 'Stop Voice' : 'Listen naturally (Question + Answer + Example)'}
                >
                  <span>{isSpeaking ? '⏹ Stop' : '🔊 Listen'}</span>
                </button>

                {voices.length > 0 && !isSpeaking && (
                  <button
                    type="button"
                    className={`voice-picker-toggle ${voicePickerOpen ? 'open' : ''}`}
                    onClick={() => setVoicePickerOpen((v) => !v)}
                    title="Choose natural voice before listening"
                    aria-label="Toggle voice selector"
                  >
                    ▾
                  </button>
                )}

                {showVoiceControls && (
                  <div className="listen-options-pill">
                    <select
                      aria-label="Select voice for Listen"
                      className="slide-voice-select"
                      value={selectedVoice}
                      onChange={(e) => onSelectVoice?.(e.target.value)}
                      title="Select soothing voice"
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
                      onClick={cycleQuickRate}
                      title="Tap to cycle Listen playback speed"
                    >
                      {playbackRate}x
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="hanko-badge">
              <span>{topicSeal}</span>
              <span>
                {question.slideType === 'hr' && !question.isTemplate
                  ? `HR Q${question.hrNum}`
                  : `Q #${question.num}`}
              </span>
            </div>
          </div>
        </div>

        <h1 className={`question-title ${speakingPart === 'title' ? 'voice-active-title' : ''}`}>
          <RichText text={question.title} />
        </h1>
      </div>

      <div className="slide-grid">
        {/* LEFT COLUMN: Verbatim Spoken Answer + Optional Text Concept + Easy Example */}
        <section className={`panel-card panel-left ${speakingPart === 'spoken' ? 'voice-active-panel' : ''}`}>
          <div className="panel-body">
            <div className="panel-heading" style={{ color: '#355070' }}>
              <span>{question.isTemplate ? 'Fill-In Template Script' : 'Spoken Answer'}</span>
              <span style={{ fontSize: 12, color: '#55514a', fontWeight: 600 }}>
                Slide {topicIndex + 1} / {topicTotal}
              </span>
            </div>

            <p className="spoken-text">
              <RichText text={question.spoken} />
            </p>

            {question.snippetCode && question.snippetLang === 'text' && (
              <div className="text-concept-note">
                {question.snippetLabel && (
                  <div style={{ fontWeight: 800, color: '#355070', marginBottom: 4, fontFamily: 'sans-serif' }}>
                    {question.snippetLabel}:
                  </div>
                )}
                {question.snippetCode}
              </div>
            )}
          </div>

          <div className={`example-box ${speakingPart === 'example' ? 'voice-active-example' : ''}`}>
            <div className="example-label">
              {question.isTemplate
                ? 'How to Fill Blanks'
                : question.slideType === 'hr'
                  ? 'Prep Cue / Note'
                  : 'Easy Example'}
            </div>
            <div>
              <RichText text={question.example} />
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: HR Delivery Cues OR Animated Washi Illustration OR Sumi Night Code + Output */}
        <section key={animKey} className="panel-card panel-right">
          {question.slideType === 'hr' ? (
            <div className="panel-body hr-strategy-panel">
              <div className="panel-heading" style={{ color: question.isTemplate ? '#4F775A' : '#C84B31' }}>
                <span>{question.isTemplate ? 'Template Structure' : 'Interview Strategy'}</span>
                <span style={{ fontSize: 12, color: '#55514a', fontWeight: 600 }}>
                  {question.tier}
                </span>
              </div>

              <div className="hr-strategy-heading">
                {question.hrMeta?.strategyHeading || 'Delivery Strategy & Proof'}
              </div>

              <ul className="hr-cues-list">
                {(question.hrMeta?.cues || []).map((cue, idx) => (
                  <li key={idx}>
                    <RichText text={cue} />
                  </li>
                ))}
              </ul>

              <div className="hr-proof-section">
                <div className="hr-proof-label">
                  {question.isTemplate ? 'Template Checklist' : 'Key Story Anchors'}
                </div>
                <div className="hr-proof-pills">
                  {(question.hrMeta?.proofPills || []).map((pill, idx) => (
                    <span key={idx} className="hr-proof-pill">
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : question.slideType === 'code' ? (
            <SumiTerminal
              code={question.snippetCode}
              lang={question.snippetLang}
              label={question.snippetLabel}
              codeMeta={question.codeMeta}
            />
          ) : (
            <>
              <div className="panel-body" style={{ paddingBottom: 8 }}>
                <div className="panel-heading" style={{ color: '#C84B31' }}>
                  <span>Visual Example</span>
                  <span style={{ fontSize: 12, color: '#55514a', fontWeight: 600 }}>
                    Animated Story
                  </span>
                </div>
                <WashiSvgVisual visual={question.visual} />
              </div>

              <div className="visual-caption-box">
                <RichText text={question.visual?.caption} />
              </div>
            </>
          )}
        </section>
      </div>

      <footer className="slide-footer">
        <span>Made by Girish Sabale · Washi Ink Edition</span>
        <span className="desktop-hint">1 Question Per Page · Use ← / → Keys</span>
        <span className="mobile-hint">Swipe ← / → or tap Back / Forward</span>
      </footer>
    </article>
  );
}
