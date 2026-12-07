// Curated Japanese Washi Visual Specs for Sections 06 (SQL) & 07 (Microsoft Excel)
export const SEC_06_07_SPECS = {
  // === SECTION 06: SQL ===
  206: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Database', l1: 'Huge Sales DB', l2: 'On Server', tone: 'indigo' },
      { top: 'SQL Query', l1: 'Last Month', l2: 'By Region', tone: 'sage' },
      { top: 'Summary', l1: '4 Clean Rows', l2: 'No Big CSV!', tone: 'vermilion' }
    ],
    footerTag: 'Ask Database Directly Without Huge Downloads',
    caption: 'SQL summarizes regional sales directly inside the database engine without pulling millions of raw rows locally.'
  },
  207: {
    engine: 'channelBars',
    sourceTitle: 'Raw Orders',
    sourceSub: 'Filter SQL',
    rows: [
      { label: 'Full DB · 5,000,000', pct: 95, winner: false },
      { label: 'SQL WHERE → 20k Clean', pct: 22, winner: true }
    ],
    stamp: '250x SLIM!',
    bottomTag: 'Pre-Filter in SQL Before Power BI',
    caption: 'Filtering 5M transaction rows down to 20k relevant rows in SQL keeps downstream Power BI dashboards blazing fast.'
  },
  255: {
    engine: 'compareDuel',
    leftTitle: 'Breaks Index ✕',
    leftLines: ['YEAR(date) = 2026', 'Full Table Scan', 'Minutes Slow'],
    leftTone: 'vermilion',
    rightTitle: 'Index SARGable ✓',
    rightLines: [">= '2026-01-01'", "<  '2027-01-01'", 'Instant Seek!'],
    rightTone: 'sage',
    verdict: 'Keep Indexed Column Untouched on Left',
    caption: 'Swapping YEAR(order_date) for an explicit date range lets the database use its index smoothly.'
  },
  234: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Inner Query', l1: 'AVG(salary)', l2: '= ₹62,000', tone: 'indigo' },
      { top: 'Outer Check', l1: 'WHERE salary', l2: '> ₹62,000', tone: 'sage' },
      { top: 'Output', l1: 'Above-Avg', l2: 'Staff Only', tone: 'vermilion' }
    ],
    footerTag: 'Nested Inner Result Feeds Outer Filter',
    caption: 'The inner subquery finds the ₹62,000 company average first, and the outer query keeps earners above it.'
  },
  240: {
    engine: 'tableSpotlight',
    headers: ['staff', 'salary', 'RANK()'],
    rows: [
      ['Ananya', '₹90,000', '1 (Tie)'],
      ['Rohan', '₹90,000', '1 (Tie)'],
      ['Kabir', '₹80,000', '3 (Gap!)']
    ],
    focus: 'col',
    badge: 'Leaves Gap (1, 1, 3) on Ties',
    caption: 'RANK() awards ties equal rank (1, 1) and skips rank 2, assigning the next salary ₹80,000 to rank 3.'
  },
  241: {
    engine: 'tableSpotlight',
    headers: ['staff', 'salary', 'DENSE_RANK'],
    rows: [
      ['Ananya', '₹90,000', '1 (Top)'],
      ['Rohan', '₹90,000', '1 (Top)'],
      ['Kabir', '₹80,000', '2 (2nd High!)']
    ],
    focus: 'col',
    badge: 'Zero Gaps → Ideal for Nth Highest',
    caption: 'DENSE_RANK() steps cleanly from 1 to 2 after ties—always returning ₹80,000 as the true 2nd highest salary.'
  },
  244: {
    engine: 'compareDuel',
    leftTitle: 'GROUP BY dept',
    leftLines: ['500 Rows → 8 Rows', 'Collapses Detail', 'Dept Summary Only'],
    leftTone: 'indigo',
    rightTitle: 'PARTITION BY',
    rightLines: ['Keeps All 500 Rows', '+ Dept Avg Column', 'Side-by-Side Diff'],
    rightTone: 'sage',
    verdict: 'Collapse to Summary vs Keep Every Row',
    caption: 'GROUP BY shrinks 500 staff into 8 department rows; PARTITION BY preserves all 500 rows with dept average beside each.'
  },
  208: {
    engine: 'concentricZen',
    rings: [
      { label: 'PostgreSQL Database', tone: 'indigo' },
      { label: 'Customers · Orders · Payments', tone: 'sage' }
    ],
    stamp: 'ACID Safe',
    caption: 'A relational database cleanly organizes Customers, Orders, Payments, and Products with enforced rules.'
  },
  209: {
    engine: 'tableSpotlight',
    headers: ['emp_id', 'name', 'dept'],
    rows: [
      ['101', 'Aarav', 'Sales'],
      ['102', 'Meera', 'Finance'],
      ['103', 'Vikram', 'HR']
    ],
    focus: 'grid',
    badge: 'Structured Rows & Typed Columns',
    caption: 'Each SQL table pairs fixed column attributes (emp_id, name, dept, salary) with individual record rows.'
  },
  210: {
    engine: 'tableSpotlight',
    headers: ['employee_id (PK)', 'name', 'dept'],
    rows: [
      ['101 · Unique ✓', 'Aarav', 'Sales'],
      ['102 · Unique ✓', 'Meera', 'Finance'],
      ['NULL ✕ Blocked', '—', '—']
    ],
    focus: 'col',
    badge: 'Unique + Never NULL Identifier',
    caption: 'employee_id as Primary Key forbids duplicates or blanks so every employee row has one exact identity.'
  },
  211: {
    engine: 'starHub',
    centerTitle: 'customers',
    centerSub: 'cust_id (PK)',
    spokes: [
      { label: 'orders.cust_id', tone: 'vermilion' },
      { label: 'No Orphan Rows', tone: 'sage' }
    ],
    direction: 'in',
    caption: 'customer_id inside Orders points back to Customers PK—guaranteeing every order belongs to a real customer.'
  },
  212: {
    engine: 'compareDuel',
    leftTitle: 'Candidate Keys',
    leftLines: ['emp_id (Unique ✓)', 'email (Unique ✓)', 'pan_num (Unique ✓)'],
    leftTone: 'indigo',
    rightTitle: 'Chosen Primary',
    rightLines: ['Pick 1 Best PK:', 'emp_id', 'Others Stay Unique'],
    rightTone: 'sage',
    verdict: 'All Eligible Unique Keys vs Picked One',
    caption: 'Both emp_id, email, and PAN uniquely identify a worker (candidate keys); one becomes the official Primary Key.'
  },
  213: {
    engine: 'tableSpotlight',
    headers: ['order_id + product_id', 'qty'],
    rows: [
      ['(ORD-1, SKU-A) Unique', '2'],
      ['(ORD-1, SKU-B) Unique', '1'],
      ['(ORD-2, SKU-A) Unique', '4']
    ],
    focus: 'rowcol',
    badge: 'Paired Columns Form Unique Key',
    caption: 'Neither order_id nor product_id is unique alone in order_items, but together (order_id, product_id) guarantees uniqueness.'
  },
  215: {
    engine: 'compareDuel',
    leftTitle: 'CHAR(2) Fixed',
    leftLines: ['"MH", "KA", "DL"', 'Exact 2 Slots Always', 'Zero Length Calc'],
    leftTone: 'indigo',
    rightTitle: 'VARCHAR(100)',
    rightLines: ['"Aarav", Long Mail', 'Uses Exact Bytes', 'No Wasted Spaces'],
    rightTone: 'sage',
    verdict: 'Fixed Length Codes vs Variable Text',
    caption: 'Use fixed CHAR(2) for 2-letter state codes like MH; use VARCHAR(100) for varying customer names or emails.'
  },
  217: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'DELETE WHERE id=5 (Removes 1 Row)', tone: 'indigo' },
      { n: '2', label: 'TRUNCATE staging (Empties All Rows Fast)', tone: 'sage' },
      { n: '3', label: 'DROP TABLE temp (Deletes Whole Table!)', tone: 'vermilion' }
    ],
    caption: 'DELETE clears filtered rows; TRUNCATE wipes all rows keeping structure; DROP erases the entire table.'
  },
  246: {
    engine: 'starHub',
    centerTitle: 'customers',
    centerSub: '1 Address Row',
    spokes: [
      { label: 'Order #1 Ref', tone: 'indigo' },
      { label: 'Order #2 Ref', tone: 'indigo' },
      { label: 'Update 1 Place!', tone: 'sage' }
    ],
    direction: 'in',
    caption: 'Storing address once in customers prevents repeating and updating addresses across 50 separate order rows.'
  },
  247: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1NF', label: 'Split "Python, SQL" → Atomic Single Cells', tone: 'indigo' },
      { n: '2NF', label: 'Move product_name → Products Table', tone: 'sage' },
      { n: '3NF', label: 'Move dept_location → Departments Table', tone: 'vermilion' }
    ],
    caption: '1NF ensures one value per cell; 2NF removes partial key dependency; 3NF moves non-key dependencies out.'
  },
  249: {
    engine: 'stageFlow',
    nodes: [
      { top: 'One Call', l1: 'CALL refresh', l2: "('2026-11')", tone: 'indigo' },
      { top: 'Clean Run', l1: 'Staging Wipe', l2: '+ Validate', tone: 'sage' },
      { top: 'Updated', l1: 'KPI Summary', l2: 'Auto Loaded', tone: 'vermilion' }
    ],
    footerTag: 'Reusable Saved SQL Routine on Server',
    caption: 'One stored procedure call automates staging cleanup and monthly KPI table refreshes without copy-pasting queries.'
  },
  250: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Salary Edit', l1: 'UPDATE staff', l2: 'salary = 95k', tone: 'indigo' },
      { top: 'Auto Trigger', l1: 'Fires On Edit', l2: 'Instant Hook', tone: 'vermilion' },
      { top: 'Audit Log', l1: 'Timestamp +', l2: 'Old/New Saved', tone: 'sage' }
    ],
    footerTag: 'Event-Driven Background Database Guard',
    caption: 'Whenever someone updates a salary column, a trigger automatically logs a timestamped record into salary_audit_log.'
  },

  // === SECTION 07: MICROSOFT EXCEL ===
  289: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Raw Table', l1: '500 Employee', l2: 'Flat Rows', tone: 'indigo' },
      { top: 'Pivot Drag', l1: 'Rows: Dept', l2: 'Cols: Reason', tone: 'sage' },
      { top: '10s Summary', l1: 'Exit Matrix', l2: 'Zero Formulas', tone: 'vermilion' }
    ],
    footerTag: 'Drag-and-Drop Instant Summarization',
    caption: 'A Pivot Table turns 500 flat employee rows into a clean exit breakdown by department and reason in ten seconds.'
  },
  290: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Click Slicer', l1: 'City: "Pune"', l2: 'User Filter', tone: 'vermilion' },
      { top: 'Synced Pivot', l1: 'Table Updates', l2: 'Auto Slice', tone: 'indigo' },
      { top: 'Pivot Chart', l1: 'Bars Redraw', l2: 'Live Sync', tone: 'sage' }
    ],
    footerTag: 'One Slicer Filters Table & Chart Together',
    caption: 'Clicking "Pune" on a Slicer immediately recalculates both the linked Pivot Table and visual Pivot Chart together.'
  },
  291: {
    engine: 'compareDuel',
    leftTitle: 'Wide 12 Cols ✕',
    leftLines: ['Jan | Feb | Mar..Dec', 'Breaks Pivot Trends', 'Hard to Slice'],
    leftTone: 'vermilion',
    rightTitle: 'Unpivoted Tidy ✓',
    rightLines: ['Month | Sales', '12 Neat Rows', 'Auto Refresh!'],
    rightTone: 'sage',
    verdict: 'Unpivot Wide Months into Long Tidy Columns',
    caption: 'Power Query unpivots 12 messy monthly columns (Jan..Dec) into clean Month and Sales columns automatically.'
  },
  293: {
    engine: 'compareDuel',
    leftTitle: 'Valid Blanks ✓',
    leftLines: ['exit_date = Empty', 'Active Employee', 'Keep As-Is!'],
    leftTone: 'sage',
    rightTitle: 'Missing Typos',
    rightLines: ['Blank Salary / Age', 'Fill Median or', '"Not Provided"'],
    rightTone: 'indigo',
    verdict: 'Understand Why Blank Before Fixing',
    caption: 'Active employees naturally have blank exit dates (keep!), while blank missing ages get flagged "Not Provided" in PQ.'
  },
  295: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Raw Sheets', l1: 'Multi-Sheet', l2: 'HR Export', tone: 'indigo' },
      { top: 'Power Query', l1: 'Clean + Join', l2: 'VBA Rules', tone: 'sage' },
      { top: '1-Click Hub', l1: 'Live Refresh', l2: 'Slicer Ready', tone: 'vermilion' }
    ],
    footerTag: 'Repeatable Self-Refreshing HR Dashboard',
    caption: 'Combining Power Query cleanup with interactive Pivot Slicers turns multi-sheet HR exports into a 1-click dashboard.'
  },
  284: {
    engine: 'channelBars',
    sourceTitle: 'Attrition Rules',
    sourceSub: 'Auto Ink',
    rows: [
      { label: 'Tech · 7% (Green)', pct: 28, winner: false },
      { label: 'Ops · 14% (Amber)', pct: 55, winner: false },
      { label: 'Sales · 26% (>20% RED!)', pct: 92, winner: true }
    ],
    stamp: 'ALERT!',
    bottomTag: 'Cells Light Up Automatically by Rule',
    caption: 'Conditional Formatting automatically flags departments exceeding 20% attrition red while keeping <10% teams green.'
  },
  285: {
    engine: 'tableSpotlight',
    headers: ['emp', 'status (Dropdown Only)'],
    rows: [
      ['Priya', 'Active ✓'],
      ['Karan', 'Resigned ✓'],
      ['Typo', '"resignd" ✕ Blocked!']
    ],
    focus: 'col',
    badge: 'Dropdown Enforces Exact Spelling',
    caption: 'Data Validation restricts entries to ["Active, On Leave, Resigned, Terminated"] so typos never poison Pivot counts.'
  },
  286: {
    engine: 'tableSpotlight',
    headers: ['Full Name', 'First Name (Ctrl+E)'],
    rows: [
      ['Girish Sabale', 'Girish (Typed)'],
      ['Ananya Joshi', 'Ananya (Auto ✓)'],
      ['Rohan Verma', 'Rohan (Auto ✓)']
    ],
    focus: 'col',
    badge: 'Pattern Fill Down 500 Rows',
    caption: 'Type "Girish" beside "Girish Sabale" once and hit Ctrl+E—Flash Fill detects the pattern down all 500 rows.'
  },
  287: {
    engine: 'tableSpotlight',
    headers: ['order_id', 'amount', 'Action'],
    rows: [
      ['ORD-901', '₹500', 'Keep ✓'],
      ['ORD-901', '₹500', 'Removed ✕'],
      ['ORD-902', '₹820', 'Keep ✓']
    ],
    focus: 'rowcol',
    badge: 'Deduplicate on Unique Key Column',
    caption: 'Selecting Remove Duplicates specifically on order_id strips double exports in two clicks cleanly.'
  },
  288: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Combined Cell', l1: '"Pune, MH,', l2: '411001"', tone: 'indigo' },
      { top: 'Comma Split', l1: 'Text to', l2: 'Columns', tone: 'sage' },
      { top: '3 Clean Cols', l1: 'City | State', l2: '| Pincode', tone: 'vermilion' }
    ],
    footerTag: 'Split Delimited Strings Instantly',
    caption: 'Text to Columns uses the comma delimiter to split "Pune, Maharashtra, 411001" into City, State, and Pincode.'
  },
  256: {
    engine: 'stageFlow',
    nodes: [
      { top: '10k CSV', l1: 'Inspect Rows', l2: 'Quick Checks', tone: 'indigo' },
      { top: 'Pivot + Chart', l1: 'Summarize', l2: 'Sales Totals', tone: 'sage' },
      { top: 'Share File', l1: 'HR / Finance', l2: 'Readable UI', tone: 'vermilion' }
    ],
    footerTag: 'Fast Ad-Hoc Analysis & Stakeholder Sharing',
    caption: 'Open a 10,000-row export, build a clean Pivot summary in minutes, and send it straight to Finance or HR.'
  },
  257: {
    engine: 'compareDuel',
    leftTitle: 'Sweet Spot ✓',
    leftLines: ['500 HR Staff Rows', 'Fast Pivot & Slicers', 'Crisp Sharing'],
    leftTone: 'sage',
    rightTitle: 'Hitting Limit ✕',
    rightLines: ['5 Million Rows!', '1M Row Ceiling', 'Use SQL / Power BI'],
    rightTone: 'vermilion',
    verdict: '500 Rows in Excel · 5M Rows in SQL / BI',
    caption: 'Excel handles 500-row HR workbooks effortlessly, whereas 5M-row sales belong in SQL or Power BI.'
  },
  258: {
    engine: 'concentricZen',
    rings: [
      { label: 'Workbook (.xlsm File Container)', tone: 'indigo' },
      { label: 'Data + Pivots + Dashboard', tone: 'sage' }
    ],
    stamp: 'Full File',
    caption: 'One .xlsm workbook wraps raw tables, Pivot sheets, VBA macros, and the HR overview dashboard together.'
  },
  259: {
    engine: 'tableSpotlight',
    headers: ['Sheet 1', 'Sheet 2', 'Sheet 3'],
    rows: [
      ['Raw Data', 'Cleaned Data', 'HR Overview'],
      ['500 Staff', 'Power Query', 'Charts + KPI'],
      ['Untouched ✓', 'Validated ✓', 'Exec Ready ✓']
    ],
    focus: 'grid',
    badge: 'Separate Raw, Clean & Presentation Tabs',
    caption: 'Organizing separate worksheets for Raw Data, Cleaned Data, and HR Overview keeps audit trails spotless.'
  },
  260: {
    engine: 'compareDuel',
    leftTitle: 'Hardcoded ✕',
    leftLines: ['=500*10', 'Qty Changes?', 'Wrong Answer!'],
    leftTone: 'vermilion',
    rightTitle: 'Cell Ref ✓',
    rightLines: ['=B2*C2', 'Qty Updated?', 'Auto Updates!'],
    rightTone: 'sage',
    verdict: 'Always Reference Cells Instead of Numbers',
    caption: 'Writing =B2*C2 recalculates revenue automatically whenever quantity updates, avoiding silent errors.'
  }
};
