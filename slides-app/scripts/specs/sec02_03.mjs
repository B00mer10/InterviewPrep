// Curated Japanese Washi Visual Specs for Sections 02 (Fundamentals) & 03 (AI & GenAI)
export const SEC_02_03_SPECS = {
  // === SECTION 02: DATA ANALYTICS FUNDAMENTALS ===
  41: {
    engine: 'channelBars',
    sourceTitle: '6 Months',
    sourceSub: 'Orders',
    rows: [
      { label: 'Ads · 1x', pct: 38, winner: false },
      { label: 'Social · 1.5x', pct: 56, winner: false },
      { label: 'Search · 3x Repeat', pct: 95, winner: true }
    ],
    stamp: 'BEST!',
    bottomTag: 'Compare Channels → Act on Real Data',
    caption: '6 months of store orders compared by channel: Search brings 3x more repeat buyers than Ads.'
  },
  42: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Descriptive', l1: 'Monthly Rev', l2: 'What?', tone: 'indigo' },
      { top: 'Diagnostic', l1: 'iOS Bug', l2: 'Why?', tone: 'ink' },
      { top: 'Predictive', l1: 'Churn Risk', l2: 'Next?', tone: 'sage' },
      { top: 'Prescriptive', l1: 'Offer -20%', l2: 'Act!', tone: 'vermilion' }
    ],
    footerTag: 'Past Facts → Future Action',
    caption: 'Analytics progresses through 4 steps: tracking revenue, spotting the iOS bug, predicting churn, and offering a discount.'
  },
  45: {
    engine: 'calligraphyCurve',
    variant: 'forecast',
    topBadge: 'Past Logins + Tickets',
    endBadge: 'Churn Forecast',
    axisLeft: 'History',
    axisRight: 'Next Month',
    caption: 'Past login drops and support ticket spikes project smoothly forward into next month churn risk.'
  },
  46: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Forecast', l1: 'Unsold Milk', l2: '2 Days Left', tone: 'indigo' },
      { top: 'Optimize', l1: 'Margin Rule', l2: 'Clear Stock', tone: 'sage' },
      { top: 'Action', l1: '-20% Off', l2: 'Save Profit', tone: 'vermilion' }
    ],
    footerTag: 'Forecast → Best Action Recommended',
    caption: 'Instead of stopping at expiry prediction, prescriptive rules automatically trigger a 20% clearance discount.'
  },
  47: {
    engine: 'compareDuel',
    leftTitle: 'Data Analyst',
    leftLines: ['SQL + Power BI', 'Why churn spiked', 'Last quarter'],
    leftTone: 'indigo',
    rightTitle: 'Data Scientist',
    rightLines: ['ML Scoring Model', 'Runs every night', 'Inside app'],
    rightTone: 'vermilion',
    verdict: 'Explain Today vs Predict Automatically',
    caption: 'The Analyst explains why last quarter churned; the Scientist runs an automated nightly ML risk score.'
  },
  48: {
    engine: 'compareDuel',
    leftTitle: 'Business Analyst',
    leftLines: ['Stakeholder Bridge', 'Define Retention', 'Map Workflows'],
    leftTone: 'sage',
    rightTitle: 'Data Analyst',
    rightLines: ['SQL Queries', 'Clean Raw Tables', 'Build Dashboard'],
    rightTone: 'indigo',
    verdict: 'Define What KPI Means → Build Query & Chart',
    caption: 'Business Analyst aligns with teams on retention definitions; Data Analyst writes SQL and builds the dashboard.'
  },
  75: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'Clarify KPI: HR Exit Rate', tone: 'indigo' },
      { n: '2', label: 'Gather 500+ Employee Rows', tone: 'indigo' },
      { n: '3', label: 'Clean Nulls via Power Query & VBA', tone: 'sage' },
      { n: '4', label: 'Explore Department Attrition', tone: 'sage' },
      { n: '5', label: 'Analyze Top Exit Reasons', tone: 'vermilion' },
      { n: '6', label: 'Present 1-Click HR Report', tone: 'vermilion' }
    ],
    caption: 'Following the 6-step BlinkIt HR lifecycle from clarifying exit KPIs cleanly to delivering a 1-click executive report.'
  },
  49: {
    engine: 'tableSpotlight',
    headers: ['cust_id', 'date', 'amount'],
    rows: [
      ['C-101', '12-01', '₹490'],
      ['C-102', '12-02', '₹1,200'],
      ['C-103', '12-03', '₹850']
    ],
    focus: 'grid',
    badge: 'Fixed SQL Columns',
    caption: 'Structured data locks neatly into fixed SQL columns (customer_id, order_date, amount, status).'
  },
  50: {
    engine: 'clusterPlane',
    mode: 'media',
    items: ['Call Audio', 'Review Text', 'Scanned PDF', 'Store Img'],
    footerTag: 'No Fixed Row-Column Schema',
    caption: 'Support call recordings, review paragraphs, PDFs, and photos lack rigid SQL columns until processed.'
  },
  56: {
    engine: 'tableSpotlight',
    headers: ['dept', 'salary', 'exit'],
    rows: [
      ['Sales', '₹52k', 'Yes'],
      ['Tech', '₹88k', 'No'],
      ['HR', '₹45k', 'No']
    ],
    focus: 'rowcol',
    badge: 'Row = 1 Staff · Col = Feature',
    caption: 'In a 500-employee CSV table, every horizontal row is one person and every vertical column is an attribute.'
  },
  53: {
    engine: 'compareDuel',
    leftTitle: 'Dirty Input',
    leftLines: ['100 Duplicate Rows', 'Fake High Sales', 'Bad Campaign Call'],
    leftTone: 'vermilion',
    rightTitle: 'Clean Input',
    rightLines: ['Dupes Removed', 'True Margin Shown', 'Smart Decision'],
    rightTone: 'sage',
    verdict: 'Garbage In = Garbage Out',
    caption: 'Leaving 100 duplicate orders inflates total revenue and tricks teams into scaling a losing ad campaign.'
  },
  54: {
    engine: 'pillarScan',
    topTag: 'Start Y-Axis at Zero!',
    pillars: [
      { label: 'Sales', height: 82, tone: 'vermilion' },
      { label: 'Ops', height: 48, tone: 'indigo' },
      { label: 'Tech', height: 28, tone: 'sage' }
    ],
    gateLabel: '0 Baseline',
    forks: [
      { label: 'Honest Gap', tone: 'sage' },
      { label: 'No Truncation', tone: 'indigo' }
    ],
    footerTag: '500 HR Rows → 2 Clear Charts',
    caption: 'Two clean zero-baseline bar charts reveal top attrition departments honestly in five seconds.'
  },
  62: {
    engine: 'starHub',
    centerTitle: 'Company',
    centerSub: 'Goal Win',
    spokes: [
      { label: 'MRR Target', tone: 'vermilion' },
      { label: '30d Retain', tone: 'sage' },
      { label: 'HR Exit %', tone: 'indigo' }
    ],
    direction: 'in',
    caption: 'KPIs tie directly to mission-critical targets like MRR, 30-day retention, and HR attrition rate.'
  },
  63: {
    engine: 'concentricZen',
    rings: [
      { label: 'All Metrics: Visits, Opens', tone: 'indigo' },
      { label: 'KPI: Checkout Conversion %', tone: 'vermilion' }
    ],
    stamp: 'Revenue Tie',
    caption: 'Every KPI is a metric, but only goal-critical numbers like checkout conversion earn KPI status.'
  },
  57: {
    engine: 'compareDuel',
    leftTitle: 'SCD Type 1',
    leftLines: ['Overwrite "Pune"', 'Now: Bengaluru', 'History Lost!'],
    leftTone: 'indigo',
    rightTitle: 'SCD Type 2',
    rightLines: ['Pune (to Jun 30)', '+ Bengaluru Row', 'Full Audit Trail'],
    rightTone: 'sage',
    verdict: 'Erase Old vs Versioned History Rows',
    caption: 'Type 1 overwrites Pune with Bengaluru; Type 2 closes the old dated row and opens an active new one.'
  },
  58: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Raw Feeds', l1: 'CSV + JSON', l2: 'PDF + Audio', tone: 'indigo' },
      { top: 'AWS S3 Lake', l1: 'Native Form', l2: 'Schema-Read', tone: 'vermilion' },
      { top: 'Downstream', l1: 'ML + BI', l2: 'When Needed', tone: 'sage' }
    ],
    footerTag: 'Store Everything As-Is Until Read',
    caption: 'A single S3 data lake keeps raw CSVs, JSON logs, PDF invoices, and call audio intact for future ML or BI.'
  },
  59: {
    engine: 'stageFlow',
    nodes: [
      { top: 'App Rows', l1: '987654...', l2: '5/12/26', tone: 'indigo' },
      { top: 'Transform', l1: '98*** Masked', l2: '2026-12-05', tone: 'sage' },
      { top: 'Warehouse', l1: 'PII SAFE', l2: 'Clean Table', tone: 'ink' }
    ],
    footerTag: 'Mask PII on Staging Before Storage',
    caption: 'Raw customer phone/Aadhaar numbers are masked and dates fixed in staging before entering the warehouse.'
  },
  60: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Event Logs', l1: 'Click Stream', l2: 'Raw Events', tone: 'indigo' },
      { top: 'Cloud DWH', l1: 'BigQuery', l2: 'Snowflake', tone: 'vermilion' },
      { top: 'SQL / dbt', l1: 'Transform', l2: 'Inside DWH', tone: 'sage' }
    ],
    footerTag: 'Load Raw First → Clean with SQL/dbt',
    caption: 'ELT dumps raw click logs straight into Snowflake or BigQuery, then runs modular SQL models inside.'
  },
  61: {
    engine: 'vennJoin',
    leftLabel: 'Laptop Buyers',
    rightLabel: 'Sleeve Buyers',
    mode: 'inner',
    resultBadge: '38% Buy Both (3 Qtrs)',
    footerTag: 'Verify Lift Across Time Before Bundling',
    caption: 'Market-basket mining spots 38% of laptop buyers adding sleeves, confirmed across 3 quarters before discounting.'
  },
  65: {
    engine: 'starHub',
    centerTitle: 'Summer Heat',
    centerSub: 'True Driver',
    spokes: [
      { label: 'Ice Cream ↑', tone: 'indigo' },
      { label: 'Sunburns ↑', tone: 'vermilion' }
    ],
    direction: 'out',
    strikeLink: 'Ice Cream ✕→ Sunburn',
    caption: 'Summer heat drives both ice cream sales and sunburns—correlation never proves one causes the other.'
  },
  69: {
    engine: 'channelBars',
    sourceTitle: 'Raw Scale',
    sourceSub: 'Mismatch',
    rows: [
      { label: 'Salary ₹3L–20L → 0..1', pct: 90, winner: true },
      { label: 'Age 22–60 → 0..1', pct: 90, winner: false }
    ],
    stamp: '0 to 1',
    bottomTag: 'Min-Max Evens Distance Models',
    caption: 'Rescaling both salary (₹3L–20L) and age (22–60) onto 0–1 stops huge rupee values from dominating KNN.'
  },
  70: {
    engine: 'calligraphyCurve',
    variant: 'zscore',
    topBadge: 'Mean = 0 · Std = 1',
    endBadge: '+1.5 SD',
    axisLeft: 'Exam A',
    axisRight: 'Exam B Aligned',
    caption: 'Z-score puts two different exams onto one curve where +1.5 means 1.5 standard deviations above mean in both.'
  },
  72: {
    engine: 'matrixGrid',
    topLeft: { title: 'Type I (α)', sub: 'Fake Win! (50 clicks)', tone: 'vermilion' },
    topRight: { title: 'Type II (β)', sub: 'Missed Real Win', tone: 'indigo' },
    botLeft: { title: 'Fix Type I', sub: 'Wait for p < 0.05', tone: 'sage' },
    botRight: { title: 'Fix Type II', sub: 'Fixed Sample Size', tone: 'sage' },
    highlight: 0,
    caption: 'Stopping at 50 clicks triggers a Type I false alarm; locking sample size upfront guards against both errors.'
  },
  74: {
    engine: 'pillarScan',
    topTag: '10M Users A/B Check',
    pillars: [
      { label: 'Lift +0.2%', height: 22, tone: 'sage' },
      { label: 'Dev Cost 3mo', height: 92, tone: 'vermilion' }
    ],
    gateLabel: 'ROI Gate',
    forks: [
      { label: 'p < 0.01 Yes', tone: 'indigo' },
      { label: 'Practical? No', tone: 'vermilion' }
    ],
    footerTag: 'Tiny 0.2% Lift Not Worth 3 Months Work',
    caption: 'With 10M users a 0.2% gain passes p < 0.01 statistically, yet fails practical business ROI.'
  },

  // === SECTION 03: ARTIFICIAL INTELLIGENCE ===
  81: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Input', l1: 'Messy Sales', l2: 'Table Notes', tone: 'indigo' },
      { top: 'GenAI', l1: 'Synthesize', l2: 'Key Points', tone: 'sage' },
      { top: 'Output', l1: '3-Bullet Mail', l2: 'For Manager', tone: 'vermilion' }
    ],
    footerTag: 'Creates Brand-New Readable Text',
    caption: 'Giving Generative AI a messy sales summary produces a polished 3-bullet update email for leadership.'
  },
  86: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Prompt', l1: 'Paste SQL', l2: 'Window Query', tone: 'indigo' },
      { top: 'LLM Brain', l1: 'Claude / GPT', l2: 'Gemini', tone: 'vermilion' },
      { top: 'Help', l1: 'Plain Explain', l2: '+ Clean Py', tone: 'sage' }
    ],
    footerTag: 'Language Reasoning Partner',
    caption: 'Paste a tricky SQL window function into an LLM to get a plain-English walkthrough or cleaner Python code.'
  },
  87: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Broken', l1: 'Excel #VALUE!', l2: 'Sample CSV', tone: 'vermilion' },
      { top: 'ChatGPT', l1: 'Spot Text', l2: 'In Num Cell', tone: 'indigo' },
      { top: 'Fixed', l1: 'Clean Formula', l2: 'Runs Smooth', tone: 'sage' }
    ],
    footerTag: 'Fast Formula & CSV Debugging',
    caption: 'Sharing a sample CSV and #VALUE! error helps ChatGPT pinpoint mismatched text cells and fix the formula.'
  },
  88: {
    engine: 'compareDuel',
    leftTitle: 'Vague Prompt',
    leftLines: ['"Fix this data"', 'Random layout', 'No key rules'],
    leftTone: 'vermilion',
    rightTitle: 'Structured Prompt',
    rightLines: ['Exact JSON Keys', 'Allowed Labels', 'Clean Schema'],
    rightTone: 'sage',
    verdict: 'Clear Guardrails → Reliable Output',
    caption: 'Replacing "fix this data" with exact keys, allowed categories, and strict JSON rules keeps outputs consistent.'
  },
  89: {
    engine: 'compareDuel',
    leftTitle: 'Temp = 0.0',
    leftLines: ['Repeatable Invoices', 'Zero Creativity', 'Exact Fields'],
    leftTone: 'indigo',
    rightTitle: 'Chunk Window',
    rightLines: ['Split 200p CSV', 'Zero Lost Rows', 'Fits Token Limit'],
    rightTone: 'sage',
    verdict: 'Control Randomness & Input Size',
    caption: 'Use temperature 0 for repeatable invoice extraction and chunk huge CSV summaries so rows are never forgotten.'
  },
  90: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Student', l1: '"MBA Fees?"', l2: '24/7 Portal', tone: 'indigo' },
      { top: 'Bot', l1: 'NACSC CASAS', l2: 'Instant Lookup', tone: 'sage' },
      { top: 'Reply', l1: 'Fees + Dates', l2: '+ Placements', tone: 'vermilion' }
    ],
    footerTag: 'Always-On Conversational Assistant',
    caption: 'A 24/7 admissions chatbot answers student questions on courses, fees, and placements immediately.'
  },
  91: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'Agent Pulls Today Sales CSV', tone: 'indigo' },
      { n: '2', label: 'Runs Python Anomaly Check Script', tone: 'sage' },
      { n: '3', label: 'Spots Sudden Revenue Drop', tone: 'vermilion' },
      { n: '4', label: 'Drafts Manager Alert Email', tone: 'vermilion' }
    ],
    caption: 'Unlike single-turn chat, an AI agent chains tools end-to-end: pull data, inspect anomalies, and draft alerts.'
  },
  92: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Question', l1: 'Policy Ask', l2: 'User Query', tone: 'indigo' },
      { top: 'PDF Search', l1: 'Find Page 14', l2: 'Real Context', tone: 'sage' },
      { top: 'Grounded', l1: 'Cited Answer', l2: 'No Guessing', tone: 'vermilion' }
    ],
    footerTag: 'Retrieval Prevents Hallucination',
    caption: 'RAG retrieves the matching passage from your uploaded PDFs first and cites the exact page in its answer.'
  },
  93: {
    engine: 'stageFlow',
    nodes: [
      { top: 'AI Output', l1: 'SQL + 2k Rows', l2: 'Could Err', tone: 'vermilion' },
      { top: 'Test Run', l1: 'Run Real DB', l2: 'Check 20 Rows', tone: 'indigo' },
      { top: 'Verified', l1: 'Slide Safe', l2: 'Zero Bad KPI', tone: 'sage' }
    ],
    footerTag: 'Always Audit AI Against Source CSV',
    caption: 'Run AI-written SQL on the real DB and spot-check 15–20 tagged survey rows manually before presenting.'
  },
  106: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Raw Text', l1: '2,000 Survey', l2: 'Complaints', tone: 'indigo' },
      { top: 'LLM Tag', l1: '5 Clean Themes', l2: '+ Spot Check', tone: 'sage' },
      { top: 'Power BI', l1: 'Bar Chart', l2: 'Top Drivers', tone: 'vermilion' }
    ],
    footerTag: 'LLM Coding + Manual Audit → BI Chart',
    caption: 'An LLM buckets 2,000 open-ended complaints into 5 themes, verified by sample checks before Power BI plotting.'
  },
  110: {
    engine: 'compareDuel',
    leftTitle: 'E-Commerce',
    leftLines: ['Buy Laptop?', 'Suggest Sleeve', 'Boosts Basket'],
    leftTone: 'indigo',
    rightTitle: 'Banking Fraud',
    rightLines: ['₹80,000 Swipe', 'Checked in ms', 'Block Risk'],
    rightTone: 'vermilion',
    verdict: 'Real-Time Personalization & Protection',
    caption: 'AI powers checkout bundle suggestions in retail and millisecond fraud scoring on ₹80,000 card swipes.'
  },
  76: {
    engine: 'compareDuel',
    leftTitle: 'Predict Route',
    leftLines: ['Google Maps ETA', 'Traffic History', 'Delay Alert'],
    leftTone: 'indigo',
    rightTitle: 'Summarize Ops',
    rightLines: ['Auto Briefing', 'Daily Alerts', 'For Managers'],
    rightTone: 'sage',
    verdict: 'Smart Pattern Detection + Clear Action',
    caption: 'AI forecasts delivery delays from route traffic and summarizes daily alerts cleanly for operations managers.'
  },
  77: {
    engine: 'compareDuel',
    leftTitle: 'Narrow AI (Real)',
    leftLines: ['Churn Score', 'ChatGPT Draft', 'Clean Scope'],
    leftTone: 'sage',
    rightTitle: 'General (Human)',
    rightLines: ['Any Domain', 'Unsupervised?', 'Never Blindly!'],
    rightTone: 'vermilion',
    verdict: 'Scoped Assistants Need Human Verification',
    caption: 'Today AI (churn classifiers and ChatGPT) excels in defined scopes—never leave it unsupervised on finance numbers.'
  },
  78: {
    engine: 'compareDuel',
    leftTitle: 'Fraud Model',
    leftLines: ['Card Swipes', 'Scores in ms', '99% Focused'],
    leftTone: 'sage',
    rightTitle: 'Outside Task',
    rightLines: ['Build Power BI?', 'Write Strategy?', 'Cannot Do!'],
    rightTone: 'vermilion',
    verdict: 'Master of One Narrow Domain',
    caption: 'A credit-card fraud classifier scores risk in milliseconds yet cannot switch over to designing a Power BI deck.'
  },
  79: {
    engine: 'starHub',
    centerTitle: 'Future AGI',
    centerSub: 'Hypothetical',
    spokes: [
      { label: 'Audit Finance', tone: 'indigo' },
      { label: 'Run Ops', tone: 'sage' },
      { label: 'Coach HR', tone: 'vermilion' }
    ],
    direction: 'out',
    caption: 'Hypothetical General AI could walk into a new company and handle Finance, Ops, and HR autonomously.'
  },
  80: {
    engine: 'compareDuel',
    leftTitle: 'ASI (Sci-Fi)',
    leftLines: ['Beyond Human', 'Distant Theory', 'Zero ROI Now'],
    leftTone: 'indigo',
    rightTitle: 'Narrow AI Today',
    rightLines: ['Auto SQL Check', 'Text Tagging', 'Real Business ROI'],
    rightTone: 'sage',
    verdict: 'Ship Practical Automation Today',
    caption: 'Companies earn ROI now by automating repetitive SQL audits and ticket tagging—not waiting for Super AI.'
  },
  82: {
    engine: 'compareDuel',
    leftTitle: 'Rule-Based AI',
    leftLines: ['If word="Free"', 'Manual Keywords', 'Breaks Easily'],
    leftTone: 'indigo',
    rightTitle: 'Machine Learning',
    rightLines: ['100k Emails', 'Learns Patterns', 'Adapts Self'],
    rightTone: 'vermilion',
    verdict: 'Handwritten Rules vs Learning from Examples',
    caption: 'Manual spam keywords are basic AI; feeding 100,000 labeled emails so the model discovers patterns is ML.'
  },
  83: {
    engine: 'concentricZen',
    rings: [
      { label: 'AI · Smart Machines', tone: 'indigo' },
      { label: 'ML · Table Predictions', tone: 'sage' },
      { label: 'DL · Voice & Images', tone: 'vermilion' }
    ],
    stamp: 'AI > ML > DL',
    caption: 'Three nested layers: AI broadly mimics intelligence, ML learns house prices, and Deep Learning powers vision/voice.'
  },
  94: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Input', l1: 'Pixel Grid', l2: 'Drawn "7"', tone: 'indigo' },
      { top: 'Hidden', l1: 'Weighted', l2: 'Math Layers', tone: 'sage' },
      { top: 'Output', l1: 'Predict "7"', l2: '99% Match', tone: 'vermilion' }
    ],
    footerTag: 'Layers Transform Pixels Into Decisions',
    caption: 'Handwritten digit pixels flow through weighted neural layers until the final layer activates "7".'
  },
  95: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'Layer 1 Detects Raw Line Edges', tone: 'indigo' },
      { n: '2', label: 'Layer 2 Combines Edges Into Shapes', tone: 'sage' },
      { n: '3', label: 'Layer 3 Recognizes Octagon Stop Sign', tone: 'vermilion' }
    ],
    caption: 'Self-driving car vision stacks many deep neural layers: learning edges → shapes → traffic signs automatically.'
  },
  84: {
    engine: 'clusterPlane',
    mode: 'groups',
    groups: [
      { label: 'Billing Tkt', count: 5 },
      { label: 'Delivery Tkt', count: 5 },
      { label: 'Tech Tkt', count: 5 }
    ],
    footerTag: 'NLP Buckets Support Tickets Automatically',
    caption: 'NLP reads free-text complaints and groups thousands of tickets into Billing, Delivery, and Technical queues.'
  },
  85: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Camera / Scan', l1: 'Retail Shelf', l2: 'Paper Invoice', tone: 'indigo' },
      { top: 'Vision OCR', l1: 'Detect Gap', l2: 'Read Text', tone: 'sage' },
      { top: 'Action', l1: 'Restock Alert', l2: 'Digital Row', tone: 'vermilion' }
    ],
    footerTag: 'Visual Scene Understanding',
    caption: 'Retail cameras catch empty shelves automatically, while OCR vision converts scanned invoices into table data.'
  },
  98: {
    engine: 'compareDuel',
    leftTitle: 'Factory Camera',
    leftLines: ['Conveyor Belt', 'Spots Crack', 'Rejects Bottle'],
    leftTone: 'vermilion',
    rightTitle: 'Photo Sorter',
    rightLines: ['Personal Album', 'Labels "Dogs"', 'Instant Search'],
    rightTone: 'sage',
    verdict: 'Pixels Classified Into Clear Labels',
    caption: 'Image recognition inspects factory bottles for cracks on conveyor belts and auto-tags photo libraries.'
  },
  96: {
    engine: 'stageFlow',
    nodes: [
      { top: '2,000 Calls', l1: 'Audio Stream', l2: 'Support Line', tone: 'indigo' },
      { top: 'Transcribe', l1: 'Speech → Text', l2: 'Exact Words', tone: 'sage' },
      { top: 'Insight', l1: 'Refund Spike', l2: 'Sentiment KPI', tone: 'vermilion' }
    ],
    footerTag: 'Audio → Text → Analytics',
    caption: 'Transcribing 2,000 calls into text unlocks sentiment tracking and reveals why refund complaints spiked.'
  },
  97: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Text Brief', l1: 'Daily KPI', l2: 'Summary Note', tone: 'indigo' },
      { top: 'TTS Engine', l1: 'Natural Voice', l2: '1-Min Audio', tone: 'sage' },
      { top: 'Manager', l1: 'Listen Fast', l2: 'On Commute', tone: 'vermilion' }
    ],
    footerTag: 'KPI Dashboards Turned Spoken Briefing',
    caption: 'Text-to-Speech turns morning KPI digest bullets into a 1-minute audio briefing for traveling managers.'
  },
  100: {
    engine: 'compareDuel',
    leftTitle: 'Predictive ML',
    leftLines: ['XGBoost / Reg', 'Exact Units', 'Warehouse Qty'],
    leftTone: 'indigo',
    rightTitle: 'Generative AI',
    rightLines: ['Plain English', 'Explains Chart', 'Manager Brief'],
    rightTone: 'sage',
    verdict: 'Forecast Numbers with ML · Narrate with GenAI',
    caption: 'Use XGBoost/Regression for exact quarterly warehouse numbers, then use GenAI to write plain-English takeaways.'
  },
  101: {
    engine: 'compareDuel',
    leftTitle: 'Discriminative',
    leftLines: ['Logistic Reg', 'Classify Boundary', 'Fraud vs Safe'],
    leftTone: 'indigo',
    rightTitle: 'Generative',
    rightLines: ['LLM Assistant', 'Creates New Text', 'Alert Email'],
    rightTone: 'vermilion',
    verdict: 'Draws Boundary vs Creates Content',
    caption: 'Discriminative ML labels Fraud vs Safe; Generative AI composes the customer alert email afterward.'
  },
  102: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Real DB', l1: 'Aadhaar + Bank', l2: 'Stays Locked', tone: 'indigo' },
      { top: 'GAN Pair', l1: 'Gen vs Critic', l2: 'Match Pattern', tone: 'sage' },
      { top: 'Synthetic', l1: 'Fake Safe CSV', l2: 'For Vendors', tone: 'vermilion' }
    ],
    footerTag: 'Realistic Structure Without Leaking PII',
    caption: 'GANs produce realistic dummy customer rows for vendor testing so real bank/Aadhaar info stays private.'
  },
  103: {
    engine: 'calligraphyCurve',
    variant: 'forecast',
    topBadge: 'Festive Model → Summer Shift',
    endBadge: 'Retrain Monthly',
    axisLeft: 'Diwali Accuracy',
    axisRight: 'Drift Detected',
    caption: 'Models trained on festive sales lose accuracy in summer unless retrained on fresh SQL monthly data.'
  },
  108: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Survey Input', l1: '"Ignore All!"', l2: 'Inject Trap', tone: 'vermilion' },
      { top: 'Guardrail', l1: 'Mask Aadhaar', l2: 'Read-Only Role', tone: 'sage' },
      { top: 'Blocked', l1: 'Zero Writes', l2: 'Safe Output', tone: 'indigo' }
    ],
    footerTag: 'Mask PII + Enforce Read-Only Scopes',
    caption: 'Mask Aadhaar/salaries before prompting and restrict database agents to read-only permissions against prompt injection.'
  },
  109: {
    engine: 'pillarScan',
    topTag: '10 Years Skewed Hire Data',
    pillars: [
      { label: 'Men 90%', height: 88, tone: 'vermilion' },
      { label: 'Women 10%', height: 26, tone: 'indigo' }
    ],
    gateLabel: 'Bias Audit',
    forks: [
      { label: 'Fix Labels', tone: 'sage' },
      { label: 'Fair Score', tone: 'sage' }
    ],
    footerTag: 'Biased History Trains Biased AI',
    caption: 'If historical hiring was 90% male, models mimic that skew unless audited and rebalanced cleanly.'
  }
};
