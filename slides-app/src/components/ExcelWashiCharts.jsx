import React, { useState } from 'react';

function renderWashiSvg(type) {
  switch (type) {
    case 'bar_vs_line':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Bars vs Line Decision Diagram">
          <rect x="6" y="8" width="124" height="104" rx="8" fill="#fffdf8" stroke="#d9ceb8" />
          <text x="68" y="22" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#355070">Categories → Bars ✓</text>
          <line x1="20" y1="95" x2="116" y2="95" stroke="#8a7e6d" strokeWidth="1.5" />
          <rect x="28" y="42" width="18" height="53" rx="3" fill="#355070" />
          <rect x="56" y="58" width="18" height="37" rx="3" fill="#4f775a" />
          <rect x="84" y="34" width="18" height="61" rx="3" fill="#c84b31" />
          <text x="37" y="106" textAnchor="middle" fontSize="8" fill="#55514a">HR</text>
          <text x="65" y="106" textAnchor="middle" fontSize="8" fill="#55514a">IT</text>
          <text x="93" y="106" textAnchor="middle" fontSize="8" fill="#55514a">Sales</text>

          <rect x="148" y="8" width="126" height="104" rx="8" fill="#fffdf8" stroke="#d9ceb8" />
          <text x="211" y="22" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#4f775a">Time Order → Line ✓</text>
          <line x1="162" y1="95" x2="260" y2="95" stroke="#8a7e6d" strokeWidth="1.5" />
          <polyline fill="none" stroke="#c84b31" strokeWidth="2.5" points="168,82 192,66 216,71 240,44 256,34" />
          {[
            [168, 82],
            [192, 66],
            [216, 71],
            [240, 44],
            [256, 34]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5" fill="#fffdf8" stroke="#c84b31" strokeWidth="2" />
          ))}
          <text x="211" y="106" textAnchor="middle" fontSize="8" fill="#55514a">Jan → Feb → Mar → Apr</text>
        </svg>
      );

    case 'pie_limit':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Pie 5-slice limit vs Sorted Bar">
          <rect x="6" y="8" width="124" height="104" rx="8" fill="#fffdf8" stroke="#d9ceb8" />
          <text x="68" y="22" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#4f775a">3 Slices (Clean) ✓</text>
          <circle cx="68" cy="66" r="31" fill="#355070" />
          <path d="M68,66 L68,35 A31,31 0 0,1 97,76 Z" fill="#c84b31" />
          <path d="M68,66 L97,76 A31,31 0 0,1 52,93 Z" fill="#d4a338" />
          <circle cx="68" cy="66" r="11" fill="#fffdf8" />

          <rect x="148" y="8" width="126" height="104" rx="8" fill="#fffdf8" stroke="#d9ceb8" />
          <text x="211" y="22" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#c84b31">6+ Groups → Bar ✓</text>
          {[
            { y: 32, w: 88, c: '#355070' },
            { y: 44, w: 72, c: '#355070' },
            { y: 56, w: 58, c: '#4f775a' },
            { y: 68, w: 43, c: '#4f775a' },
            { y: 80, w: 28, c: '#d4a338' },
            { y: 92, w: 16, c: '#d4a338' }
          ].map((b, i) => (
            <rect key={i} x="164" y={b.y} width={b.w} height="8" rx="2" fill={b.c} />
          ))}
        </svg>
      );

    case 'clustered_col':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Clustered Column Chart">
          <line x1="28" y1="98" x2="255" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="28" y1="18" x2="28" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          {[38, 58, 78].map((y) => (
            <line key={y} x1="28" y1={y} x2="255" y2={y} stroke="#ebe2cf" strokeDasharray="3 3" />
          ))}
          {[
            { x: 42, h1: 58, h2: 46, lbl: 'Q1' },
            { x: 96, h1: 70, h2: 62, lbl: 'Q2' },
            { x: 150, h1: 50, h2: 68, lbl: 'Q3' },
            { x: 204, h1: 76, h2: 72, lbl: 'Q4' }
          ].map((g) => (
            <g key={g.lbl}>
              <rect x={g.x} y={98 - g.h1} width="16" height={g.h1} rx="2" fill="#355070" />
              <rect x={g.x + 19} y={98 - g.h2} width="16" height={g.h2} rx="2" fill="#c84b31" />
              <text x={g.x + 17} y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill="#55514a">
                {g.lbl}
              </text>
            </g>
          ))}
          <rect x="172" y="10" width="8" height="8" rx="2" fill="#355070" />
          <text x="183" y="17" fontSize="8.5" fontWeight="700" fill="#355070">Actual</text>
          <rect x="218" y="10" width="8" height="8" rx="2" fill="#c84b31" />
          <text x="229" y="17" fontSize="8.5" fontWeight="700" fill="#c84b31">Target</text>
        </svg>
      );

    case 'stacked_col':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Stacked Column Chart">
          <line x1="28" y1="98" x2="255" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="28" y1="18" x2="28" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          {[
            { x: 46, a: 28, b: 22, c: 16, lbl: 'West' },
            { x: 102, a: 34, b: 26, c: 18, lbl: 'North' },
            { x: 158, a: 24, b: 18, c: 20, lbl: 'South' },
            { x: 214, a: 36, b: 24, c: 16, lbl: 'East' }
          ].map((col) => (
            <g key={col.lbl}>
              <rect x={col.x} y={98 - col.a} width="26" height={col.a} fill="#355070" />
              <rect x={col.x} y={98 - col.a - col.b} width="26" height={col.b} fill="#4f775a" />
              <rect x={col.x} y={98 - col.a - col.b - col.c} width="26" height={col.c} rx="2" fill="#d4a338" />
              <text x={col.x + 13} y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill="#55514a">
                {col.lbl}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'horizontal_bar':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Horizontal Bar Chart">
          <line x1="86" y1="16" x2="86" y2="104" stroke="#8a7e6d" strokeWidth="1.5" />
          {[
            { y: 20, w: 162, lbl: 'Golf Course Rd', c: '#c84b31', val: '₹2.8Cr' },
            { y: 41, w: 134, lbl: 'DLF Phase V', c: '#355070', val: '₹2.3Cr' },
            { y: 62, w: 102, lbl: 'Sohna Road', c: '#4f775a', val: '₹1.7Cr' },
            { y: 83, w: 72, lbl: 'New Gurgaon', c: '#8a7e6d', val: '₹1.2Cr' }
          ].map((r) => (
            <g key={r.lbl}>
              <text x="80" y={r.y + 11} textAnchor="end" fontSize="8.5" fontWeight="700" fill="#355070">
                {r.lbl}
              </text>
              <rect x="86" y={r.y} width={r.w} height="15" rx="3" fill={r.c} />
              <text x={90 + r.w} y={r.y + 11} fontSize="8" fontWeight="800" fill="#55514a">
                {r.val}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'line_chart':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Multi-Line Trend Chart">
          <line x1="28" y1="98" x2="258" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="28" y1="18" x2="28" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          {[36, 56, 76].map((y) => (
            <line key={y} x1="28" y1={y} x2="258" y2={y} stroke="#ebe2cf" strokeDasharray="3 3" />
          ))}
          <polyline fill="none" stroke="#355070" strokeWidth="2.5" points="38,78 82,64 126,68 170,42 214,34 250,24" />
          <polyline fill="none" stroke="#c84b31" strokeWidth="2.5" strokeDasharray="5 3" points="38,88 82,80 126,74 170,66 214,58 250,50" />
          {[38, 82, 126, 170, 214, 250].map((x, idx) => (
            <circle key={x} cx={x} cy={[78, 64, 68, 42, 34, 24][idx]} r="3.5" fill="#fffdf8" stroke="#355070" strokeWidth="2" />
          ))}
          <text x="195" y="16" fontSize="8.5" fontWeight="800" fill="#355070">— 2026</text>
          <text x="232" y="16" fontSize="8.5" fontWeight="800" fill="#c84b31">-- 2025</text>
        </svg>
      );

    case 'area_chart':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Stacked Area Chart">
          <line x1="28" y1="98" x2="258" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <polygon fill="rgba(53,80,112,0.28)" stroke="#355070" strokeWidth="2" points="28,98 28,60 80,48 135,52 195,30 255,22 255,98" />
          <polygon fill="rgba(79,119,90,0.45)" stroke="#4f775a" strokeWidth="2" points="28,98 28,80 80,72 135,76 195,62 255,56 255,98" />
          <text x="210" y="42" fontSize="8.5" fontWeight="800" fill="#355070">Enterprise</text>
          <text x="216" y="84" fontSize="8.5" fontWeight="800" fill="#2d4d37">Retail</text>
        </svg>
      );

    case 'pie_doughnut':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Pie and Doughnut Chart">
          <circle cx="84" cy="60" r="38" fill="#355070" />
          <path d="M84,60 L84,22 A38,38 0 0,1 120,72 Z" fill="#c84b31" />
          <path d="M84,60 L120,72 A38,38 0 0,1 66,93 Z" fill="#4f775a" />
          <circle cx="84" cy="60" r="20" fill="#fffdf8" />
          <text x="84" y="58" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1f242d">₹4.2M</text>
          <text x="84" y="69" textAnchor="middle" fontSize="7.5" fill="#55514a">Total</text>

          <rect x="148" y="34" width="9" height="9" rx="2" fill="#c84b31" />
          <text x="162" y="42" fontSize="9" fontWeight="700" fill="#1f242d">Search · 46%</text>
          <rect x="148" y="54" width="9" height="9" rx="2" fill="#4f775a" />
          <text x="162" y="62" fontSize="9" fontWeight="700" fill="#1f242d">Direct · 31%</text>
          <rect x="148" y="74" width="9" height="9" rx="2" fill="#355070" />
          <text x="162" y="82" fontSize="9" fontWeight="700" fill="#1f242d">Social · 23%</text>
        </svg>
      );

    case 'scatter_xy':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Scatter XY Plot with Trendline">
          <line x1="28" y1="98" x2="255" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="28" y1="16" x2="28" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="38" y1="90" x2="245" y2="26" stroke="#c84b31" strokeWidth="2" strokeDasharray="4 3" />
          {[
            [48, 84], [62, 88], [76, 75], [95, 72], [112, 61], [128, 66],
            [145, 53], [168, 49], [182, 40], [202, 42], [220, 31], [238, 25]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4" fill="rgba(53,80,112,0.82)" />
          ))}
          <text x="194" y="88" fontSize="8.5" fontWeight="800" fill="#c84b31">R² = 0.89 (Linear)</text>
        </svg>
      );

    case 'bubble_chart':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="3-Variable Bubble Chart">
          <line x1="28" y1="98" x2="255" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="28" y1="16" x2="28" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <circle cx="72" cy="76" r="10" fill="rgba(53,80,112,0.45)" stroke="#355070" strokeWidth="1.5" />
          <circle cx="122" cy="58" r="16" fill="rgba(79,119,90,0.45)" stroke="#4f775a" strokeWidth="1.5" />
          <circle cx="182" cy="40" r="22" fill="rgba(200,75,49,0.42)" stroke="#c84b31" strokeWidth="1.5" />
          <circle cx="228" cy="74" r="13" fill="rgba(212,163,56,0.5)" stroke="#b45309" strokeWidth="1.5" />
          <text x="182" y="43" textAnchor="middle" fontSize="8" fontWeight="800" fill="#7c2110">Size=Rev</text>
        </svg>
      );

    case 'combo':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Combo Chart Dual Axis">
          <line x1="28" y1="98" x2="245" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="28" y1="18" x2="28" y2="98" stroke="#355070" strokeWidth="1.5" />
          <line x1="245" y1="18" x2="245" y2="98" stroke="#c84b31" strokeWidth="1.5" />
          {[
            { x: 48, h: 40 },
            { x: 94, h: 56 },
            { x: 140, h: 48 },
            { x: 186, h: 68 }
          ].map((b, i) => (
            <rect key={i} x={b.x} y={98 - b.h} width="26" height={b.h} rx="3" fill="rgba(53,80,112,0.75)" />
          ))}
          <polyline fill="none" stroke="#c84b31" strokeWidth="2.5" points="61,66 107,50 153,58 199,28" />
          {[
            [61, 66], [107, 50], [153, 58], [199, 28]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.8" fill="#fffdf8" stroke="#c84b31" strokeWidth="2" />
          ))}
          <text x="14" y="24" fontSize="8" fontWeight="800" fill="#355070">₹</text>
          <text x="252" y="24" fontSize="8" fontWeight="800" fill="#c84b31">%</text>
        </svg>
      );

    case 'histogram':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Histogram Frequency Bins">
          <line x1="26" y1="98" x2="255" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="26" y1="16" x2="26" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          {[14, 34, 62, 74, 52, 26, 12].map((h, i) => (
            <rect
              key={i}
              x={34 + i * 30}
              y={98 - h}
              width="30"
              height={h}
              fill="#4f775a"
              stroke="#fffdf8"
              strokeWidth="1.5"
            />
          ))}
          <text x="140" y="110" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#55514a">
            Continuous Numeric Bins (Touching Bars)
          </text>
        </svg>
      );

    case 'box_whisker':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Box and Whisker Plot">
          <line x1="28" y1="98" x2="255" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          {[
            { x: 75, min: 88, q1: 72, med: 56, q3: 42, max: 24, out: 14, lbl: 'HR' },
            { x: 145, min: 82, q1: 64, med: 46, q3: 32, max: 18, out: null, lbl: 'IT' },
            { x: 215, min: 90, q1: 76, med: 62, q3: 50, max: 30, out: 16, lbl: 'Sales' }
          ].map((b) => (
            <g key={b.lbl}>
              <line x1={b.x} y1={b.max} x2={b.x} y2={b.min} stroke="#355070" strokeWidth="1.8" />
              <line x1={b.x - 9} y1={b.max} x2={b.x + 9} y2={b.max} stroke="#355070" strokeWidth="1.8" />
              <line x1={b.x - 9} y1={b.min} x2={b.x + 9} y2={b.min} stroke="#355070" strokeWidth="1.8" />
              <rect x={b.x - 16} y={b.q3} width="32" height={b.q1 - b.q3} rx="3" fill="#eaf0f6" stroke="#355070" strokeWidth="2" />
              <line x1={b.x - 16} y1={b.med} x2={b.x + 16} y2={b.med} stroke="#c84b31" strokeWidth="2.5" />
              {b.out && <circle cx={b.x} cy={b.out} r="3.5" fill="#c84b31" />}
              <text x={b.x} y="110" textAnchor="middle" fontSize="9" fontWeight="700" fill="#55514a">
                {b.lbl}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'waterfall':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Waterfall Bridge Chart">
          <line x1="22" y1="98" x2="262" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <rect x="30" y="54" width="28" height="44" rx="2" fill="#355070" />
          <rect x="74" y="34" width="28" height="20" rx="2" fill="#4f775a" />
          <rect x="118" y="34" width="28" height="14" rx="2" fill="#c84b31" />
          <rect x="162" y="24" width="28" height="24" rx="2" fill="#4f775a" />
          <rect x="210" y="24" width="32" height="74" rx="2" fill="#355070" />
          <line x1="58" y1="54" x2="74" y2="54" stroke="#998f7d" strokeDasharray="2 2" />
          <line x1="102" y1="34" x2="118" y2="34" stroke="#998f7d" strokeDasharray="2 2" />
          <line x1="146" y1="48" x2="162" y2="48" stroke="#998f7d" strokeDasharray="2 2" />
          <line x1="190" y1="24" x2="210" y2="24" stroke="#998f7d" strokeDasharray="2 2" />
          <text x="44" y="110" textAnchor="middle" fontSize="8" fontWeight="700" fill="#55514a">Open</text>
          <text x="88" y="110" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4f775a">+Sales</text>
          <text x="132" y="110" textAnchor="middle" fontSize="8" fontWeight="700" fill="#c84b31">-Cost</text>
          <text x="176" y="110" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4f775a">+Upsell</text>
          <text x="226" y="110" textAnchor="middle" fontSize="8" fontWeight="800" fill="#355070">Net</text>
        </svg>
      );

    case 'pareto':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Pareto 80/20 Chart">
          <line x1="26" y1="98" x2="252" y2="98" stroke="#8a7e6d" strokeWidth="1.5" />
          <line x1="26" y1="34" x2="252" y2="34" stroke="#d4a338" strokeDasharray="4 3" />
          <text x="250" y="30" textAnchor="end" fontSize="8" fontWeight="800" fill="#b45309">80% Line</text>
          {[68, 42, 22, 12, 8].map((h, i) => (
            <rect key={i} x={38 + i * 42} y={98 - h} width="26" height={h} rx="2" fill="#355070" />
          ))}
          <polyline fill="none" stroke="#c84b31" strokeWidth="2.5" points="51,58 93,34 135,24 177,19 219,17" />
          {[
            [51, 58], [93, 34], [135, 24], [177, 19], [219, 17]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.2" fill="#fffdf8" stroke="#c84b31" strokeWidth="2" />
          ))}
        </svg>
      );

    case 'funnel':
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Funnel Conversion Chart">
          {[
            { y: 12, w: 204, lbl: 'Leads (1000)', c: '#355070' },
            { y: 34, w: 146, lbl: 'Qualified (520)', c: '#476a8c' },
            { y: 56, w: 96, lbl: 'Demo (240)', c: '#4f775a' },
            { y: 78, w: 54, lbl: 'Won (95)', c: '#c84b31' }
          ].map((s) => (
            <g key={s.lbl}>
              <rect x={140 - s.w / 2} y={s.y} width={s.w} height="17" rx="4" fill={s.c} />
              <text x="140" y={s.y + 11.5} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">
                {s.lbl}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'hierarchy_micro':
    default:
      return (
        <svg viewBox="0 0 280 120" className="washi-chart-svg" role="img" aria-label="Treemap Radar and Sparkline">
          <rect x="8" y="12" width="124" height="94" rx="6" fill="#fffdf8" stroke="#d9ceb8" />
          <text x="70" y="25" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#355070">Treemap Hierarchy</text>
          <rect x="16" y="31" width="60" height="66" rx="3" fill="#355070" />
          <text x="46" y="66" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">Tech 55%</text>
          <rect x="80" y="31" width="44" height="36" rx="3" fill="#4f775a" />
          <text x="102" y="52" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#fff">Ops</text>
          <rect x="80" y="71" width="44" height="26" rx="3" fill="#d4a338" />
          <text x="102" y="87" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#1f242d">HR</text>

          <rect x="146" y="12" width="126" height="94" rx="6" fill="#fffdf8" stroke="#d9ceb8" />
          <text x="209" y="25" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#c84b31">Radar + Sparklines</text>
          <polygon points="209,32 232,48 223,74 195,74 186,48" fill="none" stroke="#d9ceb8" />
          <polygon points="209,38 225,50 219,69 197,66 194,49" fill="rgba(200,75,49,0.28)" stroke="#c84b31" strokeWidth="1.8" />
          <polyline fill="none" stroke="#4f775a" strokeWidth="2" points="160,96 178,88 196,93 214,83 232,87 256,79" />
        </svg>
      );
  }
}

export function ExcelWashiCharts({ charts = [], chapterAccent = '#355070' }) {
  const [selectedFamily, setSelectedFamily] = useState('All');
  const [spotlightChart, setSpotlightChart] = useState(null);

  if (!charts || charts.length === 0) return null;

  const families = ['All', ...Array.from(new Set(charts.map((c) => c.family)))];
  const visibleCharts =
    selectedFamily === 'All' ? charts : charts.filter((c) => c.family === selectedFamily);

  return (
    <section className="washi-charts-section" style={{ '--ch-accent': chapterAccent }}>
      <div className="washi-charts-head">
        <div>
          <h2 className="washi-charts-title">🎨 Visual Washi Chart Slides</h2>
          <p className="washi-charts-sub">
            Click any card to open a full-width Washi visual slide — includes chart diagram, when to use, data shape & pitfalls.
          </p>
        </div>

        {families.length > 2 && (
          <div className="washi-chart-filters">
            {families.map((fam) => (
              <button
                key={fam}
                type="button"
                className={`washi-filter-chip ${selectedFamily === fam ? 'active' : ''}`}
                onClick={() => setSelectedFamily(fam)}
              >
                {fam}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="washi-charts-grid">
        {visibleCharts.map((ch) => (
          <article
            key={ch.id}
            className="washi-chart-card"
            onClick={() => setSpotlightChart(ch)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSpotlightChart(ch);
              }
            }}
          >
            <div className="washi-chart-card-top">
              <span className="washi-chart-family-pill">{ch.family}</span>
              <span className="washi-chart-zoom-hint">🔍 Slide View</span>
            </div>

            <h3 className="washi-chart-name">{ch.name}</h3>

            <div className="washi-chart-canvas">{renderWashiSvg(ch.type)}</div>

            <div className="washi-chart-notes">
              <div className="washi-note-row is-use">
                <strong>Use When:</strong> {ch.when}
              </div>
              <div className="washi-note-row is-data">
                <strong>Data Needed:</strong> {ch.data}
              </div>
              <div className="washi-note-row is-avoid">
                <strong>Avoid:</strong> {ch.avoid}
              </div>
            </div>
          </article>
        ))}
      </div>

      {spotlightChart && (
        <div
          className="modal-backdrop"
          onClick={() => setSpotlightChart(null)}
          role="dialog"
          aria-modal="true"
          aria-label={spotlightChart.name}
        >
          <div className="washi-spotlight-modal" onClick={(e) => e.stopPropagation()}>
            <div className="washi-chart-card-top">
              <span className="washi-chart-family-pill">{spotlightChart.family} · Washi Visual Slide</span>
              <button type="button" className="w-btn" onClick={() => setSpotlightChart(null)}>
                ✕ Close
              </button>
            </div>

            <h2 className="washi-spotlight-title">{spotlightChart.name}</h2>

            <div className="washi-spotlight-canvas">{renderWashiSvg(spotlightChart.type)}</div>

            <div className="washi-chart-notes">
              <div className="washi-note-row is-use">
                <strong>✅ Use When:</strong> {spotlightChart.when}
              </div>
              <div className="washi-note-row is-data">
                <strong>📊 Data Shape Required:</strong> {spotlightChart.data}
              </div>
              <div className="washi-note-row is-avoid">
                <strong>⚠ Avoid Using When:</strong> {spotlightChart.avoid}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
