import React, { useState } from 'react';
import { SCHEMA_TABLES } from '../data/sqlChaptersData.js';

export function SqlSchemaExplorer({ open, onToggle }) {
  const [activeTab, setActiveTab] = useState('EMP');
  const table = SCHEMA_TABLES.find((t) => t.name === activeTab) || SCHEMA_TABLES[0];

  return (
    <div className="sql-schema-shell">
      <div className="sql-schema-bar">
        <button
          type="button"
          className={`w-btn sql-schema-toggle-btn ${open ? 'w-btn-primary' : ''}`}
          onClick={onToggle}
        >
          {open ? '▾ Hide 4-Table Schema' : '▸ 4-Table Schema Data'}
        </button>
        <span className="sql-schema-hint">
          DEPT · PROJECTS · EMP · PROJECT_BILLING
        </span>
      </div>

      {open && (
        <div className="sql-schema-drawer">
          <div className="sql-schema-tabs">
            {SCHEMA_TABLES.map((t) => (
              <button
                key={t.name}
                type="button"
                className={`sql-schema-tab ${activeTab === t.name ? 'active' : ''}`}
                style={{ '--tbl-accent': t.accent }}
                onClick={() => setActiveTab(t.name)}
              >
                <span>{t.name}</span>
                <span className="sql-schema-badge">{t.rows.length} rows</span>
              </button>
            ))}
          </div>

          <div className="sql-schema-meta">
            <strong style={{ color: table.accent }}>{table.role}:</strong> {table.note}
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
      )}
    </div>
  );
}
