import React, { useMemo, useState } from 'react';

export function TopicModal({
  open,
  onClose,
  questions,
  currentNum,
  hrLocked,
  hrCount = 40,
  onUnlockHr,
  onSelectQuestion
}) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return questions;
    return questions.filter(
      (item) =>
        String(item.num).includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.topicFull.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
    );
  }, [questions, query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>
              Jump to Question ({filtered.length} of {questions.length})
            </div>
            <div style={{ fontSize: 12, color: '#55514a' }}>
              Search by question number, keyword, SQL/DAX function, or topic
            </div>
          </div>
          <button type="button" className="w-btn" onClick={onClose}>
            ✕ Close
          </button>
        </div>

        <div style={{ padding: '10px 14px 4px' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Search e.g. 66, outlier, LEFT JOIN, XLOOKUP, CALCULATE, FIXED..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        <div className="modal-list">
          {hrLocked && (
            <button
              type="button"
              className="q-jump-item hr-modal-banner"
              onClick={() => {
                onClose();
                onUnlockHr?.();
              }}
            >
              <span
                style={{
                  background: '#C84B31',
                  color: '#fff',
                  borderRadius: 4,
                  padding: '2px 8px',
                  fontSize: 11.5,
                  fontWeight: 800,
                  flexShrink: 0
                }}
              >
                🔒 01 HR
              </span>
              <span style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#1F242D', lineHeight: 1.3 }}>
                  Unlock Section 01 · HR Round ({hrCount} Private Questions)
                </div>
                <div style={{ fontSize: 11.5, color: '#55514a', marginTop: 2 }}>
                  Sign in to study &amp; listen to all 40 HR answers
                </div>
              </span>
            </button>
          )}

          {filtered.map((item) => (
            <button
              key={item.num}
              type="button"
              className={`q-jump-item ${item.num === currentNum ? 'current' : ''}`}
              onClick={() => {
                onSelectQuestion(item.num);
                onClose();
              }}
            >
              <span
                style={{
                  background: item.num === currentNum ? '#C84B31' : '#355070',
                  color: '#fff',
                  borderRadius: 4,
                  padding: '2px 7px',
                  fontSize: 11.5,
                  fontWeight: 800,
                  flexShrink: 0
                }}
              >
                {item.slideType === 'hr' && !item.isTemplate ? `HR ${item.hrNum}` : `#${item.num}`}
              </span>
              <span style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#1F242D', lineHeight: 1.3 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 11.5, color: '#55514a', marginTop: 2 }}>
                  {item.topicId} · {item.topicShort} ·{' '}
                  {item.slideType === 'code'
                    ? 'Code + Trace'
                    : item.isTemplate
                      ? 'Free Template'
                      : item.slideType === 'hr'
                        ? 'Private HR Answer'
                        : 'Animated Story'}
                </div>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
