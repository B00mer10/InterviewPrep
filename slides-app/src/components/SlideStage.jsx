import React from 'react';
import { RichText } from '../utils/formatRichText.jsx';
import { WashiSvgVisual } from './visuals/WashiSvgVisual.jsx';
import { SumiTerminal } from './SumiTerminal.jsx';
import { isSpeechSupported } from '../utils/naturalVoice.js';

export function SlideStage({
  question,
  animKey,
  topicIndex,
  topicTotal,
  topicSeal,
  isSpeaking,
  speakingPart,
  onToggleListen
}) {
  if (!question) return null;

  return (
    <article className="slide-stage" aria-live="polite">
      <div>
        <div className="slide-header">
          <div className="slide-meta-pills">
            <span className="cat-pill">
              {question.topicId} · {question.topicFull}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            {isSpeechSupported() && (
              <button
                type="button"
                className={`voice-btn ${isSpeaking ? 'speaking' : ''}`}
                onClick={onToggleListen}
                aria-label={isSpeaking ? 'Stop reading slide' : 'Listen to Question, Answer and Example'}
                title={isSpeaking ? 'Stop Voice' : 'Listen naturally (Question + Answer + Example)'}
              >
                <span>{isSpeaking ? '⏹ Stop' : '🔊 Listen'}</span>
              </button>
            )}

            <div className="hanko-badge">
              <span>{topicSeal}</span>
              <span>Q #{question.num}</span>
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
              <span>Spoken Answer</span>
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
            <div className="example-label">Easy Example</div>
            <div>
              <RichText text={question.example} />
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Animated Washi Illustration OR Sumi Night Code + Output */}
        <section key={animKey} className="panel-card panel-right">
          {question.slideType === 'code' ? (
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
