// Curated Japanese Washi Visual Specs for Sections 08 (Power BI), 09 (Tableau) & 10 (R Programming)
export const SEC_08_10_SPECS = {
  // === SECTION 08: POWER BI ===
  307: {
    engine: 'compareDuel',
    leftTitle: 'Departments (1)',
    leftLines: ['Finance (1 Row)', 'Sales (1 Row)', 'Unique Keys ✓'],
    leftTone: 'sage',
    rightTitle: 'Employees (*)',
    rightLines: ['60 Finance Staff', '140 Sales Staff', '1:* Filter Flows'],
    rightTone: 'indigo',
    verdict: 'One Department Filters Many Employees',
    caption: 'A clean 1:* relationship connects each unique Department row on the 1-side to many workers on the *-side.'
  },
  308: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Customers (1)', l1: 'cust_id = 42', l2: 'Appears Once', tone: 'sage' },
      { top: '1 : * Link', l1: 'Cardinality', l2: 'One-Way Flow', tone: 'indigo' },
      { top: 'Orders (*)', l1: 'cust_id = 42', l2: 'Many Orders', tone: 'vermilion' }
    ],
    footerTag: 'Distinct Lookup Row → Repeated Fact Events',
    caption: 'customer_id is unique on Customers (1) and repeats across Orders (*), creating crisp 1:* cardinality.'
  },
  309: {
    engine: 'compareDuel',
    leftTitle: 'Single-Dir ✓',
    leftLines: ['Calendar → Sales', 'Clear Filter Flow', 'Zero Ambiguity'],
    leftTone: 'sage',
    rightTitle: 'Bi-Directional ⚠',
    rightLines: ['Flows Both Ways', 'Risks Loop Paths', 'Use Carefully!'],
    rightTone: 'vermilion',
    verdict: 'Keep Single Direction by Default',
    caption: 'Single-direction lets Calendar[Year] filter Sales cleanly; overusing bi-directional filtering risks ambiguous model loops.'
  },
  310: {
    engine: 'starHub',
    centerTitle: 'Fact_Sales',
    centerSub: '1:* Direct',
    spokes: [
      { label: 'Dim_Date', tone: 'indigo' },
      { label: 'Dim_Customer', tone: 'indigo' },
      { label: 'Dim_Product', tone: 'indigo' },
      { label: 'Dim_Store', tone: 'indigo' }
    ],
    direction: 'in',
    caption: 'Fact_Sales sits at the center—Date, Customer, Product, and Store filter straight inward in one fast hop.'
  },
  311: {
    engine: 'compareDuel',
    leftTitle: 'Star (Clean ✓)',
    leftLines: ['Dim_Product holds', 'Category+Subcat', '1 Fast Hop!'],
    leftTone: 'sage',
    rightTitle: 'Snowflake (Extra)',
    rightLines: ['Prod → Sub → Cat', '3 Chained Tables', 'Extra Join Hops'],
    rightTone: 'vermilion',
    verdict: 'Flatten Dimensions Into Star for Speed',
    caption: 'Keeping Category + Subcategory inside Dim_Product avoids slow multi-hop Snowflake chains in Power BI.'
  },
  312: {
    engine: 'tableSpotlight',
    headers: ['order_id', 'date_key', 'revenue (∑)'],
    rows: [
      ['ORD-101', '20261201', '₹2,400'],
      ['ORD-102', '20261201', '₹980'],
      ['ORD-103', '20261202', '₹5,100']
    ],
    focus: 'col',
    badge: 'Numeric Events + Foreign Keys',
    caption: 'A Fact table like Orders stores measurable numeric metrics alongside lean integer keys to Dimensions.'
  },
  313: {
    engine: 'tableSpotlight',
    headers: ['emp_id (1)', 'dept', 'city'],
    rows: [
      ['E-01 · Maya', 'Finance', 'Pune'],
      ['E-02 · Rohan', 'Sales', 'Mumbai'],
      ['E-03 · Kabir', 'HR', 'Delhi']
    ],
    focus: 'rowcol',
    badge: 'Descriptive Attributes for Slicers',
    caption: 'Dim_Employee stores descriptive attributes (name, department, city) used directly on dashboard filters and charts.'
  },
  302: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Pick Slicer', l1: 'City: "Pune"', l2: 'Q3 Selected', tone: 'indigo' },
      { top: 'DAX Engine', l1: 'Evaluates', l2: 'YoY Growth %', tone: 'sage' },
      { top: 'Instant KPI', l1: '+18.4% Growth', l2: 'Live Update', tone: 'vermilion' }
    ],
    footerTag: 'Dynamic Measures React to Any Filter',
    caption: 'A DAX YoY % Growth measure recalculates live the instant a user switches City or Year slicers.'
  },
  305: {
    engine: 'compareDuel',
    leftTitle: 'Calculated Col',
    leftLines: ['"High" / "Low" Band', 'Stored per Row RAM', 'Goes in Slicers ✓'],
    leftTone: 'indigo',
    rightTitle: 'DAX Measure',
    rightLines: ['Avg Salary / Exit %', 'Runs at Query Time', 'Responds to Filters ✓'],
    rightTone: 'sage',
    verdict: 'Columns to Slice · Measures to Aggregate',
    caption: 'Build "High/Low" salary buckets in columns for slicing; compute dynamic Exit % on-the-fly in a measure.'
  },
  332: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Calendarauto', l1: '2022 → 2026', l2: 'No Missing Day', tone: 'indigo' },
      { top: '1:* Link', l1: 'Date → Fact', l2: '[OrderDate]', tone: 'sage' },
      { top: 'Time Intel', l1: 'YoY, MoM, YTD', l2: 'Works Clean', tone: 'vermilion' }
    ],
    footerTag: 'Unbroken Calendar Unlocks YoY Functions',
    caption: 'A dedicated 2022–2026 Date Table linked 1:* unlocks clean YoY, MoM, and YTD DAX time intelligence.'
  },
  314: {
    engine: 'compareDuel',
    leftTitle: 'Import Mode ✓',
    leftLines: ['VertiPaq Compressed', 'Millisecond Clicks', 'Up to 1 GB Pro'],
    leftTone: 'sage',
    rightTitle: 'DirectQuery Live',
    rightLines: ['Queries DB Live', 'Minute-Fresh Ops', 'Terabyte Tables'],
    rightTone: 'indigo',
    verdict: 'Import Default for Speed · DirectQuery Live',
    caption: 'Import compresses tables into memory for snappy sub-second slicing; pick DirectQuery only for massive live tables.'
  },
  315: {
    engine: 'starHub',
    centerTitle: 'Finance Model',
    centerSub: 'Certified PBI',
    spokes: [
      { label: 'Exec Report', tone: 'sage' },
      { label: 'Ops Thin View', tone: 'indigo' },
      { label: 'One Truth ✓', tone: 'vermilion' }
    ],
    direction: 'out',
    caption: 'A thin report connects live to one shared Finance Semantic Model in Power BI Service so metrics never drift.'
  },
  316: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Office DB', l1: 'On-Premise', l2: 'PostgreSQL', tone: 'indigo' },
      { top: 'Gateway Bridge', l1: 'Encrypted', l2: '6:00 AM Pull', tone: 'sage' },
      { top: 'Cloud Service', l1: 'Power BI', l2: 'Fresh Data', tone: 'vermilion' }
    ],
    footerTag: 'Secure Tunnel Between Local DB & Cloud',
    caption: 'A Power BI Gateway safely wakes at 6 AM to pull on-premise PostgreSQL data up into Power BI Service.'
  },
  334: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Schedule', l1: 'Every Day', l2: '8:00 AM', tone: 'indigo' },
      { top: 'Auto Run', l1: 'Query + Model', l2: 'Refreshed', tone: 'sage' },
      { top: 'HR Team', l1: 'Opens Live', l2: 'Zero Manual', tone: 'vermilion' }
    ],
    footerTag: 'Zero Manual Re-Publishing Needed',
    caption: 'Scheduled refresh pulls updated HR figures at 8:00 AM daily before HR opens the morning report.'
  },
  335: {
    engine: 'compareDuel',
    leftTitle: 'Cluttered Draft ✕',
    leftLines: ['10 Noisy Charts', 'Tiny Labels', 'Management Lost'],
    leftTone: 'vermilion',
    rightTitle: 'Crisp Executive ✓',
    rightLines: ['2 Clean Bar Charts', 'Top KPIs + Slicer', 'Insight in 5s!'],
    rightTone: 'sage',
    verdict: 'Fewer Focused Visuals Win Decisions',
    caption: 'Trimming a noisy 10-chart page down to 2 clear bar charts with slicers lets leaders read attrition drivers in 5s.'
  },
  296: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Sources', l1: 'SQL Server +', l2: 'Excel Files', tone: 'indigo' },
      { top: 'Power BI', l1: 'Clean + Model', l2: '+ Visuals', tone: 'sage' },
      { top: 'Shared KPI', l1: 'Interactive', l2: 'Exec Portal', tone: 'vermilion' }
    ],
    footerTag: 'End-to-End Business Intelligence Suite',
    caption: 'Power BI unites SQL databases and Excel sheets into interactive KPI dashboards shared across management.'
  },
  297: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'Power Query: Clean & Shape Tables', tone: 'indigo' },
      { n: '2', label: 'Desktop + DAX: Model & Build Charts', tone: 'sage' },
      { n: '3', label: 'Service & Mobile: Publish & Share Cloud', tone: 'vermilion' }
    ],
    caption: 'Power BI workflow: prep in Power Query, model & measure in Desktop, publish to Service, and view on Mobile.'
  },
  298: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Free Tool', l1: 'Connect CSV', l2: '& SQL DBs', tone: 'indigo' },
      { top: 'Authoring', l1: 'Star Model', l2: 'DAX + Charts', tone: 'sage' },
      { top: '.pbix File', l1: 'Complete', l2: 'Local Report', tone: 'vermilion' }
    ],
    footerTag: 'Primary Desktop Modeling Studio',
    caption: 'Analysts open Power BI Desktop locally to transform CSV/SQL inputs and assemble interactive .pbix reports.'
  },
  299: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Publish', l1: 'HR .pbix', l2: 'To Workspace', tone: 'indigo' },
      { top: 'Cloud Service', l1: 'Browser View', l2: '+ Refresh', tone: 'sage' },
      { top: 'Managers', l1: 'No Desktop', l2: 'Click Live KPI', tone: 'vermilion' }
    ],
    footerTag: 'Share Live Browser Reports Effortlessly',
    caption: 'Publishing .pbix files to Power BI Service lets managers view live reports in any browser without installing Desktop.'
  },
  300: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Phone App', l1: 'iOS / Android', l2: 'Touch Layout', tone: 'indigo' },
      { top: 'Live Sync', l1: 'Same Service', l2: 'KPI Tiles', tone: 'sage' },
      { top: 'On The Go', l1: 'Regional Rev', l2: 'At Client Site', tone: 'vermilion' }
    ],
    footerTag: 'Real-Time Pocket KPI Access',
    caption: 'Sales directors check regional revenue KPIs directly from their phone during on-site client meetings.'
  },
  301: {
    engine: 'compareDuel',
    leftTitle: 'Wide Monthly ✕',
    leftLines: ['Jan | Feb | Mar..Dec', '12 Rigid Columns', 'Breaks Date Slicer'],
    leftTone: 'vermilion',
    rightTitle: 'M Unpivot ✓',
    rightLines: ['Month | Sales', 'Clean Tall Rows', 'Star Schema Ready!'],
    rightTone: 'sage',
    verdict: 'M Language Preps Clean Data Before Loading',
    caption: 'Power Query (M) unpivots Jan..Dec columns into clean Month and Sales rows automatically before every load.'
  },
  319: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Top Slicer', l1: 'Click:', l2: '"Finance"', tone: 'vermilion' },
      { top: 'All Visuals', l1: 'Charts + KPI', l2: 'Cross-Filter', tone: 'indigo' },
      { top: 'Instant View', l1: 'Finance Only', l2: 'Exit Drivers', tone: 'sage' }
    ],
    footerTag: 'Interactive On-Page User Filtering',
    caption: 'Clicking "Finance" on a top button slicer instantly updates every KPI card and chart on the report canvas.'
  },
  320: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: 'Year', label: 'Click "2026" Bar → Drill In', tone: 'indigo' },
      { n: 'Qtr', label: 'Expands into Q1 · Q2 · Q3 · Q4', tone: 'sage' },
      { n: 'Mo', label: 'Click Q4 → Monthly Breakdown', tone: 'vermilion' }
    ],
    caption: 'Drill-down steps down a date hierarchy cleanly from 2026 → Quarter → Monthly sales inside one visual.'
  },
  321: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Overview Page', l1: 'Right-Click', l2: '"Finance" Bar', tone: 'indigo' },
      { top: 'Drill-Through', l1: 'Pass Filter', l2: 'To Sub-Page', tone: 'sage' },
      { top: 'Detail Table', l1: 'Finance Staff', l2: 'Filtered Rows', tone: 'vermilion' }
    ],
    footerTag: 'Cross-Page Context Deep Dive',
    caption: 'Right-clicking "Finance" jumps straight to an Employee Details page pre-filtered strictly to Finance staff.'
  },
  322: {
    engine: 'compareDuel',
    leftTitle: 'Bookmark A',
    leftLines: ['Chart Visual Mode', '+ Clear All Filters', 'Reset Button!'],
    leftTone: 'indigo',
    rightTitle: 'Bookmark B',
    rightLines: ['Raw Table View', 'Saved Slicer State', '1-Click Toggle'],
    rightTone: 'sage',
    verdict: 'Capture & Toggle Saved Report States',
    caption: 'Bookmarks power "Reset All Filters" buttons and let executives toggle cleanly between Chart and Table views.'
  },
  323: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Hover Bar', l1: 'Cursor Over', l2: '"Sales" Dept', tone: 'indigo' },
      { top: 'Popup Tooltip', l1: 'Avg Salary ·', l2: 'Tenure · Cause', tone: 'sage' },
      { top: 'Decluttered', l1: 'Extra Context', l2: 'Zero Crowding', tone: 'vermilion' }
    ],
    footerTag: 'On-Demand Hover Details Keep Pages Clean',
    caption: 'Hovering over a bar pops up Avg Salary, Tenure, and Top Exit Reason without cluttering the main canvas.'
  },
  318: {
    engine: 'tableSpotlight',
    headers: ['Name (Seen ✓)', 'Dept (Seen ✓)', 'Salary (OLS 🔒)'],
    rows: [
      ['Ananya', 'Sales', 'HIDDEN ✕'],
      ['Rohan', 'Sales', 'HIDDEN ✕'],
      ['Kabir', 'Sales', 'HIDDEN ✕']
    ],
    focus: 'colDrop',
    badge: 'Object-Level Security Hides Columns',
    caption: 'OLS lets leads view attendance and headcount while hiding the sensitive Annual_Salary column completely.'
  },

  // === SECTION 09: TABLEAU ===
  343: {
    engine: 'pillarScan',
    topTag: 'Blue Dimension Slices Totals',
    pillars: [
      { label: 'East', height: 68, tone: 'indigo' },
      { label: 'West', height: 86, tone: 'sage' },
      { label: 'North', height: 52, tone: 'indigo' },
      { label: 'South', height: 60, tone: 'sage' }
    ],
    gateLabel: 'Grouped By',
    forks: [
      { label: 'Draws Headers', tone: 'indigo' },
      { label: 'Sets Detail', tone: 'sage' }
    ],
    footerTag: 'Dragging Region Splits Sales into 4 Bars',
    caption: 'Dragging categorical Region onto Columns cleanly slices total revenue into East, West, North, and South bars.'
  },
  344: {
    engine: 'channelBars',
    sourceTitle: 'Green Measure',
    sourceSub: 'Aggregates',
    rows: [
      { label: 'AVG(Sales) · Option', pct: 48, winner: false },
      { label: 'COUNT(Orders) · Opt', pct: 62, winner: false },
      { label: 'SUM(Sales) → Default!', pct: 92, winner: true }
    ],
    stamp: 'AXIS!',
    bottomTag: 'Continuous Numeric Values Aggregate',
    caption: 'Dragging quantitative Sales onto Rows automatically draws a continuous numerical axis summing total revenue.'
  },
  345: {
    engine: 'compareDuel',
    leftTitle: 'Blue Discrete',
    leftLines: ["DATEPART('month')", 'Jan..Dec Grouped', 'Compares Seasons'],
    leftTone: 'indigo',
    rightTitle: 'Green Continuous',
    rightLines: ["DATETRUNC('month')", '24-Mo Timeline', 'Never Merges Years'],
    rightTone: 'sage',
    verdict: 'Headers (Discrete) vs Flowing Axis (Continuous)',
    caption: 'Blue DATEPART stacks seasonal months; Green DATETRUNC plots an unbroken 24-month historical timeline.'
  },
  346: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Base Fields', l1: 'SUM([Profit])', l2: 'SUM([Sales])', tone: 'indigo' },
      { top: 'Formula Rule', l1: 'Margin Ratio', l2: 'Or Flag > 5k', tone: 'sage' },
      { top: 'New Column', l1: 'Profit Margin', l2: '"High" Tier', tone: 'vermilion' }
    ],
    footerTag: 'Row or Aggregate Formulas Reused Across Sheets',
    caption: 'Calculated fields compute Profit Margin ratios or classify orders above ₹5,000 cleanly across worksheets.'
  },
  355: {
    engine: 'compareDuel',
    leftTitle: 'Calculated Field',
    leftLines: ['Sales - Cost', 'Runs in Database', 'Independent of Viz'],
    leftTone: 'indigo',
    rightTitle: 'Table Calc',
    rightLines: ['3-Mo Moving Avg', 'Rank On Screen', 'Depends on Layout'],
    rightTone: 'sage',
    verdict: 'Data-Source Math vs On-Screen Window Math',
    caption: 'Profit = Sales - Cost runs at query time; 3-month rolling averages and screen ranks run strictly on the visible chart.'
  },
  347: {
    engine: 'channelBars',
    sourceTitle: 'Top N Slider',
    sourceSub: 'Interactive',
    rows: [
      { label: 'Top 5 Customers', pct: 42, winner: false },
      { label: 'Top 10 Customers', pct: 68, winner: false },
      { label: 'Top 15 Selected!', pct: 95, winner: true }
    ],
    stamp: 'LIVE!',
    bottomTag: 'What-If Slider Controls Formulas & Charts',
    caption: 'A Top N parameter gives managers a live dropdown/slider (5, 10, 15) toggling how many top buyers appear.'
  },
  348: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Full National', l1: 'All Years', l2: 'All 4 Regions', tone: 'indigo' },
      { top: 'Filters', l1: 'Year = 2026', l2: 'Region = West', tone: 'vermilion' },
      { top: 'Focused View', l1: '2026 West', l2: 'Sales Only', tone: 'sage' }
    ],
    footerTag: 'Narrow Data Down to Relevant Scope',
    caption: 'Setting filters to Year = 2026 and Region = West trims national clutter down to one target market.'
  },
  349: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'Extract / Data Source (Block Old Years)', tone: 'indigo' },
      { n: '2', label: 'Context Filter (Pinned Scope Workspace)', tone: 'vermilion' },
      { n: '3', label: 'Sets / Top N / FIXED LOD Evaluated', tone: 'sage' },
      { n: '4', label: 'Dimension Filter (User Picks Dept)', tone: 'indigo' },
      { n: '5', label: 'Measure Filter & Table Calc Last', tone: 'sage' }
    ],
    caption: 'Tableau executes filters in a strict 6-step order: Data Source → Context → Top N/FIXED → Dimension → Measure.'
  },
  350: {
    engine: 'compareDuel',
    leftTitle: 'Normal Filter ✕',
    leftLines: ['Top 10 Global First', 'Then Filter Finance', 'Returns Only 3 Rows!'],
    leftTone: 'vermilion',
    rightTitle: 'Context Filter ✓',
    rightLines: ['Finance Context 1st', 'Then Top 10 Inside', 'True Top 10 Finance!'],
    rightTone: 'sage',
    verdict: 'Context Runs BEFORE Top N & FIXED LOD',
    caption: 'Putting Department = Finance into Context filters Finance first so Top 10 returns 10 Finance customers cleanly.'
  },
  356: {
    engine: 'channelBars',
    sourceTitle: 'Same Chart',
    sourceSub: '2 Grains',
    rows: [
      { label: 'Maya · ₹48k', pct: 48, winner: false },
      { label: 'Dept Avg Line · ₹64k', pct: 68, winner: true },
      { label: 'Rohan · ₹86k', pct: 90, winner: false }
    ],
    stamp: 'FIXED!',
    bottomTag: 'Compare Individual vs Team Average',
    caption: 'LOD expressions let each individual salary bar sit right alongside its overall Department Average reference.'
  },
  357: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Chart Filter', l1: 'Only 2026', l2: 'Orders Shown', tone: 'indigo' },
      { top: 'FIXED Cust', l1: 'MIN(Order)', l2: 'All-Time Date', tone: 'vermilion' },
      { top: 'Cohort Date', l1: 'True First', l2: '2023 Signup', tone: 'sage' }
    ],
    footerTag: 'Computes at Exact Granularity Regardless of Filters',
    caption: 'FIXED [Customer ID] computes a buyer’s true first-ever purchase date even while the sheet filters strictly to 2026.'
  },
  358: {
    engine: 'stageFlow',
    nodes: [
      { top: 'View Level', l1: 'Region Only', l2: '(No Cust Pill)', tone: 'indigo' },
      { top: 'INCLUDE Cust', l1: 'Sum per Buyer', l2: 'In Background', tone: 'sage' },
      { top: 'Result', l1: 'Avg Order /', l2: 'Customer Plot', tone: 'vermilion' }
    ],
    footerTag: 'Adds Finer Detail Inside Aggregation',
    caption: 'INCLUDE computes per-customer order totals first before averaging cleanly onto a coarser Region bar chart.'
  },
  359: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Sheet Grain', l1: 'Region +', l2: 'State Shown', tone: 'indigo' },
      { top: 'EXCLUDE State', l1: 'Drop State', l2: 'Lift to Region', tone: 'sage' },
      { top: 'Comparison', l1: 'State Sales', l2: 'vs Region Sum', tone: 'vermilion' }
    ],
    footerTag: 'Subtracts Finer Sheet Field to Compare Parent',
    caption: 'With State on screen, EXCLUDE [State] drops down to the parent Regional total so states compare against their region.'
  },
  360: {
    engine: 'compareDuel',
    leftTitle: 'Live Link',
    leftLines: ['Hits Slow DB Directly', 'Seconds Lag Per Click', 'Use for Ops Monitor'],
    leftTone: 'indigo',
    rightTitle: 'Extract (.hyper) ✓',
    rightLines: ['Local Column Snapshot', 'Millisecond Speed', 'Ideal for BI Decks!'],
    rightTone: 'sage',
    verdict: 'Hyper Extract for Speed · Live for Real-Time',
    caption: 'Snapshots into Tableau’s .hyper Extract accelerate slow SQL/Excel files from sluggish seconds down to milliseconds.'
  },
  361: {
    engine: 'vennJoin',
    leftLabel: 'SQL Actual Sales',
    rightLabel: 'Excel Targets',
    mode: 'left',
    resultBadge: 'Blended at Month Grain',
    footerTag: 'Combine Separate Sources After Aggregating',
    caption: 'Data Blending merges daily SQL actuals with monthly Excel targets cleanly on a common aggregated Month key.'
  },
  362: {
    engine: 'compareDuel',
    leftTitle: 'Noodles (Rel ✓)',
    leftLines: ['Orders ~ Targets', 'Separate Grains OK', 'Never Double-Counts!'],
    leftTone: 'sage',
    rightTitle: 'Physical Join',
    rightLines: ['1 Flattened Table', 'Row Multiplication', 'Use Only If Needed'],
    rightTone: 'indigo',
    verdict: 'Prefer Smart Noodles Over Rigid Joins',
    caption: 'Tableau Relationships ("noodles") query each table at its native grain so sales and targets never duplicate metrics.'
  },
  363: {
    engine: 'compareDuel',
    leftTitle: 'Join / Rel (Same DB)',
    leftLines: ['Orders + Customers', 'Row-Level Match', 'Prefer Default ✓'],
    leftTone: 'sage',
    rightTitle: 'Data Blend (Split)',
    rightLines: ['SQL + Excel Targets', 'Different Grains', 'Post-Agg Match'],
    rightTone: 'indigo',
    verdict: 'Relate/Join Same Sources · Blend Across Silos',
    caption: 'Join or relate Orders and Customers inside the same source; blend only when merging separate systems like SQL + Excel.'
  },
  352: {
    engine: 'compareDuel',
    leftTitle: 'Worksheet 1',
    leftLines: ['Dept Exits Bar', '1 Focused Chart', 'Building Block'],
    leftTone: 'indigo',
    rightTitle: 'Worksheet 2',
    rightLines: ['Monthly Trend Line', 'Another Single Chart', 'Combined Later'],
    rightTone: 'sage',
    verdict: 'Each Worksheet Builds One Visual Piece',
    caption: 'One worksheet crafts a Department bar chart while a second holds the monthly trend line before combining.'
  },
  351: {
    engine: 'starHub',
    centerTitle: 'Dashboard',
    centerSub: 'Click Filters All',
    spokes: [
      { label: 'KPI Header', tone: 'vermilion' },
      { label: 'Dept Bars', tone: 'indigo' },
      { label: 'Exit Reasons', tone: 'sage' }
    ],
    direction: 'out',
    caption: 'A dashboard places KPIs, bars, and exit reasons on one interactive canvas where clicking any bar filters the page.'
  },
  353: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'Scene 1: Overall Exit Rate Snapshot', tone: 'indigo' },
      { n: '2', label: 'Scene 2: High-Attrition Departments', tone: 'sage' },
      { n: '3', label: 'Scene 3: Root Survey Exit Reasons', tone: 'vermilion' },
      { n: '4', label: 'Scene 4: HR Retention Action Plan', tone: 'vermilion' }
    ],
    caption: 'A 4-point Story walks HR smoothly from overall exits → hot departments → causes → retention recommendations.'
  },
  354: {
    engine: 'pillarScan',
    topTag: 'Revenue ₹ (Bars) + Margin % (Line)',
    pillars: [
      { label: 'Q1 ₹', height: 55, tone: 'indigo' },
      { label: 'Q2 ₹', height: 82, tone: 'indigo' },
      { label: 'Q3 %', height: 68, tone: 'vermilion' }
    ],
    gateLabel: 'Dual Axis',
    forks: [
      { label: 'Left: ₹ Sales', tone: 'indigo' },
      { label: 'Right: % Profit', tone: 'vermilion' }
    ],
    footerTag: 'Overlay Different Scales on One Visual',
    caption: 'A dual-axis chart pairs rupee Revenue bars on the left axis cleanly with Profit Margin % as a line on the right.'
  },
  364: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Use as Filter', l1: 'Click "Sales"', l2: 'On Dept Bar', tone: 'vermilion' },
      { top: 'Event Action', l1: 'Filters All', l2: 'Other Sheets', tone: 'indigo' },
      { top: 'Instant Sync', l1: 'Sales Trend', l2: '+ Sales KPI', tone: 'sage' }
    ],
    footerTag: 'Charts Control Fellow Charts Live',
    caption: 'Enabling "Use as Filter" lets clicking "Sales" immediately slice nearby KPI cards and trend lines.'
  },
  365: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Context Pin', l1: 'Region Pick', l2: '+ Context', tone: 'indigo' },
      { top: 'Parameter', l1: 'Top N Slider', l2: 'Live Scope', tone: 'sage' },
      { top: 'Margin Alert', l1: 'Spot Losses', l2: 'In Seconds', tone: 'vermilion' }
    ],
    footerTag: 'E-Commerce Profit Exploration Dashboard',
    caption: 'Combining a Top N parameter slider with Context filters lets regional leads pinpoint loss-making products fast.'
  },
  336: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Connect', l1: 'PostgreSQL', l2: '5M Order Rows', tone: 'indigo' },
      { top: 'VizQL Drag', l1: 'Drag & Drop', l2: 'Live Queries', tone: 'sage' },
      { top: 'Exec View', l1: 'Filterable', l2: 'In Minutes', tone: 'vermilion' }
    ],
    footerTag: 'Visual Analytics Engine Translating Drag to SQL',
    caption: 'Tableau connects to millions of PostgreSQL rows and turns simple field drags into fast interactive dashboards.'
  },
  337: {
    engine: 'compareDuel',
    leftTitle: 'Before (5 Files ✕)',
    leftLines: ['Static Weekly Excel', 'Emailed Everywhere', 'No Self-Service'],
    leftTone: 'vermilion',
    rightTitle: 'After (1 View ✓)',
    rightLines: ['Live Interactive Viz', 'Filter Region/Store', 'Managers Self-Serve'],
    rightTone: 'sage',
    verdict: 'Replace Static Spreadsheets with Live Exploration',
    caption: 'Swap five rigid weekly Excel exports for one interactive view where managers slice store and quarter themselves.'
  },
  338: {
    engine: 'compareDuel',
    leftTitle: 'Creator Role',
    leftLines: ['Tableau Prep +', 'Desktop Author', 'Builds Models'],
    leftTone: 'indigo',
    rightTitle: 'Viewer Role',
    rightLines: ['Browser / Server', 'Filter & Export', 'Reads Dashboards'],
    rightTone: 'sage',
    verdict: 'Creators Build · Explorers Remix · Viewers Slice',
    caption: 'Analysts hold Creator licenses for Prep + Desktop authoring; regional managers get streamlined Viewer access.'
  },
  339: {
    engine: 'compareDuel',
    leftTitle: '.twb (Blueprint)',
    leftLines: ['XML Layout Only', 'Needs DB Access', 'Tiny File Size'],
    leftTone: 'indigo',
    rightTitle: '.twbx (Packaged ✓)',
    rightLines: ['Layout + Data', 'Images + Extract', 'Open Anywhere!'],
    rightTone: 'sage',
    verdict: 'Always Share .twbx Over Email',
    caption: 'Emailing a .twbx packaged workbook bundles the local extract inside so recipients open it immediately without DB links.'
  },
  340: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Regulated DB', l1: 'Bank / Health', l2: 'Patient Data', tone: 'indigo' },
      { top: 'Firewall', l1: 'Tableau Server', l2: 'Own Hardware', tone: 'sage' },
      { top: 'Locked Down', l1: 'Zero Public', l2: 'Cloud Upload', tone: 'vermilion' }
    ],
    footerTag: 'On-Premise Enterprise Hosting',
    caption: 'Healthcare and banking teams deploy Tableau Server behind private firewalls so sensitive records stay on-premise.'
  },
  341: {
    engine: 'compareDuel',
    leftTitle: 'Public OK ✓',
    leftLines: ['IPL Cricket Stats', 'Open E-Com Demo', 'Great on Resume!'],
    leftTone: 'sage',
    rightTitle: 'NEVER Upload ✕',
    rightLines: ['BlinkIt / Praneta', 'Company PII Rows', 'Public To Whole Web!'],
    rightTone: 'vermilion',
    verdict: 'Showcase Public Demos Only · Zero Private Data',
    caption: 'Publish public IPL or demo portfolios on Tableau Public—never upload private BlinkIt or company spreadsheets.'
  },
  342: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Office SQL', l1: 'Private Local', l2: 'Sales Tables', tone: 'indigo' },
      { top: 'Tableau Bridge', l1: 'Encrypted', l2: 'Morning Sync', tone: 'sage' },
      { top: 'Tableau Cloud', l1: 'Zero Server', l2: 'SaaS Ready', tone: 'vermilion' }
    ],
    footerTag: 'SaaS Cloud + Bridge for Private DB Refresh',
    caption: 'A startup skips IT hardware with Tableau Cloud and schedules Tableau Bridge to sync private office SQL nightly.'
  },

  // === SECTION 10: R PROGRAMMING ===
  386: {
    engine: 'pillarScan',
    topTag: 'ggplot2 Dept Salary Spread',
    pillars: [
      { label: 'HR', height: 48, tone: 'indigo' },
      { label: 'Sales', height: 76, tone: 'sage' },
      { label: 'Tech', height: 92, tone: 'vermilion' }
    ],
    gateLabel: 'IQR Whiskers',
    forks: [
      { label: 'Shows Spread', tone: 'indigo' },
      { label: 'Spots Outliers', tone: 'vermilion' }
    ],
    footerTag: 'Grammar of Graphics Layered Plots',
    caption: 'A multi-department ggplot2 boxplot visualizes medians, interquartile spread, and salary outliers across teams at once.'
  },
  369: {
    engine: 'matrixGrid',
    topLeft: { title: 'numeric / double', sub: 'class(salary) → 48.5', tone: 'indigo' },
    topRight: { title: 'integer (500L)', sub: 'Whole Counts', tone: 'sage' },
    botLeft: { title: 'character', sub: '"Finance" · Strings', tone: 'vermilion' },
    botRight: { title: 'logical / factor', sub: 'TRUE · Levels', tone: 'indigo' },
    highlight: 0,
    caption: 'Check column structures cleanly with class(df$salary) or typeof(x) before statistical modeling in R.'
  },
  376: {
    engine: 'compareDuel',
    leftTitle: 'Vector c(1, "a")',
    leftLines: ['Same Type Forced!', '1 Coerced → "1"', '["1", "a"]'],
    leftTone: 'vermilion',
    rightTitle: 'List list(1, "a")',
    rightLines: ['Mixed Types Kept!', '1 Stays Numeric', '"a" Stays Char'],
    rightTone: 'sage',
    verdict: 'Atomic Coercion vs Flexible Mixed Container',
    caption: 'c(1, "a") forces 1 into string "1", whereas list(1, "a") cleanly keeps numbers and text together.'
  },
  366: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Survey CSV', l1: 'Experiment /', l2: 'AB Data', tone: 'indigo' },
      { top: 'R Stats', l1: 't-test + lm()', l2: 'Regression', tone: 'sage' },
      { top: 'ggplot2', l1: 'Clean Visual', l2: 'Reproducible', tone: 'vermilion' }
    ],
    footerTag: 'Statistical Modeling + Publication Plots',
    caption: 'R shines on survey experiments—running t-tests, linear regressions, and publication-grade ggplot2 charts seamlessly.'
  },
  368: {
    engine: 'matrixGrid',
    topLeft: { title: 'Script Pane', sub: 'dplyr Pipeline Code', tone: 'indigo' },
    topRight: { title: 'Environment Tab', sub: 'Inspect df Columns!', tone: 'sage' },
    botLeft: { title: 'Console', sub: 'Runs Commands', tone: 'indigo' },
    botRight: { title: 'Plots / Help', sub: 'Live ggplot Charts', tone: 'vermilion' },
    highlight: 1,
    caption: 'RStudio puts scripts, live imported df inspector, console output, and ggplot charts side-by-side in 4 panes.'
  }
};
