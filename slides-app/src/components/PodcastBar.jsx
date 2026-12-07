import React, { useEffect, useRef, useState } from 'react';

const SPEED_STEPS = [
  { value: 0.75, label: '0.75x' },
  { value: 0.9, label: '0.9x', tag: 'Calm' },
  { value: 1, label: '1x', tag: 'Normal' },
  { value: 1.25, label: '1.25x' },
  { value: 1.5, label: '1.5x' },
  { value: 1.75, label: '1.75x' },
  { value: 2, label: '2x' }
];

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
  onSelectVoice,
  onChangeRate,
  onTogglePause,
  onPrevQuestion,
  onNextQuestion,
  onClose
}) {
  const [speedMenuOpen, setSpeedMenuOpen] = useState(false);
  const speedWrapRef = useRef(null);

  useEffect(() => {
    if (!speedMenuOpen) return;
    function handleOutside(e) {
      if (speedWrapRef.current && !speedWrapRef.current.contains(e.target)) {
        setSpeedMenuOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') setSpeedMenuOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [speedMenuOpen]);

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
            🎙 Podcast · Q #{question.num} ({topicIndex + 1}/{topicTotal})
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

      <div className="podcast-right">
        <div className="pod-speed-wrap" ref={speedWrapRef}>
          <button
            type="button"
            className={`pod-btn pod-speed-btn ${speedMenuOpen ? 'open' : ''}`}
            onClick={() => setSpeedMenuOpen((o) => !o)}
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

        {voices.length > 0 && (
          <select
            aria-label="Podcast Voice"
            className="podcast-voice-select"
            value={selectedVoice}
            onChange={(e) => onSelectVoice(e.target.value)}
            title="Choose soothing natural voice"
          >
            {voices.slice(0, 10).map((v) => (
              <option key={v.name} value={v.name}>
                {v.name.replace('Microsoft ', '').replace(' Online (Natural)', ' ★')}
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
