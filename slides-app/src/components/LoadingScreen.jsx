import React, { useEffect, useState } from 'react';

const LOAD_STEPS = [
  { at: 0, text: 'Preparing workspace...' },
  { at: 32, text: 'Loading 350 interview slides...' },
  { at: 68, text: 'Tuning podcast & voice engine...' },
  { at: 94, text: 'Ready' }
];

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = 1550;
    const start = performance.now();
    let rafId = 0;
    let exitTimer = null;

    function tick(now) {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 2.3);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        exitTimer = setTimeout(() => {
          onComplete?.();
        }, 380);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const activeStep =
    [...LOAD_STEPS].reverse().find((s) => progress >= s.at)?.text || LOAD_STEPS[0].text;

  const handleSkip = () => {
    if (exiting) return;
    setProgress(100);
    setExiting(true);
    setTimeout(() => onComplete?.(), 240);
  };

  return (
    <div
      className={`samurai-loader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Interview Prep Deck"
    >
      <div className="samurai-loader-center">
        <div className="samurai-emblem-wrap">
          {/* Outer ring spinning clockwise in logo magenta & cyan */}
          <svg
            className="samurai-svg-ring samurai-ring-cw"
            viewBox="0 0 220 220"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ringGradOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff1e8a" />
                <stop offset="55%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#00d2ff" />
              </linearGradient>
            </defs>
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke="url(#ringGradOuter)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="185 55 95 45"
            />
          </svg>

          {/* Inner ring spinning counter-clockwise in logo cyan & pink */}
          <svg
            className="samurai-svg-ring samurai-ring-ccw"
            viewBox="0 0 220 220"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ringGradInner" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00d2ff" />
                <stop offset="55%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#00b4d8" />
              </linearGradient>
            </defs>
            <circle
              cx="110"
              cy="110"
              r="90"
              fill="none"
              stroke="url(#ringGradInner)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="130 48 70 42"
            />
          </svg>

          <div className="samurai-logo-halo" aria-hidden="true" />
          <div className="samurai-logo-badge">
            <img
              src="/samurai-logo.webp"
              alt="Samurai Logo"
              className="samurai-logo-img"
            />
          </div>
        </div>

        <div className="samurai-title-block">
          <span className="samurai-kicker">MADE BY GIRISH SABALE</span>
          <h2 className="samurai-heading">Data Analytics Interview Deck</h2>
        </div>

        <div className="samurai-progress-block">
          <div className="samurai-progress-track">
            <div className="samurai-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="samurai-progress-meta">
            <span className="samurai-status-text">{activeStep}</span>
            <span className="samurai-pct">{progress}%</span>
          </div>
        </div>
      </div>

      <button type="button" className="samurai-skip-btn" onClick={handleSkip}>
        Skip ›
      </button>
    </div>
  );
}
