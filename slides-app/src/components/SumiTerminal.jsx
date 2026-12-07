import React, { useState } from 'react';
import { CompactCodeArt } from './visuals/CompactCodeArt.jsx';

export function SumiTerminal({ code, lang, label, codeMeta }) {
  const [copied, setCopied] = useState(false);
  const [focusVisual, setFocusVisual] = useState(false);
  const lines = (code || '').split('\n');
  const hl = codeMeta?.highlightLine ?? -1;

  function handleCopy() {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(code || '').catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, justifyContent: 'space-between' }}>
      {!focusVisual && (
        <div className="panel-body" style={{ paddingBottom: 0 }}>
          <div className="panel-heading" style={{ color: '#C84B31' }}>
            <span>{label || 'Live Snippet'}</span>
            <span style={{ fontSize: 12, color: '#55514a', fontWeight: 700 }}>
              {(lang || 'code').toUpperCase()}
            </span>
          </div>

          <div className="sumi-terminal">
            <div className="sumi-term-bar">
              <div className="term-dots">
                <span className="term-dot" style={{ background: '#C84B31' }} />
                <span className="term-dot" style={{ background: '#D4A338' }} />
                <span className="term-dot" style={{ background: '#4F775A' }} />
                <span style={{ marginLeft: 8, color: '#94a3b8', fontWeight: 700 }}>
                  {lang || 'snippet'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: '#e2e8f0',
                  border: '1px solid #334155',
                  borderRadius: 5,
                  padding: '2px 8px',
                  fontSize: 11.5,
                  cursor: 'pointer'
                }}
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>

            <div className="sumi-term-code" style={{ padding: '10px 12px', fontSize: 12.5, lineHeight: 1.44 }}>
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={`code-line ${i === hl ? 'is-key' : ''}`}
                  style={{ animationDelay: `${i * 55}ms` }}
                >
                  <span style={{ color: '#64748b', marginRight: 10, userSelect: 'none' }}>
                    {i + 1}
                  </span>
                  <span>{line || ' '}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {codeMeta && (
        <div
          className="output-preview-card"
          style={{
            marginTop: focusVisual ? 14 : 0,
            flex: focusVisual ? 1 : undefined,
            justifyContent: focusVisual ? 'center' : undefined
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ fontWeight: 800, color: '#355070', fontSize: 12.5 }}>
              {codeMeta.title}
            </span>
            <button
              type="button"
              onClick={() => setFocusVisual((v) => !v)}
              style={{
                background: '#FFFFFF',
                border: '1px solid #D2C7B2',
                borderRadius: 5,
                padding: '2px 8px',
                fontSize: 11.5,
                fontWeight: 700,
                color: '#355070',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              {focusVisual ? 'Show Code + Visual' : 'Expand Visual'}
            </button>
          </div>

          <div className="output-chips">
            {(codeMeta.chips || []).map((chip, idx) => (
              <span
                key={idx}
                className="output-chip"
                style={{ animationDelay: `${160 + idx * 80}ms` }}
              >
                {chip}
              </span>
            ))}
          </div>

          {codeMeta.svgSpec && (
            <div className="svg-stage-wrap" style={{ marginTop: 2 }}>
              <CompactCodeArt spec={codeMeta.svgSpec} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
