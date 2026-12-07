import React, { useEffect, useState } from 'react';

export function LoadingScreen({ onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setExiting(true);
    }, 1250);

    const doneTimer = setTimeout(() => {
      onComplete?.();
    }, 1650);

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
          <div className="samurai-aura-inner" aria-hidden="true" />

          {/* Outer ring spinning clockwise in logo magenta & cyan */}
          <svg
            className="samurai-svg-ring samurai-ring-cw"
            viewBox="0 0 220 220"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ringGradOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="55%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <circle
              cx="110"
              cy="110"
              r="98"
              fill="none"
              stroke="url(#ringGradOuter)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="440 180"
            />
          </svg>

          {/* Inner ring spinning counter-clockwise in logo cyan & magenta */}
          <svg
            className="samurai-svg-ring samurai-ring-ccw"
            viewBox="0 0 220 220"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ringGradInner" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="55%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <circle
              cx="110"
              cy="110"
              r="86"
              fill="none"
              stroke="url(#ringGradInner)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="360 180"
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
