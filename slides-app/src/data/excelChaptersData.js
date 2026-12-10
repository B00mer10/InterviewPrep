// Complete 3-Chapter All-In-One Excel Mastery & Visual Charts Guide (Ch 01–03)
// Ch 01: 4 Formula Groups (34 Parameter Slides) | Ch 02: Clean Shortcuts List | Ch 03: 20 Visual Chart Slides

import { EXCEL_FORMULA_SLIDES } from './excelFormulaSlides.js';

export const EXCEL_CHAPTERS = [
  {
    id: '01',
    numLabel: 'Ch 01',
    seal: '式',
    shortTitle: 'Formulas (4 Groups)',
    fullTitle: '1. Excel Formulas & Parameters — 4 Organized Sections (34 Slides)',
    tagline: 'Pick any of the 4 formula groups below to study what every function does, all its parameters, and worked results',
    accent: '#355070',
    voiceSummary:
      'All 6 pages of Excel formulas are organized cleanly into 4 groups with parameter-by-parameter slides: Group 1 covers Text, Logic, and Errors; Group 2 covers Lookups and Dynamic Arrays; Group 3 covers Math, Rounding, and Statistics; and Group 4 covers Dates, Finance, Database, and the 12 production patterns.',
    concepts: [],
    formulaSlides: EXCEL_FORMULA_SLIDES,
    labs: []
  },
  {
    id: '02',
    numLabel: 'Ch 02',
    seal: '鍵',
    shortTitle: 'All Shortcuts List',
    fullTitle: '2. Essential Excel Keyboard Shortcuts (Clean List)',
    tagline: 'Simple scannable list of must-know Windows shortcuts and exactly what each one does (on Mac replace Ctrl with ⌘)',
    accent: '#4F775A',
    voiceSummary:
      'Keep Excel shortcuts simple: use Control plus Arrow to jump edges, Control Shift Arrow to highlight columns, Alt equals for AutoSum, F4 to lock dollar references, Control tilde to inspect formulas, Alt semicolon to select only visible rows, Control T for Excel Tables, Control Shift L for Filters, and Alt F1 for instant charts.',
    concepts: [],
    comparisonTable: {
      title: 'Excel Analyst Keyboard Shortcuts — Shortcut & What It Does',
      headers: ['Shortcut (Windows)', 'Category', 'What It Does'],
      rows: [
        ['Ctrl + Arrow (↑ ↓ ← →)', 'Navigation', 'Jump straight to the edge of the data block'],
        ['Ctrl + Shift + Arrow', 'Selection', 'Highlight from active cell down/across to the last filled cell'],
        ['Ctrl + Home / Ctrl + End', 'Navigation', 'Jump to cell A1 (top-left) / last used cell in sheet'],
        ['Ctrl + Space / Shift + Space', 'Selection', 'Select the entire column / select the entire row'],
        ['Ctrl + G  (or F5)', 'Selection', 'Open Go To → Special (select all Blanks, Formulas, or Errors at once)'],
        ['Alt + ;', 'Selection', 'Select ONLY visible cells (prevents copying hidden filtered rows!)'],
        ['F2', 'Formulas', 'Edit the active cell cleanly with cursor inside the formula'],
        ['F4', 'Formulas', 'Cycle $A$1 locking (A1 → $A$1 → A$1 → $A1) or repeat last formatting action'],
        ['Alt + =', 'Formulas', 'Insert instant =SUM(...) for the column above or row to the left'],
        ['Ctrl + ~  (Tilde)', 'Auditing', 'Show / hide every live formula across the entire worksheet'],
        ['Ctrl + [', 'Auditing', 'Jump straight to the cell(s) referenced by the active formula'],
        ['Ctrl + D / Ctrl + R', 'Fill', 'Copy value or formula down into selected cells / copy right'],
        ['Ctrl + E', 'Cleaning', 'Flash Fill — auto-extracts patterns like First Name after 1 typed example'],
        ['Ctrl + 1', 'Formatting', 'Open the full Format Cells dialog'],
        ['Ctrl + Shift + 1 / 3 / 4 / 5', 'Formatting', 'Format fast as Number (1), Date (3), Currency (4), or Percent % (5)'],
        ['Ctrl + ;  /  Ctrl + Shift + ;', 'Dates', 'Stamp fixed Today Date / Current Time into active cell'],
        ['Alt + H + O + I', 'Layout', 'AutoFit selected column width cleanly to fit text'],
        ['Ctrl + T', 'Tables', 'Convert raw range into a structured auto-expanding Excel Table'],
        ['Ctrl + Shift + L  &  Alt + ↓', 'Filters', 'Toggle AutoFilter arrows on/off & open column filter menu'],
        ['Alt + F1  /  F11', 'Charts', 'Insert instant chart on current sheet (Alt+F1) or on a new chart sheet (F11)'],
        ['Alt + N + V  &  Alt + F5', 'Pivots', 'Insert new PivotTable / Refresh active PivotTables & Power Query'],
        ['Ctrl + PageUp / PageDown', 'Sheets', 'Switch quickly between left and right worksheet tabs']
      ]
    },
    labs: []
  },
  {
    id: '03',
    numLabel: 'Ch 03',
    seal: '図',
    shortTitle: 'All Graphs & Slides (20)',
    fullTitle: '3. All 20 Excel Graphs & Which One to Use When (Visual Washi Slides)',
    tagline: 'Every Excel graph type gets its own dedicated animated Washi slide — use the dropdown above the slide to jump to any chart',
    accent: '#C84B31',
    voiceSummary:
      'Every single Excel chart has one clear job. Use Column and Horizontal Bar to compare categories, Line and Area for trends over time, Pie and Doughnut for 2 to 5 shares totaling 100 percent, Scatter and Bubble for relationships, Combo for dual scales, Histogram and Box and Whisker for distributions and outliers, Waterfall for profit bridges, Pareto for 80/20 causes, Funnel for stage conversion, Treemap and Sunburst for hierarchies, Radar for KPI profiles, Filled Map for locations, and Sparklines for inline table trends.',
    concepts: [
      {
        heading: 'Which Graph to Use When? (4 Families + 5 Costly Mistakes)',
        items: [
          '**4 Families at a Glance:** **Compare** (`Clustered Column`, `Stacked Column`, `Horizontal Bar`) · **Trend** (`Line`, `Area`) · **Share & Hierarchy** (`Pie <=5`, `Doughnut`, `Treemap`, `Sunburst`) · **Relationship, Distribution & Bridge** (`Scatter`, `Bubble`, `Combo 2nd Axis`, `Histogram`, `Box & Whisker`, `Waterfall`, `Pareto 80/20`, `Funnel`, `Radar`, `Filled Map`, `Sparklines`).',
          '**Avoid These 5 Mistakes:** (1) Never build **8+ slice Pie charts** (use Horizontal Bar); (2) Ban **3D tilted charts** (they distort proportions); (3) Never plot big ₹ + small `%` on one axis (use **Combo Dual Axis**); (4) Never connect discrete categories with a **Line**; (5) Never truncate Column/Bar axes above `0`!'
        ]
      }
    ],
    comparisonTable: {
      title: 'Quick Graph Chooser Matrix (Pick Any Chart in 2 Seconds)',
      headers: ['Business Question', 'Best Excel Chart(s)', 'Avoid Using'],
      rows: [
        ['Compare values across categories', 'Clustered Column (short labels) / Horizontal Bar (long)', 'Line Chart or 10-slice Pie'],
        ['Show trend over time', 'Line / Multi-Line / Stacked Area', 'Pie Chart or Bar for 24+ months'],
        ['Share of 100% total / Hierarchies', 'Pie / Doughnut (<=5) / Treemap / Sunburst', 'Pie when >5 slices or sums ≠ 100%'],
        ['Two metrics with totally different scales', 'Combo Chart (Clustered Column + Line on 2nd Axis)', 'Both on a single Y-axis'],
        ['Correlation / Spread / Outliers', 'Scatter / Bubble / Histogram / Box & Whisker', 'Category bars for continuous spread'],
        ['Bridge / 80-20 / Funnel / Multi-KPI / Geo', 'Waterfall / Pareto / Funnel / Radar / Filled Map / Sparklines', 'Plain Stacked Bars']
      ]
    },
    visualCharts: [
      {
        id: 'clustered-col',
        family: 'Compare',
        name: '1. Clustered Column Chart',
        type: 'clustered_col',
        when: 'Compare values cleanly across 3–8 short categories or Actual vs Target side-by-side by Quarter or Department.',
        data: '1 Category col + 1–3 Numeric cols',
        avoid: '15+ long category labels (labels tilt diagonally; use Horizontal Bar instead)'
      },
      {
        id: 'stacked-col',
        family: 'Share & Compare',
        name: '2. Stacked & 100% Stacked Column',
        type: 'stacked_col',
        when: 'Show BOTH the total height AND internal product mix (or exact % contribution via 100% Stacked) across regions or months.',
        data: 'X Category + Series Legend + Values',
        avoid: 'Precisely comparing middle stacked blocks (their baselines aren’t aligned)'
      },
      {
        id: 'horizontal-bar',
        family: 'Compare',
        name: '3. Horizontal Bar Chart (Clustered / Stacked)',
        type: 'horizontal_bar',
        when: 'Ranked Top-N lists, survey responses, or anytime category names are long (e.g., "Golf Course Rd", "Gurgaon Sector 56").',
        data: 'Sorted Category names (largest at top) + Value col',
        avoid: 'Plotting time left-to-right (time naturally belongs on a horizontal X-axis)'
      },
      {
        id: 'line-chart',
        family: 'Trend',
        name: '4. Line & Multi-Line Chart',
        type: 'line_chart',
        when: 'Track continuous trends over Days, Months, Quarters, or Years—especially comparing 2–4 trend lines on the same timeline.',
        data: 'Ordered Time col + 1–4 Numeric series',
        avoid: 'Plotting 8+ spaghetti lines or connecting unordered cities/departments with lines'
      },
      {
        id: 'area-chart',
        family: 'Trend & Volume',
        name: '5. Area & Stacked Area Chart',
        type: 'area_chart',
        when: 'Emphasize cumulative volume/magnitude growth over time (e.g., Total Revenue stacked by Channel across 12 months).',
        data: 'Time col + Cumulative non-negative metrics',
        avoid: 'Overlapping non-stacked areas that completely hide smaller channels behind large ones'
      },
      {
        id: 'pie-chart',
        family: 'Share',
        name: '6. Pie Chart',
        type: 'pie_chart',
        when: 'Show a super simple 2–4 slice breakdown of a 100% whole where one or two categories clearly dominate.',
        data: '2–4 Positive Categories summing to 100%',
        avoid: 'More than 5 slices, similar-sized tiny slices, or distorted 3D exploded views'
      },
      {
        id: 'doughnut-chart',
        family: 'Share + KPI',
        name: '7. Doughnut Chart (With Center Total)',
        type: 'doughnut_chart',
        when: 'Part-to-whole shares (2–5 categories) where the hollow center lets you display the bold Total KPI figure.',
        data: '2–5 Positive Categories summing to 100% + Total KPI',
        avoid: 'Concentric multi-series doughnuts with 6+ unlabeled rings'
      },
      {
        id: 'scatter-xy',
        family: 'Relationship',
        name: '8. Scatter (XY) Plot + Trendline',
        type: 'scatter_xy',
        when: 'Spot correlations, clusters, and outliers between two numeric variables (e.g., Area Sqft vs Price) with an R² Trendline.',
        data: '2 Numeric columns (X number, Y number)',
        avoid: 'Passing text categories as X (Excel silently replaces text with 1, 2, 3!)'
      },
      {
        id: 'bubble-chart',
        family: 'Relationship (3D)',
        name: '9. Bubble Chart (3-Variable XY)',
        type: 'bubble_chart',
        when: 'Extend a Scatter Plot with a 3rd numeric variable controlling bubble area (e.g., Ad Spend × Conversions × Revenue).',
        data: '3 Numeric columns (X, Y, Size)',
        avoid: 'Dense overlapping bubbles without semi-transparency or clear labels'
      },
      {
        id: 'combo-dual',
        family: 'Dual Scale',
        name: '10. Combo Chart (Column + Line Secondary Axis)',
        type: 'combo',
        when: 'Compare two completely different units together—Volume Bars (₹) on Primary Left Axis + Margin / Growth % Line on Secondary Right Axis.',
        data: '1 Category + Large Volume Col + Small % Col',
        avoid: 'Leaving both vastly different scales on a single shared Y-axis (% flattens to zero!)'
      },
      {
        id: 'histogram',
        family: 'Distribution',
        name: '11. Histogram (Frequency Bins)',
        type: 'histogram',
        when: 'Inspect continuous numeric distribution shape (bell curve vs skew), peak buckets, and gaps across Salaries or Delivery Times.',
        data: '1 Continuous Numeric column (100+ rows ideal)',
        avoid: 'Using a Histogram for discrete text labels (that belongs in a Column Chart)'
      },
      {
        id: 'box-whisker',
        family: 'Distribution',
        name: '12. Box & Whisker Plot (Quartiles + Outliers)',
        type: 'box_whisker',
        when: 'Compare Min, Q1, Median, Q3 middle 50% spread, and outlier dots across teams (e.g., Salaries across HR, IT, Sales).',
        data: '1 Category (optional) + 1 Numeric value col',
        avoid: 'Tiny 3-row samples where quartiles carry no statistical meaning'
      },
      {
        id: 'waterfall',
        family: 'Bridge / Walk',
        name: '13. Waterfall Chart (Profit / Budget Bridge)',
        type: 'waterfall',
        when: 'Walk step-by-step from Opening balance to Ending net total across positive additions (+Sales/+Upsell) and subtractions (-Cost/-Tax).',
        data: 'Sequential Step labels + Signed (+/-) Values',
        avoid: 'Forgetting to right-click Opening & Final Total bars → "Set as Total"'
      },
      {
        id: 'pareto',
        family: 'Root Cause 80/20',
        name: '14. Pareto Chart (Sorted Bars + Cumulative %)',
        type: 'pareto',
        when: 'Perform 80/20 analysis—spotlight the vital ~20% of defects, SKUs, or complaints causing 80% of total impact.',
        data: '1 Cause/Category col + Frequency/Impact col',
        avoid: 'Unsorted bars (Excel built-in Pareto sorts highest-to-lowest automatically!)'
      },
      {
        id: 'funnel',
        family: 'Pipeline Flow',
        name: '15. Funnel Chart (Conversion Drop-Off)',
        type: 'funnel',
        when: 'Track sequential shrinkage across linear pipeline stages: Website Visits → Leads → Demos → Proposals → Won.',
        data: 'Ordered Stages (largest at top → smallest) + Counts',
        avoid: 'Unordered stages or steps whose counts grow mid-flow'
      },
      {
        id: 'treemap',
        family: 'Hierarchy',
        name: '16. Treemap Chart (Nested Rectangles)',
        type: 'treemap',
        when: 'Visualize hierarchical proportions (Category → Sub-Category → Brand) across 10–30 items inside one compact grid.',
        data: '2+ Hierarchy Text cols + 1 Positive Numeric col',
        avoid: 'Showing time trends or negative values (Treemaps only show positive magnitudes)'
      },
      {
        id: 'sunburst',
        family: 'Hierarchy',
        name: '17. Sunburst Chart (Multi-Ring Radial)',
        type: 'sunburst',
        when: 'Show multi-level hierarchy rings radiating outward from inner parent ring (Dept) to outer child ring (Team/Role).',
        data: '2–3 Nested Hierarchy levels + Numeric Size',
        avoid: '4+ deep crowded rings with tiny rotated text labels'
      },
      {
        id: 'radar',
        family: 'Multi-KPI',
        name: '18. Radar (Spider) Chart (Balanced Scorecard)',
        type: 'radar',
        when: 'Compare 4–7 performance dimensions on the same 0–100 scale across 2–3 profiles (e.g., Candidate A vs Benchmark, Product Speed vs Cost).',
        data: '4–7 Uniformly Scaled Metrics + 1–3 Comparison Series',
        avoid: 'Using different metric units without normalizing them first (or comparing 5+ lines)'
      },
      {
        id: 'filled-map',
        family: 'Geographic',
        name: '19. Filled Map Chart (Geo Intensity)',
        type: 'filled_map',
        when: 'Display regional metrics shaded from light to dark across States, Countries, or Postal Codes (Sales, Population, Delivery Volume).',
        data: 'Geography column (State/Country) + 1 Numeric metric',
        avoid: 'Exact street addresses or ambiguous city names lacking country context'
      },
      {
        id: 'sparklines',
        family: 'Inline Table',
        name: '20. Sparklines (Line / Column / Win-Loss in Cells)',
        type: 'sparklines',
        when: 'Embed ultra-clean mini trendlines right inside Excel table rows next to KPI numbers (Jan–Jun trend beside YTD Total!).',
        data: 'Row-by-row numeric series placed in an adjacent cell range',
        avoid: 'When you need labeled axes, tooltips, or cross-series legends (use a full Line Chart)'
      }
    ],
    labs: [
      {
        title: 'Excel Chart Prep Formulas (Pareto %, Top-N Bar, Box Quartiles, CORREL & FREQUENCY)',
        note: 'Clean helper formulas to back up every chart slide cleanly.',
        code: `# 1. Sort Top-8 Categories Before Horizontal Bar Chart
=TAKE(SORTBY(A2:B20, B2:B20, -1), 8)

# 2. Pareto Cumulative % Helper & Correlation Check
=SUM($B$2:B2) / SUM($B$2:$B$10)
=CORREL(B2:B100, C2:C100)

# 3. Verify Box & Whisker Numbers + Waterfall Bridge Total + Histogram Bins
=QUARTILE.INC(B2:B100, 1)  |  =MEDIAN(B2:B100)  |  =QUARTILE.INC(B2:B100, 3)
=FREQUENCY(B2:B100, E2:E6)`
      }
    ]
  }
];
