// Curated Japanese Washi Visual Specs for Sections 04 (Machine Learning) & 05 (Python Programming)
export const SEC_04_05_SPECS = {
  // === SECTION 04: MACHINE LEARNING ===
  111: {
    engine: 'stageFlow',
    nodes: [
      { top: 'History', l1: '10,000 Rows', l2: 'Past Users', tone: 'indigo' },
      { top: 'ML Model', l1: 'Finds Clues', l2: 'On Its Own', tone: 'sage' },
      { top: 'Result', l1: 'Spots Churn', l2: 'New Users', tone: 'vermilion' }
    ],
    footerTag: 'Learns Rules Directly from Data',
    caption: 'Instead of hardcoding rules, feeding 10,000 customer histories lets the ML model discover churn signals itself.'
  },
  112: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Supervised', l1: 'House Price', l2: 'With Labels', tone: 'indigo' },
      { top: 'Unsupervised', l1: 'User Groups', l2: 'No Labels', tone: 'sage' },
      { top: 'Reinforce', l1: 'Points / Trial', l2: 'Agent Learns', tone: 'vermilion' }
    ],
    footerTag: 'Three Core ML Learning Paradigms',
    caption: 'Supervised predicts prices from labeled sales; Unsupervised discovers clusters; RL learns via reward points.'
  },
  113: {
    engine: 'tableSpotlight',
    headers: ['emp', 'rating', 'attrition'],
    rows: [
      ['Maya', '2.5', 'Yes'],
      ['Rohan', '4.4', 'No'],
      ['Neha', '2.8', 'Yes']
    ],
    focus: 'col',
    badge: 'Known Yes / No Teacher Label',
    caption: 'Past employee records already contain the attrition = Yes/No answer key to guide training.'
  },
  114: {
    engine: 'clusterPlane',
    mode: 'groups',
    groups: [
      { label: 'Bargain Buyers', count: 5 },
      { label: 'Wknd Regulars', count: 5 },
      { label: 'VIP Shoppers', count: 5 }
    ],
    footerTag: '50,000 Shoppers Grouped Without Labels',
    caption: 'Unsupervised ML clusters 50k unlabeled shoppers naturally into Bargain, Weekend Regular, and VIP personas.'
  },
  115: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Action', l1: 'Pricing / Bot', l2: 'Try Move', tone: 'indigo' },
      { top: 'Feedback', l1: '+Margin Win', l2: '-Slow Drop', tone: 'vermilion' },
      { top: 'Policy', l1: 'Sharper Route', l2: 'Next Round', tone: 'sage' }
    ],
    footerTag: 'Learn Best Strategy via Rewards & Penalties',
    caption: 'Warehouse bots and dynamic pricers refine strategy over repeated attempts using reward vs penalty points.'
  },
  116: {
    engine: 'compareDuel',
    leftTitle: 'Small Labels',
    leftLines: ['500 Tagged Tkts', 'Human Checked', 'Seed Patterns'],
    leftTone: 'indigo',
    rightTitle: 'Massive Pool',
    rightLines: ['50,000 Untagged', 'Auto Organized', 'Zero Extra Cost'],
    rightTone: 'sage',
    verdict: 'Blend 500 Labeled + 50,000 Raw Tickets',
    caption: 'Labeling just 500 support tickets helps the model organize 50,000 remaining unlabeled tickets accurately.'
  },
  117: {
    engine: 'matrixGrid',
    topLeft: { title: 'Spam Mail', sub: 'Label: "Spam"', tone: 'vermilion' },
    topRight: { title: 'Clean Inbox', sub: 'Label: "Keep"', tone: 'sage' },
    botLeft: { title: 'Loan Risk', sub: 'Label: "Default"', tone: 'vermilion' },
    botRight: { title: 'Safe Loan', sub: 'Label: "Repay"', tone: 'indigo' },
    highlight: 0,
    caption: 'Classification assigns records into crisp discrete buckets such as Spam/Keep or Default/Repay.'
  },
  118: {
    engine: 'calligraphyCurve',
    variant: 'forecast',
    topBadge: 'Size + Location → Price',
    endBadge: '₹4,50,000',
    axisLeft: 'Sq Ft',
    axisRight: 'Continuous ₹',
    caption: 'Regression outputs continuous numbers—like predicting ₹4,50,000 revenue or house price from size and zone.'
  },
  119: {
    engine: 'clusterPlane',
    mode: 'groups',
    groups: [
      { label: 'Tier A Mega Hub', count: 4 },
      { label: 'Tier B Mid Hub', count: 5 },
      { label: 'Tier C Local', count: 5 }
    ],
    footerTag: 'Assign Custom Fleet Size per Hub Tier',
    caption: 'Grouping delivery hubs by volume and time creates distinct operational tiers for fleet sizing.'
  },
  140: {
    engine: 'calligraphyCurve',
    variant: 'fitCompare',
    topBadge: 'Practice 100% · Exam Fails!',
    endBadge: 'Memorized Noise',
    axisLeft: 'Training',
    axisRight: 'New Exam Qs',
    caption: 'Like memorizing textbook lines word-for-word, overfitting scores 100% on training yet fails unseen questions.'
  },
  141: {
    engine: 'calligraphyCurve',
    variant: 'fitCompare',
    topBadge: 'Straight Line Through Curve',
    endBadge: 'Misses Seasonality',
    axisLeft: 'Too Simple',
    axisRight: 'Summer Peak',
    caption: 'Forcing a rigid straight line through curvy summer ice cream sales misses peaks and hits poor accuracy.'
  },
  142: {
    engine: 'calligraphyCurve',
    variant: 'uCurve',
    topBadge: 'Depth 1 (Bias) vs 50 (Var)',
    endBadge: 'Best Depth = 5',
    axisLeft: 'Too Simple',
    axisRight: 'Memorized',
    caption: 'Depth-1 trees underfit (bias) while Depth-50 memorize noise (variance)—tuning around depth 5 hits minimum error.'
  },
  145: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Raw Dates', l1: 'hire_date', l2: 'salary', tone: 'indigo' },
      { top: 'Transform', l1: 'Ratio + Span', l2: 'Wknd Flag', tone: 'vermilion' },
      { top: 'New Signal', l1: 'tenure_yrs', l2: 'sal_per_yr', tone: 'sage' }
    ],
    footerTag: 'Derive Business Signals Before Training',
    caption: 'Creating tenure_years and salary_per_tenure gives the model much clearer signal than raw dates alone.'
  },
  146: {
    engine: 'tableSpotlight',
    headers: ['emp_id (drop)', 'salary (keep)', 'rating (keep)'],
    rows: [
      ['1001 ✕', '₹75k ✓', '4.2 ✓'],
      ['1002 ✕', '₹48k ✓', '2.4 ✓'],
      ['1003 ✕', '₹92k ✓', '4.6 ✓']
    ],
    focus: 'colDrop',
    badge: 'Remove Noise ID Columns',
    caption: 'Dropping zero-signal columns like employee_id and duplicate features keeps predictions faster and cleaner.'
  },
  121: {
    engine: 'starHub',
    centerTitle: 'House Price',
    centerSub: 'Predicted ₹',
    spokes: [
      { label: 'Sq Ft Area', tone: 'indigo' },
      { label: 'Bedrooms', tone: 'sage' },
      { label: 'Metro Dist', tone: 'vermilion' }
    ],
    direction: 'in',
    caption: 'Multiple regression combines square footage, bedroom count, and metro distance together to predict one price.'
  },
  123: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'Rule 1: Is manager_rating < 3?', tone: 'indigo' },
      { n: '2', label: 'Rule 2: Split by salary_band', tone: 'sage' },
      { n: '3', label: 'Leaf: Predict Stay vs Leave', tone: 'vermilion' }
    ],
    caption: 'Decision trees ask a crisp sequence of Yes/No questions like manager_rating < 3 followed by salary_band.'
  },
  131: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Round 1', l1: 'Mock Test', l2: 'Spot Errors', tone: 'indigo' },
      { top: 'Round 2', l1: 'Drill Only', l2: 'Hard Gaps', tone: 'vermilion' },
      { top: 'Final', l1: 'Tiny Error', l2: 'High Score', tone: 'sage' }
    ],
    footerTag: 'Each Tree Fixes Prior Trees’ Mistakes',
    caption: 'Gradient Boosting works like targeted mock prep—each new tree drills strictly the errors left behind previously.'
  },
  125: {
    engine: 'clusterPlane',
    mode: 'knn',
    groups: [
      { label: 'K = 5 Nearby Homes', count: 5 }
    ],
    footerTag: 'Price = Average of 5 Closest Neighbors',
    caption: 'KNN prices a new house by drawing a circle around the 5 most similar houses right in that neighborhood.'
  },
  126: {
    engine: 'clusterPlane',
    mode: 'svm',
    groups: [
      { label: 'Group A', count: 5 },
      { label: 'Group B', count: 5 }
    ],
    footerTag: 'Widest Possible Margin Street',
    caption: 'SVM places the dividing road with maximum safety buffer between both clusters so new points land safely.'
  },
  127: {
    engine: 'channelBars',
    sourceTitle: 'Email Words',
    sourceSub: 'Scan',
    rows: [
      { label: '"Urgent" · High Risk', pct: 68, winner: false },
      { label: '"Winner" · Flag', pct: 76, winner: false },
      { label: '"Free" + Words → Spam', pct: 94, winner: true }
    ],
    stamp: 'SPAM',
    bottomTag: 'Combine Independent Word Probabilities',
    caption: 'Naive Bayes scores Spam by combining clues from words like free, winner, and urgent independently.'
  },
  129: {
    engine: 'cascadeWaterfall',
    steps: [
      { n: '1', label: 'Every Retail Store Starts Solo', tone: 'indigo' },
      { n: '2', label: 'Merge Closest Stores into Tree', tone: 'sage' },
      { n: '3', label: 'Slice Tree at Desired Cluster Count', tone: 'vermilion' }
    ],
    caption: 'Hierarchical clustering merges similar retail stores step-by-step into a tree you can cut at any tier depth.'
  },
  130: {
    engine: 'clusterPlane',
    mode: 'dbscan',
    groups: [
      { label: 'Busy Zone 1', count: 6 },
      { label: 'Busy Zone 2', count: 6 }
    ],
    footerTag: 'Dense Zones Found · Lone Outliers Ignored',
    caption: 'DBSCAN traces dense delivery GPS hubs automatically while marking isolated remote pins cleanly as noise.'
  },
  134: {
    engine: 'pillarScan',
    topTag: '99% Safe · 1% Fraud Trap',
    pillars: [
      { label: 'Accuracy', height: 99, tone: 'indigo' },
      { label: 'Caught Fraud', height: 6, tone: 'vermilion' }
    ],
    gateLabel: '0% Fraud Caught!',
    forks: [
      { label: 'Dumb "Safe"', tone: 'indigo' },
      { label: 'Use Recall!', tone: 'vermilion' }
    ],
    footerTag: 'High Accuracy Hides 0% Fraud Detection',
    caption: 'Predicting Safe on every row earns 99% accuracy yet catches zero fraud—always pair with Recall on skewed data.'
  },
  135: {
    engine: 'matrixGrid',
    topLeft: { title: 'True Spam ✓', sub: 'Blocked cleanly', tone: 'sage' },
    topRight: { title: 'Job Offer FP!', sub: 'Sent to Spam! ✕', tone: 'vermilion' },
    botLeft: { title: 'Missed FN', sub: 'In Inbox', tone: 'indigo' },
    botRight: { title: 'Safe TN', sub: 'Delivered ✓', tone: 'sage' },
    highlight: 1,
    caption: 'High precision ensures important emails like job offers are never mistakenly flagged and lost in Spam.'
  },
  136: {
    engine: 'matrixGrid',
    topLeft: { title: 'Sick Caught ✓', sub: 'Treated Early', tone: 'sage' },
    topRight: { title: 'False Alarm FP', sub: 'Extra Check', tone: 'indigo' },
    botLeft: { title: 'Missed Sick FN', sub: 'Dangerous Cost!', tone: 'vermilion' },
    botRight: { title: 'Healthy TN', sub: 'Normal ✓', tone: 'sage' },
    highlight: 2,
    caption: 'In healthcare and fraud screening, maximize recall so real sick patients or actual fraud cases are not missed.'
  },
  137: {
    engine: 'channelBars',
    sourceTitle: 'Churn Balance',
    sourceSub: 'Harmonic',
    rows: [
      { label: 'Precision · 0.90', pct: 90, winner: false },
      { label: 'Recall · 0.10', pct: 12, winner: false },
      { label: 'F1-Score → Drops 0.18', pct: 20, winner: true }
    ],
    stamp: 'EXPOSED!',
    bottomTag: 'F1 Punishes Weak Recall Immediately',
    caption: 'Even with 0.90 precision, weak 0.10 recall pulls the F1-score down to 0.18—flagging imbalance right away.'
  },
  138: {
    engine: 'calligraphyCurve',
    variant: 'roc',
    topBadge: 'Cutoff 0.8 → 0.3',
    endBadge: 'TPR vs FPR',
    axisLeft: 'FPR (False Blocks)',
    axisRight: 'TPR (Caught Fraud)',
    caption: 'Sweeping alert cutoff from 0.8 to 0.3 shows the exact trade-off between catching more fraud vs extra false blocks.'
  },
  139: {
    engine: 'calligraphyCurve',
    variant: 'roc',
    topBadge: 'Area Under ROC = 0.88',
    endBadge: '88% Rank Win',
    axisLeft: 'Random 0.50',
    axisRight: 'Strong 0.88',
    caption: 'AUC = 0.88 means an 88% chance a real churner gets ranked with a higher risk score than a loyal customer.'
  },
  154: {
    engine: 'compareDuel',
    leftTitle: 'Skewed 98:2',
    leftLines: ['Accuracy Lies', 'Ignores 2% Fraud', 'Zero Protection'],
    leftTone: 'vermilion',
    rightTitle: 'Balanced Score',
    rightLines: ["weight='balanced'", 'Judge F1 + Recall', 'Catches Real Fraud'],
    rightTone: 'sage',
    verdict: 'Weight Minority + Track Recall/F1',
    caption: "Using class_weight='balanced' and Recall/F1 forces the fraud model to focus properly on the 2% rare events."
  },
  148: {
    engine: 'calligraphyCurve',
    variant: 'valley',
    topBadge: 'Small Steps',
    endBadge: 'Lowest Error Valley',
    axisLeft: 'Foggy Slope',
    axisRight: 'Min Loss',
    caption: 'Like stepping carefully down a foggy mountain by slope direction until settling into the lowest valley.'
  },
  151: {
    engine: 'compareDuel',
    leftTitle: 'Tiny Step (Slow)',
    leftLines: ['0.0001 LR', 'Many Hours', 'Crawls Down'],
    leftTone: 'indigo',
    rightTitle: 'Huge Leap (Wild)',
    rightLines: ['1.5 LR Overshoot', 'Jumps Across Bowl', 'Never Converges!'],
    rightTone: 'vermilion',
    verdict: 'Tune Balanced Step Size (0.01–0.05)',
    caption: 'Too tiny crawls slowly; too huge leaps right past the valley bottom onto the opposite slope.'
  },
  149: {
    engine: 'pillarScan',
    topTag: 'Penalty Stops Noisy Weights',
    pillars: [
      { label: 'Noisy +50k', height: 90, tone: 'vermilion' },
      { label: 'Shrunk +4', height: 34, tone: 'sage' }
    ],
    gateLabel: 'Penalty Guard',
    forks: [
      { label: 'Simpler Rule', tone: 'sage' },
      { label: 'Less Overfit', tone: 'indigo' }
    ],
    footerTag: 'Discourage Giant Unstable Weights',
    caption: 'Regularization penalizes absurd +50,000 weights on noisy columns so predictions generalize smoothly.'
  },
  150: {
    engine: 'compareDuel',
    leftTitle: 'L1 (Lasso)',
    leftLines: ['Shrinks to Exact 0', 'Drops Junk Cols', 'Clean Sparse Set'],
    leftTone: 'sage',
    rightTitle: 'L2 (Ridge)',
    rightLines: ['Shrinks Gently > 0', 'Keeps All Cols', 'Tames Correlated'],
    rightTone: 'indigo',
    verdict: 'Zero Out Noise (L1) vs Share Weight (L2)',
    caption: 'Pick L1 Lasso when many columns are noise; pick L2 Ridge when correlated columns all add small signal.'
  },
  152: {
    engine: 'concentricZen',
    rings: [
      { label: '50 Overlapping Survey Qs', tone: 'indigo' },
      { label: '5 Core Theme Dimensions', tone: 'sage' }
    ],
    stamp: 'Simpler Plot',
    caption: 'Condensing 50 noisy survey questions down into 5 core themes makes visual clustering clear and fast.'
  },

  // === SECTION 05: PYTHON PROGRAMMING ===
  185: {
    engine: 'stageFlow',
    nodes: [
      { top: 'CSV Input', l1: '500k Sales', l2: 'Messy Nulls', tone: 'indigo' },
      { top: 'Pandas', l1: 'Clean + Group', l2: 'By City', tone: 'sage' },
      { top: 'Clean Export', l1: 'Ready in Sec', l2: 'Zero Lag', tone: 'vermilion' }
    ],
    footerTag: 'Industrial Tabular Cleaning in Python',
    caption: 'Pandas loads a 500,000-row CSV, drops nulls, summarizes revenue by city, and exports cleanly in seconds.'
  },
  182: {
    engine: 'compareDuel',
    leftTitle: 'Slow Python Loop',
    leftLines: ['for p in 1M:', 'Element by Element', 'Slow Overhead'],
    leftTone: 'vermilion',
    rightTitle: 'NumPy Vector C',
    rightLines: ['prices * 1.18', '1M Cells At Once', '100x Faster!'],
    rightTone: 'sage',
    verdict: 'Contiguous Memory C-Speed Math',
    caption: 'NumPy multiplies 1 million prices by tax rate in a single vectorized operation instead of looping slowly.'
  },
  184: {
    engine: 'compareDuel',
    leftTitle: 'Python List',
    leftLines: ['[1, "abc", True]', '[1,2]*2 → [1,2,1,2]', 'Duplicates List!'],
    leftTone: 'indigo',
    rightTitle: 'NumPy Array',
    rightLines: ['Same Numeric Type', 'arr*2 → [2,4,6]', 'True Math!'],
    rightTone: 'sage',
    verdict: 'Mixed Container vs Math Vector',
    caption: '[1,2,3]*2 duplicates a Python list; np.array([1,2,3])*2 multiplies every number cleanly in one shot.'
  },
  198: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Arrays', l1: 'X + Y Data', l2: 'Metrics', tone: 'indigo' },
      { top: 'Matplotlib', l1: 'Title + Axis', l2: 'Custom Style', tone: 'sage' },
      { top: 'Report PNG', l1: 'Crisp Figure', l2: 'Slide Ready', tone: 'vermilion' }
    ],
    footerTag: 'Full Plot Control & Clean Export',
    caption: 'Matplotlib adds custom titles, axes, and layout tweaks before exporting high-res charts as PNGs.'
  },
  156: {
    engine: 'stageFlow',
    nodes: [
      { top: '12 Folders', l1: 'Jan..Dec CSV', l2: 'Manual Work', tone: 'indigo' },
      { top: '10-Line Script', l1: 'Clean Syntax', l2: 'Auto Merge', tone: 'sage' },
      { top: 'Done Fast', l1: '1 Master File', l2: 'Repeatable', tone: 'vermilion' }
    ],
    footerTag: 'Readable Syntax + Rich Ecosystem',
    caption: 'Ten crisp lines of Python merge 12 monthly CSV exports cleanly—far faster than verbose low-level code.'
  },
  157: {
    engine: 'pillarScan',
    topTag: '500,000 Rows Processing',
    pillars: [
      { label: 'Excel Lag', height: 92, tone: 'vermilion' },
      { label: 'Pandas 2s', height: 18, tone: 'sage' }
    ],
    gateLabel: 'Speed Win',
    forks: [
      { label: 'No Crashes', tone: 'sage' },
      { label: 'Repeatable', tone: 'indigo' }
    ],
    footerTag: '500k Rows Cleaned in Two Seconds',
    caption: 'Pandas cleans half a million rows smoothly in two seconds where spreadsheets stutter or freeze.'
  },
  158: {
    engine: 'compareDuel',
    leftTitle: 'Dynamic Type',
    leftLines: ['Write: x = 10', 'No "int x" Needed', 'Fast Prototyping'],
    leftTone: 'sage',
    rightTitle: 'Cross-Platform',
    rightLines: ['Runs on Win', 'Runs on Linux', 'Same Script'],
    rightTone: 'indigo',
    verdict: 'Clean Dynamic Readable Scripting',
    caption: 'Write x = 10 without type declarations and run the identical cleaning script smoothly on Windows or Linux.'
  },
  160: {
    engine: 'matrixGrid',
    topLeft: { title: 'int: 500', sub: 'Whole Counts', tone: 'indigo' },
    topRight: { title: 'float: 19.2', sub: 'Decimals / %', tone: 'sage' },
    botLeft: { title: 'str: "Finance"', sub: 'Text Labels', tone: 'vermilion' },
    botRight: { title: 'bool: True', sub: 'Yes / No Flags', tone: 'indigo' },
    highlight: 0,
    caption: 'Four everyday Python primitives track headcounts (500), rates (19.2), labels ("Finance"), and flags (True).'
  },
  164: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Check Row', l1: 'amt > 10000', l2: 'or miss > 5%', tone: 'indigo' },
      { top: 'Branch', l1: 'True / False', l2: 'Decision', tone: 'sage' },
      { top: 'Tag / Alert', l1: '"High Value"', l2: 'Fire Warning', tone: 'vermilion' }
    ],
    footerTag: 'Route Logic by Condition Checks',
    caption: 'Conditional checks branch data cleanly—triggering alerts over 5% nulls or tagging orders above ₹10,000.'
  },
  166: {
    engine: 'stageFlow',
    nodes: [
      { top: 'glob(*.csv)', l1: '12 Monthly', l2: 'File Paths', tone: 'indigo' },
      { top: 'For Loop', l1: 'Read Each', l2: 'One Rule Set', tone: 'sage' },
      { top: 'Append All', l1: 'Unified Table', l2: 'Zero Repeats', tone: 'vermilion' }
    ],
    footerTag: 'Automate Repetitive File Loading',
    caption: 'A single loop walks all 12 monthly CSVs via glob and appends them without opening each file by hand.'
  },
  174: {
    engine: 'concentricZen',
    rings: [
      { label: 'Global: tax_rate = 0.18', tone: 'indigo' },
      { label: 'Local inside calc_bill(): temp_total', tone: 'vermilion' }
    ],
    stamp: 'Scope Safe',
    caption: 'Global tax_rate lives for the whole script, while temp_total exists strictly inside calc_bill().'
  },
  176: {
    engine: 'compareDuel',
    leftTitle: 'Built-In Module',
    leftLines: ['import math', 'import datetime', '1 Single .py File'],
    leftTone: 'indigo',
    rightTitle: 'Custom Module',
    rightLines: ['cleaning_utils.py', 'Reuse Clean Funcs', 'Zero Copy-Paste'],
    rightTone: 'sage',
    verdict: 'Organize Helpers Into Importable Files',
    caption: 'Import single .py files—from built-in math/datetime to your own reusable cleaning_utils.py helpers.'
  },
  177: {
    engine: 'concentricZen',
    rings: [
      { label: 'Package: scikit-learn', tone: 'indigo' },
      { label: 'Sub-module: model_selection', tone: 'sage' }
    ],
    stamp: 'Bundle',
    caption: 'Packages like pandas or scikit-learn bundle many organized sub-modules together under one install.'
  },
  178: {
    engine: 'stageFlow',
    nodes: [
      { top: 'Try File', l1: 'Daily CSV #7', l2: 'Missing File!', tone: 'vermilion' },
      { top: 'Except Catch', l1: 'Log Warning', l2: 'Skip Safely', tone: 'sage' },
      { top: 'Pipeline Runs', l1: 'Finishes Rest', l2: 'Zero Crash', tone: 'indigo' }
    ],
    footerTag: 'Graceful Recovery Keep Pipeline Alive',
    caption: 'When one daily CSV is missing, exception handling logs a warning and keeps processing remaining files.'
  }
};
