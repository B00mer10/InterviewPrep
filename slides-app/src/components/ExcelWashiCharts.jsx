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

function HankoTag({ x = 272, y = 16, w = 74, text = 'USE THIS', color = '#C84B31' }) {
  return (
    <g className="j-stamp">
      <rect x={x} y={y} width={w} height="24" rx="4" fill="#FDF2EE" stroke={color} strokeWidth="2" />
      <text x={x + w / 2} y={y + 15.5} textAnchor="middle" fontSize="10" fontWeight="900" fill={color}>
        {text}
      </text>
    </g>
  );
}

function AnimatedWashiChartSvg({ type }) {
  switch (type) {
    case 'clustered_col':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Clustered Column Chart">
          <WashiChartBackdrop />
          <ChartSparkles />
          <line x1="38" y1="158" x2="332" y2="158" stroke="#1F242D" strokeWidth="2" />
          <line x1="38" y1="28" x2="38" y2="158" stroke="#1F242D" strokeWidth="2" />
          {[58, 92, 125].map((y) => (
            <line key={y} x1="38" y1={y} x2="332" y2={y} stroke="#E4DAC6" strokeDasharray="4 4" />
          ))}
          {[
            { x: 54, h1: 76, v1: '76', h2: 64, v2: '64', lbl: 'Q1', c1: 'j-rise-1', c2: 'j-rise-2' },
            { x: 122, h1: 96, v1: '96', h2: 82, v2: '82', lbl: 'Q2', c1: 'j-rise-2', c2: 'j-rise-3' },
            { x: 190, h1: 70, v1: '70', h2: 92, v2: '92', lbl: 'Q3', c1: 'j-rise-3', c2: 'j-rise-4' },
            { x: 258, h1: 98, v1: '98', h2: 86, v2: '86', lbl: 'Q4', c1: 'j-rise-4', c2: 'j-rise-1' }
          ].map((g) => (
            <g key={g.lbl}>
              <rect x={g.x} y={158 - g.h1} width="22" height={g.h1} rx="3" fill="#355070" className={g.c1} />
              <text x={g.x + 11} y={153 - g.h1} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#355070">
                {g.v1}
              </text>
              <rect x={g.x + 26} y={158 - g.h2} width="22" height={g.h2} rx="3" fill="#C84B31" className={g.c2} />
              <text x={g.x + 37} y={153 - g.h2} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#C84B31">
                {g.v2}
              </text>
              <text x={g.x + 24} y="173" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1F242D">
                {g.lbl}
              </text>
            </g>
          ))}
          <rect x="48" y="18" width="10" height="10" rx="2" fill="#355070" />
          <text x="62" y="27" fontSize="10" fontWeight="800" fill="#355070">Actual</text>
          <rect x="108" y="18" width="10" height="10" rx="2" fill="#C84B31" />
          <text x="122" y="27" fontSize="10" fontWeight="800" fill="#C84B31">Target</text>
          <HankoTag x={264} y={14} w={80} text="COMPARE" color="#355070" />
          <text x="180" y="192" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Start Y-Axis at 0 · Best for 3–8 Grouped Categories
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
            { x: 64, a: 40, b: 32, c: 22, tot: '94', lbl: 'West', cls: 'j-rise-1' },
            { x: 132, a: 48, b: 38, c: 28, tot: '114', lbl: 'North', cls: 'j-rise-2' },
            { x: 200, a: 36, b: 28, c: 24, tot: '88', lbl: 'South', cls: 'j-rise-3' },
            { x: 268, a: 52, b: 34, c: 24, tot: '110', lbl: 'East', cls: 'j-rise-4' }
          ].map((col) => {
            const topY = 158 - col.a - col.b - col.c;
            return (
              <g key={col.lbl} className={col.cls}>
                <rect x={col.x} y={158 - col.a} width="34" height={col.a} fill="#355070" />
                <rect x={col.x} y={158 - col.a - col.b} width="34" height={col.b} fill="#4F775A" />
                <rect x={col.x} y={topY} width="34" height={col.c} rx="3" fill="#D4A338" />
                <text x={col.x + 17} y={topY - 5} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1F242D">
                  {col.tot}
                </text>
                <text x={col.x + 17} y="173" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1F242D">
                  {col.lbl}
                </text>
              </g>
            );
          })}
          <rect x="46" y="16" width="9" height="9" rx="2" fill="#355070" />
          <text x="58" y="24" fontSize="9.5" fontWeight="800" fill="#355070">Tech</text>
          <rect x="92" y="16" width="9" height="9" rx="2" fill="#4F775A" />
          <text x="104" y="24" fontSize="9.5" fontWeight="800" fill="#4F775A">Retail</text>
          <rect x="144" y="16" width="9" height="9" rx="2" fill="#D4A338" />
          <text x="156" y="24" fontSize="9.5" fontWeight="800" fill="#B45309">Ops</text>
          <HankoTag x={252} y={14} w={92} text="TOTAL + MIX" color="#4F775A" />
          <text x="180" y="192" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4F775A">
            Use 100% Stacked When % Mix Matters More Than Raw Totals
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
          <HankoTag x={256} y={132} w={90} text="TOP-N RANK" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Zero Tilted Text — Sort Largest at Top with =SORTBY()
          </text>
        </svg>
      );

    case 'line_chart':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Line Trend Chart">
          <WashiChartBackdrop />
          <ChartSparkles x1={302} y1={116} x2={332} y2={132} />
          <line x1="36" y1="154" x2="334" y2="154" stroke="#1F242D" strokeWidth="2" />
          <line x1="36" y1="28" x2="36" y2="154" stroke="#1F242D" strokeWidth="2" />
          {[56, 88, 120].map((y) => (
            <line key={y} x1="36" y1={y} x2="334" y2={y} stroke="#E4DAC6" strokeDasharray="4 4" />
          ))}
          <polyline
            fill="none"
            stroke="#355070"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="j-brush"
            points="54,126 108,104 162,112 216,74 270,58 322,38"
          />
          <polyline
            fill="none"
            stroke="#C84B31"
            strokeWidth="2.5"
            className="j-flow"
            points="54,140 108,128 162,122 216,110 270,96 322,84"
          />
          {[
            ['Jan', 54, 126],
            ['Feb', 108, 104],
            ['Mar', 162, 112],
            ['Apr', 216, 74],
            ['May', 270, 58],
            ['Jun', 322, 38]
          ].map(([m, cx, cy]) => (
            <g key={m}>
              <circle cx={cx} cy={cy} r="4.5" fill="#FFFDF8" stroke="#355070" strokeWidth="2.2" />
              <text x={cx} y="169" textAnchor="middle" fontSize="10" fontWeight="700" fill="#55514A">
                {m}
              </text>
            </g>
          ))}
          <text x="48" y="23" fontSize="10.5" fontWeight="800" fill="#355070">— 2026 Growth</text>
          <text x="142" y="23" fontSize="10.5" fontWeight="800" fill="#C84B31">-- 2025 Baseline</text>
          <HankoTag x={268} y={12} w={76} text="TREND" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Ordered Time Always Flows Left → Right Along the X-Axis
          </text>
        </svg>
      );

    case 'area_chart':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Stacked Area Chart">
          <defs>
            <linearGradient id="areaBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#355070" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#355070" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="areaGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F775A" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#4F775A" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <WashiChartBackdrop />
          <line x1="36" y1="154" x2="334" y2="154" stroke="#1F242D" strokeWidth="2" />
          <line x1="36" y1="28" x2="36" y2="154" stroke="#1F242D" strokeWidth="2" />
          <polygon
            className="j-rise-2"
            fill="url(#areaBlue)"
            stroke="#355070"
            strokeWidth="2.4"
            points="36,154 36,96 110,74 185,82 260,48 332,36 332,154"
          />
          <polygon
            className="j-rise-1"
            fill="url(#areaGreen)"
            stroke="#4F775A"
            strokeWidth="2.4"
            points="36,154 36,128 110,116 185,120 260,98 332,88 332,154"
          />
          {['Q1', 'Q2', 'Q3', 'Q4'].map((q, i) => (
            <text key={q} x={56 + i * 88} y="169" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#55514A">
              {q}
            </text>
          ))}
          <text x="276" y="72" fontSize="10.5" fontWeight="800" fill="#243B55">Enterprise</text>
          <text x="284" y="136" fontSize="10.5" fontWeight="800" fill="#1F3B27">Retail</text>
          <HankoTag x={256} y={14} w={88} text="VOLUME" color="#4F775A" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4F775A">
            Emphasizes Total Cumulative Volume Over Time
          </text>
        </svg>
      );

    case 'pie_chart':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Pie Chart">
          <WashiChartBackdrop />
          <ChartSparkles x1={296} y1={134} x2={326} y2={112} />
          <g className="j-breath">
            <circle cx="114" cy="102" r="60" fill="#355070" stroke="#FFFDF8" strokeWidth="2" />
            <path d="M114,102 L114,42 A60,60 0 0,1 171,121 Z" fill="#C84B31" stroke="#FFFDF8" strokeWidth="2.2" />
            <path d="M114,102 L171,121 A60,60 0 0,1 74,147 Z" fill="#4F775A" stroke="#FFFDF8" strokeWidth="2.2" />
            <text x="142" y="84" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFFDF8">48%</text>
            <text x="124" y="134" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFFDF8">28%</text>
            <text x="82" y="96" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFFDF8">24%</text>
          </g>
          <g className="j-snap-d1">
            <rect x="200" y="54" width="136" height="24" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.5" />
            <text x="268" y="70" textAnchor="middle" fontSize="11" fontWeight="800" fill="#A83820">Search · 48%</text>
          </g>
          <g className="j-snap-d2">
            <rect x="200" y="88" width="136" height="24" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.5" />
            <text x="268" y="104" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2A4D34">Direct · 28%</text>
          </g>
          <g className="j-snap-d3">
            <rect x="200" y="122" width="136" height="24" rx="5" fill="#EEF2F7" stroke="#355070" strokeWidth="1.5" />
            <text x="268" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill="#243B55">Referral · 24%</text>
          </g>
          <HankoTag x={262} y={14} w={84} text="2–4 SLICES" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#C84B31">
            Keep Pie Strictly to 2–4 Dominant Slices (Avoid 8+ Tiny Wedges)
          </text>
        </svg>
      );

    case 'doughnut_chart':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Doughnut Chart with KPI Center">
          <WashiChartBackdrop />
          <ChartSparkles x1={296} y1={134} x2={326} y2={112} />
          <g className="j-breath">
            <circle cx="114" cy="102" r="60" fill="#355070" />
            <path d="M114,102 L114,42 A60,60 0 0,1 170,122 Z" fill="#C84B31" stroke="#FFFDF8" strokeWidth="2.5" />
            <path d="M114,102 L170,122 A60,60 0 0,1 84,154 Z" fill="#D4A338" stroke="#FFFDF8" strokeWidth="2.5" />
            <circle cx="114" cy="102" r="34" fill="#FFFDF8" stroke="#D2C7B2" strokeWidth="1.5" />
            <text x="114" y="99" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#1F242D">₹4.2M</text>
            <text x="114" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#55514A">Total Sales</text>
          </g>
          <g className="j-snap-d1">
            <rect x="200" y="54" width="136" height="24" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.5" />
            <text x="268" y="70" textAnchor="middle" fontSize="11" fontWeight="800" fill="#A83820">Enterprise · 46%</text>
          </g>
          <g className="j-snap-d2">
            <rect x="200" y="88" width="136" height="24" rx="5" fill="#FFFBEB" stroke="#D4A338" strokeWidth="1.5" />
            <text x="268" y="104" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">SMB · 31%</text>
          </g>
          <g className="j-snap-d3">
            <rect x="200" y="122" width="136" height="24" rx="5" fill="#EEF2F7" stroke="#355070" strokeWidth="1.5" />
            <text x="268" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill="#243B55">Retail · 23%</text>
          </g>
          <HankoTag x={262} y={14} w={84} text="KPI RING" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Put Your Bold Headline Total KPI Inside the Center Ring
          </text>
        </svg>
      );

    case 'scatter_xy':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Scatter XY Plot">
          <WashiChartBackdrop />
          <line x1="44" y1="154" x2="332" y2="154" stroke="#1F242D" strokeWidth="2" />
          <line x1="44" y1="22" x2="44" y2="154" stroke="#1F242D" strokeWidth="2" />
          <text x="20" y="90" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#55514A" transform="rotate(-90 20 90)">
            Price (₹)
          </text>
          <text x="188" y="170" textAnchor="middle" fontSize="10" fontWeight="800" fill="#55514A">Area (Sqft)</text>
          <line x1="56" y1="142" x2="318" y2="36" stroke="#C84B31" strokeWidth="2.6" className="j-brush" />
          {[
            [68, 134], [86, 138], [108, 118], [128, 116], [150, 100], [172, 104],
            [194, 84], [218, 78], [240, 64], [262, 68], [286, 50], [310, 40]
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
          <HankoTag x={246} y={116} w={92} text="R² = 0.89" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Both X & Y Must Be Numeric · Add Trendline + =CORREL()
          </text>
        </svg>
      );

    case 'bubble_chart':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="3-Variable Bubble Chart">
          <WashiChartBackdrop />
          <ChartSparkles />
          <line x1="42" y1="154" x2="332" y2="154" stroke="#1F242D" strokeWidth="2" />
          <line x1="42" y1="22" x2="42" y2="154" stroke="#1F242D" strokeWidth="2" />
          <text x="20" y="90" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#55514A" transform="rotate(-90 20 90)">
            Conversions
          </text>
          <text x="188" y="170" textAnchor="middle" fontSize="10" fontWeight="800" fill="#55514A">Ad Spend (₹)</text>
          <g className="j-snap-d1">
            <circle cx="96" cy="124" r="16" fill="rgba(53,80,112,0.45)" stroke="#355070" strokeWidth="2" />
            <text x="96" y="128" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#243B55">Low</text>
          </g>
          <g className="j-snap-d2">
            <circle cx="168" cy="96" r="24" fill="rgba(79,119,90,0.48)" stroke="#4F775A" strokeWidth="2" />
            <text x="168" y="100" textAnchor="middle" fontSize="10" fontWeight="800" fill="#243B2C">Mid</text>
          </g>
          <g className="j-snap-d3">
            <circle cx="252" cy="68" r="34" fill="rgba(200,75,49,0.42)" stroke="#C84B31" strokeWidth="2.2" />
            <text x="252" y="66" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#7C2110">Top SKU</text>
            <text x="252" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7C2110">Size=Rev</text>
          </g>
          <HankoTag x={256} y={14} w={88} text="3 METRICS" color="#B45309" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            X = Spend · Y = Conversions · Bubble Area = Revenue
          </text>
        </svg>
      );

    case 'combo':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Combo Dual Axis Chart">
          <WashiChartBackdrop />
          <line x1="42" y1="154" x2="314" y2="154" stroke="#1F242D" strokeWidth="2" />
          <line x1="42" y1="28" x2="42" y2="154" stroke="#355070" strokeWidth="2.2" />
          <line x1="314" y1="28" x2="314" y2="154" stroke="#C84B31" strokeWidth="2.2" />
          <text x="22" y="34" textAnchor="middle" fontSize="11" fontWeight="900" fill="#355070">₹</text>
          <text x="336" y="34" textAnchor="middle" fontSize="11" fontWeight="900" fill="#C84B31">%</text>
          {[
            { x: 64, h: 62, q: 'Q1', pct: '12%', py: 104, cls: 'j-rise-1' },
            { x: 126, h: 86, q: 'Q2', pct: '18%', py: 76, cls: 'j-rise-2' },
            { x: 188, h: 72, q: 'Q3', pct: '15%', py: 92, cls: 'j-rise-3' },
            { x: 250, h: 106, q: 'Q4', pct: '26%', py: 42, cls: 'j-rise-4' }
          ].map((b) => (
            <g key={b.q}>
              <rect x={b.x} y={154 - b.h} width="34" height={b.h} rx="3" fill="rgba(53,80,112,0.78)" className={b.cls} />
              <text x={b.x + 17} y="169" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1F242D">
                {b.q}
              </text>
            </g>
          ))}
          <polyline
            fill="none"
            stroke="#C84B31"
            strokeWidth="3"
            className="j-brush"
            points="81,104 143,76 205,92 267,42"
          />
          {[
            [81, 104, '12%'], [143, 76, '18%'], [205, 92, '15%'], [267, 42, '26%']
          ].map(([cx, cy, lbl], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="5" fill="#FFFDF8" stroke="#C84B31" strokeWidth="2.4" />
              <text x={cx} y={cy - 10} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#C84B31">
                {lbl}
              </text>
            </g>
          ))}
          <HankoTag x={136} y={14} w={88} text="DUAL Y-AXIS" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Revenue Bars (Left ₹) + Margin % Line (Secondary Right Axis)
          </text>
        </svg>
      );

    case 'histogram':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Histogram Chart">
          <WashiChartBackdrop />
          <ChartSparkles />
          <line x1="34" y1="154" x2="328" y2="154" stroke="#1F242D" strokeWidth="2" />
          <line x1="34" y1="26" x2="34" y2="154" stroke="#1F242D" strokeWidth="2" />
          {[
            { h: 24, bin: '20k', cls: 'j-rise-1' },
            { h: 52, bin: '35k', cls: 'j-rise-2' },
            { h: 96, bin: '50k', cls: 'j-rise-3' },
            { h: 114, bin: '65k', cls: 'j-rise-4' },
            { h: 80, bin: '80k', cls: 'j-rise-3' },
            { h: 40, bin: '95k', cls: 'j-rise-2' },
            { h: 18, bin: '110k', cls: 'j-rise-1' }
          ].map((b, i) => (
            <g key={b.bin}>
              <rect
                x={44 + i * 38}
                y={154 - b.h}
                width="38"
                height={b.h}
                fill={i === 3 ? '#C84B31' : '#4F775A'}
                stroke="#FFFDF8"
                strokeWidth="1.8"
                className={b.cls}
              />
              <text x={63 + i * 38} y="169" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#55514A">
                {b.bin}
              </text>
            </g>
          ))}
          <text x="177" y="34" textAnchor="middle" fontSize="10" fontWeight="900" fill="#C84B31">Peak Mode</text>
          <HankoTag x={252} y={14} w={92} text="SPREAD/BINS" color="#4F775A" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4F775A">
            Touching Bins = Continuous Range · Reveals Skew & Peaks
          </text>
        </svg>
      );

    case 'box_whisker':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Box and Whisker Plot">
          <WashiChartBackdrop />
          <line x1="34" y1="154" x2="328" y2="154" stroke="#1F242D" strokeWidth="2" />
          {[
            { x: 90, min: 140, q1: 116, med: 92, q3: 70, max: 40, out: 22, lbl: 'HR', cls: 'j-snap-d1' },
            { x: 184, min: 134, q1: 106, med: 78, q3: 54, max: 30, out: null, lbl: 'IT', cls: 'j-snap-d2' },
            { x: 266, min: 142, q1: 120, med: 98, q3: 78, max: 48, out: 26, lbl: 'Sales', cls: 'j-snap-d3' }
          ].map((b) => (
            <g key={b.lbl} className={b.cls}>
              <line x1={b.x} y1={b.max} x2={b.x} y2={b.min} stroke="#355070" strokeWidth="2.2" />
              <line x1={b.x - 14} y1={b.max} x2={b.x + 14} y2={b.max} stroke="#355070" strokeWidth="2.2" />
              <line x1={b.x - 14} y1={b.min} x2={b.x + 14} y2={b.min} stroke="#355070" strokeWidth="2.2" />
              <rect x={b.x - 24} y={b.q3} width="48" height={b.q1 - b.q3} rx="4" fill="#EEF2F7" stroke="#355070" strokeWidth="2.2" />
              <line x1={b.x - 24} y1={b.med} x2={b.x + 24} y2={b.med} stroke="#C84B31" strokeWidth="3.2" />
              {b.out && <circle cx={b.x} cy={b.out} r="4.5" fill="#C84B31" />}
              <text x={b.x} y="169" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1F242D">
                {b.lbl}
              </text>
            </g>
          ))}
          <text x="296" y="29" fontSize="9" fontWeight="800" fill="#C84B31">← Outlier</text>
          <text x="296" y="81" fontSize="9" fontWeight="800" fill="#355070">← Q3 (75%)</text>
          <text x="296" y="101" fontSize="9" fontWeight="900" fill="#C84B31">← Median</text>
          <text x="296" y="123" fontSize="9" fontWeight="800" fill="#355070">← Q1 (25%)</text>
          <HankoTag x={18} y={14} w={88} text="QUARTILES" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Middle 50% Sits Inside Box · Red Line = Median · Dots = Outliers
          </text>
        </svg>
      );

    case 'waterfall':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Waterfall Bridge Chart">
          <WashiChartBackdrop />
          <line x1="26" y1="154" x2="336" y2="154" stroke="#1F242D" strokeWidth="2" />
          <rect x="34" y="86" width="42" height="68" rx="3" fill="#355070" className="j-rise-1" />
          <text x="55" y="122" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">100</text>
          <rect x="96" y="52" width="42" height="34" rx="3" fill="#4F775A" className="j-snap-d2" />
          <text x="117" y="73" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">+50</text>
          <rect x="158" y="52" width="42" height="24" rx="3" fill="#C84B31" className="j-snap-d3" />
          <text x="179" y="68" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">-35</text>
          <rect x="220" y="34" width="42" height="42" rx="3" fill="#4F775A" className="j-snap-d4" />
          <text x="241" y="59" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">+60</text>
          <rect x="282" y="34" width="44" height="120" rx="3" fill="#355070" className="j-rise-4" />
          <text x="304" y="96" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFF">175</text>
          <line x1="76" y1="86" x2="96" y2="86" stroke="#8A7E6D" strokeWidth="1.6" strokeDasharray="3 3" />
          <line x1="138" y1="52" x2="158" y2="52" stroke="#8A7E6D" strokeWidth="1.6" strokeDasharray="3 3" />
          <line x1="200" y1="76" x2="220" y2="76" stroke="#8A7E6D" strokeWidth="1.6" strokeDasharray="3 3" />
          <line x1="262" y1="34" x2="282" y2="34" stroke="#8A7E6D" strokeWidth="1.6" strokeDasharray="3 3" />
          <text x="55" y="169" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#355070">Open</text>
          <text x="117" y="169" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#4F775A">+Sales</text>
          <text x="179" y="169" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C84B31">-Cost</text>
          <text x="241" y="169" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#4F775A">+Upsell</text>
          <text x="304" y="169" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1F242D">Net</text>
          <HankoTag x={18} y={14} w={88} text="BRIDGE" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#C84B31">
            Right-Click Open & Net Bars → Set as Total
          </text>
        </svg>
      );

    case 'pareto':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Pareto 80/20 Chart">
          <WashiChartBackdrop />
          <line x1="34" y1="154" x2="328" y2="154" stroke="#1F242D" strokeWidth="2" />
          <line x1="34" y1="54" x2="328" y2="54" stroke="#D4A338" strokeWidth="2" strokeDasharray="5 4" />
          <text x="326" y="48" textAnchor="end" fontSize="10" fontWeight="900" fill="#B45309">80% Cutoff Line</text>
          {[
            { h: 104, lbl: 'Late', cls: 'j-rise-1' },
            { h: 66, lbl: 'Defect', cls: 'j-rise-2' },
            { h: 36, lbl: 'Bill', cls: 'j-rise-3' },
            { h: 20, lbl: 'UI', cls: 'j-rise-4' },
            { h: 12, lbl: 'Other', cls: 'j-rise-1' }
          ].map((b, i) => (
            <g key={b.lbl}>
              <rect x={52 + i * 54} y={154 - b.h} width="34" height={b.h} rx="3" fill="#355070" className={b.cls} />
              <text x={69 + i * 54} y="169" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1F242D">
                {b.lbl}
              </text>
            </g>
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
            First 2 Causes (Late + Defect) Drive 80% Cumulative Complaints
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
          <HankoTag x={262} y={14} w={84} text="DROP-OFF" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Reveals Exact Stage Bottlenecks Across Linear Conversion Flows
          </text>
        </svg>
      );

    case 'treemap':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Treemap Nested Hierarchy Chart">
          <WashiChartBackdrop />
          <g className="j-snap-d1">
            <rect x="22" y="24" width="176" height="146" rx="6" fill="#355070" stroke="#FFFDF8" strokeWidth="2.5" />
            <text x="32" y="42" fontSize="10.5" fontWeight="900" fill="#D4A338">TECHNOLOGY · 54%</text>
            <rect x="30" y="50" width="102" height="110" rx="4" fill="#476A8C" stroke="#FFFDF8" strokeWidth="1.5" />
            <text x="81" y="102" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFF">Laptops</text>
            <text x="81" y="116" textAnchor="middle" fontSize="10" fill="#E2E8F0">₹34L</text>
            <rect x="136" y="50" width="54" height="110" rx="4" fill="#2B445E" stroke="#FFFDF8" strokeWidth="1.5" />
            <text x="163" y="108" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">Phones</text>
          </g>
          <g className="j-snap-d2">
            <rect x="202" y="24" width="136" height="86" rx="6" fill="#4F775A" stroke="#FFFDF8" strokeWidth="2.5" />
            <text x="270" y="46" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFFDF8">HOME · 29%</text>
            <rect x="210" y="54" width="60" height="48" rx="4" fill="#638E6E" stroke="#FFFDF8" strokeWidth="1.2" />
            <text x="240" y="81" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">Decor</text>
            <rect x="274" y="54" width="56" height="48" rx="4" fill="#3E6147" stroke="#FFFDF8" strokeWidth="1.2" />
            <text x="302" y="81" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">Kitchen</text>
          </g>
          <g className="j-snap-d3">
            <rect x="202" y="114" width="136" height="56" rx="6" fill="#D4A338" stroke="#FFFDF8" strokeWidth="2.5" />
            <text x="270" y="146" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1F242D">APPAREL · 17%</text>
          </g>
          <HankoTag x={256} y={12} w={88} text="HIERARCHY" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Area Size = Positive Value · Color = Parent Branch (Category → SKU)
          </text>
        </svg>
      );

    case 'sunburst':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Sunburst Concentric Hierarchy Chart">
          <WashiChartBackdrop />
          <ChartSparkles x1={296} y1={134} x2={326} y2={112} />
          <g className="j-breath">
            {/* Outer ring */}
            <circle cx="118" cy="100" r="68" fill="#6483A3" stroke="#FFFDF8" strokeWidth="2" />
            <path d="M118,100 L118,32 A68,68 0 0,1 182,124 Z" fill="#E0735B" stroke="#FFFDF8" strokeWidth="2.2" />
            <path d="M118,100 L182,124 A68,68 0 0,1 86,160 Z" fill="#6C9978" stroke="#FFFDF8" strokeWidth="2.2" />
            <path d="M118,100 L166,52" stroke="#FFFDF8" strokeWidth="2" />
            {/* Inner ring */}
            <circle cx="118" cy="100" r="42" fill="#355070" stroke="#FFFDF8" strokeWidth="2.2" />
            <path d="M118,100 L118,58 A42,42 0 0,1 158,115 Z" fill="#C84B31" stroke="#FFFDF8" strokeWidth="2.2" />
            <path d="M118,100 L158,115 A42,42 0 0,1 98,137 Z" fill="#4F775A" stroke="#FFFDF8" strokeWidth="2.2" />
            {/* Core label */}
            <circle cx="118" cy="100" r="20" fill="#FFFDF8" stroke="#1F242D" strokeWidth="1.5" />
            <text x="118" y="103" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1F242D">CORP</text>
          </g>
          <g className="j-snap-d1">
            <rect x="208" y="54" width="132" height="24" rx="5" fill="#FDF2EE" stroke="#C84B31" strokeWidth="1.5" />
            <text x="274" y="70" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#A83820">Sales → East / West</text>
          </g>
          <g className="j-snap-d2">
            <rect x="208" y="88" width="132" height="24" rx="5" fill="#EDF3EE" stroke="#4F775A" strokeWidth="1.5" />
            <text x="274" y="104" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#2A4D34">Ops → Logistics</text>
          </g>
          <g className="j-snap-d3">
            <rect x="208" y="122" width="132" height="24" rx="5" fill="#EEF2F7" stroke="#355070" strokeWidth="1.5" />
            <text x="274" y="138" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#243B55">Tech → Data / Cloud</text>
          </g>
          <HankoTag x={256} y={14} w={88} text="MULTI-RING" color="#C84B31" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Inner Rings = Parent Branches · Outer Rings = Leaf Sub-Teams
          </text>
        </svg>
      );

    case 'radar':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Radar Spider Chart">
          <WashiChartBackdrop />
          {/* 5-axis web rings centered at (156, 102) */}
          {[62, 42, 22].map((r) => (
            <polygon
              key={r}
              points={[0, 1, 2, 3, 4]
                .map((i) => {
                  const a = (-Math.PI / 2) + (i * 2 * Math.PI) / 5;
                  return `${(156 + r * Math.cos(a)).toFixed(1)},${(102 + r * Math.sin(a)).toFixed(1)}`;
                })
                .join(' ')}
              fill="none"
              stroke="#DCD2BF"
              strokeWidth="1.4"
            />
          ))}
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (-Math.PI / 2) + (i * 2 * Math.PI) / 5;
            return (
              <line
                key={i}
                x1="156"
                y1="102"
                x2={(156 + 62 * Math.cos(a)).toFixed(1)}
                y2={(102 + 62 * Math.sin(a)).toFixed(1)}
                stroke="#DCD2BF"
                strokeWidth="1.2"
              />
            );
          })}
          {/* Product A Polygon */}
          <polygon
            className="j-snap-d1"
            points="156,48 208,86 186,144 128,136 112,84"
            fill="rgba(53,80,112,0.32)"
            stroke="#355070"
            strokeWidth="2.4"
          />
          {/* Product B Polygon */}
          <polygon
            className="j-breath"
            points="156,64 190,94 176,128 118,148 104,88"
            fill="rgba(200,75,49,0.28)"
            stroke="#C84B31"
            strokeWidth="2.4"
          />
          <text x="156" y="29" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1F242D">Speed</text>
          <text x="232" y="84" textAnchor="start" fontSize="10" fontWeight="800" fill="#1F242D">Quality</text>
          <text x="206" y="160" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1F242D">Support</text>
          <text x="104" y="160" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1F242D">Price</text>
          <text x="86" y="84" textAnchor="end" fontSize="10" fontWeight="800" fill="#1F242D">Scale</text>

          <rect x="256" y="66" width="84" height="22" rx="4" fill="#EEF2F7" stroke="#355070" />
          <text x="298" y="81" textAnchor="middle" fontSize="10" fontWeight="800" fill="#355070">Option A</text>
          <rect x="256" y="96" width="84" height="22" rx="4" fill="#FDF2EE" stroke="#C84B31" />
          <text x="298" y="111" textAnchor="middle" fontSize="10" fontWeight="800" fill="#C84B31">Option B</text>
          <HankoTag x={256} y={14} w={88} text="KPI WEB" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Normalize All Axes to the Same 0–100 Scale Before Comparing
          </text>
        </svg>
      );

    case 'filled_map':
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Filled Geographic Map Chart">
          <WashiChartBackdrop />
          <ChartSparkles x1={302} y1={120} x2={330} y2={98} />
          {/* Stylized Geo Region Choropleth Polygons */}
          <g className="j-snap-d1">
            <path d="M62,36 L142,28 L156,74 L76,84 Z" fill="#1F3A5F" stroke="#FFFDF8" strokeWidth="2.2" />
            <text x="108" y="60" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFF">NORTH</text>
            <text x="108" y="72" textAnchor="middle" fontSize="8.5" fill="#E2E8F0">₹92L</text>
          </g>
          <g className="j-snap-d2">
            <path d="M142,28 L216,42 L206,94 L156,74 Z" fill="#7FA1C3" stroke="#FFFDF8" strokeWidth="2.2" />
            <text x="182" y="64" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1F242D">EAST</text>
          </g>
          <g className="j-snap-d3">
            <path d="M44,86 L156,74 L168,128 L58,136 Z" fill="#C84B31" stroke="#FFFDF8" strokeWidth="2.2" />
            <text x="108" y="106" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#FFF">WEST · PEAK</text>
            <text x="108" y="119" textAnchor="middle" fontSize="9" fill="#FDF2EE">₹1.4Cr</text>
          </g>
          <g className="j-snap-d4">
            <path d="M84,134 L196,124 L172,170 L104,172 Z" fill="#4F775A" stroke="#FFFDF8" strokeWidth="2.2" />
            <text x="142" y="152" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">SOUTH · ₹78L</text>
          </g>
          {/* Intensity Scale Legend */}
          <rect x="242" y="54" width="96" height="44" rx="6" fill="#FFFDF8" stroke="#D9CEB8" />
          <text x="290" y="70" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1F242D">Sales Intensity</text>
          <rect x="254" y="78" width="18" height="10" fill="#A6C1DA" />
          <rect x="272" y="78" width="18" height="10" fill="#4F775A" />
          <rect x="290" y="78" width="18" height="10" fill="#355070" />
          <rect x="308" y="78" width="18" height="10" fill="#C84B31" />
          <HankoTag x={248} y={14} w={92} text="GEO HEAT" color="#355070" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Shade States or Countries by Value · Avoid Street-Level Dots
          </text>
        </svg>
      );

    case 'sparklines':
    default:
      return (
        <svg viewBox="0 0 360 205" className="washi-svg" role="img" aria-label="Inline Excel Sparklines Table">
          <WashiChartBackdrop />
          {/* Spreadsheet Table Frame */}
          <rect x="24" y="26" width="312" height="138" rx="8" fill="#FFFDF8" stroke="#355070" strokeWidth="1.8" />
          <rect x="24" y="26" width="312" height="26" rx="6" fill="#355070" />
          <text x="64" y="43" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">Region</text>
          <text x="134" y="43" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">YTD</text>
          <text x="252" y="43" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">Inline Cell Sparkline (Jan–Jun)</text>

          {/* Row 1: Line Sparkline */}
          <g className="j-snap-d1">
            <line x1="24" y1="88" x2="336" y2="88" stroke="#E8DFCE" />
            <text x="64" y="74" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1F242D">North</text>
            <text x="134" y="74" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#4F775A">₹840k</text>
            <polyline fill="none" stroke="#355070" strokeWidth="2.4" className="j-brush" points="184,78 210,72 236,75 262,64 288,68 318,58" />
            <circle cx="318" cy="58" r="3" fill="#C84B31" />
          </g>

          {/* Row 2: Column Sparkline */}
          <g className="j-snap-d2">
            <line x1="24" y1="126" x2="336" y2="126" stroke="#E8DFCE" />
            <text x="64" y="111" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1F242D">West</text>
            <text x="134" y="111" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#355070">₹610k</text>
            {[10, 16, 12, 20, 14, 24].map((h, i) => (
              <rect key={i} x={186 + i * 21} y={120 - h} width="12" height={h} rx="1.5" fill={i === 5 ? '#C84B31' : '#4F775A'} />
            ))}
          </g>

          {/* Row 3: Win / Loss Sparkline */}
          <g className="j-snap-d3">
            <text x="64" y="149" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1F242D">South</text>
            <text x="134" y="149" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C84B31">-12%</text>
            <line x1="184" y1="145" x2="320" y2="145" stroke="#B6AB96" strokeWidth="1" />
            {[1, -1, 1, 1, -1, -1].map((v, i) => (
              <rect
                key={i}
                x={188 + i * 21}
                y={v > 0 ? 135 : 145}
                width="12"
                height="9"
                rx="1.5"
                fill={v > 0 ? '#4F775A' : '#C84B31'}
              />
            ))}
          </g>
          <HankoTag x={256} y={12} w={88} text="CELL MINI" color="#4F775A" />
          <text x="180" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#355070">
            Insert → Sparklines (Line, Column, Win/Loss) Inside Single Cells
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
      {/* Unified Clean Washi Chart Dropdown Bar (Desktop & Mobile — zero pill clutter!) */}
      <div className="unified-selector-bar">
        <span className="topic-kanji" style={{ fontSize: 12.5, padding: '5px 8px' }}>
          図
        </span>
        <span className="selector-bar-label hide-xs">Graph Slide:</span>
        <select
          aria-label="Select Excel Graph Slide"
          className="unified-selector-select"
          value={safeIdx}
          onChange={(e) => selectSlide(Number(e.target.value))}
        >
          {charts.map((c, idx) => (
            <option key={c.id} value={idx}>
              {c.name} — {c.family}
            </option>
          ))}
        </select>
        <span className="selector-count-pill">
          {safeIdx + 1} / {charts.length}
        </span>
      </div>

      {/* True Interview-Style .deck-workspace with Flanking Side Arrows + Touch Swipe */}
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
            <span className="desktop-hint">1 Graph Per Slide · Use Dropdown Above or ‹ / › Arrows</span>
            <span className="mobile-hint">Use dropdown above or swipe ‹ / ›</span>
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
