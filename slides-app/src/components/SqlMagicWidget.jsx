import React, { useState } from 'react';

const EXEC_STEPS = [
  { key: 'FROM', role: 'Loads base tables & connects JOINs (ON)', aliasOk: false, aggOk: false, tip: 'First clause Oracle runs even though you write SELECT at the top!' },
  { key: 'WHERE', role: 'Filters individual raw rows', aliasOk: false, aggOk: false, tip: 'Cannot use MAX(), COUNT(), or SELECT aliases here -> ORA-00934 / invalid identifier!' },
  { key: 'GROUP BY', role: 'Groups rows into dept / job buckets', aliasOk: false, aggOk: false, tip: 'Every non-aggregated SELECT column must match GROUP BY.' },
  { key: 'HAVING', role: 'Filters grouped buckets (HAVING COUNT(*) >= 2)', aliasOk: false, aggOk: true, tip: 'Aggregate functions like MAX(), SUM(), COUNT() become legal starting here.' },
  { key: 'SELECT', role: 'Evaluates expressions, Aliases, & Window Ranks', aliasOk: true, aggOk: true, tip: 'Column aliases (sal*12 AS annsal, rnk) are born right here.' },
  { key: 'ORDER BY', role: 'Sorts final output & applies OFFSET/FETCH', aliasOk: true, aggOk: true, tip: 'ORDER BY runs last, so it CAN sort by SELECT column aliases!' }
];

const JOIN_MODES = [
  {
    id: 'INNER',
    label: 'INNER JOIN',
    rule: 'Only matching pairs',
    rows: [
      { left: '101 CHETAN (Dept 20)', right: '20 IT', match: 'matched' },
      { left: '103 ROHIT (Dept 20)', right: '20 IT', match: 'matched' },
      { left: '109 KAVYA (Dept NULL)', right: 'Dropped!', match: 'dropped' },
      { left: 'Dropped!', right: '40 OPERATIONS (0 staff)', match: 'dropped' }
    ]
  },
  {
    id: 'LEFT',
    label: 'LEFT OUTER',
    rule: 'All EMP + matching DEPT',
    rows: [
      { left: '101 CHETAN (Dept 20)', right: '20 IT', match: 'matched' },
      { left: '109 KAVYA (Dept NULL)', right: 'NULL (Kept from Left!)', match: 'unmatched' },
      { left: 'Dropped!', right: '40 OPERATIONS', match: 'dropped' }
    ]
  },
  {
    id: 'RIGHT',
    label: 'RIGHT OUTER',
    rule: 'Matching EMP + all DEPT',
    rows: [
      { left: '101 CHETAN (Dept 20)', right: '20 IT', match: 'matched' },
      { left: 'Dropped!', right: '109 KAVYA excluded', match: 'dropped' },
      { left: 'NULL (No EMP)', right: '40 OPERATIONS (Kept from Right!)', match: 'unmatched' }
    ]
  },
  {
    id: 'FULL',
    label: 'FULL OUTER',
    rule: 'All unmatched from BOTH sides',
    rows: [
      { left: '101 CHETAN (Dept 20)', right: '20 IT', match: 'matched' },
      { left: '109 KAVYA (Left Only)', right: 'NULL', match: 'unmatched' },
      { left: 'NULL', right: '40 OPERATIONS (Right Only)', match: 'unmatched' }
    ]
  },
  {
    id: 'SELF',
    label: 'SELF JOIN (sal > mgr)',
    rule: 'EMP e JOIN EMP m ON e.mgr = m.empid',
    rows: [
      { left: '105 VIJAY · 82,000', right: 'Mgr 101 CHETAN · 75,000', match: 'matched' },
      { left: '103 ROHIT · 55,000 < 75k', right: 'Filtered out by sal > m.sal', match: 'dropped' }
    ]
  }
];

export function SqlMagicWidget({ widget }) {
  const [ramRows, setRamRows] = useState([]);
  const [diskRows, setDiskRows] = useState(['10 HR', '20 IT', '30 SALES', '40 OPERATIONS']);
  const [activeEntity, setActiveEntity] = useState('EMP');
  const [constraintTest, setConstraintTest] = useState('ok');
  const [parentFirst, setParentFirst] = useState(true);
  const [execIdx, setExecIdx] = useState(0);
  const [joinId, setJoinId] = useState('FULL');
  const [delRuleMode, setDelRuleMode] = useState('before');
  const [scanMode, setScanMode] = useState('index');

  if (!widget?.type) return null;

  if (widget.type === 'dbRam') {
    return (
      <div className="sql-magic-card">
        <div className="sql-magic-head">
          <span>⚡ Live Oracle Memory Simulator: Instance (RAM) vs DB (Hard Disk)</span>
          <div className="sql-magic-actions">
            <button
              type="button"
              className="magic-btn"
              onClick={() => setRamRows((r) => [...r, `${50 + r.length * 10} NEW_DEPT`])}
            >
              + INSERT Row (RAM)
            </button>
            <button
              type="button"
              className="magic-btn magic-btn-ok"
              disabled={ramRows.length === 0}
              onClick={() => {
                setDiskRows((d) => [...d, ...ramRows]);
                setRamRows([]);
              }}
            >
              COMMIT;
            </button>
            <button
              type="button"
              className="magic-btn magic-btn-warn"
              disabled={ramRows.length === 0}
              onClick={() => setRamRows([])}
            >
              ROLLBACK / Crash
            </button>
          </div>
        </div>
        <div className="sql-ram-grid">
          <div className="sql-mem-box is-ram">
            <div className="mem-title">Instance (RAM · Temporary)</div>
            <div className="mem-chips">
              {ramRows.length === 0 ? (
                <span className="mem-empty">No uncommitted DML in RAM</span>
              ) : (
                ramRows.map((x, i) => (
                  <span key={i} className="mem-chip pending">
                    {x} (unsaved)
                  </span>
                ))
              )}
            </div>
          </div>
          <div className="sql-mem-arrow">→ COMMIT →</div>
          <div className="sql-mem-box is-disk">
            <div className="mem-title">Database (Hard Disk · Permanent)</div>
            <div className="mem-chips">
              {diskRows.map((x, i) => (
                <span key={i} className="mem-chip saved">
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (widget.type === 'schemaMap') {
    const infoMap = {
      DEPT: 'Parent #1 (deptno PK). Referenced by EMP.deptno with ON DELETE SET NULL.',
      PROJECTS: 'Parent #2 (projid PK). Table-level CHECK enforces end_dt > start_dt.',
      EMP: 'Child of DEPT & PROJECTS + Self-FK (mgr → empid). Holds 109 KAVYA NULLs & 45k ties.',
      PROJECT_BILLING: 'Bridge table with Composite PK (projid, empid, bill_month) & ON DELETE CASCADE.'
    };
    return (
      <div className="sql-magic-card">
        <div className="sql-magic-head">
          <span>🧭 Interactive 4-Table Relationship Explorer (Tap any table)</span>
        </div>
        <div className="schema-map-row">
          {['DEPT', 'PROJECTS', 'EMP', 'PROJECT_BILLING'].map((tbl) => (
            <button
              key={tbl}
              type="button"
              className={`schema-node-btn ${activeEntity === tbl ? 'active' : ''}`}
              onClick={() => setActiveEntity(tbl)}
            >
              {tbl}
            </button>
          ))}
        </div>
        <div className="schema-node-detail">{infoMap[activeEntity]}</div>
      </div>
    );
  }

  if (widget.type === 'constraintsSim') {
    const cases = {
      ok: { ok: true, label: "EMP(110, 'SARA', 'F', 48000)", msg: 'ACCEPTED: PK unique, gender IN (M,F), sal >= 10000.' },
      pk: { ok: false, label: 'DEPT(10, DUP)', msg: 'BLOCKED -> ORA-00001: unique constraint (PK_DEPT) violated! deptno 10 already exists.' },
      chk: { ok: false, label: "EMP(110, gender='Z', sal=5000)", msg: 'BLOCKED -> ORA-02290: check constraint violated (must be M/F and sal >= 10000).' },
      fk: { ok: false, label: 'EMP(110, deptno=99)', msg: 'BLOCKED -> ORA-02291: parent key 99 not found in DEPT!' },
      tblchk: { ok: false, label: "PROJECTS(start='2026-05', end='2026-01')", msg: 'BLOCKED -> ORA-02290: Table CHECK (end_dt > start_dt) failed!' }
    };
    const res = cases[constraintTest];
    return (
      <div className="sql-magic-card">
        <div className="sql-magic-head">
          <span>🛡️ Constraint Gatekeeper Test Lab</span>
        </div>
        <div className="sql-magic-actions" style={{ marginBottom: 8 }}>
          {Object.entries(cases).map(([key, c]) => (
            <button
              key={key}
              type="button"
              className={`magic-btn ${constraintTest === key ? 'is-selected' : ''}`}
              onClick={() => setConstraintTest(key)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className={`constraint-result ${res.ok ? 'is-pass' : 'is-fail'}`}>{res.msg}</div>
      </div>
    );
  }

  if (widget.type === 'insertFlow') {
    return (
      <div className="sql-magic-card">
        <div className="sql-magic-head">
          <span>📥 Parent → Child Insert Order Simulator</span>
          <button type="button" className="magic-btn" onClick={() => setParentFirst((v) => !v)}>
            {parentFirst ? 'Simulate Child-First Mistake ❌' : 'Restore Safe Parent-First ✓'}
          </button>
        </div>
        {parentFirst ? (
          <div className="flow-steps-row">
            <span className="flow-pill">1. DEPT & PROJECTS</span>
            <span>→</span>
            <span className="flow-pill">2. Mgrs (100,101,102)</span>
            <span>→</span>
            <span className="flow-pill">3. Staff (103–109)</span>
            <span>→</span>
            <span className="flow-pill">4. PROJECT_BILLING</span>
            <span className="flow-ok">✓ COMMIT OK</span>
          </div>
        ) : (
          <div className="constraint-result is-fail">
            Inserted EMP(103 ROHIT, deptno=20, mgr=101) before DEPT & 101 CHETAN → <strong>ORA-02291: integrity constraint violated — parent key not found!</strong>
          </div>
        )}
      </div>
    );
  }

  if (widget.type === 'execPipeline') {
    const st = EXEC_STEPS[execIdx];
    return (
      <div className="sql-magic-card">
        <div className="sql-magic-head">
          <span>⚙️ Click Any SQL Execution Phase to Inspect Clause Rules</span>
        </div>
        <div className="flow-steps-row" style={{ marginBottom: 8 }}>
          {EXEC_STEPS.map((s, idx) => (
            <button
              key={s.key}
              type="button"
              className={`magic-btn ${execIdx === idx ? 'is-selected' : ''}`}
              onClick={() => setExecIdx(idx)}
            >
              {idx + 1}. {s.key}
            </button>
          ))}
        </div>
        <div className="pipeline-detail">
          <strong>{st.key}:</strong> {st.role}
          <div className="pipeline-flags">
            <span className={`flag-pill ${st.aggOk ? 'on' : 'off'}`}>
              MAX()/COUNT(): {st.aggOk ? 'Allowed ✓' : 'Blocked (ORA-00934) ❌'}
            </span>
            <span className={`flag-pill ${st.aliasOk ? 'on' : 'off'}`}>
              SELECT Aliases: {st.aliasOk ? 'Visible ✓' : 'Not yet created ❌'}
            </span>
          </div>
          <div style={{ fontSize: 12, color: '#55514a', marginTop: 4 }}>{st.tip}</div>
        </div>
      </div>
    );
  }

  if (widget.type === 'joinMatch') {
    const active = JOIN_MODES.find((j) => j.id === joinId) || JOIN_MODES[0];
    return (
      <div className="sql-magic-card">
        <div className="sql-magic-head">
          <span>🔗 Live Join Match Visualizer (EMP ↔ DEPT & Self-FK)</span>
        </div>
        <div className="sql-magic-actions" style={{ marginBottom: 8 }}>
          {JOIN_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`magic-btn ${joinId === m.id ? 'is-selected' : ''}`}
              onClick={() => setJoinId(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#355070', marginBottom: 6 }}>
          Rule: {active.rule}
        </div>
        <div className="join-preview-list">
          {active.rows.map((r, idx) => (
            <div key={idx} className={`join-pair-row is-${r.match}`}>
              <span>{r.left}</span>
              <span className="join-link">↔</span>
              <span>{r.right}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (widget.type === 'rankCompare') {
    const tiers = [
      { name: 'ROHIT', sal: '55,000', r: 1, dr: 1, rn: 1 },
      { name: 'MEENA (Tie)', sal: '45,000', r: 2, dr: 2, rn: 2 },
      { name: 'SATISH (Tie)', sal: '45,000', r: 2, dr: 2, rn: 3 },
      { name: 'RAHUL', sal: '32,000', r: '4 (gap!)', dr: '3 (dense!)', rn: 4 }
    ];
    return (
      <div className="sql-magic-card">
        <div className="sql-magic-head">
          <span>🏆 Window Tie Inspector: Why 45,000 Ties Reveal the Difference</span>
        </div>
        <div className="sql-table-scroll">
          <table className="sql-data-table">
            <thead>
              <tr>
                <th>ENAME</th>
                <th>SAL</th>
                <th>RANK()</th>
                <th>DENSE_RANK()</th>
                <th>ROW_NUMBER()</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((t) => (
                <tr key={t.name}>
                  <td><strong>{t.name}</strong></td>
                  <td>{t.sal}</td>
                  <td style={{ color: String(t.r).includes('gap') ? '#c84b31' : undefined, fontWeight: 700 }}>{t.r}</td>
                  <td style={{ color: String(t.dr).includes('dense') ? '#2a4d34' : undefined, fontWeight: 700 }}>{t.dr}</td>
                  <td>{t.rn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (widget.type === 'acidBtree') {
    return (
      <div className="sql-magic-card">
        <div className="sql-magic-head">
          <span>🔐 Interactive Sandbox: FK Delete Rules & B-Tree Index Lookup</span>
        </div>
        <div className="dual-magic-split">
          <div className="mini-lab-pane">
            <div style={{ fontWeight: 800, fontSize: 12.5, color: '#355070', marginBottom: 6 }}>
              1. DELETE projects 100 Simulator
            </div>
            <div className="sql-magic-actions" style={{ marginBottom: 6 }}>
              <button
                type="button"
                className={`magic-btn ${delRuleMode === 'before' ? 'is-selected' : ''}`}
                onClick={() => setDelRuleMode('before')}
              >
                SAVEPOINT (Before)
              </button>
              <button
                type="button"
                className={`magic-btn magic-btn-warn ${delRuleMode === 'deleted' ? 'is-selected' : ''}`}
                onClick={() => setDelRuleMode('deleted')}
              >
                DELETE proj 100
              </button>
            </div>
            {delRuleMode === 'before' ? (
              <div className="mini-status">
                <strong>EMP (KING, MEENA, ANANYA):</strong> projid = 100<br />
                <strong>PROJECT_BILLING (100):</strong> 2 active rows
              </div>
            ) : (
              <div className="mini-status is-changed">
                <strong>EMP → SET NULL:</strong> Rows kept, projid = NULL<br />
                <strong>BILLING → CASCADE:</strong> 2 rows deleted automatically!
              </div>
            )}
          </div>

          <div className="mini-lab-pane">
            <div style={{ fontWeight: 800, fontSize: 12.5, color: '#4F775A', marginBottom: 6 }}>
              2. Index Scan vs Table Scan Check
            </div>
            <div className="sql-magic-actions" style={{ marginBottom: 6 }}>
              <button
                type="button"
                className={`magic-btn ${scanMode === 'index' ? 'is-selected' : ''}`}
                onClick={() => setScanMode('index')}
              >
                deptno=20 AND sal&gt;=50k
              </button>
              <button
                type="button"
                className={`magic-btn ${scanMode === 'table' ? 'is-selected' : ''}`}
                onClick={() => setScanMode('table')}
              >
                UPPER(ename)=&apos;KING&apos;
              </button>
            </div>
            {scanMode === 'index' ? (
              <div className="mini-status is-ok">
                ⚡ <strong>INDEX RANGE SCAN</strong> on <code>idx_emp_dept_sal</code> — B-Tree jumps straight to Dept 20 salaries ≥ 50k!
              </div>
            ) : (
              <div className="mini-status is-changed">
                🐢 <strong>FULL TABLE SCAN</strong> — Function <code>UPPER(ename)</code> bypasses standard B-Tree indexes and reads every row!
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
