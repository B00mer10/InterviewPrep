// Curated Washi Output Traces + Animated Mini Illustrations for all 151 Code / Formula Questions
export const CODE_OUTPUTS = {
  // === SECTION 02 (11 code) ===
  43: {
    title: 'Regional Summary Output',
    chips: ['West: ₹14.2L', 'BlinkIt: 96 / 500 Exits'],
    highlightLine: 2,
    svgSpec: { kind: 'pipe', steps: [{ top: '500 Staff', sub: 'Raw Orders' }, { top: 'GROUP BY', sub: 'Sum / Count' }, { top: '96 Exits', sub: 'Dashboard ✓' }] }
  },
  44: {
    title: 'Device Breakdown Spots iOS Bug',
    chips: ['Android: Normal', 'iOS: -15% Drop ✓'],
    highlightLine: 3,
    svgSpec: { kind: 'pipe', steps: [{ top: 'All Orders', sub: '-15% Drop' }, { top: 'Slice Device', sub: 'WHERE date' }, { top: 'iOS Bug!', sub: 'Root Cause', tone: 'vermilion' }] }
  },
  51: {
    title: 'Parsed JSON Key-Value Event',
    chips: ['id: 12345', 'action: "click"', 'tags: 2 items'],
    highlightLine: 0,
    svgSpec: { kind: 'spill', formula: 'JSON Key-Value', rows: ['"id": 12345', '"action": "click"', '"tags": ["web", "pay"]'] }
  },
  52: {
    title: 'Standardized City Column',
    chips: ['"Bombay" → "Mumbai"', 'Exact Dupes Dropped'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '"  Bombay  "', out: '"Mumbai" ✓', note: 'Trim Spaces + Standardize Labels' }
  },
  66: {
    title: 'IQR Anomaly Scan Result',
    chips: ['Q1–Q3 Range Built', 'Flags ₹50,000 Spike!'],
    highlightLine: 2,
    svgSpec: { kind: 'outlier' }
  },
  67: {
    title: 'Median Salary Imputation',
    chips: ['skew-safe fillna(median)', 'Active exit_date stays blank'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: 'exit_date = NULL', lSub: 'Active Staff (Keep!)', rTitle: 'salary = NULL', rSub: 'Fill Median ₹48k', stamp: 'Never Blindly Drop Missing!' }
  },
  68: {
    title: 'Keep Latest Retry Record Only',
    chips: ['rn = 1 Kept ✓', 'rn = 2 Retry Dropped'],
    highlightLine: 4,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'ORD-501 (10:02 Retry)', r: 'rn = 1 ✓ Keep', keep: true }, { l: 'ORD-501 (10:01 Old)', r: 'rn = 2 ✕ Drop', keep: false }, { l: 'ORD-502 (Unique)', r: 'rn = 1 ✓ Keep', keep: true }] }
  },
  55: {
    title: 'Instant CSV Health Audit',
    chips: ['Null Count Checked', 'Skew & Outlier Bounds'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'hist', topTag: 'EDA Skew Check', subTag: 'df.describe()' }
  },
  64: {
    title: 'Positive Correlation Measured',
    chips: ['r = +0.85', 'Ad Spend ↑ Traffic ↑'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'line', topTag: 'r = +0.85', subTag: 'Ad ↑ Traffic ↑' }
  },
  71: {
    title: 'Unbiased Random Subset',
    chips: ['n = 1,000 Users', 'All Cities Represented'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: '1M Users', sub: 'All Cities' }, { top: 'sample(1000)', sub: 'Random Pick' }, { top: 'Fair Estimate', sub: 'Zero Bias ✓' }] }
  },
  73: {
    title: 'Hypothesis Rejection Check',
    chips: ['p = 0.01 < 0.05 ✓', 'Reject H0: Real Lift!'],
    highlightLine: 0,
    svgSpec: { kind: 'pvalue' }
  },

  // === SECTION 03 (4 code) ===
  107: {
    title: '1-Click Morning PDF Export',
    chips: ['PivotTables.Refresh()', 'Export PDF Summary'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'AI Macro', sub: 'VBA Written' }, { top: 'RefreshAll', sub: 'Format Rules' }, { top: '1-Click PDF', sub: 'Saved ✓' }] }
  },
  99: {
    title: 'Review Mood Classification',
    chips: ['label: "positive"', 'score: 0.91 Confidence'],
    highlightLine: 1,
    svgSpec: { kind: 'gauge', pct: 91, badge: '91% Pos', bottom: '5,000 App Reviews Mood Score' }
  },
  104: {
    title: 'Model Fits 50k Historical Rows',
    chips: ['X_train, y_train Fit', 'Weights Tuned Automatically'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'loop', topTag: 'model.fit()', subTag: '50k Rows Tuned' }
  },
  105: {
    title: 'Live Risk Score On New Signup',
    chips: ['predict_proba → 0.84', 'Instant Inference ✓'],
    highlightLine: 0,
    svgSpec: { kind: 'gauge', pct: 84, badge: '0.84 Risk', bottom: 'Live Inference Churn Score on New User' }
  },

  // === SECTION 04 (11 code) ===
  155: {
    title: 'Leakage-Free Pipeline Flow',
    chips: ['Scaler fit strictly X_train', 'Test never peeks! ✓'],
    highlightLine: 1,
    svgSpec: { kind: 'gate', a: 'X_train Scale', b: 'X_test Locked', op: 'PIPE', out: 'Zero Leak ✓' }
  },
  144: {
    title: 'Holdout Evaluation Split',
    chips: ['80% Practice Train', '20% Unseen Grading Test'],
    highlightLine: 0,
    svgSpec: { kind: 'split' }
  },
  143: {
    title: '5-Fold Rotation Mean Score',
    chips: ['5 Rotations Run', 'Avg Accuracy ~ 0.89'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'cv', topTag: 'CV Avg: 0.89', subTag: '5-Fold Tested' }
  },
  147: {
    title: 'Exhaustive Best Combo Search',
    chips: ['max_depth=5', 'n_estimators=100 Won!'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'heatmap', topTag: 'GridSearchCV', subTag: 'depth=5 Won!' }
  },
  120: {
    title: 'Sales Prediction Metrics',
    chips: ['R² = 0.84 Fit', 'RMSE = ±₹12,000'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'line', topTag: 'R² = 0.84', subTag: '±₹12k RMSE' }
  },
  122: {
    title: 'Sigmoid Churn Probability',
    chips: ['User A: 0.82 → Churn', 'User B: 0.15 → Stay'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'sigmoid', topTag: '0.82 Churn', subTag: '0.15 Stay' }
  },
  124: {
    title: '100 Trees Majority Vote',
    chips: ['100 Independent Trees', 'Reduces Single-Tree Overfit'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'trees', topTag: 'Majority Vote', subTag: 'No Overfit' }
  },
  132: {
    title: 'Boosted Sequential Tabular Fit',
    chips: ['learning_rate = 0.05', 'High Tabular Accuracy'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Tree 1 Fit', sub: 'Left Errors' }, { top: 'Tree 2 Boost', sub: 'Fixes Gaps' }, { top: 'XGBoost', sub: 'Top Tabular' }] }
  },
  128: {
    title: '3 Balanced Customer Tiers',
    chips: ['StandardScaler First!', 'K = 3 Clean Segments'],
    highlightLine: 1,
    svgSpec: { kind: 'kmeans' }
  },
  133: {
    title: '100-User Verification Matrix',
    chips: ['TP=18 · TN=72', 'FP=6 · FN=4'],
    highlightLine: 0,
    svgSpec: { kind: 'confusion' }
  },
  153: {
    title: '10 Financial Ratios → 2 Axes',
    chips: ['Scale Inside Pipeline', 'Clean 2D Scatter'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: '10 Ratios', sub: 'StandardScale' }, { top: 'PCA(n=2)', sub: 'Compress' }, { top: '2 Clean Axes', sub: 'Zero Leakage' }] }
  },

  // === SECTION 05 (36 code) ===
  186: {
    title: 'Structured In-Memory Table',
    chips: ['name | age | salary', 'Mixed Column Types'],
    highlightLine: 0,
    svgSpec: { kind: 'spill', formula: 'pd.DataFrame', rows: ['Aarav | 26 | ₹58k', 'Meera | 31 | ₹74k', 'Rohan | 29 | ₹66k'] }
  },
  187: {
    title: 'Single Indexed Column Vector',
    chips: ['df["salary"] Extract', '1D Series Object'],
    highlightLine: 0,
    svgSpec: { kind: 'spill', formula: "df['salary']", rows: ['0 → ₹58,000', '1 → ₹74,000', '2 → ₹66,000'] }
  },
  189: {
    title: 'CSV Loaded Safely into DataFrame',
    chips: ['df.shape Rows × Cols', '500 HR Staff Loaded'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: 'hr_data.csv', sub: 'On Disk' }, { top: 'read_csv()', sub: 'Parse Types' }, { top: 'df (500×12)', sub: 'In Memory ✓' }] }
  },
  188: {
    title: 'Label vs Integer Position Slice',
    chips: ["loc: 'name', 'salary'", 'iloc: Index [0:3, 0:2]'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: 'df.loc[...]', lSub: 'Column Labels & Mask', rTitle: 'df.iloc[...]', rSub: 'Integer Index 0..2', stamp: 'Labels (loc) vs Numbers (iloc)' }
  },
  196: {
    title: 'Filtered Slice Without Warning',
    chips: ['Salary > 60k Subset', '.copy() Prevents Warning ✓'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'Without .copy()', lSub: 'SettingWithCopyWarn!', rTitle: 'With .copy() ✓', rSub: 'Safe Bonus Column', stamp: 'Isolate Filtered Table Copy First' }
  },
  197: {
    title: 'Descending Salary Order',
    chips: ['Highest Dept First', 'ascending=False'],
    highlightLine: 1,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Tech Dept Avg', r: '₹92,000 (1st)', keep: true }, { l: 'Finance Avg', r: '₹76,000 (2nd)', keep: false }, { l: 'Support Avg', r: '₹42,000 (3rd)', keep: false }] }
  },
  190: {
    title: 'Dept Median Imputation Safe',
    chips: ['fillna(median)', 'Preserves Valid Rows'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: 'salary: [50k, NaN, 55k]', out: '52.5k Filled ✓', note: 'Keep Valid Employee Rows Safely' }
  },
  191: {
    title: 'Latest Record Kept Per Key',
    chips: ['keep="last"', 'Zero Order Repeats'],
    highlightLine: 0,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'ORD-101 Retry #1', r: 'Dropped ✕', keep: false }, { l: 'ORD-101 Latest', r: 'keep="last" ✓', keep: true }, { l: 'ORD-102 Single', r: 'Kept ✓', keep: true }] }
  },
  192: {
    title: 'Split-Apply-Combine Summary',
    chips: ['Count + Mean per Dept', '1 Line Summary ✓'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Split Dept', sub: '500 Rows' }, { top: 'Mean + Count', sub: 'Apply Agg' }, { top: 'Dept Table', sub: 'Clean Summary' }] }
  },
  193: {
    title: 'Left Join Keeps Every Order',
    chips: ['on="customer_id"', 'how="left" Preserve All'],
    highlightLine: 0,
    svgSpec: { kind: 'joinVenn', mode: 'left', left: 'Orders', right: 'Users', badge: 'All Orders Preserved' }
  },
  194: {
    title: 'Stack Q1 Monthly CSVs Vertically',
    chips: ['Jan + Feb + Mar Stacked', 'ignore_index=True'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Jan + Feb', sub: 'Monthly CSV' }, { top: 'pd.concat()', sub: 'Stack Vertical' }, { top: 'Q1 Master', sub: 'Clean Index' }] }
  },
  195: {
    title: 'Column Join vs Index Join',
    chips: ['merge: Any Column', 'join: Matches Index'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: 'pd.merge()', lSub: 'Any Column Key', rTitle: 'df1.join()', rSub: 'Joins On Index', stamp: 'Both Combine Tables by Key' }
  },
  183: {
    title: 'Fast Vectorized Array Metrics',
    chips: ['arr.mean() Instant', 'arr.std() C-Speed'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: '10k Salaries', sub: 'Contiguous RAM' }, { top: 'NumPy C Loop', sub: 'mean() / std()' }, { top: '0.001 Sec', sub: 'Instant Stats' }] }
  },
  199: {
    title: 'Annotated Correlation Heatmap',
    chips: ['annot=True Shows r', '1-Line Box/Heatmap'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'heatmap', topTag: 'sns.heatmap()', subTag: 'annot=True' }
  },
  200: {
    title: 'Clean Sorted Category Plot',
    chips: ['Dept Exit Counts', 'Export Ready Visual'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'hist', topTag: 'Exit Bars', subTag: 'Sorted Dept' }
  },
  201: {
    title: 'Distribution Bins & Spread',
    chips: ['bins=20 Shape Check', 'Spotting Skew Clearly'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'hist', topTag: 'bins = 20', subTag: 'Skew Check' }
  },
  202: {
    title: 'Automated IQR Outlier Filter',
    chips: ['> Q3 + 1.5×IQR Flag', 'Inspect Before Drop ✓'],
    highlightLine: 2,
    svgSpec: { kind: 'outlier' }
  },
  203: {
    title: '4-Line Dataset Health Check',
    chips: ['shape · info · isnull', '+ describe() Stats'],
    highlightLine: 2,
    svgSpec: { kind: 'spill', formula: '4-Line EDA Check', rows: ['shape: (500, 14)', 'isnull: 3 missing sal', 'describe: max ₹50L?'] }
  },
  204: {
    title: 'Live Database Query to Pandas',
    chips: ['No Manual CSV Export', 'Direct read_sql()'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'SQL DB', sub: 'Orders Table' }, { top: 'read_sql()', sub: 'Direct Link' }, { top: 'Pandas df', sub: 'No CSV Step!' }] }
  },
  205: {
    title: 'Multi-Dim Attrition Matrix',
    chips: ["values='exit_flag'", 'aggfunc="mean" → Rate %'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'heatmap', topTag: 'pivot_table()', subTag: 'Dept × City %' }
  },
  159: {
    title: 'Descriptive Non-Builtin Names',
    chips: ['total_employees = 500', 'Avoids shadowing sum() ✓'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'sum = 96 ✕', lSub: 'Breaks Python sum()', rTitle: 'exits = 96 ✓', rSub: 'Clean Name', stamp: 'Never Overwrite Built-in Keywords' }
  },
  161: {
    title: 'Mutable List vs Fixed Tuple',
    chips: ['list: .append() Editable', 'tuple: Locked Safe'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'list [a, b]', lSub: 'Editable (.append)', rTitle: 'tuple (lat, lon)', rSub: 'Locked Fixed', stamp: 'Flexible Items vs Locked Coords' }
  },
  162: {
    title: 'Unique Set vs Lookup Dict',
    chips: ['set: Unique Depts', 'dict: Dept → Exits Map'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'set {"HR","IT"}', lSub: 'Unique Only', rTitle: 'dict {"HR": 14}', rSub: 'Fast Key:Value', stamp: 'Deduplicate (Set) vs Lookup (Dict)' }
  },
  163: {
    title: 'Clean Numeric Type Cast',
    chips: ['"500" → 500 (int)', 'Math Ready ✓'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '"500" (Text)', out: 'int("500") → 500', note: 'Convert Text Strings Before Math' }
  },
  165: {
    title: 'Multi-Branch Salary Tiering',
    chips: ['"High" / "Mid" / "Entry"', 'Ordered Elif Check'],
    highlightLine: 2,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Salary >= 80k', r: '"High" Tier ✓', keep: true }, { l: 'Salary >= 45k', r: '"Mid" Tier', keep: false }, { l: 'Below 45k', r: '"Entry" Tier', keep: false }] }
  },
  167: {
    title: 'Fixed Iterable vs Retry Condition',
    chips: ['for: Loop 12 Files', 'while: Wait Retries < 3'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'for f in 12_csv', lSub: 'Known File Count', rTitle: 'while try < 3', rSub: 'Stops on Success', stamp: 'Known List vs Condition Loop' }
  },
  168: {
    title: 'Skip Row vs Exit Early',
    chips: ['continue: Skip Blank', 'break: Stop On Corrupt'],
    highlightLine: 2,
    svgSpec: { kind: 'compare', lTitle: 'continue', lSub: 'Skip 1 Blank Row', rTitle: 'break', rSub: 'Stop Loop On Error', stamp: 'Jump Next Row vs Exit Entire Loop' }
  },
  169: {
    title: 'Reusable Text Normalizer',
    chips: ['strip().title()', 'Applied Across 5 Cols'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: '5 Messy Cols', sub: '"  sales "' }, { top: 'clean_text()', sub: '1 Helper Func' }, { top: '"Sales" Clean', sub: 'Zero Dupe Code' }] }
  },
  170: {
    title: 'Positional + Keyword Args',
    chips: ['"data.csv" Position', 'sep=";" Named Keyword'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '("data.csv", sep=";")', out: 'Pos + Key Args ✓', note: 'First Matches Slot · Keyword Explicit' }
  },
  171: {
    title: 'Vector Math Beats .apply()',
    chips: ['df*0.10 Runs in ms', '.apply Loops Row-by-Row'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: '.apply(lambda)', lSub: 'Row-by-Row Loop', rTitle: 'df["sal"] * 0.10', rSub: '500k in Millisec ✓', stamp: 'Vectorize Math Before Using Lambda' }
  },
  172: {
    title: 'Clean Header List Comprehension',
    chips: ['Strips + Lowercases', 'In 1 Readable Line ✓'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '[" Name ", " Dept"]', out: '["name", "dept"]', note: 'One Compact Expression Cleans List' }
  },
  173: {
    title: 'Fast Dict Comprehension Lookup',
    chips: ['dept → UPPER/len', 'Single Pass Build'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '["HR", "Sales"]', out: '{"HR":"HR", ...}', note: 'Maps Every Key→Value in One Line' }
  },
  175: {
    title: 'Recursive Nested Folder Discovery',
    chips: ['rglob("*.csv") Finds All', 'Any Subfolder Depth'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'tree', topTag: 'rglob("*.csv")', subTag: 'Any Depth' }
  },
  179: {
    title: 'Guaranteed Cleanup Execution',
    chips: ['try/except Safety', 'finally Always Runs ✓'],
    highlightLine: 4,
    svgSpec: { kind: 'pipe', steps: [{ top: 'try: Read', sub: 'CSV Load' }, { top: 'except', sub: 'Warn Log' }, { top: 'finally ✓', sub: 'Always Runs' }] }
  },
  180: {
    title: 'Append Run Audit Timestamp',
    chips: ['mode="a" Keeps Past', 'with closes cleanly'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Run Finish', sub: '500 Clean Rows' }, { top: 'open("a")', sub: 'Append Mode' }, { top: 'run_log.txt', sub: 'History Saved' }] }
  },
  181: {
    title: 'Memory-Safe Line Iteration',
    chips: ['readline(): 1 Line', 'Handles 5GB Files Smoothly'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'read() All 5GB', lSub: 'RAM Overflow Risk', rTitle: 'readline() 1 Row', rSub: 'Low RAM Safe ✓', stamp: 'Stream Line-by-Line on Huge Logs' }
  },

  // === SECTION 06: SQL (31 code) ===
  218: {
    title: 'Filter Rows First, Groups After',
    chips: ['WHERE status="Active"', 'HAVING COUNT(*) > 50'],
    highlightLine: 3,
    svgSpec: { kind: 'pipe', steps: [{ top: '500 Rows', sub: 'WHERE Active' }, { top: 'GROUP BY', sub: 'Dept Buckets' }, { top: 'HAVING > 50', sub: 'Big Depts ✓' }] }
  },
  219: {
    title: 'Dept Headcount & Avg Salary',
    chips: ['Finance: 60 | ₹72k', 'Sales: 140 | ₹58k'],
    highlightLine: 2,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Finance · AVG Salary', r: '60 staff | ₹72k', keep: true }, { l: 'Sales · AVG Salary', r: '140 staff | ₹58k', keep: true }, { l: 'HR · AVG Salary', r: '25 staff | ₹48k', keep: false }] }
  },
  220: {
    title: 'Top Attrition Depts First',
    chips: ['ORDER BY exits DESC', 'Worst Team at Top'],
    highlightLine: 2,
    svgSpec: { kind: 'tableRank', rows: [{ l: '1st · Sales Dept', r: '42 Exits DESC ✓', keep: true }, { l: '2nd · Ops Dept', r: '29 Exits', keep: false }, { l: '3rd · Finance', r: '11 Exits', keep: false }] }
  },
  221: {
    title: 'Unique City List Without Dupes',
    chips: ['Pune, Mumbai, Delhi', 'Repeats Removed ✓'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '[Pune, Pune, Delhi]', out: '[Pune, Delhi] ✓', note: 'DISTINCT Keeps One Entry Per City' }
  },
  222: {
    title: 'Top 5 Earners Slice',
    chips: ['ORDER BY sal DESC', 'LIMIT 5 Caps Rows'],
    highlightLine: 2,
    svgSpec: { kind: 'spill', formula: 'ORDER DESC LIMIT 5', rows: ['#1 Meera · ₹24L', '#2 Kabir · ₹21L', '#3..#5 Top Earners'] }
  },
  223: {
    title: 'Clean Result Column & Table Alias',
    chips: ['COUNT(*) AS total_orders', 'Readable Output Headers'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: 'COUNT(*) · employees', out: 'AS total_orders ✓', note: 'Clean Output Labels + Short e Alias' }
  },
  224: {
    title: 'NULL-Safe Conditional Aggregates',
    chips: ['COALESCE(bonus, 0)', 'SUM(CASE WHEN ...) Count'],
    highlightLine: 1,
    svgSpec: { kind: 'slice', raw: 'bonus = NULL', out: 'COALESCE → 0 ✓', note: 'Stops Missing Values From Skewing AVG' }
  },
  225: {
    title: 'Never Compare NULL with =',
    chips: ['IS NULL ✓ Works', '= NULL Always False!'],
    highlightLine: 2,
    svgSpec: { kind: 'compare', lTitle: 'salary = NULL ✕', lSub: 'Returns 0 Rows!', rTitle: 'salary IS NULL ✓', rSub: 'Catches Missing', stamp: 'Always Use IS NULL / IS NOT NULL' }
  },
  226: {
    title: 'Filter Right Table Inside ON!',
    chips: ['Keeps All Customers ✓', 'WHERE Drops Unmatched!'],
    highlightLine: 2,
    svgSpec: { kind: 'joinVenn', mode: 'left', left: 'Customers', right: 'Completed', badge: 'Filter Inside ON Keeps All' }
  },
  227: {
    title: 'Matched Customers Only',
    chips: ['Strict Overlap ✓', 'Drops Zero-Order Users'],
    highlightLine: 1,
    svgSpec: { kind: 'joinVenn', mode: 'inner', left: 'Customers', right: 'Orders', badge: 'Strict Intersection Only' }
  },
  228: {
    title: 'Keep All Customers + NULLs',
    chips: ['Left Rows Preserved', 'No Order → IS NULL'],
    highlightLine: 1,
    svgSpec: { kind: 'joinVenn', mode: 'left', left: 'Customers', right: 'Orders', badge: 'All Left + NULL Match' }
  },
  229: {
    title: 'Keep Every Order Row',
    chips: ['All Orders Kept', 'Missing Cust → NULL'],
    highlightLine: 1,
    svgSpec: { kind: 'joinVenn', mode: 'right', left: 'Customers', right: 'Orders', badge: 'All Orders Preserved' }
  },
  230: {
    title: 'Compare Jan vs Feb Payrolls',
    chips: ['Shows New Joiners', '+ Exits Side-by-Side'],
    highlightLine: 1,
    svgSpec: { kind: 'joinVenn', mode: 'full', left: 'Jan Staff', right: 'Feb Staff', badge: 'Exits + Joiners Together' }
  },
  231: {
    title: 'All Size × Color Variants',
    chips: ['3 Sizes × 4 Colors', '= 12 Exact Combos'],
    highlightLine: 0,
    svgSpec: { kind: 'joinVenn', mode: 'cross', left: '3 Sizes', right: '4 Colors', badge: '12 Product Variants' }
  },
  232: {
    title: 'Self-Join Manager Lookup',
    chips: ['e.manager_id = m.emp_id', 'Same Table Joined Twice'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'tree', topTag: 'Self-Join', subTag: 'e.mgr = m.id' }
  },
  233: {
    title: 'Append Fast vs Deduplicate',
    chips: ['UNION ALL Keeps All', 'UNION Strips Dupes'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'UNION (Slower)', lSub: 'Sorts & Strips Dupes', rTitle: 'UNION ALL (Fast ✓)', rSub: 'Appends Jan + Feb', stamp: 'Prefer UNION ALL Unless Deduping' }
  },
  251: {
    title: 'Exact 2nd Highest Salary Found',
    chips: ['100, 100, 90 → Rank 1, 1, 2', 'Returns ₹90 ✓'],
    highlightLine: 3,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Salary ₹100 (Tie)', r: 'DENSE_RANK = 1', keep: false }, { l: 'Salary ₹100 (Tie)', r: 'DENSE_RANK = 1', keep: false }, { l: 'Salary ₹90', r: 'DENSE_RANK = 2 ✓', keep: true }] }
  },
  252: {
    title: 'Catch Repeated Emails',
    chips: ['GROUP BY email', 'HAVING COUNT(*) > 1'],
    highlightLine: 2,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'a@corp.com (Count 1)', r: 'Unique ✓', keep: false }, { l: 'dup@corp.com (Count 2)', r: 'Flagged > 1 ✓', keep: true }] }
  },
  253: {
    title: 'Staff Above Company Average',
    chips: ['Inner AVG Computed', 'Outer Filters Higher'],
    highlightLine: 1,
    svgSpec: { kind: 'gate', a: 'Staff Sal ₹78k', b: 'AVG(Sal) ₹60k', op: '>', out: 'Above Avg ✓' }
  },
  254: {
    title: 'Top Earner(s) Per Department',
    chips: ['PARTITION BY dept', 'DENSE_RANK() = 1 Keeps Ties'],
    highlightLine: 1,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Finance · Top: Kabir', r: 'dr = 1 ✓', keep: true }, { l: 'Sales · Top: Maya', r: 'dr = 1 ✓', keep: true }, { l: 'Sales · #2 Rohan', r: 'dr = 2 Skip', keep: false }] }
  },
  235: {
    title: 'Compare Against Own Dept Avg',
    chips: ['Inner Runs Per Outer Dept', 'Dept-Specific Benchmark'],
    highlightLine: 2,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Outer Row', sub: 'Finance ₹75k' }, { top: 'Inner Dept AVG', sub: 'Finance ₹68k' }, { top: 'Match Check', sub: '75k > 68k ✓' }] }
  },
  236: {
    title: 'Readable Two-Step CTE Query',
    chips: ['Step 1: customer_spend', 'Step 2: Rank Top Buyers'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: 'WITH CTE', sub: 'Buyer Totals' }, { top: 'Clean Filter', sub: 'Step-by-Step' }, { top: 'Final SELECT', sub: 'Top Spenders' }] }
  },
  237: {
    title: 'Walk Org Tree Across Any Depth',
    chips: ['Anchor: CEO level 1', 'Recursive: Staff + 1'],
    highlightLine: 3,
    svgSpec: { kind: 'mathVisual', variant: 'tree', topTag: 'Recursive CTE', subTag: 'Unknown Depth' }
  },
  238: {
    title: 'Person Salary + Dept Avg Row',
    chips: ['OVER (PARTITION BY dept)', 'Zero Rows Collapsed ✓'],
    highlightLine: 0,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Maya (Sales ₹58k)', r: 'Dept Avg: ₹62k ✓', keep: true }, { l: 'Rohan (Sales ₹66k)', r: 'Dept Avg: ₹62k ✓', keep: true }, { l: 'Aarav (Tech ₹95k)', r: 'Dept Avg: ₹90k ✓', keep: true }] }
  },
  239: {
    title: 'Unique Sequence Per Order Attempt',
    chips: ['ROW_NUMBER() → 1, 2, 3', 'Keep Only rn = 1'],
    highlightLine: 0,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Attempt #1 (Latest)', r: 'rn = 1 ✓ Keep', keep: true }, { l: 'Attempt #2 (Retry)', r: 'rn = 2 Drop', keep: false }, { l: 'Attempt #3 (Fail)', r: 'rn = 3 Drop', keep: false }] }
  },
  242: {
    title: '100, 100, 90 Side-by-Side',
    chips: ['ROW: 1,2,3 · RANK: 1,1,3', 'DENSE_RANK: 1,1,2 ✓'],
    highlightLine: 2,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'ROW_NUMBER(100,100,90)', r: '→ 1, 2, 3', keep: false }, { l: 'RANK(100,100,90)', r: '→ 1, 1, 3 (Gap)', keep: false }, { l: 'DENSE_RANK(100,100,90)', r: '→ 1, 1, 2 ✓', keep: true }] }
  },
  243: {
    title: 'Running Total & Previous Month',
    chips: ['LAG() Prior Revenue', 'SUM() OVER Cumulative'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Jan: ₹10k', sub: 'Run: ₹10k' }, { top: 'Feb: ₹15k', sub: 'LAG: ₹10k' }, { top: 'Run Sum', sub: '₹25k Total ✓' }] }
  },
  214: {
    title: 'Database Enforces Clean Data',
    chips: ['UNIQUE NOT NULL Mail', 'CHECK (salary > 0)'],
    highlightLine: 1,
    svgSpec: { kind: 'gate', a: 'sal = -500 ✕', b: 'mail = NULL ✕', op: 'GUARD', out: 'Blocked! ✓' }
  },
  216: {
    title: 'Safe Transaction Rollback Guard',
    chips: ['BEGIN Test Update', 'Bad Count? ROLLBACK!'],
    highlightLine: 2,
    svgSpec: { kind: 'rollback' }
  },
  245: {
    title: 'Millisecond B-Tree Index Lookup',
    chips: ['10M Rows Searched Fast', 'Zero Full-Table Scan'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'btree', topTag: 'B-Tree Index', subTag: 'Millisec Seek' }
  },
  248: {
    title: 'Safe Masked Power BI View',
    chips: ['PII Masked in SQL', 'Reusable Saved SELECT'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Raw Orders', sub: 'Full Phone PII' }, { top: 'Saved VIEW', sub: 'Mask + Active' }, { top: 'Power BI', sub: 'Safe Read ✓' }] }
  },

  // === SECTION 07: EXCEL (25 code) ===
  269: {
    title: 'Exact Match Rightward Lookup',
    chips: ['0 = Exact Match!', 'Reads Col A → Pulls Col D'],
    highlightLine: 0,
    svgSpec: { kind: 'lookup', dir: 'right', leftCol: 'A: emp_id', midCol: 'B..C Data', rightCol: 'D: Salary', badge: 'VLOOKUP Searches Right →' }
  },
  270: {
    title: 'Horizontal Quarter Lookup',
    chips: ['Finds "Q3" in Row 1', 'Pulls Row 5 Spend'],
    highlightLine: 0,
    svgSpec: { kind: 'lookup', dir: 'right', leftCol: 'Row 1: "Q3"', midCol: 'Across Header', rightCol: 'Row 5: Spend', badge: 'HLOOKUP Searches Across →' }
  },
  271: {
    title: 'Left/Right Safe + Fallback',
    chips: ['Matches Right → Left ✓', 'Returns "Not Found" Safely'],
    highlightLine: 0,
    svgSpec: { kind: 'lookup', dir: 'left', leftCol: 'A: Name ✓', midCol: 'B Data', rightCol: 'C: emp_id', badge: 'XLOOKUP Looks Left or Right ←' }
  },
  272: {
    title: 'Flexible Any-Direction Lookup',
    chips: ['MATCH Finds Position', 'INDEX Returns Category'],
    highlightLine: 0,
    svgSpec: { kind: 'lookup', dir: 'left', leftCol: 'A: Category', midCol: 'MATCH Pos', rightCol: 'D: SKU Code', badge: 'Classic Leftward Combo ←' }
  },
  265: {
    title: 'Tenure Bucket Tagging',
    chips: ['< 1 Yr → "New Hire"', 'Else → "Experienced"'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: 'Tenure < 1', lSub: 'Tag: "New Hire"', rTitle: 'Tenure >= 1', rSub: 'Tag: "Experienced"', stamp: 'Single True/False Branch' }
  },
  266: {
    title: 'Clean Flat IFS Tiering',
    chips: ['High / Mid / Entry', 'Zero Nested Closing )'],
    highlightLine: 0,
    svgSpec: { kind: 'tableRank', rows: [{ l: '>= ₹80,000', r: '"High" Band ✓', keep: true }, { l: '>= ₹45,000', r: '"Mid" Band', keep: false }, { l: 'Fallback TRUE', r: '"Entry" Band', keep: false }] }
  },
  267: {
    title: 'Dual Condition Bonus Gate',
    chips: ['Dept = "Sales" AND', 'Rating >= 4 → Bonus'],
    highlightLine: 0,
    svgSpec: { kind: 'gate', a: 'Dept="Sales"', b: 'Rating >= 4', op: 'AND', out: 'Bonus ✓' }
  },
  268: {
    title: 'Either Condition Exit Flag',
    chips: ['Resigned OR Terminated', 'Tags "Exited"'],
    highlightLine: 0,
    svgSpec: { kind: 'gate', a: 'Resigned', b: 'Terminated', op: 'OR', out: '"Exited" ✓' }
  },
  273: {
    title: 'Single-Condition Dept Sum',
    chips: ['Finance Payroll Only', 'Ignores Other Depts'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: 'All Staff', sub: '500 Salaries' }, { top: 'SUMIF', sub: '="Finance"' }, { top: 'Total Pay', sub: 'Finance Only' }] }
  },
  274: {
    title: 'Multi-Criteria Revenue Sum',
    chips: ['Status = "Active" AND', 'City = "Pune"'],
    highlightLine: 0,
    svgSpec: { kind: 'gate', a: 'Status=Active', b: 'City="Pune"', op: 'SUMIFS', out: 'Pune Pay ₹' }
  },
  275: {
    title: 'Count Exact Resigned Staff',
    chips: ['Matches "Resigned"', 'Returns Headcount'],
    highlightLine: 0,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Resigned Rows', r: 'COUNTIF ✓', keep: true }, { l: 'Active / Leave', r: 'Ignored', keep: false }] }
  },
  276: {
    title: 'Multi-Filter Root-Cause Count',
    chips: ['Sales + Manager Issues', 'Precise Subset Count'],
    highlightLine: 0,
    svgSpec: { kind: 'gate', a: 'Dept="Sales"', b: '"Mgr Issues"', op: 'COUNTIFS', out: 'Count: 19' }
  },
  277: {
    title: 'Clean Zero Division Shield',
    chips: ['#DIV/0! Replaced → 0', 'Clean Dashboard Cards'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: 'Exits / 0 = #DIV/0!', out: 'IFERROR → 0 ✓', note: 'Protects KPI Cards from Ugly Errors' }
  },
  292: {
    title: 'PQ Prep → Power Pivot → DAX',
    chips: ['Clean & Join First', 'Dynamic YoY Measure'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Power Query', sub: 'Clean/Unpivot' }, { top: 'Power Pivot', sub: 'Relate 1:*' }, { top: 'DAX Measure', sub: 'YoY Growth %' }] }
  },
  294: {
    title: 'Auto-Spilling Sorted Unique List',
    chips: ['Dynamic Array Spill ✓', 'Auto-Updates Live'],
    highlightLine: 0,
    svgSpec: { kind: 'spill', formula: 'SORT(UNIQUE(FILTER))', rows: ['Ananya · ₹92k', 'Kabir · ₹84k', 'Meera · ₹78k'] }
  },
  278: {
    title: 'Clean Joined Full Name',
    chips: ['A2 + " " + B2', 'Returns "Girish Sabale"'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '"Girish" + "Sabale"', out: '"Girish Sabale"', note: 'Combines Multiple Cells Into 1 String' }
  },
  279: {
    title: 'Skip Blanks in Address Join',
    chips: ['ignore_empty = TRUE', 'Zero Stray ", ,"'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '"Pune", [Blank], "India"', out: '"Pune, India" ✓', note: 'Skips Empty Cells Without Extra Commas' }
  },
  280: {
    title: 'Extract 3-Char Dept Code',
    chips: ['"FIN-2041" → "FIN"', 'Clean Prefix Slice'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '"FIN-2041" (Left 3)', out: '"FIN" ✓', note: 'Grabs Fixed Prefix From Start' }
  },
  281: {
    title: 'Extract Trailing 4-Digit ID',
    chips: ['"FIN-2041" → "2041"', 'Trailing Slice'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '"FIN-2041" (Right 4)', out: '"2041" ✓', note: 'Grabs Fixed Suffix From End' }
  },
  282: {
    title: 'Extract Middle Year Token',
    chips: ['"ORD-2026-089" → "2026"', 'Starts Pos 5, Len 4'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '"ORD-2026-089" (5,4)', out: '"2026" ✓', note: 'Slices Clean Substring From Middle' }
  },
  283: {
    title: 'Strip Messy Spaces Before Lookup',
    chips: ['" Sales  " → "Sales"', 'Fixes Broken VLOOKUPs!'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '"  Sales   " (Dirty)', out: '"Sales" Clean ✓', note: 'Fixes Broken Lookups & Duplicate Pivots' }
  },
  261: {
    title: 'Locked Denominator Down Column',
    chips: ['B2 Slides Down Rows', '$B$10 Stays Locked ✓'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: 'Relative B2', lSub: 'Moves B2 → B3 → B4', rTitle: 'Locked $B$10 🔒', rSub: 'Always Grand Total!', stamp: 'Safe Drag-Down % Formula' }
  },
  262: {
    title: 'Spot Non-Numeric or Blank Cells',
    chips: ['COUNTA: Names · COUNT: ₹', 'COUNTBLANK: Missing!'],
    highlightLine: 1,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'COUNT(D2:D501)', r: 'Numeric Salaries Only', keep: true }, { l: 'COUNTA(A2:A501)', r: 'All Non-Empty Cells', keep: false }, { l: 'COUNTBLANK(D2:D501)', r: 'Catches Blanks! ✓', keep: true }] }
  },
  263: {
    title: 'Verify Total Matches Row Count',
    chips: ['Sums D2:D501', 'Check COUNT() = 500'],
    highlightLine: 0,
    svgSpec: { kind: 'gate', a: 'SUM = ₹3.1Cr', b: 'COUNT = 500 ✓', op: 'AUDIT', out: 'Zero Text ₹!' }
  },
  264: {
    title: 'Average Employee Tenure / Pay',
    chips: ['Arithmetic Mean', 'Pair with MEDIAN if Skewed'],
    highlightLine: 0,
    svgSpec: { kind: 'gauge', pct: 68, badge: 'Avg 3.4 Yrs', bottom: 'Arithmetic Mean Tenure Check' }
  },

  // === SECTION 08: POWER BI DAX (13 code) ===
  306: {
    title: 'Activate Alternate Ship Date Link',
    chips: ['Default: OrderDate', 'Override: ShipDate ✓'],
    highlightLine: 3,
    svgSpec: { kind: 'compare', lTitle: 'Active Link (1:*)', lSub: 'Dim_Date → OrderDate', rTitle: 'USERELATIONSHIP', rSub: 'Turns On ShipDate ✓', stamp: 'Toggle Inactive Links Inside Measure' }
  },
  303: {
    title: 'Row-Level Age Bucket Slicer',
    chips: ['"20-30" · "31-40"', 'Evaluated at Refresh'],
    highlightLine: 0,
    svgSpec: { kind: 'spill', formula: 'Calculated Column', rows: ['Age 24 → "20-30"', 'Age 35 → "31-40"', 'Feeds Chart Axis / Slicer ✓'] }
  },
  304: {
    title: 'Live Dynamic Attrition Measure',
    chips: ['19.2% Overall', 'Recalculates On Click ✓'],
    highlightLine: 0,
    svgSpec: { kind: 'gauge', pct: 48, badge: '19.2% Exit', bottom: 'Dynamic DAX Measure Updates Live Per Slicer' }
  },
  324: {
    title: 'Modify Filter Context Dynamically',
    chips: ['Forces Channel="Online"', 'Also Context Transition'],
    highlightLine: 2,
    svgSpec: { kind: 'pipe', steps: [{ top: 'Page Slicers', sub: 'Any Filter' }, { top: 'CALCULATE', sub: 'Set "Online"' }, { top: 'Online Rev', sub: 'Context Set' }] }
  },
  325: {
    title: 'Filter Products Over 20% Margin',
    chips: ['Row-by-Row Scan', 'Keep High Margin Only'],
    highlightLine: 2,
    svgSpec: { kind: 'tableRank', rows: [{ l: 'Laptop (Margin 26%)', r: '> 20% Kept ✓', keep: true }, { l: 'Cable (Margin 12%)', r: 'Filtered Out', keep: false }, { l: 'Monitor (Margin 24%)', r: '> 20% Kept ✓', keep: true }] }
  },
  326: {
    title: 'Denominator Ignores Slicers',
    chips: ['Total Exits Unfiltered', 'Accurate Share % Calc'],
    highlightLine: 2,
    svgSpec: { kind: 'compare', lTitle: 'Sales Exits: 40', lSub: 'Filtered Numerator', rTitle: 'ALL(Dept): 96 🔒', rSub: 'Full Total → 41.7%', stamp: 'ALL Locks Clean Share % Denominator' }
  },
  330: {
    title: 'Keep Page Slicer Scope in %',
    chips: ['ALL = Global All-Time', 'ALLSELECTED = Page % Sums 100%'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'ALL(Region)', lSub: 'Global All-Time Total', rTitle: 'ALLSELECTED ✓', rSub: '2026 West = 100%', stamp: 'Respect Outer Slicers While Clearing Visual' }
  },
  327: {
    title: 'Follow 1:* Back to Lookup Table',
    chips: ['Pulls Unit_Price', 'From Dim_Product ✓'],
    highlightLine: 2,
    svgSpec: { kind: 'lookup', dir: 'right', leftCol: 'Fact Qty: 4', midCol: 'Follow 1:*', rightCol: 'Dim ₹500', badge: 'RELATED Grabs Price → ₹2,000' }
  },
  328: {
    title: 'Unique Customer Count (No Dupes)',
    chips: ['5 Orders = 1 Buyer', 'True Buyer Reach'],
    highlightLine: 0,
    svgSpec: { kind: 'slice', raw: '[C1, C1, C1, C2, C1]', out: 'DISTINCT = 2 ✓', note: 'Never Double-Counts Repeat Buyers' }
  },
  329: {
    title: 'Single Column vs Row-by-Row Math',
    chips: ['SUM: Fast 1 Column', 'SUMX: Qty × Price Rowwise'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: 'SUM(Orders[Amt])', lSub: '1 Column Straight Add', rTitle: 'SUMX(Qty * Price)', rSub: 'Row-by-Row Math ✓', stamp: 'Pick Fast Column Sum vs Row Expression' }
  },
  331: {
    title: 'Same Quarter Last Year Benchmark',
    chips: ['Uses Continuous Date Table', 'Exact YoY Comparison'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'Q3 2026: ₹18L', lSub: 'Current Quarter', rTitle: 'Q3 2025: ₹15L', rSub: 'SAMEPERIODLASTYEAR', stamp: '+20% Year-over-Year Growth ✓' }
  },
  333: {
    title: 'Compute Measure Once via VAR',
    chips: ['Evaluated Single Time ✓', '3x Cleaner & Faster DAX'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'VAR _Rev', sub: 'Run 1 Time' }, { top: 'Reuse Value', sub: 'In Growth %' }, { top: '3x Faster', sub: 'Clean DAX ✓' }] }
  },
  317: {
    title: 'Automatic Regional Data Privacy',
    chips: ['Pune Mgr Sees Pune', 'Mumbai Sees Mumbai'],
    highlightLine: 0,
    svgSpec: { kind: 'gate', a: 'Pune Login', b: 'Mumbai Login', op: 'RLS 🔒', out: 'City Isolated' }
  },

  // === SECTION 10: R (20 code) ===
  380: {
    title: 'Clean Piped Department Summary',
    chips: ['Keep Active → Group Dept', '4 Readable Lines ✓'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'filter()', sub: 'Active Staff' }, { top: 'group_by()', sub: 'Each Dept' }, { top: 'summarise()', sub: 'Avg Salary ✓' }] }
  },
  382: {
    title: 'Unpivot Jan..Dec to Tidy Rows',
    chips: ['12 Wide → month, sales', 'Ready for ggplot2!'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'Wide: Jan..Dec', lSub: '12 Cluttered Cols', rTitle: 'pivot_longer()', rSub: '2 Cols: month, sales', stamp: 'Tidyr Stacks Months Cleanly for ggplot2' }
  },
  381: {
    title: 'Scatter Plot + Trend Regression',
    chips: ['Ad Spend vs Sales', 'Layer + geom_smooth()'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'line', topTag: 'ggplot2 Layer', subTag: '+ geom_smooth' }
  },
  383: {
    title: 'Import CSV Into Data Frame',
    chips: ['Loads employees.csv', 'Inspect with str(df)'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: 'employees.csv', sub: 'Raw CSV' }, { top: 'read.csv()', sub: 'Parse Table' }, { top: 'df DataFrame', sub: 'str(df) Ready' }] }
  },
  384: {
    title: 'Ignore NAs Safely During Math',
    chips: ['na.rm = TRUE Required!', 'Or Mean Returns NA'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: 'mean(sal) ✕', lSub: '1 Blank → Returns NA!', rTitle: 'na.rm = TRUE ✓', rSub: 'Returns ₹58,400', stamp: 'Always Strip NAs Inside R Math Calls' }
  },
  385: {
    title: 'NA Reserves Slot · NULL Vanishes',
    chips: ['length(c(10,NA,30)) == 3', 'length(c(10,NULL,30)) == 2'],
    highlightLine: 1,
    svgSpec: { kind: 'compare', lTitle: 'c(10, NA, 30)', lSub: 'Length = 3 (Slot Kept)', rTitle: 'c(10, NULL, 30)', rSub: 'Length = 2 (Vanished!)', stamp: 'Missing Cell (NA) vs Empty Object (NULL)' }
  },
  389: {
    title: '6-Stat Summary + Distribution',
    chips: ['Min/Q1/Med/Mean/Q3/Max', '+ Missing NA Count'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'hist', topTag: 'summary(df)', subTag: '6 Stats + Hist' }
  },
  387: {
    title: 'Check Normal vs Right-Skewed',
    chips: ['bins = 20 Shape Plot', 'Spotting Salary Skew'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'hist', topTag: 'Salary Skew', subTag: 'geom_histogram' }
  },
  388: {
    title: 'Estimate Slopes & p-Values',
    chips: ['summary(model) Inspect', 'Ad Spend + Tenure Fit'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'line', topTag: 'lm(sales ~ .)', subTag: 'Slopes & p-Val' }
  },
  390: {
    title: 'Joined Tidy Attrition Pipeline',
    chips: ['left_join + case_when()', 'Reproducible Band Rates'],
    highlightLine: 1,
    svgSpec: { kind: 'pipe', steps: [{ top: 'left_join', sub: 'Staff+Targets' }, { top: 'case_when()', sub: 'Salary Bands' }, { top: 'Attrition %', sub: 'Reproducible' }] }
  },
  370: {
    title: 'Same-Type Numeric Vector',
    chips: ['c(24, 29, 31, 27, 35)', 'Vectorized Math Fast'],
    highlightLine: 0,
    svgSpec: { kind: 'spill', formula: 'ages <- c(...)', rows: ['[1] 24  29  31  27  35', '1-Indexed Vector ✓', 'Fast Math On All 5'] }
  },
  371: {
    title: '2D Homogeneous Math Matrix',
    chips: ['cor() Pairwise Matrix', 'Or 2×2 Confusion Table'],
    highlightLine: 0,
    svgSpec: { kind: 'mathVisual', variant: 'heatmap', topTag: 'cor() Matrix', subTag: 'All Numeric 2D' }
  },
  372: {
    title: 'Multi-Dimensional Slice Cube',
    chips: ['2 × 2 × 3 Years', 'Prefer DataFrame for BI'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: '3D Array (2×2×3)', lSub: 'Hard to Filter BI', rTitle: 'Tidy DataFrame ✓', rSub: 'Region, Year, Sales', stamp: 'Prefer Tidy Long Tables Over Deep Arrays' }
  },
  373: {
    title: 'Mixed Types Inside One List',
    chips: ['Name + Salary + Vector', 'Used by lm() Output'],
    highlightLine: 0,
    svgSpec: { kind: 'spill', formula: 'list() Mixed Slots', rows: ['$name → "Meera"', '$sal → 75000', '$skills → c("R","SQL")'] }
  },
  374: {
    title: 'Tabular Data Frame Object',
    chips: ['Names + Depts + Pay', 'Core Tabular Structure'],
    highlightLine: 0,
    svgSpec: { kind: 'spill', formula: 'data.frame()', rows: ['Maya | Sales | 55k', 'Rohan | Tech | 88k', 'Column-Mixed SQL Table'] }
  },
  375: {
    title: 'Ordered Categorical Levels',
    chips: ['Poor < Meets < Top', 'Proper Chart Axis Sort'],
    highlightLine: 1,
    svgSpec: { kind: 'tableRank', rows: [{ l: '1st Ordered Level', r: '"Poor"', keep: false }, { l: '2nd Ordered Level', r: '"Meets"', keep: false }, { l: '3rd Highest Level', r: '"Outstanding" ✓', keep: true }] }
  },
  367: {
    title: '2-Line Statistical Hypothesis Test',
    chips: ['t.test() Promo vs Ctrl', 'chisq.test() Dept Link'],
    highlightLine: 0,
    svgSpec: { kind: 'pvalue' }
  },
  377: {
    title: 'Reusable Custom Rate Helper',
    chips: ['attrition_rate(exits, n)', 'Clean DRY Code ✓'],
    highlightLine: 0,
    svgSpec: { kind: 'pipe', steps: [{ top: '96, 500', sub: 'Inputs' }, { top: 'exits / total', sub: 'Custom Func' }, { top: '19.2% ✓', sub: 'Reused Safely' }] }
  },
  378: {
    title: 'Export Per-Department CSVs',
    chips: ['Loops 5 Dept Names', 'Writes 5 Clean Files'],
    highlightLine: 1,
    svgSpec: { kind: 'mathVisual', variant: 'loop', topTag: 'for d in depts', subTag: '5 CSVs Saved' }
  },
  379: {
    title: 'Vectorized Column Means',
    chips: ['MARGIN = 2 (Columns)', 'MARGIN = 1 (Rows)'],
    highlightLine: 0,
    svgSpec: { kind: 'compare', lTitle: 'MARGIN = 1', lSub: 'Across Each Row →', rTitle: 'MARGIN = 2', rSub: 'Down Each Column ↓', stamp: 'Clean Matrix Math Without Explicit Loop' }
  }
};
