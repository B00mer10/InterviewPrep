import React from 'react';

const TONES = {
  indigo: { fill: '#EEF2F7', stroke: '#355070', text: '#243B55', solid: '#355070' },
  sage: { fill: '#EDF3EE', stroke: '#4F775A', text: '#2A4D34', solid: '#4F775A' },
  vermilion: { fill: '#FDF2EE', stroke: '#C84B31', text: '#A83820', solid: '#C84B31' },
  ink: { fill: '#243447', stroke: '#1F242D', text: '#FAF6ED', solid: '#243447' }
};

function toneOf(k) {
  return TONES[k] || TONES.indigo;
}

function Bg({ w = 360, h = 108 }) {
  return (
    <g>
      <rect width={w} height={h} fill="#FAF6ED" />
      <path d={`M0,${h - 14} Q90,${h - 24} 180,${h - 14} T360,${h - 14} L360,${h} L0,${h} Z`} fill="#EFE8D8" />
      <ellipse cx="342" cy="14" rx="4" ry="1.8" fill="#E89BAE" className="j-petal-1" />
    </g>
  );
}

export function CompactCodeArt({ spec }) {
  if (!spec) return null;
  const k = spec.kind;

  if (k === 'outlier') {
    return (
      <svg viewBox="0 0 360 108" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg />
        <line x1="16" y1="84" x2="214" y2="84" stroke="#1F242D" strokeWidth="1.6" />
        <rect x="24" y="60" width="32" height="24" rx="3" fill="#EEF2F7" stroke="#355070" strokeWidth="1.6" className="j-rise-1" />
        <rect x="66" y="56" width="32" height="28" rx="3" fill="#EEF2F7" stroke="#355070" strokeWidth="1.6" className="j-rise-2" />
        <text x="61" y="100" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">~₹500</text>
        <rect x="122" y="16" width="58" height="68" rx="4" fill="#C84B31" stroke="#1F242D" strokeWidth="1.8" className="j-breath" />
        <text x="151" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">₹50k</text>
        <text x="151" y="100" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">Outlier</text>
        <line x1="182" y1="30" x2="226" y2="26" stroke="#1F242D" strokeWidth="1.6" />
        <rect x="226" y="10" width="120" height="28" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.6" className="j-snap-d1" />
        <text x="286" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">Typo (extra 00)?</text>
        <line x1="182" y1="62" x2="226" y2="64" stroke="#1F242D" strokeWidth="1.6" />
        <rect x="226" y="48" width="120" height="28" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.6" className="j-snap-d2" />
        <text x="286" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2A4D34">Real Bulk B2B?</text>
      </svg>
    );
  }

  if (k === 'pvalue') {
    return (
      <svg viewBox="0 0 360 108" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg />
        <path d="M236,64 Q266,88 324,92 L236,92 Z" fill="#C84B31" opacity="0.35" className="j-breath" />
        <path d="M26,92 C86,92 112,18 176,18 C240,18 264,92 328,92" fill="none" stroke="#355070" strokeWidth="2.8" className="j-brush" />
        <line x1="22" y1="92" x2="338" y2="92" stroke="#1F242D" strokeWidth="1.5" />
        <line x1="236" y1="20" x2="236" y2="96" stroke="#C84B31" strokeWidth="1.8" strokeDasharray="4 3" />
        <rect x="246" y="20" width="98" height="34" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.6" className="j-stamp" />
        <text x="295" y="41" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">p = 0.01 ✓</text>
      </svg>
    );
  }

  if (k === 'split') {
    return (
      <svg viewBox="0 0 360 92" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={92} />
        <rect x="14" y="24" width="246" height="40" rx="6" fill="#EEF2F7" stroke="#355070" strokeWidth="2" className="j-snap-d1" />
        <text x="137" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">80% Training Practice (Fit Here)</text>
        <rect x="268" y="24" width="78" height="40" rx="6" fill="#FDF2EE" stroke="#C84B31" strokeWidth="2" className="j-snap-d2" />
        <text x="307" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">20% Test</text>
      </svg>
    );
  }

  if (k === 'kmeans') {
    return (
      <svg viewBox="0 0 360 100" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={100} />
        <ellipse cx="66" cy="50" rx="48" ry="29" fill="#EEF2F7" stroke="#355070" strokeWidth="1.8" strokeDasharray="4 3" className="j-breath" />
        <ellipse cx="180" cy="50" rx="48" ry="29" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.8" strokeDasharray="4 3" className="j-breath" />
        <ellipse cx="294" cy="50" rx="48" ry="29" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.8" strokeDasharray="4 3" className="j-breath" />
        <text x="66" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">Low Spend</text>
        <text x="180" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2A4D34">Mid Spend</text>
        <text x="294" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">VIP (K=3)</text>
      </svg>
    );
  }

  if (k === 'confusion') {
    return (
      <svg viewBox="0 0 360 96" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={96} />
        <rect x="14" y="12" width="160" height="32" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.6" className="j-snap-d1" />
        <text x="94" y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2A4D34">TP: 18 Caught ✓</text>
        <rect x="186" y="12" width="160" height="32" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.6" className="j-snap-d2" />
        <text x="266" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">FP: 6 False Alarm</text>
        <rect x="14" y="52" width="160" height="32" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.6" className="j-snap-d3" />
        <text x="94" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">FN: 4 Missed</text>
        <rect x="186" y="52" width="160" height="32" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.6" className="j-snap-d4" />
        <text x="266" y="72" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2A4D34">TN: 72 Loyal ✓</text>
      </svg>
    );
  }

  if (k === 'joinVenn') {
    const mode = spec.mode || 'inner';
    return (
      <svg viewBox="0 0 360 108" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg />
        <text x="58" y="52" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.left || 'Left'}</text>
        <text x="302" y="52" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.right || 'Right'}</text>
        {mode === 'cross' ? (
          <>
            <rect x="116" y="16" width="128" height="58" rx="6" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.8" className="j-breath" />
            <text x="180" y="49" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2A4D34">3 × 4 = 12 Combos</text>
          </>
        ) : (
          <>
            <circle cx="148" cy="48" r="34" fill={mode === 'left' || mode === 'full' ? '#355070' : '#EEF2F7'} fillOpacity="0.3" stroke="#355070" strokeWidth="2" />
            <circle cx="212" cy="48" r="34" fill={mode === 'right' || mode === 'full' ? '#C84B31' : '#FDF2EE'} fillOpacity="0.3" stroke="#C84B31" strokeWidth="2" />
            <ellipse cx="180" cy="48" rx="14" ry="24" fill="#4F775A" fillOpacity="0.52" className="j-breath" />
          </>
        )}
        <rect x="92" y="78" width="176" height="22" rx="4" fill="#FFFDF8" stroke="#1F242D" strokeWidth="1.4" className="j-stamp" />
        <text x="180" y="93" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.badge || 'Matched Rows'}</text>
      </svg>
    );
  }

  if (k === 'pipe') {
    const items = spec.steps || [];
    const xs = [10, 128, 246];
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        <line x1="48" y1="50" x2="312" y2="50" stroke="#355070" strokeWidth="2.5" className="j-flow" />
        <circle cx="48" cy="50" r="5" fill="#C84B31" stroke="#1F242D" strokeWidth="1.3" className="j-orb-a" />
        <circle cx="48" cy="50" r="5" fill="#D4A338" stroke="#1F242D" strokeWidth="1.3" className="j-orb-b" />
        {items.slice(0, 3).map((it, i) => {
          const t = toneOf(it.tone || (i === 1 ? 'sage' : i === 2 ? 'vermilion' : 'indigo'));
          const x = xs[i];
          return (
            <g key={i} className={`j-snap-d${i + 1}`}>
              <rect x={x} y="16" width="104" height="68" rx="7" fill={t.fill} stroke={t.stroke} strokeWidth="1.8" className={i === 1 ? 'j-breath' : ''} />
              <text x={x + 52} y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill={t.text}>{it.top}</text>
              <text x={x + 52} y="60" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1F242D">{it.sub}</text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (k === 'lookup') {
    const isLeft = spec.dir === 'left';
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        {/* Washi Grid Cells */}
        <rect x="18" y="16" width="96" height="32" rx="4" fill="#EEF2F7" stroke="#355070" strokeWidth="1.6" />
        <text x="66" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.leftCol}</text>
        <rect x="132" y="16" width="96" height="32" rx="4" fill="#FFFDF8" stroke="#D2C7B2" strokeWidth="1.5" />
        <text x="180" y="36" textAnchor="middle" fontSize="12" fontWeight="600" fill="#57534E">{spec.midCol || 'Lookup Grid'}</text>
        <rect x="246" y="16" width="96" height="32" rx="4" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.6" />
        <text x="294" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2A4D34">{spec.rightCol}</text>

        <line
          x1={isLeft ? 294 : 66}
          y1="66"
          x2={isLeft ? 66 : 294}
          y2="66"
          stroke="#C84B31"
          strokeWidth="2.5"
          className="j-flow"
        />
        <rect x="58" y="68" width="244" height="24" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.6" className="j-stamp" />
        <text x="180" y="84" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.badge}</text>
      </svg>
    );
  }

  if (k === 'slice') {
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        <rect x="16" y="18" width="154" height="38" rx="6" fill="#FFFDF8" stroke="#355070" strokeWidth="1.8" className="j-snap-d1" />
        <text x="93" y="41" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1F242D">{spec.raw}</text>
        <line x1="176" y1="37" x2="210" y2="37" stroke="#C84B31" strokeWidth="2.4" className="j-flow" />
        <rect x="216" y="16" width="128" height="42" rx="6" fill="#FDF2EE" stroke="#C84B31" strokeWidth="2" className="j-stamp" />
        <text x="280" y="41" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#C84B31">{spec.out}</text>
        <text x="180" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4F775A">{spec.note}</text>
      </svg>
    );
  }

  if (k === 'spill') {
    const rows = spec.rows || [];
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        <rect x="16" y="16" width="136" height="32" rx="5" fill="#243447" stroke="#D4A338" strokeWidth="2" />
        <text x="84" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill="#D4A338">{spec.formula}</text>
        <rect x="168" y="12" width="176" height="80" rx="6" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.8" strokeDasharray="5 3" className="j-breath" />
        {rows.slice(0, 3).map((r, i) => (
          <g key={i} className={`j-snap-d${i + 1}`}>
            <rect x="178" y={18 + i * 24} width="156" height="20" rx="4" fill="#FFFDF8" stroke="#4F775A" strokeWidth="1.2" />
            <text x="256" y={32 + i * 24} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1F242D">{r}</text>
          </g>
        ))}
        <text x="84" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">Auto Spills Down ↓</text>
      </svg>
    );
  }

  if (k === 'tableRank') {
    const rows = spec.rows || [];
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        {rows.slice(0, 3).map((r, i) => {
          const y = 12 + i * 30;
          const keep = r.keep;
          return (
            <g key={i} className={`j-snap-d${i + 1}`}>
              <rect
                x="18"
                y={y}
                width="324"
                height="24"
                rx="5"
                fill={keep ? '#EDF3EE' : '#FDF2EE'}
                stroke={keep ? '#4F775A' : '#C84B31'}
                strokeWidth={keep ? '1.8' : '1.3'}
              />
              <text x="32" y={y + 16} textAnchor="start" fontSize="12" fontWeight="700" fill="#1F242D">{r.l}</text>
              <text x="330" y={y + 16} textAnchor="end" fontSize="12" fontWeight="800" fill={keep ? '#2A4D34' : '#C84B31'}>{r.r}</text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (k === 'compare') {
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        <g className="j-snap-d1">
          <rect x="12" y="14" width="150" height="58" rx="6" fill="#EEF2F7" stroke="#355070" strokeWidth="1.8" />
          <text x="87" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">{spec.lTitle}</text>
          <text x="87" y="56" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1F242D">{spec.lSub}</text>
        </g>
        <circle cx="180" cy="43" r="12" fill="#FAF6ED" stroke="#C84B31" strokeWidth="1.6" />
        <text x="180" y="47" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#C84B31">VS</text>
        <g className="j-snap-d2">
          <rect x="198" y="14" width="150" height="58" rx="6" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.8" />
          <text x="273" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2A4D34">{spec.rTitle}</text>
          <text x="273" y="56" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1F242D">{spec.rSub}</text>
        </g>
        <text x="180" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.stamp}</text>
      </svg>
    );
  }

  if (k === 'gate') {
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        <rect x="14" y="14" width="114" height="30" rx="5" fill="#EEF2F7" stroke="#355070" strokeWidth="1.6" className="j-snap-d1" />
        <text x="71" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">{spec.a}</text>
        <rect x="14" y="56" width="114" height="30" rx="5" fill="#EEF2F7" stroke="#355070" strokeWidth="1.6" className="j-snap-d2" />
        <text x="71" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">{spec.b}</text>

        <line x1="128" y1="29" x2="162" y2="50" stroke="#355070" strokeWidth="2" className="j-flow" />
        <line x1="128" y1="71" x2="162" y2="50" stroke="#355070" strokeWidth="2" className="j-flow" />

        <rect x="160" y="30" width="66" height="40" rx="6" fill="#243447" stroke="#D4A338" strokeWidth="2" className="j-breath" />
        <text x="193" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#D4A338">{spec.op}</text>

        <line x1="226" y1="50" x2="250" y2="50" stroke="#4F775A" strokeWidth="2.4" className="j-flow" />
        <rect x="250" y="28" width="96" height="44" rx="6" fill="#FDF2EE" stroke="#C84B31" strokeWidth="2" className="j-stamp" />
        <text x="298" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.out}</text>
      </svg>
    );
  }

  if (k === 'mathVisual') {
    const v = spec.variant || 'line';
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        {v === 'line' && (
          <>
            <line x1="24" y1="84" x2="220" y2="84" stroke="#1F242D" strokeWidth="1.6" />
            <line x1="24" y1="16" x2="24" y2="84" stroke="#1F242D" strokeWidth="1.6" />
            {[[42, 70], [74, 58], [108, 48], [142, 36], [182, 24]].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#355070" />
            ))}
            <line x1="30" y1="74" x2="206" y2="20" stroke="#C84B31" strokeWidth="2.8" className="j-brush" />
          </>
        )}
        {v === 'sigmoid' && (
          <>
            <line x1="24" y1="84" x2="220" y2="84" stroke="#1F242D" strokeWidth="1.5" />
            <path d="M28,78 C84,78 96,22 204,20" fill="none" stroke="#355070" strokeWidth="3" className="j-brush" />
            <circle cx="176" cy="24" r="6" fill="#C84B31" stroke="#1F242D" strokeWidth="1.8" className="j-breath" />
          </>
        )}
        {v === 'hist' && (
          <>
            <line x1="24" y1="84" x2="220" y2="84" stroke="#1F242D" strokeWidth="1.6" />
            {[28, 48, 72, 60, 34, 18].map((ht, i) => (
              <rect key={i} x={34 + i * 28} y={84 - ht} width="22" height={ht} rx="3" fill={i === 2 ? '#C84B31' : '#EEF2F7'} stroke="#355070" strokeWidth="1.5" className={`j-rise-${(i % 4) + 1}`} />
            ))}
          </>
        )}
        {v === 'cv' && (
          <>
            {[0, 1, 2, 3, 4].map((f) => (
              <rect key={f} x={18 + f * 40} y="32" width="34" height="36" rx="4" fill={f === 2 ? '#C84B31' : '#EEF2F7'} stroke="#355070" strokeWidth="1.6" className={f === 2 ? 'j-breath' : ''} />
            ))}
            <text x="115" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">5 Rotations (20% Val)</text>
          </>
        )}
        {v === 'trees' && (
          <>
            {[46, 108, 170].map((tx, i) => (
              <g key={i} className={`j-snap-d${i + 1}`}>
                <polygon points={`${tx},22 ${tx - 20},58 ${tx + 20},58`} fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.8" />
                <line x1={tx} y1="58" x2={tx} y2="76" stroke="#1F242D" strokeWidth="2" />
              </g>
            ))}
            <text x="108" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4F775A">100 Trees Voting</text>
          </>
        )}
        {v === 'heatmap' && (
          <>
            {[0, 1, 2].map((r) => [0, 1, 2].map((c) => {
              const diag = r === c;
              return (
                <rect key={`${r}-${c}`} x={42 + c * 48} y={14 + r * 26} width="42" height="22" rx="3" fill={diag ? '#C84B31' : (r + c) % 2 ? '#355070' : '#EDF3EE'} stroke="#1F242D" strokeWidth="1.2" />
              );
            }))}
          </>
        )}
        {v === 'btree' && (
          <>
            <rect x="82" y="12" width="60" height="22" rx="4" fill="#243447" stroke="#D4A338" strokeWidth="1.6" />
            <text x="112" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#D4A338">Root</text>
            <line x1="112" y1="34" x2="62" y2="58" stroke="#355070" strokeWidth="1.8" />
            <line x1="112" y1="34" x2="162" y2="58" stroke="#C84B31" strokeWidth="2.4" className="j-flow" />
            <rect x="30" y="58" width="64" height="24" rx="4" fill="#EEF2F7" stroke="#355070" strokeWidth="1.5" />
            <rect x="130" y="58" width="64" height="24" rx="4" fill="#FDF2EE" stroke="#C84B31" strokeWidth="2" className="j-stamp" />
            <text x="162" y="74" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#C84B31">Seek ✓</text>
          </>
        )}
        {v === 'tree' && (
          <>
            <rect x="78" y="10" width="76" height="20" rx="4" fill="#243447" />
            <text x="116" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FAF6ED">CEO / L1</text>
            <line x1="116" y1="30" x2="116" y2="42" stroke="#355070" strokeWidth="2" className="j-flow" />
            <rect x="52" y="42" width="128" height="20" rx="4" fill="#EEF2F7" stroke="#355070" strokeWidth="1.5" />
            <text x="116" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#355070">VP → Managers</text>
            <line x1="116" y1="62" x2="116" y2="74" stroke="#4F775A" strokeWidth="2" className="j-flow" />
            <rect x="36" y="74" width="160" height="20" rx="4" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.5" />
            <text x="116" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#2A4D34">Recursive Analysts</text>
          </>
        )}
        {v === 'loop' && (
          <>
            <circle cx="112" cy="50" r="32" fill="none" stroke="#355070" strokeWidth="3" className="j-flow" />
            <circle cx="112" cy="18" r="6" fill="#C84B31" className="j-breath" />
            <text x="112" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">Iterate</text>
          </>
        )}
        <rect x="232" y="26" width="114" height="50" rx="6" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.8" className="j-stamp" />
        <text x="289" y="47" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.topTag}</text>
        <text x="289" y="65" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1F242D">{spec.subTag}</text>
      </svg>
    );
  }

  if (k === 'gauge') {
    const pct = spec.pct || 85;
    const fillW = Math.round(pct * 2.2);
    return (
      <svg viewBox="0 0 360 100" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={100} />
        <rect x="20" y="20" width="224" height="26" rx="13" fill="#E6E1D6" stroke="#355070" strokeWidth="1.5" />
        <rect x="22" y="22" width={fillW} height="22" rx="11" fill="#4F775A" className="j-rise-1" />
        <text x="132" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">{spec.bottom}</text>
        <rect x="256" y="16" width="90" height="34" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.8" className="j-stamp" />
        <text x="301" y="37" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C84B31">{spec.badge}</text>
      </svg>
    );
  }

  if (k === 'rollback') {
    return (
      <svg viewBox="0 0 360 104" className="washi-svg" xmlns="http://www.w3.org/2000/svg">
        <Bg h={104} />
        <rect x="14" y="20" width="94" height="36" rx="6" fill="#EEF2F7" stroke="#355070" strokeWidth="1.8" />
        <text x="61" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#355070">BEGIN Test</text>
        <line x1="108" y1="38" x2="138" y2="38" stroke="#355070" strokeWidth="2.2" className="j-flow" />
        <rect x="138" y="20" width="96" height="36" rx="6" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.8" />
        <text x="186" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C84B31">Bad Rows?</text>
        <line x1="234" y1="38" x2="256" y2="38" stroke="#4F775A" strokeWidth="2.2" className="j-flow" />
        <rect x="256" y="16" width="90" height="44" rx="6" fill="#EDF3EE" stroke="#4F775A" strokeWidth="2" className="j-stamp" />
        <text x="301" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2A4D34">ROLLBACK!</text>
        <text x="180" y="86" textAnchor="middle" fontSize="12" fontWeight="700" fill="#355070">Safe Undo Unless COMMIT Verified</text>
      </svg>
    );
  }

  return null;
}
