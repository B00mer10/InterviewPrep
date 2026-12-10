import React, { useRef, useState } from 'react';
import { formatVoiceLabel, isSpeechSupported, speakQuestionSlide, stopSpeaking } from '../utils/naturalVoice.js';

function WashiChartBackdrop() {
  return (
    <g>
      <rect width="360" height="205" fill="#FAF6ED" />
      <circle cx="308" cy="40" r="23" fill="#EFE5D0" />
      <path d="M0,182 Q90,168 180,182 T360,182 L360,205 L0,205 Z" fill="#EFE8D8" />
      <ellipse cx="318" cy="22" rx="4.5" ry="2.1" fill="#E89BAE" className="j-petal-1" />
      <ellipse cx="338" cy="36" rx="3.8" ry="1.8" fill="#F2B5C4" className="j-petal-2" />
    </g>
  );
}

function ChartSparkles({ x1 = 296, y1 = 70, x2 = 326, y2 = 46 }) {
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

function HankoTag({ x = 276, y = 22, w = 68, text = 'USE THIS', color = '#C84B31' }) {
  return (
    <g className="j-stamp">
      <rect x={x} y={y} width={w} height="26" rx="4" fill="#FDF2EE" stroke={color} strokeWidth="2.1" />
      <text x={x + w / 2} y={y + 17} textAnchor="middle" fontSize="10.5" fontWeight="900" fill={color}>
        {text}
      </text>
    </g>
  );
}

function AnimatedWashiChartSvg({ type }) {
  switch (type) {
    case 'bar_vs_line':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Categories vs Time Rule">
          <WashiChartBackdrop />
          <g className="j-snap-d1">
            <rect x="14" y="22" width="158" height="148" rx="9" fill="#FFFDF8" stroke="#355070" strokeWidth="1.8" />
            <text x="93" y="42" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#355070">
              Categories → Bars ✓
            </text>
            <line x1="28" y1="142" x2="156" y2="142" stroke="#1F242D" strokeWidth="1.8" />
            <rect x="38" y="84" width="24" height="58" rx="3" fill="#355070" className="j-rise-1" />
            <rect x="79" y="102" width="24" height="40" rx="3" fill="#4F775A" className="j-rise-2" />
            <rect x="120" y="64" width="24" height="78" rx="3" fill="#C84B31" className="j-rise-3" />
            <text x="50" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="#55514A">HR</text>
            <text x="91" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="#55514A">IT</text>
            <text x="132" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="#55514A">Sales</text>
          </g>

          <g className="j-snap-d2">
            <rect x="188" y="22" width="158" height="148" rx="9" fill="#FFFDF8" stroke="#4F775A" strokeWidth="1.8" />
            <text x="267" y="42" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4F775A">
              Time Series → Line ✓
            </text>
            <line x1="202" y1="142" x2="332" y2="142" stroke="#1F242D" strokeWidth="1.8" />
            <polyline
              fill="none"
              stroke="#C84B31"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="j-brush"
              points="210,126 242,102 272,110 302,74 328,58"
            />
            {[
              [210, 126], [242, 102], [272, 110], [302, 74], [328, 58]
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4.5" fill="#FFFDF8" stroke="#C84B31" strokeWidth="2.2" />
            ))}
            <text x="267" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="#55514A">
              Jan → Feb → Mar → Apr
            </text>
          </g>
          <text x="180" y="191" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#355070">
            Discrete Labels = Bar · Continuous Order = Line
          </text>
        </svg>
      );

    case 'pie_limit':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Pie Limit vs Sorted Bar">
          <WashiChartBackdrop />
          <g className="j-snap-d1">
            <rect x="14" y="22" width="156" height="148" rx="9" fill="#FFFDF8" stroke="#4F775A" strokeWidth="1.8" />
            <text x="92" y="42" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4F775A">
              2–5 Slices Only ✓
            </text>
            <g className="j-breath">
              <circle cx="92" cy="105" r="44" fill="#355070" />
              <path d="M92,105 L92,61 A44,44 0 0,1 134,119 Z" fill="#C84B31" />
              <path d="M92,105 L134,119 A44,44 0 0,1 69,143 Z" fill="#D4A338" />
              <circle cx="92" cy="105" r="18" fill="#FFFDF8" />
              <text x="92" y="109" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1F242D">100%</text>
            </g>
          </g>

          <g className="j-snap-d2">
            <rect x="188" y="22" width="158" height="148" rx="9" fill="#FFFDF8" stroke="#C84B31" strokeWidth="1.8" />
            <text x="267" y="42" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#C84B31">
              6+ Groups → Bar ✓
            </text>
            {[
              { y: 56, w: 112, c: '#355070', cls: 'j-snap-d1' },
              { y: 74, w: 92, c: '#355070', cls: 'j-snap-d2' },
              { y: 92, w: 74, c: '#4F775A', cls: 'j-snap-d2' },
              { y: 110, w: 54, c: '#4F775A', cls: 'j-snap-d3' },
              { y: 128, w: 36, c: '#D4A338', cls: 'j-snap-d3' },
              { y: 146, w: 22, c: '#D4A338', cls: 'j-snap-d4' }
            ].map((b, i) => (
              <rect key={i} x="206" y={b.y} width={b.w} height="12" rx="3" fill={b.c} className={b.cls} />
            ))}
          </g>
          <text x="180" y="191" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#C84B31">
            Never Build an 8+ Slice Pie — Sort Horizontal Bars Instead
          </text>
        </svg>
      );

    case 'clustered_col':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Clustered Column Chart">
          <WashiChartBackdrop />
          <ChartSparkles />
          <line x1="38" y1="158" x2="330" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="38" y1="28" x2="38" y2="158" stroke="#1F242D" strokeWidth="2" />
          {[60, 92, 124].map((y) => (
            <line key={y} x1="38" y1={y} x2="330" y2={y} stroke="#E4DAC6" strokeDasharray="4 4" />
          ))}
          {[
            { x: 54, h1: 78, h2: 64, lbl: 'Q1', c1: 'j-rise-1', c2: 'j-rise-2' },
            { x: 122, h1: 96, h2: 82, lbl: 'Q2', c1: 'j-rise-2', c2: 'j-rise-3' },
            { x: 190, h1: 72, h2: 92, lbl: 'Q3', c1: 'j-rise-3', c2: 'j-rise-4' },
            { x: 258, h1: 112, h2: 100, lbl: 'Q4', c1: 'j-rise-4', c2: 'j-rise-1' }
          ].map((g) => (
            <g key={g.lbl}>
              <rect x={g.x} y={158 - g.h1} width="22" height={g.h1} rx="3" fill="#355070" className={g.c1} />
              <rect x={g.x + 26} y={158 - g.h2} width="22" height={g.h2} rx="3" fill="#C84B31" className={g.c2} />
              <text x={g.x + 24} y="174" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1F242D">
                {g.lbl}
              </text>
            </g>
          ))}
          <rect x="52" y="24" width="10" height="10" rx="2" fill="#355070" />
          <text x="66" y="33" fontSize="10.5" fontWeight="800" fill="#355070">Actual</text>
          <rect x="114" y="24" width="10" height="10" rx="2" fill="#C84B31" />
          <text x="128" y="33" fontSize="10.5" fontWeight="800" fill="#C84B31">Target</text>
          <HankoTag x={264} y={18} w={78} text="COMPARE" color="#355070" />
          <text x="180" y="193" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Start Y-Axis at 0 · Ideal for 3–8 Categories
          </text>
        </svg>
      );

    case 'stacked_col':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Stacked Column Chart">
          <WashiChartBackdrop />
          <ChartSparkles />
          <line x1="38" y1="158" x2="328" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="38" y1="30" x2="38" y2="158" stroke="#1F242D" strokeWidth="2" />
          {[
            { x: 64, a: 40, b: 32, c: 24, lbl: 'West', cls: 'j-rise-1' },
            { x: 132, a: 48, b: 38, c: 28, lbl: 'North', cls: 'j-rise-2' },
            { x: 200, a: 36, b: 28, c: 26, lbl: 'South', cls: 'j-rise-3' },
            { x: 268, a: 52, b: 34, c: 24, lbl: 'East', cls: 'j-rise-4' }
          ].map((col) => (
            <g key={col.lbl} className={col.cls}>
              <rect x={col.x} y={158 - col.a} width="34" height={col.a} fill="#355070" />
              <rect x={col.x} y={158 - col.a - col.b} width="34" height={col.b} fill="#4F775A" />
              <rect x={col.x} y={158 - col.a - col.b - col.c} width="34" height={col.c} rx="3" fill="#D4A338" />
              <text x={col.x + 17} y="174" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1F242D">
                {col.lbl}
              </text>
            </g>
          ))}
          <HankoTag x={256} y={18} w={86} text="TOTAL + MIX" color="#4F775A" />
          <text x="180" y="193" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4F775A">
            Use 100% Stacked When % Composition Matters More Than Raw Sum
          </text>
        </svg>
      );

    case 'horizontal_bar':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Horizontal Bar Chart">
          <WashiChartBackdrop />
          <line x1="114" y1="26" x2="114" y2="162" stroke="#1F242D" strokeWidth="2" />
          {[
            { y: 32, w: 192, lbl: 'Golf Course Rd', c: '#C84B31', val: '₹2.8Cr', cls: 'j-snap-d1' },
            { y: 64, w: 158, lbl: 'DLF Phase V', c: '#355070', val: '₹2.3Cr', cls: 'j-snap-d2' },
            { y: 96, w: 118, lbl: 'Sohna Road', c: '#4F775A', val: '₹1.7Cr', cls: 'j-snap-d3' },
            { y: 128, w: 84, lbl: 'New Gurgaon', c: '#8A7E6D', val: '₹1.2Cr', cls: 'j-snap-d4' }
          ].map((r) => (
            <g key={r.lbl} className={r.cls}>
              <text x="106" y={r.y + 15} textAnchor="end" fontSize="11" fontWeight="800" fill="#355070">
                {r.lbl}
              </text>
              <rect x="114" y={r.y} width={r.w} height="22" rx="4" fill={r.c} />
              <text x={120 + r.w} y={r.y + 15} fontSize="10.5" fontWeight="900" fill="#1F242D">
                {r.val}
              </text>
            </g>
          ))}
          <HankoTag x={262} y={134} w={84} text="TOP-N RANK" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Zero Tilted Text — Sort Highest at Top with =SORTBY()
          </text>
        </svg>
      );

    case 'line_chart':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Line Trend Chart">
          <WashiChartBackdrop />
          <ChartSparkles x1={302} y1={116} x2={332} y2={132} />
          <line x1="36" y1="158" x2="334" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="36" y1="28" x2="36" y2="158" stroke="#1F242D" strokeWidth="2" />
          {[56, 90, 124].map((y) => (
            <line key={y} x1="36" y1={y} x2="334" y2={y} stroke="#E4DAC6" strokeDasharray="4 4" />
          ))}
          <polyline
            fill="none"
            stroke="#355070"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="j-brush"
            points="52,130 108,108 164,114 220,76 276,60 324,42"
          />
          <polyline
            fill="none"
            stroke="#C84B31"
            strokeWidth="2.5"
            className="j-flow"
            points="52,144 108,132 164,124 220,112 276,98 324,86"
          />
          {[
            [52, 130], [108, 108], [164, 114], [220, 76], [276, 60], [324, 42]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4.5" fill="#FFFDF8" stroke="#355070" strokeWidth="2.2" />
          ))}
          <text x="50" y="26" fontSize="11" fontWeight="800" fill="#355070">— 2026 Growth</text>
          <text x="148" y="26" fontSize="11" fontWeight="800" fill="#C84B31">-- 2025 Baseline</text>
          <HankoTag x={268} y={14} w={76} text="TREND" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Time Always Runs Left → Right Along the X-Axis
          </text>
        </svg>
      );

    case 'area_chart':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Stacked Area Chart">
          <WashiChartBackdrop />
          <line x1="36" y1="158" x2="334" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="36" y1="28" x2="36" y2="158" stroke="#1F242D" strokeWidth="2" />
          <polygon
            className="j-rise-2"
            fill="rgba(53,80,112,0.28)"
            stroke="#355070"
            strokeWidth="2.4"
            points="36,158 36,96 108,76 184,84 260,48 332,36 332,158"
          />
          <polygon
            className="j-rise-1"
            fill="rgba(79,119,90,0.52)"
            stroke="#4F775A"
            strokeWidth="2.4"
            points="36,158 36,130 108,118 184,122 260,100 332,90 332,158"
          />
          <text x="274" y="72" fontSize="11" fontWeight="800" fill="#355070">Enterprise</text>
          <text x="282" y="138" fontSize="11" fontWeight="800" fill="#243B2C">Retail</text>
          <HankoTag x={256} y={14} w={88} text="VOLUME" color="#4F775A" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4F775A">
            Shows Both Overall Trend + Cumulative Channel Magnitude
          </text>
        </svg>
      );

    case 'pie_doughnut':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Pie and Doughnut Chart">
          <WashiChartBackdrop />
          <ChartSparkles x1={296} y1={134} x2={326} y2={112} />
          <g className="j-breath">
            <circle cx="112" cy="102" r="60" fill="#355070" stroke="#1F242D" strokeWidth="1.5" />
            <path d="M112,102 L112,42 A60,60 0 0,1 168,122 Z" fill="#C84B31" stroke="#FFFDF8" strokeWidth="2" />
            <path d="M112,102 L168,122 A60,60 0 0,1 82,154 Z" fill="#4F775A" stroke="#FFFDF8" strokeWidth="2" />
            <circle cx="112" cy="102" r="30" fill="#FFFDF8" stroke="#1F242D" strokeWidth="1.5" />
            <text x="112" y="100" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1F242D">₹4.2M</text>
            <text x="112" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#55514A">Total Rev</text>
          </g>
          <g className="j-snap-d1">
            <rect x="200" y="54" width="132" height="24" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.5" />
            <text x="266" y="70" textAnchor="middle" fontSize="11" fontWeight="800" fill="#A83820">Search · 46%</text>
          </g>
          <g className="j-snap-d2">
            <rect x="200" y="88" width="132" height="24" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.5" />
            <text x="266" y="104" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2A4D34">Direct · 31%</text>
          </g>
          <g className="j-snap-d3">
            <rect x="200" y="122" width="132" height="24" rx="5" fill="#EEF2F7" stroke="#355070" strokeWidth="1.5" />
            <text x="266" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill="#243B55">Social · 23%</text>
          </g>
          <HankoTag x={262} y={14} w={84} text="SHARE ≤5" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Put Total KPI in Doughnut Center · Cap at 5 Slices Max
          </text>
        </svg>
      );

    case 'scatter_xy':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Scatter XY Plot">
          <WashiChartBackdrop />
          <line x1="38" y1="158" x2="332" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="38" y1="24" x2="38" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="50" y1="146" x2="318" y2="38" stroke="#C84B31" strokeWidth="2.5" className="j-brush" />
          {[
            [62, 138], [82, 142], [104, 122], [126, 118], [148, 102], [168, 108],
            [192, 86], [216, 80], [238, 66], [262, 70], [286, 52], [310, 42]
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="5"
              fill="rgba(53,80,112,0.85)"
              stroke="#FFFDF8"
              strokeWidth="1.2"
              className={`j-snap-d${(i % 4) + 1}`}
            />
          ))}
          <HankoTag x={246} y={120} w={92} text="R² = 0.89" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Both Axes Must Be Numeric · Add Trendline + =CORREL()
          </text>
        </svg>
      );

    case 'bubble_chart':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="3-Variable Bubble Chart">
          <WashiChartBackdrop />
          <ChartSparkles />
          <line x1="38" y1="158" x2="332" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="38" y1="24" x2="38" y2="158" stroke="#1F242D" strokeWidth="2" />
          <g className="j-snap-d1">
            <circle cx="96" cy="126" r="16" fill="rgba(53,80,112,0.45)" stroke="#355070" strokeWidth="2" />
            <text x="96" y="130" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#243B55">Low</text>
          </g>
          <g className="j-snap-d2">
            <circle cx="164" cy="96" r="24" fill="rgba(79,119,90,0.48)" stroke="#4F775A" strokeWidth="2" />
            <text x="164" y="100" textAnchor="middle" fontSize="10" fontWeight="800" fill="#243B2C">Mid</text>
          </g>
          <g className="j-snap-d3">
            <circle cx="248" cy="68" r="34" fill="rgba(200,75,49,0.42)" stroke="#C84B31" strokeWidth="2.2" />
            <text x="248" y="66" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#7C2110">Top SKU</text>
            <text x="248" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7C2110">Size=Rev</text>
          </g>
          <HankoTag x={256} y={14} w={88} text="3 METRICS" color="#B45309" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            X = Spend · Y = Conversions · Bubble Area = Total Revenue
          </text>
        </svg>
      );

    case 'combo':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Combo Dual Axis Chart">
          <WashiChartBackdrop />
          <line x1="42" y1="158" x2="314" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="42" y1="28" x2="42" y2="158" stroke="#355070" strokeWidth="2.2" />
          <line x1="314" y1="28" x2="314" y2="158" stroke="#C84B31" strokeWidth="2.2" />
          <text x="24" y="34" textAnchor="middle" fontSize="11" fontWeight="900" fill="#355070">₹</text>
          <text x="334" y="34" textAnchor="middle" fontSize="11" fontWeight="900" fill="#C84B31">%</text>
          {[
            { x: 64, h: 64, cls: 'j-rise-1' },
            { x: 126, h: 88, cls: 'j-rise-2' },
            { x: 188, h: 74, cls: 'j-rise-3' },
            { x: 250, h: 108, cls: 'j-rise-4' }
          ].map((b, i) => (
            <rect key={i} x={b.x} y={158 - b.h} width="34" height={b.h} rx="3" fill="rgba(53,80,112,0.78)" className={b.cls} />
          ))}
          <polyline
            fill="none"
            stroke="#C84B31"
            strokeWidth="3"
            className="j-brush"
            points="81,106 143,78 205,94 267,44"
          />
          {[
            [81, 106], [143, 78], [205, 94], [267, 44]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5" fill="#FFFDF8" stroke="#C84B31" strokeWidth="2.4" />
          ))}
          <HankoTag x={136} y={16} w={88} text="DUAL Y-AXIS" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Revenue Bars on Primary Left Axis · Margin % Line on Right Axis
          </text>
        </svg>
      );

    case 'histogram':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Histogram Chart">
          <WashiChartBackdrop />
          <ChartSparkles />
          <line x1="34" y1="158" x2="328" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="34" y1="26" x2="34" y2="158" stroke="#1F242D" strokeWidth="2" />
          {[
            { h: 24, cls: 'j-rise-1' },
            { h: 52, cls: 'j-rise-2' },
            { h: 96, cls: 'j-rise-3' },
            { h: 116, cls: 'j-rise-4' },
            { h: 82, cls: 'j-rise-3' },
            { h: 42, cls: 'j-rise-2' },
            { h: 18, cls: 'j-rise-1' }
          ].map((b, i) => (
            <rect
              key={i}
              x={44 + i * 38}
              y={158 - b.h}
              width="38"
              height={b.h}
              fill="#4F775A"
              stroke="#FFFDF8"
              strokeWidth="1.8"
              className={b.cls}
            />
          ))}
          <HankoTag x={252} y={18} w={92} text="SPREAD/BINS" color="#4F775A" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4F775A">
            No Gaps Between Touching Bins · Reveals Skew & Peaks
          </text>
        </svg>
      );

    case 'box_whisker':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Box and Whisker Plot">
          <WashiChartBackdrop />
          <line x1="34" y1="158" x2="328" y2="158" stroke="#1F242D" strokeWidth="2" />
          {[
            { x: 94, min: 144, q1: 118, med: 94, q3: 72, max: 42, out: 24, lbl: 'HR', cls: 'j-snap-d1' },
            { x: 184, min: 136, q1: 108, med: 80, q3: 56, max: 32, out: null, lbl: 'IT', cls: 'j-snap-d2' },
            { x: 274, min: 146, q1: 124, med: 102, q3: 82, max: 52, out: 28, lbl: 'Sales', cls: 'j-snap-d3' }
          ].map((b) => (
            <g key={b.lbl} className={b.cls}>
              <line x1={b.x} y1={b.max} x2={b.x} y2={b.min} stroke="#355070" strokeWidth="2.2" />
              <line x1={b.x - 14} y1={b.max} x2={b.x + 14} y2={b.max} stroke="#355070" strokeWidth="2.2" />
              <line x1={b.x - 14} y1={b.min} x2={b.x + 14} y2={b.min} stroke="#355070" strokeWidth="2.2" />
              <rect x={b.x - 24} y={b.q3} width="48" height={b.q1 - b.q3} rx="4" fill="#EEF2F7" stroke="#355070" strokeWidth="2.2" />
              <line x1={b.x - 24} y1={b.med} x2={b.x + 24} y2={b.med} stroke="#C84B31" strokeWidth="3.2" />
              {b.out && <circle cx={b.x} cy={b.out} r="4.5" fill="#C84B31" />}
              <text x={b.x} y="174" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1F242D">
                {b.lbl}
              </text>
            </g>
          ))}
          <HankoTag x={18} y={16} w={92} text="OUTLIERS" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Box = Q1 to Q3 (Middle 50%) · Red Line = Median · Dots = Outliers
          </text>
        </svg>
      );

    case 'waterfall':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Waterfall Bridge Chart">
          <WashiChartBackdrop />
          <line x1="26" y1="156" x2="336" y2="156" stroke="#1F242D" strokeWidth="2" />
          <rect x="34" y="88" width="42" height="68" rx="3" fill="#355070" className="j-rise-1" />
          <rect x="96" y="54" width="42" height="34" rx="3" fill="#4F775A" className="j-snap-d2" />
          <rect x="158" y="54" width="42" height="24" rx="3" fill="#C84B31" className="j-snap-d3" />
          <rect x="220" y="36" width="42" height="42" rx="3" fill="#4F775A" className="j-snap-d4" />
          <rect x="282" y="36" width="44" height="120" rx="3" fill="#355070" className="j-rise-4" />
          <line x1="76" y1="88" x2="96" y2="88" stroke="#8A7E6D" strokeWidth="1.6" strokeDasharray="3 3" />
          <line x1="138" y1="54" x2="158" y2="54" stroke="#8A7E6D" strokeWidth="1.6" strokeDasharray="3 3" />
          <line x1="200" y1="78" x2="220" y2="78" stroke="#8A7E6D" strokeWidth="1.6" strokeDasharray="3 3" />
          <line x1="262" y1="36" x2="282" y2="36" stroke="#8A7E6D" strokeWidth="1.6" strokeDasharray="3 3" />
          <text x="55" y="172" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#355070">Open</text>
          <text x="117" y="172" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#4F775A">+Sales</text>
          <text x="179" y="172" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C84B31">-Cost</text>
          <text x="241" y="172" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#4F775A">+Upsell</text>
          <text x="304" y="172" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1F242D">Net</text>
          <HankoTag x={18} y={16} w={88} text="BRIDGE" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#C84B31">
            Right-Click Open & Net Bars → Set as Total
          </text>
        </svg>
      );

    case 'pareto':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Pareto 80/20 Chart">
          <WashiChartBackdrop />
          <line x1="34" y1="158" x2="328" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="34" y1="54" x2="328" y2="54" stroke="#D4A338" strokeWidth="2" strokeDasharray="5 4" />
          <text x="326" y="48" textAnchor="end" fontSize="10.5" fontWeight="900" fill="#B45309">80% Cutoff</text>
          {[
            { h: 106, cls: 'j-rise-1' },
            { h: 68, cls: 'j-rise-2' },
            { h: 36, cls: 'j-rise-3' },
            { h: 20, cls: 'j-rise-4' },
            { h: 12, cls: 'j-rise-1' }
          ].map((b, i) => (
            <rect key={i} x={52 + i * 54} y={158 - b.h} width="34" height={b.h} rx="3" fill="#355070" className={b.cls} />
          ))}
          <polyline
            fill="none"
            stroke="#C84B31"
            strokeWidth="3"
            className="j-brush"
            points="69,92 123,54 177,38 231,31 285,27"
          />
          {[
            [69, 92], [123, 54], [177, 38], [231, 31], [285, 27]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4.5" fill="#FFFDF8" stroke="#C84B31" strokeWidth="2.2" />
          ))}
          <HankoTag x={198} y={96} w={128} text="80/20 ROOT CAUSE" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Focus First on the Vital Few Bars Driving 80% Cumulative %
          </text>
        </svg>
      );

    case 'funnel':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Funnel Conversion Chart">
          <WashiChartBackdrop />
          <ChartSparkles x1={302} y1={110} x2={330} y2={88} />
          {[
            { y: 24, w: 248, lbl: '1. Visits (10,000 · 100%)', c: '#355070', cls: 'j-snap-d1' },
            { y: 60, w: 184, lbl: '2. Leads (4,200 · 42%)', c: '#476A8C', cls: 'j-snap-d2' },
            { y: 96, w: 122, lbl: '3. Demos (1,600 · 16%)', c: '#4F775A', cls: 'j-snap-d3' },
            { y: 132, w: 72, lbl: '4. Won (620)', c: '#C84B31', cls: 'j-snap-d4' }
          ].map((s) => (
            <g key={s.lbl} className={s.cls}>
              <rect x={160 - s.w / 2} y={s.y} width={s.w} height="28" rx="6" fill={s.c} stroke="#1F242D" strokeWidth="1.4" />
              <text x="160" y={s.y + 18} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFFFFF">
                {s.lbl}
              </text>
            </g>
          ))}
          <HankoTag x={262} y={18} w={84} text="DROP-OFF" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Reveals Exact Stage Bottlenecks Across Linear Conversion Flows
          </text>
        </svg>
      );

    case 'hierarchy_micro':
    default:
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Treemap, Radar, Map and Sparklines">
          <WashiChartBackdrop />
          <g className="j-snap-d1">
            <rect x="14" y="22" width="158" height="146" rx="9" fill="#FFFDF8" stroke="#355070" strokeWidth="1.8" />
            <text x="93" y="42" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#355070">Treemap Hierarchy</text>
            <rect x="26" y="52" width="76" height="102" rx="4" fill="#355070" />
            <text x="64" y="106" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFF">Tech 55%</text>
            <rect x="108" y="52" width="52" height="56" rx="4" fill="#4F775A" />
            <text x="134" y="84" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">Ops</text>
            <rect x="108" y="114" width="52" height="40" rx="4" fill="#D4A338" />
            <text x="134" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1F242D">HR</text>
          </g>

          <g className="j-snap-d2">
            <rect x="188" y="22" width="158" height="146" rx="9" fill="#FFFDF8" stroke="#C84B31" strokeWidth="1.8" />
            <text x="267" y="42" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#C84B31">
              Radar + Sparklines
            </text>
            <polygon points="267,52 300,74 288,112 246,112 234,74" fill="none" stroke="#DCD2BF" strokeWidth="1.5" />
            <polygon
              className="j-breath"
              points="267,60 291,77 283,106 250,101 244,75"
              fill="rgba(200,75,49,0.28)"
              stroke="#C84B31"
              strokeWidth="2.2"
            />
            <rect x="204" y="126" width="126" height="30" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.4" />
            <polyline fill="none" stroke="#4F775A" strokeWidth="2.4" points="214,148 236,138 258,144 282,132 304,137 320,129" />
          </g>
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Treemap (Nested) · Radar (5 KPIs) · Map (Geo) · Sparklines (Cell Mini)
          </text>
        </svg>
      );
  }
}

export function ExcelWashiCharts({
  charts = [],
  chapterTitle = 'Visual Chart Slides',
  voices = [],
  selectedVoice = '',
  playbackRate = 0.9,
  onSelectVoice,
  onChangeRate
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [animKey, setAnimKey] = useState(1);
  const [isSpeakingSlide, setIsSpeakingSlide] = useState(false);
  const touchStartRef = useRef(null);

  if (!charts || charts.length === 0) return null;

  const safeIdx = Math.min(slideIdx, charts.length - 1);
  const chart = charts[safeIdx];

  const selectSlide = (nextIdx) => {
    stopSpeaking();
    setIsSpeakingSlide(false);
    setSlideIdx(nextIdx);
    setAnimKey((k) => k + 1);
  };

  const goPrevChart = () => {
    if (safeIdx > 0) selectSlide(safeIdx - 1);
  };

  const goNextChart = () => {
    if (safeIdx < charts.length - 1) selectSlide(safeIdx + 1);
  };

  const replayVisual = () => setAnimKey((k) => k + 1);

  const handleTouchStart = (e) => {
    const t = e.touches?.[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) >= 58 && Math.abs(dy) < 48) {
      if (dx < 0) goNextChart();
      else goPrevChart();
    }
  };

  const toggleListenSlide = () => {
    if (isSpeakingSlide) {
      stopSpeaking();
      setIsSpeakingSlide(false);
      return;
    }
    const pseudoQuestion = {
      title: chart.name,
      spoken: `When to use: ${chart.when}. Data needed: ${chart.data}.`,
      example: `Avoid when: ${chart.avoid}`
    };
    const started = speakQuestionSlide(pseudoQuestion, {
      startIdx: 0,
      voiceName: selectedVoice,
      rate: playbackRate,
      pitch: 0.96,
      includeExample: true,
      onEnd: () => setIsSpeakingSlide(false)
    });
    if (started) setIsSpeakingSlide(true);
  };

  return (
    <section className="xl-washi-deck-wrap" aria-label={chapterTitle}>
      {/* Desktop Compact Chart Selector Pills (Exact .topic-strip look!) */}
      <nav className="topic-strip" aria-label="Select Excel Chart Slide">
        {charts.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            className={`topic-pill ${idx === safeIdx ? 'active' : ''}`}
            onClick={() => selectSlide(idx)}
          >
            <span className="topic-kanji">図</span>
            <span>{c.name}</span>
          </button>
        ))}
      </nav>

      {/* Mobile Compact Chart Dropdown */}
      <div className="mobile-topic-bar">
        <span className="topic-kanji" style={{ fontSize: 12, padding: '4px 7px' }}>
          図
        </span>
        <select
          aria-label="Select Excel Chart Slide"
          className="mobile-topic-select"
          value={safeIdx}
          onChange={(e) => selectSlide(Number(e.target.value))}
        >
          {charts.map((c, idx) => (
            <option key={c.id} value={idx}>
              {c.name} ({c.family})
            </option>
          ))}
        </select>
      </div>

      {/* True Interview-Style .deck-workspace with Flanking Side Arrows + Touch Swipe (NO Extra Next Bar!) */}
      <main className="deck-workspace" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <button
          type="button"
          className="side-nav-arrow"
          onClick={goPrevChart}
          disabled={safeIdx === 0}
          aria-label="Previous Chart"
          title="Previous Chart"
        >
          ‹
        </button>

        <article className="slide-stage xl-washi-slide-stage" aria-live="polite">
          <div>
            <div className="slide-header">
              <div className="slide-meta-pills">
                <span className="cat-pill">
                  {chart.family} · Visual Washi Chart Slide
                </span>
              </div>

              <div className="slide-header-right">
                {isSpeechSupported() && (
                  <div className="listen-group">
                    <button
                      type="button"
                      className={`voice-btn ${isSpeakingSlide ? 'speaking' : ''}`}
                      onClick={toggleListenSlide}
                    >
                      {isSpeakingSlide ? '⏹ Stop' : '🔊 Listen'}
                    </button>
                    {isSpeakingSlide && voices.length > 0 && (
                      <div className="listen-options-pill">
                        <select
                          aria-label="Select voice"
                          className="slide-voice-select"
                          value={selectedVoice}
                          onChange={(e) => onSelectVoice?.(e.target.value)}
                        >
                          {voices.slice(0, 15).map((v) => (
                            <option key={v.name} value={v.name}>
                              {formatVoiceLabel(v)}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="slide-rate-chip"
                          onClick={() =>
                            onChangeRate?.(playbackRate >= 1.5 ? 0.9 : Number((playbackRate + 0.25).toFixed(2)))
                          }
                        >
                          {playbackRate}x
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  className="w-btn w-btn-vermilion"
                  onClick={replayVisual}
                  title="Replay Visual Animation"
                >
                  ↻ Replay
                </button>

                <div className="hanko-badge">
                  <span>図</span>
                  <span>
                    Chart {safeIdx + 1} / {charts.length}
                  </span>
                </div>
              </div>
            </div>

            <h2 className="question-title">{chart.name}</h2>
          </div>

          <div className="slide-grid">
            {/* LEFT COLUMN: Spoken Usage + Data Shape + Avoid Rule */}
            <section className="panel-card panel-left">
              <div className="panel-body">
                <div className="panel-heading" style={{ color: '#355070' }}>
                  <span>When to Use This Graph</span>
                  <span style={{ fontSize: 12, color: '#55514a', fontWeight: 600 }}>
                    Slide {safeIdx + 1} / {charts.length}
                  </span>
                </div>

                <p className="spoken-text">{chart.when}</p>

                <div className="text-concept-note">
                  <div style={{ fontWeight: 800, color: '#355070', marginBottom: 4, fontFamily: 'sans-serif' }}>
                    Data Shape Required in Excel:
                  </div>
                  {chart.data}
                </div>
              </div>

              <div className="example-box">
                <div className="example-label">⚠ Avoid / Common Mistake</div>
                <div>{chart.avoid}</div>
              </div>
            </section>

            {/* RIGHT COLUMN: Animated Washi Ink Illustration (Keyed to Replay Cleanly!) */}
            <section key={`${chart.id}-${animKey}`} className="panel-card panel-right">
              <div className="panel-body" style={{ paddingBottom: 8 }}>
                <div className="panel-heading" style={{ color: '#C84B31' }}>
                  <span>Visual Example</span>
                  <span style={{ fontSize: 12, color: '#55514a', fontWeight: 600 }}>
                    Animated Story
                  </span>
                </div>
                <div className="washi-canvas-wrap">
                  <AnimatedWashiChartSvg type={chart.type} />
                </div>
              </div>

              <div className="visual-caption-box">
                <strong>Takeaway:</strong> {chart.when}
              </div>
            </section>
          </div>

          <footer className="slide-footer">
            <span>Made by Girish Sabale · Washi Ink Edition</span>
            <span className="desktop-hint">1 Chart Per Page · Click Any Pill or ‹ / › Arrows</span>
            <span className="mobile-hint">Swipe ‹ / › or choose from chart dropdown</span>
          </footer>
        </article>

        <button
          type="button"
          className="side-nav-arrow"
          onClick={goNextChart}
          disabled={safeIdx >= charts.length - 1}
          aria-label="Next Chart"
          title="Next Chart"
        >
          ›
        </button>
      </main>
    </section>
  );
}
