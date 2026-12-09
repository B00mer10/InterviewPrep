import React, { useState } from 'react';
import { CAPSTONE_DATASET, PYTHON_LIBRARIES } from '../data/pythonChaptersData.js';

export function PythonLibraryExplorer({ open, onClose }) {
  const [activeLib, setActiveLib] = useState('2. Pandas');
  const lib = PYTHON_LIBRARIES.find((item) => item.name === activeLib) || PYTHON_LIBRARIES[0];

  if (!open) return null;

  return (
    <div className="sql-schema-shell">
      <div className="sql-schema-bar">
        <div className="sql-schema-quick-pills">
          {PYTHON_LIBRARIES.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`sql-mini-tbl-pill ${activeLib === item.name ? 'active' : ''}`}
              style={{ '--tbl-accent': item.accent }}
              onClick={() => setActiveLib(item.name)}
              title={`${item.name} — ${item.role}`}
            >
              <span>{item.name}</span>
              <span className="sql-mini-count">{item.highlights.length}</span>
            </button>
          ))}
        </div>

        <button type="button" className="w-btn" onClick={onClose}>
          ✕ Hide Libraries
        </button>
      </div>

      <div className="sql-schema-drawer">
        <div className="sql-schema-meta">
          <strong style={{ color: lib.accent }}>
            {lib.name} · {lib.role}:
          </strong>{' '}
          {lib.note}
        </div>

        <div className="py-import-banner">
          <code>{lib.importStmt}</code>
        </div>

        <div className="sql-schema-cols">
          {lib.highlights.map((h) => (
            <div key={h.name} className="sql-col-chip">
              <span className="sql-col-name">{h.name}</span>
              <span className="sql-col-rule">{h.desc}</span>
            </div>
          ))}
        </div>

        <div className="py-dataset-strip">
          <span className="py-dataset-label">Capstone CSV ({CAPSTONE_DATASET.file}):</span>
          {CAPSTONE_DATASET.columns.map((col) => (
            <code key={col} className="py-dataset-col">
              {col}
            </code>
          ))}
        </div>
      </div>
    </div>
  );
}
