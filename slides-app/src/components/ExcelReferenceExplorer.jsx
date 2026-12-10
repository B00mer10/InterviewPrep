import React, { useState } from 'react';
import { EXCEL_FAMILIES } from '../data/excelChaptersData.js';

export function ExcelReferenceExplorer({ open, onClose }) {
  const [activeFamily, setActiveFamily] = useState('Lookup & Ref');
  const fam = EXCEL_FAMILIES.find((item) => item.name === activeFamily) || EXCEL_FAMILIES[0];

  if (!open) return null;

  return (
    <div className="sql-schema-shell">
      <div className="sql-schema-bar">
        <div className="sql-schema-quick-pills">
          {EXCEL_FAMILIES.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`sql-mini-tbl-pill ${activeFamily === item.name ? 'active' : ''}`}
              style={{ '--tbl-accent': item.accent }}
              onClick={() => setActiveFamily(item.name)}
              title={`${item.name} — ${item.role}`}
            >
              <span>{item.name}</span>
              <span className="sql-mini-count">{item.items.length}</span>
            </button>
          ))}
        </div>

        <button type="button" className="w-btn" onClick={onClose}>
          ✕ Hide Reference
        </button>
      </div>

      <div className="sql-schema-drawer">
        <div className="sql-schema-meta">
          <strong style={{ color: fam.accent }}>
            {fam.name} · {fam.role}:
          </strong>{' '}
          {fam.note}
        </div>

        <div className="py-import-banner">
          <code>{fam.syntaxBanner}</code>
        </div>

        <div className="sql-schema-cols">
          {fam.items.map((it) => (
            <div key={it.name} className="sql-col-chip">
              <span className="sql-col-name">{it.name}</span>
              <span className="sql-col-rule">{it.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
