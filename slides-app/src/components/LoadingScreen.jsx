import React, { useEffect, useState } from 'react';

export function LoadingScreen({ onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setExiting(true);
    }, 1500);

    const doneTimer = setTimeout(() => {
      onComplete?.();
    }, 1900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`samurai-loader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Interview Prep Deck"
    >
      <div className="samurai-loader-center">
        <div className="samurai-emblem-wrap">
          <div className="samurai-aura-outer" aria-hidden="true" />
          <div className="samurai-aura-mid" aria-hidden="true" />
          <div className="samurai-aura-inner" aria-hidden="true" />

          {/* Outer ring spinning slowly clockwise in logo magenta -> violet -> cyan */}
          <svg
            className="samurai-svg-ring samurai-ring-cw"
            viewBox="0 0 220 220"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ringGradOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" stopOpacity="0.82" />
                <stop offset="52%" stopColor="#a855f7" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.82" />
              </linearGradient>
            </defs>
            <circle
              cx="110"
              cy="110"
              r="101"
              fill="none"
              stroke="url(#ringGradOuter)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray="465 168"
            />
          </svg>

          {/* Inner ring spinning slowly counter-clockwise in logo cyan -> magenta */}
          <svg
            className="samurai-svg-ring samurai-ring-ccw"
            viewBox="0 0 220 220"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ringGradInner" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.72" />
                <stop offset="55%" stopColor="#c084fc" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            <circle
              cx="110"
              cy="110"
              r="90"
              fill="none"
              stroke="url(#ringGradInner)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeDasharray="390 175"
            />
          </svg>

          <img
            src="/samurai-logo.webp"
            alt="Samurai Logo"
            className="samurai-logo-img"
          />
        </div>

        <div className="samurai-kicker">MADE BY GIRISH SABALE</div>
      </div>
    </div>
  );
}
