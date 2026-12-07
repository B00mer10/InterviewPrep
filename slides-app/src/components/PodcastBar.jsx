import React, { useEffect, useRef, useState } from 'react';
import { formatVoiceLabel } from '../utils/naturalVoice.js';

const SPEED_STEPS = [
  { value: 0.75, label: '0.75x' },
  { value: 0.9, label: '0.9x', tag: 'Calm' },
  { value: 1, label: '1x', tag: 'Normal' },
  { value: 1.25, label: '1.25x' },
  { value: 1.5, label: '1.5x' },
  { value: 1.75, label: '1.75x' },
  { value: 2, label: '2x' }
];

const VIBE_PRESETS = [
  { id: 'soothing', label: 'Soothing', pitch: 0.96 },
  { id: 'balanced', label: 'Balanced', pitch: 1.0 },
  { id: 'crisp', label: 'Crisp', pitch: 1.05 }
];

const SLEEP_OPTIONS = [0, 10, 20, 30];

export function PodcastBar({
  active,
  paused,
  question,
  topicIndex,
  topicTotal,
  speakingPart,
  voices,
  selectedVoice,
  playbackRate = 0.9,
  voiceVibe = 'soothing',
  includeExample = true,
  autoAdvanceTopic = true,
  sleepMinutesLeft = null,
  onSelectVoice,
  onChangeRate,
  onChangeVibe,
  onToggleExample,
  onToggleAutoTopic,
  onSetSleepTimer,
  onTogglePause,
  onPrevQuestion,
  onNextQuestion,
  onClose
}) {
  const [speedMenuOpen, setSpeedMenuOpen] = useState(false);
  const [optsMenuOpen, setOptsMenuOpen] = useState(false);
  const rightAreaRef = useRef(null);

  useEffect(() => {
    if (!speedMenuOpen && !optsMenuOpen) return;
    function handleOutside(e) {
      if (rightAreaRef.current && !rightAreaRef.current.contains(e.target)) {
        setSpeedMenuOpen(false);
        setOptsMenuOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') {
        setSpeedMenuOpen(false);
        setOptsMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [speedMenuOpen, optsMenuOpen]);

  if (!active || !question) return null;

  const partLabel =
    speakingPart === 'title'
      ? 'Question'
      : speakingPart === 'spoken'
        ? 'Answer'
        : speakingPart === 'example'
          ? 'Example'
          : paused
            ? 'Paused'
            : 'Next slide...';

  return (
    <div className="podcast-bar" role="region" aria-label="Podcast Audio Player">
      <div className="podcast-status">
        <div className={`wave-bars ${!paused ? 'playing' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="podcast-info">
          <div className="podcast-title">
            🎙 Podcast ·{' '}
            {question.slideType === 'hr' && !question.isTemplate
              ? `HR Q${question.hrNum}`
              : `Q #${question.num}`}{' '}
            ({topicIndex + 1}/{topicTotal})
          </div>
          <div className="podcast-sub">{partLabel}</div>
        </div>
      </div>

      <div className="podcast-controls">
        <button
          type="button"
          className="pod-btn"
          onClick={onPrevQuestion}
          disabled={topicIndex === 0}
          title="Previous Question in Podcast"
          aria-label="Podcast Previous Question"
        >
          ⏮ Prev Q
        </button>

        <button
          type="button"
          className="pod-btn pod-btn-main"
          onClick={onTogglePause}
          aria-label={paused ? 'Play Podcast' : 'Pause Podcast'}
        >
          {paused ? '▶ Play' : '⏸ Pause'}
        </button>

        <button
          type="button"
          className="pod-btn"
          onClick={onNextQuestion}
          disabled={topicIndex >= topicTotal - 1}
          title="Next Question in Podcast"
          aria-label="Podcast Next Question"
        >
          Next Q ⏭
        </button>
      </div>

      <div className="podcast-right" ref={rightAreaRef}>
        {/* YouTube-style Speed Control */}
        <div className="pod-speed-wrap">
          <button
            type="button"
            className={`pod-btn pod-speed-btn ${speedMenuOpen ? 'open' : ''}`}
            onClick={() => {
              setSpeedMenuOpen((o) => !o);
              setOptsMenuOpen(false);
            }}
            aria-haspopup="menu"
            aria-expanded={speedMenuOpen}
            aria-label={`Playback speed ${playbackRate}x`}
            title="Playback Speed"
          >
            {playbackRate}x
          </button>

          {speedMenuOpen && (
            <div className="pod-speed-menu" role="menu" aria-label="Playback speed options">
              <div className="pod-speed-header">Playback speed</div>
              {SPEED_STEPS.map((step) => {
                const isActive = Math.abs(playbackRate - step.value) < 0.01;
                return (
                  <button
                    key={step.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isActive}
                    className={`pod-speed-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      onChangeRate?.(step.value);
                      setSpeedMenuOpen(false);
                    }}
                  >
                    <span className="pod-speed-check">{isActive ? '✓' : ''}</span>
                    <span>{step.label}</span>
                    {step.tag && <span className="pod-speed-tag">{step.tag}</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Podcast Settings / Options Popover */}
        <div className="pod-speed-wrap">
          <button
            type="button"
            className={`pod-btn pod-opts-btn ${optsMenuOpen || sleepMinutesLeft ? 'open' : ''}`}
            onClick={() => {
              setOptsMenuOpen((o) => !o);
              setSpeedMenuOpen(false);
            }}
            aria-haspopup="menu"
            aria-expanded={optsMenuOpen}
            aria-label="Podcast Options"
            title="Podcast Options (Tone, Examples, Auto-Next Section, Sleep Timer)"
          >
            {sleepMinutesLeft ? `⏱ ${sleepMinutesLeft}m` : '⚙ Options'}
          </button>

          {optsMenuOpen && (
            <div className="pod-opts-menu" role="menu" aria-label="Podcast preferences">
              <div className="pod-speed-header">Podcast options</div>

              <div className="pod-opt-section">
                <div className="pod-opt-label">Voice vibe</div>
                <div className="pod-chip-row">
                  {VIBE_PRESETS.map((vibe) => (
                    <button
                      key={vibe.id}
                      type="button"
                      className={`pod-chip ${voiceVibe === vibe.id ? 'active' : ''}`}
                      onClick={() => onChangeVibe?.(vibe.id)}
                    >
                      {vibe.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="pod-opt-toggle"
                onClick={onToggleExample}
              >
                <span>Read Easy Example</span>
                <span className={`pod-pill-state ${includeExample ? 'on' : ''}`}>
                  {includeExample ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                className="pod-opt-toggle"
                onClick={onToggleAutoTopic}
              >
                <span>Auto-next Section</span>
                <span className={`pod-pill-state ${autoAdvanceTopic ? 'on' : ''}`}>
                  {autoAdvanceTopic ? 'ON' : 'OFF'}
                </span>
              </button>

              <div className="pod-opt-section" style={{ borderTop: '1px solid #2b3544', paddingTop: 8 }}>
                <div className="pod-opt-label">Sleep timer</div>
                <div className="pod-chip-row">
                  {SLEEP_OPTIONS.map((mins) => {
                    const isActive =
                      mins === 0 ? !sleepMinutesLeft : sleepMinutesLeft === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        className={`pod-chip ${isActive ? 'active' : ''}`}
                        onClick={() => onSetSleepTimer?.(mins)}
                      >
                        {mins === 0 ? 'Off' : `${mins}m`}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {voices.length > 0 && (
          <select
            aria-label="Podcast Voice"
            className="podcast-voice-select"
            value={selectedVoice}
            onChange={(e) => onSelectVoice(e.target.value)}
            title="Choose soothing natural voice"
          >
            {voices.slice(0, 20).map((v) => (
              <option key={v.name} value={v.name}>
                {formatVoiceLabel(v)}
              </option>
            ))}
          </select>
        )}

        <button
          type="button"
          className="pod-btn"
          onClick={onClose}
          title="Close Podcast Mode"
          aria-label="Close Podcast Mode"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
