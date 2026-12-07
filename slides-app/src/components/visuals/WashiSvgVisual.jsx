import React from 'react';

const TONES = {
  indigo: { fill: '#EEF2F7', stroke: '#355070', text: '#243B55', solid: '#355070' },
  sage: { fill: '#EDF3EE', stroke: '#4F775A', text: '#2A4D34', solid: '#4F775A' },
  vermilion: { fill: '#FDF2EE', stroke: '#C84B31', text: '#A83820', solid: '#C84B31' },
  ink: { fill: '#243447', stroke: '#1F242D', text: '#FAF6ED', solid: '#243447' }
};

function toneOf(key) {
  return TONES[key] || TONES.indigo;
}

function WashiBackdrop({ showSun = true }) {
  return (
    <g>
      <rect width="360" height="205" fill="#FAF6ED" />
      {showSun && <circle cx="304" cy="42" r="24" fill="#EFE5D0" />}
      <path d="M0,180 Q90,166 180,180 T360,180 L360,205 L0,205 Z" fill="#EFE8D8" />
      <ellipse cx="318" cy="22" rx="4.5" ry="2.1" fill="#E89BAE" className="j-petal-1" />
      <ellipse cx="338" cy="36" rx="3.8" ry="1.8" fill="#F2B5C4" className="j-petal-2" />
    </g>
  );
}

function SparklePair({ x1 = 292, y1 = 80, x2 = 324, y2 = 58 }) {
  return (
    <g>
      <path
        d={`M${x1},${y1} L${x1 + 3},${y1 + 7} L${x1 + 10},${y1 + 10} L${x1 + 3},${y1 + 13} L${x1},${y1 + 20} L${x1 - 3},${y1 + 13} L${x1 - 10},${y1 + 10} L${x1 - 3},${y1 + 7} Z`}
        fill="#D4A338"
        className="j-spark"
      />
      <path
        d={`M${x2},${y2} L${x2 + 2},${y2 + 5} L${x2 + 7},${y2 + 7} L${x2 + 2},${y2 + 9} L${x2},${y2 + 14} L${x2 - 2},${y2 + 9} L${x2 - 7},${y2 + 7} L${x2 - 2},${y2 + 5} Z`}
        fill="#C84B31"
        className="j-spark-d"
      />
    </g>
  );
}

function ChannelBars({ spec }) {
  const rows = spec.rows || [];
  const startY = rows.length === 2 ? 54 : 38;
  const stepY = rows.length === 2 ? 54 : 42;

  return (
    <>
      <WashiBackdrop />
      <rect x="10" y="24" width="84" height="136" rx="7" fill="#FFFDF8" stroke="#1F242D" strokeWidth="1.8" />
      <text x="52" y="45" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.sourceTitle}</text>
      <text x="52" y="61" textAnchor="middle" fontSize="12" fill="#57534E">{spec.sourceSub}</text>
      <g className="j-receipt-1">
        <rect x="30" y="76" width="34" height="22" rx="3" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.5" />
        <line x1="36" y1="84" x2="58" y2="84" stroke="#1F242D" strokeWidth="1.8" />
        <line x1="36" y1="91" x2="52" y2="91" stroke="#C84B31" strokeWidth="1.8" />
      </g>
      <g className="j-receipt-2">
        <rect x="30" y="108" width="34" height="22" rx="3" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.5" />
        <line x1="36" y1="116" x2="58" y2="116" stroke="#355070" strokeWidth="1.8" />
        <line x1="36" y1="123" x2="52" y2="123" stroke="#4F775A" strokeWidth="1.8" />
      </g>

      {rows.map((r, i) => {
        const y = startY + i * stepY;
        const barW = r.winner ? Math.max(138, Math.round(r.pct * 1.54)) : Math.max(106, Math.round(r.pct * 1.4));
        const fill = r.winner ? '#C84B31' : i === 1 ? '#D5E2D9' : '#E6E1D6';
        const stroke = r.winner ? '#1F242D' : i === 1 ? '#4F775A' : '#355070';
        const txtFill = r.winner ? '#FFFFFF' : '#1F242D';

        return (
          <g key={i} className={`j-snap-d${i + 1}`}>
            <line x1="94" y1={y + 14} x2="118" y2={y + 14} stroke={r.winner ? '#C84B31' : '#355070'} strokeWidth="2" className="j-flow" />
            <rect x="120" y={y} width={barW} height="28" rx="5" fill={fill} stroke={stroke} strokeWidth={r.winner ? '2' : '1.5'} />
            <text x={120 + barW / 2} y={y + 18} textAnchor="middle" fontSize="12" fontWeight={r.winner ? '800' : '700'} fill={txtFill}>
              {r.label}
            </text>
          </g>
        );
      })}

      <g className="j-stamp">
        <rect x="284" y={startY + (rows.length - 1) * stepY - 2} width="64" height="32" rx="4" fill="#FDF2EE" stroke="#C84B31" strokeWidth="2.2" />
        <text x="316" y={startY + (rows.length - 1) * stepY + 18} textAnchor="middle" fontSize="12" fontWeight="900" fill="#C84B31">
          {spec.stamp}
        </text>
      </g>
      <SparklePair x1={304} y1={54} x2={332} y2={40} />
      <text x="180" y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">{spec.bottomTag}</text>
    </>
  );
}

function StageFlow({ spec }) {
  const nodes = spec.nodes || [];
  const count = nodes.length;
  const configs = count === 4
    ? { xs: [8, 96, 184, 272], w: 80, fs: 11.5 }
    : { xs: [10, 128, 246], w: 104, fs: 12 };

  return (
    <>
      <WashiBackdrop />
      <line x1="48" y1="94" x2="312" y2="94" stroke="#355070" strokeWidth="2.8" className="j-flow" />
      <circle cx="46" cy="94" r="6" fill="#C84B31" stroke="#1F242D" strokeWidth="1.5" className="j-orb-a" />
      <circle cx="46" cy="94" r="6" fill="#D4A338" stroke="#1F242D" strokeWidth="1.5" className="j-orb-b" />

      {nodes.map((n, i) => {
        const x = configs.xs[i];
        const t = toneOf(n.tone);
        const isLast = i === count - 1;
        return (
          <g key={i} className={`j-snap-d${i + 1}`}>
            <rect
              x={x}
              y={isLast ? 38 : 42}
              width={configs.w}
              height={isLast ? 104 : 96}
              rx="8"
              fill={t.fill}
              stroke={t.stroke}
              strokeWidth={isLast ? '2.2' : '1.8'}
              className={i === 1 ? 'j-breath' : ''}
            />
            <text x={x + configs.w / 2} y="64" textAnchor="middle" fontSize={configs.fs} fontWeight="800" fill={n.tone === 'ink' ? '#FAF6ED' : t.text}>
              {n.top}
            </text>
            <text x={x + configs.w / 2} y="92" textAnchor="middle" fontSize={configs.fs} fontWeight="700" fill={n.tone === 'ink' ? '#D4A338' : '#1F242D'}>
              {n.l1}
            </text>
            <text x={x + configs.w / 2} y="114" textAnchor="middle" fontSize={configs.fs} fill={n.tone === 'ink' ? '#E2E8F0' : '#475569'}>
              {n.l2}
            </text>
          </g>
        );
      })}

      <text x="180" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">{spec.footerTag}</text>
      <SparklePair x1={328} y1={18} x2={302} y2={26} />
    </>
  );
}

function PillarScan({ spec }) {
  const pillars = spec.pillars || [];
  const forks = spec.forks || [];
  const baseY = 152;
  const n = Math.max(1, pillars.length);
  const spacing = n === 2 ? 96 : n === 3 ? 68 : 50;
  const startX = n === 2 ? 32 : n === 3 ? 18 : 16;
  const barW = n === 2 ? 54 : n === 3 ? 44 : 38;

  return (
    <>
      <WashiBackdrop showSun={false} />
      <text x="116" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.topTag}</text>
      <line x1="14" y1={baseY} x2="220" y2={baseY} stroke="#1F242D" strokeWidth="1.8" />

      {pillars.map((p, i) => {
        const x = startX + i * spacing;
        const h = Math.round(p.height * 0.96);
        const y = baseY - h;
        const t = toneOf(p.tone);
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx="4"
              fill={p.tone === 'vermilion' ? '#C84B31' : t.fill}
              stroke={t.stroke}
              strokeWidth="1.8"
              className={`j-rise-${(i % 4) + 1}`}
            />
            <text x={x + barW / 2} y={baseY + 15} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1F242D">
              {p.label}
            </text>
          </g>
        );
      })}

      <g className="j-sweep">
        <line x1="14" y1="0" x2="218" y2="0" stroke="#D4A338" strokeWidth="2.4" strokeDasharray="5 3" />
        <rect x="16" y="-17" width="90" height="16" rx="3" fill="#1F242D" />
        <text x="61" y="-5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FAF6ED">{spec.gateLabel}</text>
      </g>

      {forks.map((f, i) => {
        const t = toneOf(f.tone);
        const fy = 46 + i * 50;
        return (
          <g key={i} className={`j-snap-d${i + 2}`}>
            <line x1="214" y1={fy + 16} x2="238" y2={fy + 16} stroke="#1F242D" strokeWidth="1.8" />
            <rect x="238" y={fy} width="110" height="32" rx="6" fill={t.fill} stroke={t.stroke} strokeWidth="1.8" />
            <text x="293" y={fy + 20} textAnchor="middle" fontSize="12" fontWeight="700" fill={t.text}>{f.label}</text>
          </g>
        );
      })}

      <text x="180" y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill="#57534E">{spec.footerTag}</text>
    </>
  );
}

function CalligraphyCurve({ spec }) {
  const v = spec.variant;
  return (
    <>
      <WashiBackdrop />
      {v === 'valley' && (
        <>
          <polygon points="0,144 82,72 164,144" fill="#E6DEC8" />
          <polygon points="184,148 272,64 360,148" fill="#DED4BA" />
          <rect x="18" y="78" width="106" height="16" rx="8" fill="#FFFFFF" opacity="0.76" className="j-kiri-a" />
          <rect x="220" y="96" width="110" height="15" rx="7" fill="#FFFFFF" opacity="0.74" className="j-kiri-b" />
          <path d="M26,34 Q182,232 332,52" fill="none" stroke="#1F242D" strokeWidth="3.4" strokeLinecap="round" className="j-brush" />
          <g className="j-lantern">
            <circle cx="42" cy="50" r="13" fill="#D4A338" opacity="0.34" />
            <circle cx="42" cy="50" r="8" fill="#C84B31" stroke="#1F242D" strokeWidth="2" />
            <circle cx="42" cy="50" r="3" fill="#FAF6ED" />
          </g>
          <line x1="182" y1="145" x2="182" y2="165" stroke="#4F775A" strokeWidth="2" strokeDasharray="3 3" />
        </>
      )}

      {v === 'uCurve' && (
        <>
          <line x1="30" y1="158" x2="330" y2="158" stroke="#1F242D" strokeWidth="1.8" />
          <path d="M40,48 Q180,210 320,44" fill="none" stroke="#C84B31" strokeWidth="3.2" strokeLinecap="round" className="j-brush" />
          <path d="M40,128 Q180,104 320,48" fill="none" stroke="#355070" strokeWidth="2.2" strokeDasharray="5 4" />
          <circle cx="180" cy="128" r="8" fill="#4F775A" stroke="#1F242D" strokeWidth="2" className="j-breath" />
        </>
      )}

      {(v === 'forecast' || v === 'fitCompare' || v === 'roc') && (
        <>
          <line x1="28" y1="158" x2="332" y2="158" stroke="#1F242D" strokeWidth="1.8" />
          <line x1="28" y1="30" x2="28" y2="158" stroke="#1F242D" strokeWidth="1.8" />
          <path
            d={v === 'roc' ? 'M28,158 C56,64 116,42 322,36' : v === 'fitCompare' ? 'M32,144 Q112,72 192,118 T328,44' : 'M30,136 C96,126 146,104 196,86'}
            fill="none"
            stroke="#355070"
            strokeWidth="3.2"
            strokeLinecap="round"
            className="j-brush"
          />
          {v === 'forecast' && (
            <path d="M196,86 L328,42" fill="none" stroke="#C84B31" strokeWidth="3" strokeDasharray="6 4" className="j-flow" />
          )}
          {v === 'fitCompare' && (
            <line x1="30" y1="142" x2="328" y2="54" stroke="#C84B31" strokeWidth="2.4" strokeDasharray="5 4" />
          )}
          <circle cx={v === 'roc' ? 140 : 284} cy={v === 'roc' ? 52 : 56} r="7" fill="#C84B31" stroke="#1F242D" strokeWidth="2" className="j-breath" />
        </>
      )}

      {(v === 'zscore' || v === 'bellTail') && (
        <>
          <path d="M236,108 Q266,146 324,154 L236,154 Z" fill="#C84B31" opacity="0.34" className="j-breath" />
          <path d="M26,154 C88,154 112,34 176,34 C240,34 264,154 328,154" fill="none" stroke="#355070" strokeWidth="3.2" className="j-brush" />
          <line x1="22" y1="154" x2="338" y2="154" stroke="#1F242D" strokeWidth="1.8" />
          <line x1="236" y1="40" x2="236" y2="158" stroke="#C84B31" strokeWidth="2" strokeDasharray="4 3" />
        </>
      )}

      <rect x="24" y="12" width="186" height="24" rx="5" fill="#FFFDF8" stroke="#355070" strokeWidth="1.5" />
      <text x="117" y="28" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.topBadge}</text>

      <g className="j-stamp">
        <rect x="206" y="42" width="140" height="28" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.8" />
        <text x="276" y="60" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.endBadge}</text>
      </g>

      <text x="86" y="185" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">{spec.axisLeft}</text>
      <text x="266" y="185" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4F775A">{spec.axisRight}</text>
    </>
  );
}

function StarHub({ spec }) {
  const spokes = spec.spokes || [];
  const anchors = [
    { x: 10, y: 16, cx: 64, cy: 33, lx: 108, ly: 50, tx: 142, ty: 78 },
    { x: 242, y: 16, cx: 296, cy: 33, lx: 252, ly: 50, tx: 218, ty: 78 },
    { x: 10, y: 144, cx: 64, cy: 161, lx: 108, ly: 144, tx: 142, ty: 120 },
    { x: 242, y: 144, cx: 296, cy: 161, lx: 252, ly: 144, tx: 218, ty: 120 }
  ];

  return (
    <>
      <WashiBackdrop />
      <circle cx="180" cy="99" r="82" fill="none" stroke="#E5DEC9" strokeWidth="1.5" strokeDasharray="4 4" />

      {spokes.map((sp, i) => {
        const pos = spokes.length === 3 && i === 2
          ? { x: 126, y: 152, cx: 180, cy: 169, lx: 180, ly: 152, tx: 180, ty: 128 }
          : anchors[i % 4];
        const t = toneOf(sp.tone);
        return (
          <g key={i}>
            <line x1={pos.lx} y1={pos.ly} x2={pos.tx} y2={pos.ty} stroke={t.stroke} strokeWidth="2.2" className="j-flow" />
            <rect x={pos.x} y={pos.y} width="108" height="34" rx="6" fill={t.fill} stroke={t.stroke} strokeWidth="1.8" className={`j-snap-d${i + 1}`} />
            <text x={pos.cx} y={pos.cy + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={t.text}>{sp.label}</text>
          </g>
        );
      })}

      {spec.strikeLink && (
        <g className="j-stamp">
          <rect x="92" y="156" width="176" height="28" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.8" />
          <text x="180" y="174" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.strikeLink}</text>
        </g>
      )}

      <g className="j-breath">
        <rect x="126" y="72" width="108" height="54" rx="8" fill="#243447" stroke="#D4A338" strokeWidth="2.2" />
        <text x="180" y="95" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#D4A338">{spec.centerTitle}</text>
        <text x="180" y="113" textAnchor="middle" fontSize="12" fill="#FAF6ED">{spec.centerSub}</text>
      </g>
    </>
  );
}

function CompareDuel({ spec }) {
  const lt = toneOf(spec.leftTone);
  const rt = toneOf(spec.rightTone);
  return (
    <>
      <WashiBackdrop />
      <g className="j-snap-d1">
        <rect x="10" y="24" width="154" height="122" rx="8" fill={lt.fill} stroke={lt.stroke} strokeWidth="2" />
        <rect x="10" y="24" width="154" height="28" rx="7" fill={lt.solid} />
        <text x="87" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">{spec.leftTitle}</text>
        {(spec.leftLines || []).map((line, i) => (
          <text key={i} x="87" y={74 + i * 24} textAnchor="middle" fontSize="12" fontWeight={i === 0 ? '700' : '600'} fill="#1F242D">
            {line}
          </text>
        ))}
      </g>

      <circle cx="180" cy="85" r="14" fill="#FAF6ED" stroke="#C84B31" strokeWidth="1.8" />
      <text x="180" y="89" textAnchor="middle" fontSize="12" fontWeight="900" fill="#C84B31">VS</text>

      <g className="j-snap-d2">
        <rect x="196" y="24" width="154" height="122" rx="8" fill={rt.fill} stroke={rt.stroke} strokeWidth="2" />
        <rect x="196" y="24" width="154" height="28" rx="7" fill={rt.solid} />
        <text x="273" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">{spec.rightTitle}</text>
        {(spec.rightLines || []).map((line, i) => (
          <text key={i} x="273" y={74 + i * 24} textAnchor="middle" fontSize="12" fontWeight={i === 0 ? '700' : '600'} fill="#1F242D">
            {line}
          </text>
        ))}
      </g>

      <g className="j-stamp">
        <rect x="20" y="160" width="320" height="28" rx="6" fill="#FFFDF8" stroke="#1F242D" strokeWidth="1.6" />
        <text x="180" y="178" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.verdict}</text>
      </g>
    </>
  );
}

function ConcentricZen({ spec }) {
  const rings = spec.rings || [];
  const sizes = [
    { rx: 162, ry: 76, labelY: 42 },
    { rx: 120, ry: 52, labelY: 74 },
    { rx: 78, ry: 28, labelY: 112 }
  ];
  return (
    <>
      <WashiBackdrop />
      {rings.map((r, i) => {
        const s = sizes[i] || sizes[2];
        const t = toneOf(r.tone);
        return (
          <g key={i} className={`j-snap-d${i + 1}`}>
            <ellipse cx="180" cy="106" rx={s.rx} ry={s.ry} fill={t.fill} stroke={t.stroke} strokeWidth="2.2" />
            <text x="180" y={i === rings.length - 1 ? 110 : s.labelY + 12} textAnchor="middle" fontSize="12" fontWeight="800" fill={t.text}>
              {r.label}
            </text>
          </g>
        );
      })}
      <g className="j-stamp">
        <rect x="248" y="156" width="96" height="30" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="2" />
        <text x="296" y="175" textAnchor="middle" fontSize="12" fontWeight="900" fill="#C84B31">{spec.stamp}</text>
      </g>
    </>
  );
}

function CascadeWaterfall({ spec }) {
  const steps = spec.steps || [];
  const h = steps.length >= 5 ? 25 : 34;
  const gap = steps.length >= 5 ? 5 : 10;
  const topY = steps.length >= 5 ? 12 : 24;

  return (
    <>
      <WashiBackdrop />
      {steps.map((s, i) => {
        const y = topY + i * (h + gap);
        const t = toneOf(s.tone);
        return (
          <g key={i} className={`j-snap-d${Math.min(4, i + 1)}`}>
            <rect x="14" y={y} width="332" height={h} rx="6" fill={t.fill} stroke={t.stroke} strokeWidth="1.6" />
            <rect x="14" y={y} width="38" height={h} rx="5" fill={t.solid} />
            <text x="33" y={y + h / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">{s.n}</text>
            <text x="64" y={y + h / 2 + 4} textAnchor="start" fontSize="12" fontWeight="700" fill="#1F242D">{s.label}</text>
          </g>
        );
      })}
    </>
  );
}

function ClusterPlane({ spec }) {
  const mode = spec.mode;
  return (
    <>
      <WashiBackdrop />
      <rect x="14" y="18" width="332" height="148" rx="8" fill="#FFFDF8" stroke="#D2C7B2" strokeWidth="1.5" />

      {mode === 'media' && (
        <>
          {(spec.items || []).map((item, i) => {
            const pts = [
              { x: 30, y: 34, t: 'indigo' },
              { x: 196, y: 36, t: 'sage' },
              { x: 36, y: 98, t: 'vermilion' },
              { x: 194, y: 96, t: 'indigo' }
            ];
            const p = pts[i % 4];
            const tn = toneOf(p.t);
            return (
              <g key={i} className={`j-snap-d${i + 1}`}>
                <rect x={p.x} y={p.y} width="124" height="42" rx="8" fill={tn.fill} stroke={tn.stroke} strokeWidth="1.8" className={i % 2 ? 'j-breath' : ''} />
                <text x={p.x + 62} y={p.y + 25} textAnchor="middle" fontSize="12" fontWeight="700" fill={tn.text}>{item}</text>
              </g>
            );
          })}
        </>
      )}

      {(mode === 'groups' || mode === 'dbscan') && (
        <>
          {(spec.groups || []).map((g, gi) => {
            const centers = [{ cx: 84, cy: 68, t: 'indigo' }, { cx: 266, cy: 68, t: 'sage' }, { cx: 175, cy: 118, t: 'vermilion' }];
            const c = centers[gi % 3];
            const tn = toneOf(c.t);
            return (
              <g key={gi} className={`j-snap-d${gi + 1}`}>
                <ellipse cx={c.cx} cy={c.cy} rx="62" ry="32" fill={tn.fill} stroke={tn.stroke} strokeWidth="1.8" strokeDasharray="4 3" className="j-breath" />
                <circle cx={c.cx - 22} cy={c.cy - 6} r="4.5" fill={tn.solid} />
                <circle cx={c.cx + 18} cy={c.cy - 10} r="4.5" fill={tn.solid} />
                <circle cx={c.cx - 6} cy={c.cy + 8} r="4.5" fill={tn.solid} />
                <text x={c.cx} y={c.cy + 24} textAnchor="middle" fontSize="12" fontWeight="800" fill={tn.text}>{g.label}</text>
              </g>
            );
          })}
          {mode === 'dbscan' && (
            <g className="j-stamp">
              <circle cx="182" cy="144" r="6" fill="#C84B31" stroke="#1F242D" strokeWidth="1.8" />
              <text x="196" y="148" textAnchor="start" fontSize="12" fontWeight="700" fill="#C84B31">Noise Pin</text>
            </g>
          )}
        </>
      )}

      {mode === 'knn' && (
        <>
          <circle cx="176" cy="90" r="54" fill="#EDF3EE" stroke="#4F775A" strokeWidth="2" strokeDasharray="5 3" className="j-breath" />
          <circle cx="176" cy="90" r="8" fill="#C84B31" stroke="#1F242D" strokeWidth="2" />
          {[[152, 72], [198, 70], [156, 110], [202, 108], [176, 56]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="5.5" fill="#355070" stroke="#FFF" strokeWidth="1.2" />
          ))}
          <text x="176" y="156" textAnchor="middle" fontSize="12" fontWeight="800" fill="#4F775A">K = 5 Closest Homes</text>
        </>
      )}

      {mode === 'svm' && (
        <>
          <rect x="28" y="34" width="108" height="106" rx="10" fill="#EEF2F7" opacity="0.7" />
          <rect x="224" y="34" width="108" height="106" rx="10" fill="#FDF2EE" opacity="0.7" />
          <line x1="158" y1="28" x2="158" y2="154" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="202" y1="28" x2="202" y2="154" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="180" y1="24" x2="180" y2="158" stroke="#1F242D" strokeWidth="3.2" className="j-brush" />
          <text x="82" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">Group A</text>
          <text x="278" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">Group B</text>
          <rect x="134" y="138" width="92" height="22" rx="4" fill="#1F242D" />
          <text x="180" y="153" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FAF6ED">Max Road</text>
        </>
      )}

      <text x="180" y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">{spec.footerTag}</text>
    </>
  );
}

function MatrixGrid({ spec }) {
  const cells = [
    { data: spec.topLeft, x: 14, y: 20 },
    { data: spec.topRight, x: 186, y: 20 },
    { data: spec.botLeft, x: 14, y: 102 },
    { data: spec.botRight, x: 186, y: 102 }
  ];
  return (
    <>
      <WashiBackdrop />
      {cells.map((c, i) => {
        const t = toneOf(c.data?.tone);
        const hi = spec.highlight === i;
        return (
          <g key={i} className={`j-snap-d${i + 1}`}>
            <rect x={c.x} y={c.y} width="160" height="70" rx="8" fill={t.fill} stroke={t.stroke} strokeWidth={hi ? '2.5' : '1.6'} className={hi ? 'j-breath' : ''} />
            <text x={c.x + 80} y={c.y + 30} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={t.text}>{c.data?.title}</text>
            <text x={c.x + 80} y={c.y + 52} textAnchor="middle" fontSize="12" fill="#1F242D">{c.data?.sub}</text>
          </g>
        );
      })}
      <SparklePair x1={328} y1={16} x2={296} y2={24} />
    </>
  );
}

function TableSpotlight({ spec }) {
  const headers = spec.headers || [];
  const rows = spec.rows || [];
  const cols = headers.length;
  const colW = Math.floor(332 / Math.max(1, cols));

  return (
    <>
      <WashiBackdrop />
      <rect x="64" y="12" width="232" height="24" rx="5" fill="#1F242D" />
      <text x="180" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FAF6ED">{spec.badge}</text>

      <g className="j-snap-d1">
        {headers.map((h, ci) => {
          const isDrop = spec.focus === 'colDrop' && ((ci === 0 && h.includes('drop')) || (ci === cols - 1 && h.includes('OLS')));
          return (
            <g key={ci}>
              <rect x={14 + ci * colW} y="48" width={colW - 4} height="30" rx="4" fill={isDrop ? '#C84B31' : '#355070'} />
              <text x={14 + ci * colW + (colW - 4) / 2} y="67" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">
                {h}
              </text>
            </g>
          );
        })}
      </g>

      {rows.map((row, ri) => (
        <g key={ri} className={`j-snap-d${ri + 2}`}>
          {row.map((cell, ci) => {
            const hl = (spec.focus === 'rowcol' && ri === 0) || (spec.focus === 'col' && ci === cols - 1);
            const dropped = spec.focus === 'colDrop' && ((ci === 0 && String(cell).includes('✕')) || String(cell).includes('HIDDEN'));
            return (
              <g key={ci}>
                <rect
                  x={14 + ci * colW}
                  y={84 + ri * 34}
                  width={colW - 4}
                  height="28"
                  rx="4"
                  fill={dropped ? '#FDF2EE' : hl ? '#EDF3EE' : '#FFFDF8'}
                  stroke={dropped ? '#C84B31' : hl ? '#4F775A' : '#D2C7B2'}
                  strokeWidth={hl || dropped ? '1.8' : '1.2'}
                />
                <text x={14 + ci * colW + (colW - 4) / 2} y={102 + ri * 34} textAnchor="middle" fontSize="12" fontWeight={hl || dropped ? '700' : '600'} fill={dropped ? '#C84B31' : '#1F242D'}>
                  {cell}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </>
  );
}

function VennJoin({ spec }) {
  const mode = spec.mode;
  return (
    <>
      <WashiBackdrop />
      <text x="108" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.leftLabel}</text>
      <text x="252" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.rightLabel}</text>

      <circle
        cx="134"
        cy="92"
        r="54"
        fill={mode === 'left' || mode === 'full' ? '#355070' : '#EEF2F7'}
        fillOpacity={mode === 'left' || mode === 'full' ? '0.28' : '0.7'}
        stroke="#355070"
        strokeWidth="2.4"
      />
      <circle
        cx="226"
        cy="92"
        r="54"
        fill={mode === 'right' || mode === 'full' ? '#C84B31' : '#FDF2EE'}
        fillOpacity={mode === 'right' || mode === 'full' ? '0.28' : '0.6'}
        stroke="#C84B31"
        strokeWidth="2.4"
      />
      <ellipse cx="180" cy="92" rx="18" ry="40" fill="#4F775A" fillOpacity="0.45" stroke="#1F242D" strokeWidth="1.6" className="j-breath" />

      <g className="j-stamp">
        <rect x="82" y="152" width="196" height="28" rx="6" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.8" />
        <text x="180" y="170" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.resultBadge}</text>
      </g>
      <text x="180" y="197" textAnchor="middle" fontSize="12" fontWeight="700" fill="#57534E">{spec.footerTag}</text>
    </>
  );
}

export function WashiSvgVisual({ visual }) {
  if (!visual) return null;
  return (
    <div className="svg-stage-wrap">
      <svg viewBox="0 0 360 205" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        {visual.engine === 'channelBars' && <ChannelBars spec={visual} />}
        {visual.engine === 'stageFlow' && <StageFlow spec={visual} />}
        {visual.engine === 'pillarScan' && <PillarScan spec={visual} />}
        {visual.engine === 'calligraphyCurve' && <CalligraphyCurve spec={visual} />}
        {visual.engine === 'starHub' && <StarHub spec={visual} />}
        {visual.engine === 'compareDuel' && <CompareDuel spec={visual} />}
        {visual.engine === 'concentricZen' && <ConcentricZen spec={visual} />}
        {visual.engine === 'cascadeWaterfall' && <CascadeWaterfall spec={visual} />}
        {visual.engine === 'clusterPlane' && <ClusterPlane spec={visual} />}
        {visual.engine === 'matrixGrid' && <MatrixGrid spec={visual} />}
        {visual.engine === 'tableSpotlight' && <TableSpotlight spec={visual} />}
        {visual.engine === 'vennJoin' && <VennJoin spec={visual} />}
      </svg>
    </div>
  );
}

/**
 * Compact companion mini Japanese Washi SVGs for select code slides
 */
export function MiniCodeVisual({ type }) {
  if (!type) return null;
  if (type === 'outlier') {
    return (
      <PillarScanWrapped
        custom={
          <svg viewBox="0 0 360 112" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="112" fill="#FAF6ED" />
            <line x1="16" y1="88" x2="216" y2="88" stroke="#1F242D" strokeWidth="1.6" />
            <rect x="24" y="64" width="32" height="24" rx="3" fill="#EEF2F7" stroke="#355070" strokeWidth="1.6" className="j-rise-1" />
            <rect x="66" y="60" width="32" height="28" rx="3" fill="#EEF2F7" stroke="#355070" strokeWidth="1.6" className="j-rise-2" />
            <text x="61" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">~₹500</text>
            <rect x="122" y="18" width="60" height="70" rx="4" fill="#C84B31" stroke="#1F242D" strokeWidth="1.8" className="j-breath" />
            <text x="152" y="57" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">₹50k</text>
            <text x="152" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">Outlier</text>
            <line x1="184" y1="32" x2="226" y2="28" stroke="#1F242D" strokeWidth="1.6" />
            <rect x="226" y="12" width="118" height="28" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.6" />
            <text x="285" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">Typo (extra 00)?</text>
            <line x1="184" y1="64" x2="226" y2="66" stroke="#1F242D" strokeWidth="1.6" />
            <rect x="226" y="50" width="118" height="28" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.6" />
            <text x="285" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2A4D34">Real Bulk B2B?</text>
          </svg>
        }
      />
    );
  }
  if (type === 'pvalue') {
    return (
      <PillarScanWrapped
        custom={
          <svg viewBox="0 0 360 116" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="116" fill="#FAF6ED" />
            <path d="M236,68 Q266,94 324,98 L236,98 Z" fill="#C84B31" opacity="0.35" className="j-breath" />
            <path d="M26,98 C86,98 112,20 176,20 C240,20 264,98 328,98" fill="none" stroke="#355070" strokeWidth="2.8" className="j-brush" />
            <line x1="22" y1="98" x2="338" y2="98" stroke="#1F242D" strokeWidth="1.5" />
            <line x1="236" y1="22" x2="236" y2="102" stroke="#C84B31" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="246" y="24" width="96" height="32" rx="4" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.5" className="j-stamp" />
            <text x="294" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">p = 0.01 ✓</text>
          </svg>
        }
      />
    );
  }
  if (type === 'split') {
    return (
      <PillarScanWrapped
        custom={
          <svg viewBox="0 0 360 88" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="88" fill="#FAF6ED" />
            <rect x="16" y="24" width="248" height="38" rx="6" fill="#EEF2F7" stroke="#355070" strokeWidth="2" className="j-snap-d1" />
            <text x="140" y="47" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">80% Training Practice</text>
            <rect x="272" y="24" width="74" height="38" rx="6" fill="#FDF2EE" stroke="#C84B31" strokeWidth="2" className="j-snap-d2" />
            <text x="309" y="47" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">20% Test</text>
          </svg>
        }
      />
    );
  }
  if (type === 'kmeans') {
    return (
      <PillarScanWrapped
        custom={
          <svg viewBox="0 0 360 100" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="100" fill="#FAF6ED" />
            <ellipse cx="68" cy="50" rx="46" ry="30" fill="#EEF2F7" stroke="#355070" strokeWidth="1.8" strokeDasharray="4 3" className="j-breath" />
            <ellipse cx="180" cy="50" rx="46" ry="30" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.8" strokeDasharray="4 3" className="j-breath" />
            <ellipse cx="292" cy="50" rx="46" ry="30" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.8" strokeDasharray="4 3" className="j-breath" />
            <text x="68" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">Low Spend</text>
            <text x="180" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4F775A">Mid Spend</text>
            <text x="292" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">VIP K=3</text>
          </svg>
        }
      />
    );
  }
  if (type === 'confusion') {
    return (
      <PillarScanWrapped
        custom={
          <svg viewBox="0 0 360 92" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="92" fill="#FAF6ED" />
            <rect x="14" y="14" width="160" height="28" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.6" />
            <text x="94" y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2A4D34">TP: 18 Caught ✓</text>
            <rect x="186" y="14" width="160" height="28" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.6" />
            <text x="266" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">FP: 6 False Alarm</text>
            <rect x="14" y="50" width="160" height="28" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.6" />
            <text x="94" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">FN: 4 Missed</text>
            <rect x="186" y="50" width="160" height="28" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.6" />
            <text x="266" y="68" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2A4D34">TN: 72 Loyal ✓</text>
          </svg>
        }
      />
    );
  }
  if (type.startsWith('venn_')) {
    const mode = type.replace('venn_', '');
    return (
      <PillarScanWrapped
        custom={
          <svg viewBox="0 0 360 110" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="110" fill="#FAF6ED" />
            <circle cx="144" cy="56" r="38" fill={mode === 'left' || mode === 'full' ? '#355070' : '#EEF2F7'} fillOpacity="0.3" stroke="#355070" strokeWidth="2" />
            <circle cx="216" cy="56" r="38" fill={mode === 'right' || mode === 'full' ? '#C84B31' : '#FDF2EE'} fillOpacity="0.3" stroke="#C84B31" strokeWidth="2" />
            <ellipse cx="180" cy="56" rx="14" ry="26" fill="#4F775A" fillOpacity="0.5" className="j-breath" />
            <text x="64" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">Left</text>
            <text x="296" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">Right</text>
          </svg>
        }
      />
    );
  }
  return null;
}

function PillarScanWrapped({ spec, custom }) {
  return (
    <div className="svg-stage-wrap" style={{ marginTop: 6 }}>
      {custom || (
        <svg viewBox="0 0 360 205" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
          <PillarScan spec={spec} />
        </svg>
      )}
    </div>
  );
}
