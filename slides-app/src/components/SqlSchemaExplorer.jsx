import React, { useState } from 'react';
import { SCHEMA_TABLES } from '../data/sqlChaptersData.js';

export function SqlSchemaExplorer({ open, onClose }) {
  const [activeTab, setActiveTab] = useState('EMP');
  const table = SCHEMA_TABLES.find((t) => t.name === activeTab) || SCHEMA_TABLES[0];

  if (!open) return null;

  return (
    <div className="sql-schema-shell">
      <div className="sql-schema-bar">
        <div className="sql-schema-quick-pills">
          {SCHEMA_TABLES.map((t) => (
            <button
              key={t.name}
              type="button"
              className={`sql-mini-tbl-pill ${activeTab === t.name ? 'active' : ''}`}
              style={{ '--tbl-accent': t.accent }}
              onClick={() => setActiveTab(t.name)}
              title={`Inspect ${t.name} (${t.rows.length} rows)`}
            >
              <span>{t.name}</span>
              <span className="sql-mini-count">{t.rows.length}</span>
            </button>
          ))}
        </div>

        <button type="button" className="w-btn" onClick={onClose}>
          ✕ Hide Schema
        </button>
      </div>

      <div className="sql-schema-drawer">
        <div className="sql-schema-meta">
          <strong style={{ color: table.accent }}>
            {table.name} · {table.role}:
          </strong>{' '}
          {table.note}
        </div>

        <div className="sql-schema-cols">
          {table.columns.map((c) => (
            <div key={c.name} className="sql-col-chip">
              <span className="sql-col-name">{c.name}</span>
              <span className="sql-col-type">{c.type}</span>
              <span className="sql-col-rule">{c.badge}</span>
            </div>
          ))}
        </div>

        <div className="sql-table-scroll">
          <table className="sql-data-table">
            <thead>
              <tr>
                {table.columns.map((c) => (
                  <th key={c.name}>{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => {
                    const isNull = cell === 'NULL';
                    return (
                      <td key={cIdx} className={isNull ? 'is-null-cell' : ''}>
                        {String(cell)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
