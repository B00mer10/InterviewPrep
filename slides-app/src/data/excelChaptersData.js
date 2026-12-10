// Complete 3-Chapter All-In-One Excel Mastery & Visual Charts Guide (Ch 01–03)
// Ch 01: All Formulas (Complete 6-Page PDF) | Ch 02: All Shortcuts | Ch 03: All Graphs + 19 Washi Visual Slides

export const EXCEL_FAMILIES = [
  {
    name: 'Text & Basics',
    role: 'PDF Page 1 · Cleaning & Splitting',
    accent: '#355070',
    syntaxBanner: '=TRIM(A2)  •  =TEXTBEFORE(A2,"@")  •  =TEXTJOIN(", ",TRUE,A2:A10)',
    note: 'Starts with =. Press F4 to cycle A1 → $A$1 → A$1 → $A1. Always TRIM spaces before lookups.',
    items: [
      { name: 'LEFT / RIGHT / MID', desc: 'Extract fixed slices; pair with LEN, FIND (exact case), SEARCH (no case)' },
      { name: 'TRIM / CLEAN', desc: 'Strip extra spaces & hidden non-printing characters from imports' },
      { name: 'UPPER / LOWER / PROPER', desc: 'Standardize text casing cleanly' },
      { name: 'CONCAT / & / TEXTJOIN', desc: 'Join text with delimiters (TRUE ignores blanks)' },
      { name: 'TEXT / VALUE', desc: 'Format numbers/dates as text vs turn numeric text back to numbers' },
      { name: 'TEXTBEFORE / AFTER / SPLIT', desc: 'Modern Excel instant delimiter splitters + SUBSTITUTE / REPLACE / EXACT / CHAR / UNICHAR / REPT' }
    ]
  },
  {
    name: 'Logic & Errors',
    role: 'PDF Pages 1, 4 & 5 · Tests & Fixes',
    accent: '#C84B31',
    syntaxBanner: '=IFS(B2>=90,"A",TRUE,"Other")  •  =IFNA(XLOOKUP(...),"Missing")',
    note: 'Always include a fallback in IFS/SWITCH. Check #N/A, #VALUE!, #REF!, #DIV/0!, #NAME?, #SPILL! cleanly.',
    items: [
      { name: 'IF / IFS / SWITCH', desc: 'Branch logic; SWITCH maps exact matches cleanly' },
      { name: 'AND / OR / NOT / XOR', desc: 'Combine multiple TRUE/FALSE checks (XOR = odd TRUE count)' },
      { name: 'IFERROR / IFNA', desc: 'Catch any error vs catch ONLY #N/A safely' },
      { name: 'ISBLANK / ISNUMBER / ISTEXT', desc: 'Validate cell types before running math' },
      { name: 'ISERROR / ISERR / NA / ERROR.TYPE', desc: 'ISERR skips #N/A; NA() marks unavailable points cleanly' },
      { name: '6 Error Codes', desc: '#N/A (not found), #VALUE! (bad type), #REF! (deleted), #DIV/0!, #NAME?, #SPILL! (blocked)' }
    ]
  },
  {
    name: 'Lookup & Ref',
    role: 'PDF Page 2 · Connecting Tables',
    accent: '#4F775A',
    syntaxBanner: '=XLOOKUP(E2, A2:A100, C2:C100, "Not found")  •  =INDEX(C:C, MATCH(E2, A:A, 0))',
    note: 'Default to XLOOKUP for left/right exact matches. Use VLOOKUP(TRUE) ONLY on sorted tier tables.',
    items: [
      { name: 'XLOOKUP & XMATCH', desc: 'Modern default: exact by default, searches left/right & reverse' },
      { name: 'VLOOKUP / HLOOKUP / LOOKUP', desc: 'Exact (FALSE/0) vs Sorted Approx (TRUE/1) legacy lookup' },
      { name: 'INDEX / MATCH (1D & 2-Way)', desc: 'Flexible left lookup + row-and-column grid intersection' },
      { name: 'CHOOSE / ADDRESS', desc: 'Pick option by index number / build cell text "$B$3"' },
      { name: 'ROW / COLUMN / ROWS / COLUMNS', desc: 'Inspect row/col indices or range dimensions' },
      { name: 'INDIRECT / OFFSET / GETPIVOTDATA', desc: 'Dynamic refs (volatile—use carefully) + pull Pivot values' }
    ]
  },
  {
    name: 'Dynamic Arrays',
    role: 'PDF Page 2 · Modern Spill Formulas',
    accent: '#2B5B84',
    syntaxBanner: '=SORT(FILTER(A2:D100, D2:D100="East"), 4, -1)  •  =UNIQUE(A2:A100)',
    note: 'One formula automatically fills multiple rows/cols. Keep neighboring spill cells empty to prevent #SPILL!.',
    items: [
      { name: 'FILTER / SORT / SORTBY / UNIQUE', desc: 'Dynamic reporting without manual copy-paste or Pivots' },
      { name: 'SEQUENCE / RANDARRAY / EXPAND', desc: 'Auto-number grids, random integers & padding' },
      { name: 'TAKE / DROP / CHOOSECOLS / ROWS', desc: 'Slice Top-N rows, skip headers, or pick columns cleanly' },
      { name: 'VSTACK / HSTACK / TOCOL / TOROW', desc: 'Append tables vertically/horizontally or flatten ranges' },
      { name: 'WRAPROWS / WRAPCOLS', desc: 'Reshape a 1D list into neat multi-column tables' },
      { name: 'LET / LAMBDA / MAP / BYROW / BYCOL / REDUCE / SCAN', desc: 'Name variables & apply custom logic across rows/cols' }
    ]
  },
  {
    name: 'Math & Stats',
    role: 'PDF Page 3 · Aggregating & Ranking',
    accent: '#B45309',
    syntaxBanner: '=SUMIFS(D:D, A:A, "East", B:B, ">0")  •  =SUBTOTAL(109, D2:D100)',
    note: 'Use SUBTOTAL(109,...) for visible rows. Pair criteria operators using "&", e.g., ">"&E2.',
    items: [
      { name: 'SUM / PRODUCT / SUMPRODUCT', desc: 'Weighted sums & multi-column multiplication without helper cols' },
      { name: 'INT vs TRUNC / ROUND / MROUND', desc: 'INT(-2.3)=-3 vs TRUNC(-2.3)=-2; CEILING.MATH / FLOOR.MATH' },
      { name: 'ABS / SIGN / MOD / QUOTIENT / POWER / SQRT / PI / RAND', desc: 'Core arithmetic, remainder & random generators' },
      { name: 'AGGREGATE / SUBTOTAL (9 vs 109)', desc: '9 skips filter-hidden rows; 109 also skips manually hidden rows' },
      { name: 'COUNT* / SUMIF* / AVERAGEIF* / MAXIFS / MINIFS', desc: 'Notice SUMIFS puts sum_range FIRST; COUNTBLANK finds gaps' },
      { name: 'LARGE / SMALL / RANK.EQ / MEDIAN / MODE / STDEV / CORREL / PERCENTILE / FREQUENCY', desc: 'Full distribution, quartile & correlation toolkit' }
    ]
  },
  {
    name: 'Dates, Finance & DB',
    role: 'PDF Pages 4 & 6 · Planning & Modeling',
    accent: '#2D6A4F',
    syntaxBanner: '=NETWORKDAYS(A2,B2,$H$2:$H$10)  •  =XIRR(B1:B6, A1:A6)',
    note: 'Dates are serial numbers in Excel; use TEXT(A2,"mmm") only for display labels (text, not real dates).',
    items: [
      { name: 'DATE / YEAR / MONTH / DAY / TODAY / NOW', desc: 'Build/extract date parts & live volatile dates' },
      { name: 'DAYS / DATEDIF / EDATE / EOMONTH', desc: 'Duration between dates, shift months & month-end' },
      { name: 'TIME / HOUR / MINUTE / SECOND / WEEKDAY / WEEKNUM / ISOWEEKNUM', desc: 'WEEKDAY(A2,2) sets Monday=1 cleanly' },
      { name: 'NETWORKDAYS(.INTL) / WORKDAY(.INTL)', desc: 'Exclude weekends & custom holidays' },
      { name: 'PMT / PV / FV / RATE / NPER / NPV / XNPV / IRR / XIRR', desc: 'For NPV, add initial t=0 cash flow outside NPV()' },
      { name: 'DCOUNT / DCOUNTA / DSUM / DAVERAGE / DGET', desc: 'Classic database functions using a header criteria block' }
    ]
  }
];

export const EXCEL_CHAPTERS = [
  {
    id: '01',
    numLabel: 'Ch 01',
    seal: '式',
    shortTitle: 'All Formulas (PDF)',
    fullTitle: '1. Complete Excel Formulas, Patterns & Error Index (All 6 PDF Pages)',
    tagline: 'Every formula family, reference rule ($A$1 / F4), lookup, dynamic array, math/stats, dates/finance & 12 patterns in one chapter',
    accent: '#355070',
    voiceSummary:
      'This single master chapter packs every formula from your 6-page Excel Cheat Sheet. Start formulas with equals and press F4 to lock dollar-A dollar-1. Clean text with TRIM, CLEAN, and TEXTBEFORE. Guard lookups with IFNA instead of hiding bugs with IFERROR. Default to XLOOKUP or two-way INDEX MATCH. Filter live with SORT around FILTER. Use SUMIFS with sum range first, SUBTOTAL 109 on filtered tables, NETWORKDAYS for workdays, and watch the 6 error codes.',
    concepts: [
      {
        heading: '1. Foundations, F4 Locking, Text (23) & Logic / Errors (16 + 6)',
        items: [
          '**Formula & Reference Basics:** Start with `=`. Press **`F4`** to cycle `A1` (Relative) → `$A$1` (Absolute) → `A$1` (Row Lock) → `$A1` (Col Lock). Locale note: `,` vs `;` (`SUM(A1;A2)`). Criteria operators use `&` (`">"&E2`) and wildcards (`*`, `?`, `~`). Audit cells with `CELL`, `TYPE`, `ISFORMULA`.',
          '**All 23 Text Cleaners:** `LEFT`, `RIGHT`, `MID`, `LEN`, `FIND` (case-sensitive) vs `SEARCH` (case-insensitive), `TRIM`, `CLEAN`, `UPPER`/`LOWER`/`PROPER`, `CONCAT`/`CONCATENATE`/`&`, `TEXTJOIN(", ", TRUE, ...)`, `TEXT` vs `VALUE`, `SUBSTITUTE` vs `REPLACE`, `EXACT`, `CHAR`, `UNICHAR`, `REPT`, `TEXTBEFORE`, `TEXTAFTER`, `TEXTSPLIT`.',
          '**All 16 Logic & 6 Error Codes:** `IF`, `IFS(..., TRUE, "Other")`, `SWITCH`, `AND`/`OR`/`NOT`/`XOR`, `IFERROR` vs `IFNA`, `ISBLANK`, `ISNUMBER`, `ISTEXT`, `ISERROR`, `ISERR` (skips `#N/A`), `NA()`, `ERROR.TYPE`. Fix **`#N/A`** (missing), **`#VALUE!`** (type), **`#REF!`** (deleted ref), **`#DIV/0!`** (/0), **`#NAME?`** (typo/version), **`#SPILL!`** (blocked array).'
        ]
      },
      {
        heading: '2. All 13 Lookups & All 24 Dynamic Arrays (PDF Page 2)',
        items: [
          '**Modern & Classic Lookups:** **`XLOOKUP(E2, A:A, C:C, "Not found")`** (exact default, left/right + fallback) & **`XMATCH`**. **`VLOOKUP(E2, A:D, 3, FALSE)`** exact vs `TRUE` **only on sorted ascending tiers**! `HLOOKUP`, legacy `LOOKUP`, **`INDEX/MATCH`** (left lookup & 2-way grid intersection), `CHOOSE`, `ADDRESS`, `ROW`/`COLUMN`/`ROWS`/`COLUMNS`, volatile `INDIRECT`/`OFFSET`, and `GETPIVOTDATA`.',
          '**Dynamic Array Reporting:** `FILTER`, `SORT`, `SORTBY`, `UNIQUE`, `SEQUENCE`, `RANDARRAY`, `TAKE`, `DROP`, `CHOOSECOLS`, `CHOOSEROWS`, `VSTACK`, `HSTACK`, `TOCOL`, `TOROW`, `WRAPROWS`, `WRAPCOLS`, `EXPAND`.',
          '**Functional Excel (`LET` / `LAMBDA`):** `LET(x, A2*B2, x+10)` names steps; `LAMBDA(x, x*2)(5)` builds custom functions; pair with `MAP`, `BYROW`, `BYCOL`, `REDUCE` (final sum) and `SCAN` (running total!).'
        ]
      },
      {
        heading: '3. All 47 Math, Rounding, Counting & Statistical Functions (PDF Page 3)',
        items: [
          '**Math, Rounding & Visible Sums:** `SUM`, `PRODUCT`, `SUMPRODUCT`, `ABS`, `SIGN`, **`INT(-2.3) = -3` vs `TRUNC(-2.3) = -2`**, `ROUND`, `ROUNDUP`, `ROUNDDOWN`, `MROUND`, `CEILING.MATH`, `FLOOR.MATH`, `MOD`, `QUOTIENT`, `POWER`, `SQRT`, `PI()`, `RAND`, `RANDBETWEEN`, `AGGREGATE(9,6,...)`, **`SUBTOTAL(9 vs 109, ...)`** (9 skips filtered rows; 109 skips manually hidden rows too).',
          '**Counting & Conditional KPIs:** `COUNT` (numbers) / `COUNTA` (non-empty) / `COUNTBLANK`, `COUNTIF`, `COUNTIFS` (flag duplicates `COUNTIF(A:A,A2)>1`), `AVERAGE`/`AVERAGEIF`/`AVERAGEIFS`, `SUMIF` vs **`SUMIFS`** (**sum_range goes FIRST** + align ranges!), `MAX`/`MIN`/`MAXIFS`/`MINIFS`.',
          '**Ranking, Spread & Distribution:** `LARGE`, `SMALL`, `RANK.EQ`, `MEDIAN`, `MODE.SNGL`, `STDEV.S` (sample) vs `STDEV.P` (pop), `CORREL`, `PERCENTILE.INC`, `QUARTILE.INC`, `FREQUENCY`.'
        ]
      },
      {
        heading: '4. All 33 Dates, Time, Finance & Database Functions (PDF Page 4)',
        items: [
          '**Dates, Shifts & Workdays:** `DATE`, `YEAR`, `MONTH`, `DAY`, `TODAY()`, `NOW()`, `DAYS`, `DATEDIF(start,end,"y")`, `EDATE`, `EOMONTH(A2,0)`, `TIME`, `HOUR`, `MINUTE`, `SECOND`, `WEEKDAY(A2,2)` (Mon=1), `WEEKNUM`, `ISOWEEKNUM`, **`NETWORKDAYS(.INTL)`** & **`WORKDAY(.INTL)`**.',
          '**Finance (`PMT`–`XIRR`) & Database (`D*`):** Match rate & period units (`6%/12`, `5*12`) for `PMT`, `PV`, `FV`, `RATE`, `NPER`. Add initial `t=0` investment **outside** `NPV(...) + B1`; use **`XNPV`/`XIRR`** for real irregular dates. Classic DB queries (`DCOUNT`, `DCOUNTA`, `DSUM`, `DAVERAGE`, `DGET`) take a database table + criteria block.'
        ]
      }
    ],
    comparisonTable: {
      title: 'All 12 Production Formula Patterns & 6 Error Fixes (PDF Page 5)',
      headers: ['Task / Error', 'Production Formula / Cause', 'Pro Rule / Quick Fix'],
      rows: [
        ['1–3. Fallback / Left / 2D Lookup', '=XLOOKUP(E2,A:A,C:C,"Not found") | INDEX/MATCH', 'Use XLOOKUP by default; 2-way INDEX/MATCH for grid lookup'],
        ['4–6. Tier / 2-Cond Sum / Duplicates', '=VLOOKUP(...,TRUE) | SUMIFS(D:D,...) | COUNTIF>1', 'Sort tiers ascending for TRUE; align SUMIFS range sizes'],
        ['7–9. Join / Email / Live Sort+Filter', '=TRIM(A2&" "&B2) | TEXTBEFORE(A2,"@") | SORT(FILTER(...))', 'TEXTBEFORE grabs email name; SORT(FILTER) updates live'],
        ['10–12. Visible Sum / Safe Div / Month', '=SUBTOTAL(9,D2:D100) | IFERROR(A2/B2,0) | TEXT(A2,"mmm")', 'TEXT() outputs label text, not a sortable Excel date!'],
        ['#N/A / #VALUE! / #REF! / #DIV/0!', 'Missing key / wrong type / deleted cell / zero div', 'Trim spaces, wrap IFNA, or guard denominator with IF(=0)'],
        ['#NAME? / #SPILL!', 'Typo / unsupported Excel version / blocked spill range', 'Check spelling & keep cells clear below/right of dynamic array']
      ]
    },
    labs: [
      {
        title: 'Sheet 1 — Text, Logic, Lookups & Dynamic Arrays (PDF Pages 1–2 & 5)',
        note: 'Every text, logical, error, lookup, and dynamic array formula ready to copy into Excel.',
        code: `# --- TEXT & BASICS ---
=SUM(A2:A20)  |  =B2 * $G$1  |  =$B2 * C$1
=LEFT(A2,3)   |  =RIGHT(A2,4) | =MID(A2,2,5) | =LEN(A2)
=FIND("-",A2) |  =SEARCH("abc",A2) | =EXACT(A2,B2)
=TRIM(CLEAN(A2)) | =UPPER(A2) | =LOWER(A2) | =PROPER(A2)
=CONCAT(A2," ",B2) | =CONCATENATE(A2," ",B2) | =TEXTJOIN(", ",TRUE,A2:A10)
=TEXT(B2,"dd-mmm-yyyy") | =VALUE(A2) | =SUBSTITUTE(A2,"-","/") | =REPLACE(A2,1,3,"ID")
=CHAR(10) | =UNICHAR(9733) | =REPT("*",5)
=TEXTBEFORE(A2,"@") | =TEXTAFTER(A2,"-") | =TEXTSPLIT(A2,",")

# --- LOGIC, INFO & ERRORS ---
=IF(B2>=70,"Pass","Fail") | =IFS(B2>=90,"A",TRUE,"Other") | =SWITCH(A2,"N","North","S","South","Other")
=AND(A2>0,B2="Yes") | =OR(A2="N",A2="S") | =NOT(A2="N") | =XOR(A2>0,B2>0)
=IFERROR(A2/B2,0) | =IFNA(XLOOKUP(E2,A:A,C:C),"Missing")
=ISBLANK(A2) | =ISNUMBER(A2) | =ISTEXT(A2) | =ISERROR(A2) | =ISERR(A2) | =NA() | =ERROR.TYPE(A2)
=CELL("address",A2) | =TYPE(A2) | =ISFORMULA(A2)

# --- LOOKUPS & DYNAMIC ARRAYS ---
=XLOOKUP(E2,A2:A100,C2:C100,"Not found") | =XMATCH(E2,A2:A100,0)
=VLOOKUP(E2,A2:D100,3,FALSE) | =VLOOKUP(E2,$A$2:$B$10,2,TRUE) | =HLOOKUP("Q2",A1:M5,2,FALSE) | =LOOKUP(E2,A2:A10,B2:B10)
=INDEX(A:A,MATCH(E2,B:B,0)) | =INDEX(B2:F10,MATCH(H2,A2:A10,0),MATCH(H3,B1:F1,0))
=CHOOSE(2,"Low","Medium","High") | =ADDRESS(3,2) | =ROW(A5) | =COLUMN(C1) | =ROWS(A2:C10) | =COLUMNS(A2:C10)
=INDIRECT("B"&E2) | =OFFSET(A1,1,2) | =GETPIVOTDATA("Sales",$A$3)
=SORT(FILTER(A2:D100,D2:D100="East","No rows"),4,-1) | =SORTBY(A2:C100,C2:C100,-1) | =UNIQUE(A2:A100)
=SEQUENCE(12,1,1,1) | =TAKE(A2:D100,10) | =DROP(A2:D100,1) | =CHOOSECOLS(A2:F20,1,3) | =CHOOSEROWS(A2:F20,1,3)
=VSTACK(A2:C10,E2:G10) | =HSTACK(A2:A10,D2:D10) | =TOCOL(A2:C10) | =TOROW(A2:C10)
=WRAPROWS(A2:A12,4) | =WRAPCOLS(A2:A12,4) | =EXPAND(A2:B5,6,4,"") | =RANDARRAY(5,2,1,100,TRUE)
=LET(x,A2*B2,x+10) | =LAMBDA(x,x*2)(5) | =MAP(A2:A10,LAMBDA(x,x*2))
=BYROW(A2:C10,LAMBDA(r,SUM(r))) | =BYCOL(A2:C10,LAMBDA(c,SUM(c)))
=REDUCE(0,A2:A10,LAMBDA(a,v,a+v)) | =SCAN(0,A2:A10,LAMBDA(a,v,a+v))`
      },
      {
        title: 'Sheet 2 — Math, Stats, Dates, Finance & Database (PDF Pages 3–4)',
        note: 'Complete calculation, statistical, calendar, financial modeling, and database toolkit.',
        code: `# --- MATH, ROUNDING & FILTERED TOTALS ---
=SUM(B2:B100) | =PRODUCT(B2:B5) | =SUMPRODUCT(B2:B10,C2:C10)
=ABS(-15) | =SIGN(A2) | =INT(-2.3) | =TRUNC(-2.3)
=ROUND(B2,2) | =ROUNDUP(B2,0) | =ROUNDDOWN(B2,0) | =MROUND(47,5) | =CEILING.MATH(47,10) | =FLOOR.MATH(47,10)
=MOD(17,5) | =QUOTIENT(17,5) | =POWER(3,2) | =SQRT(81) | =PI() | =RAND() | =RANDBETWEEN(1,6)
=AGGREGATE(9,6,D2:D100) | =SUBTOTAL(9,D2:D100) | =SUBTOTAL(109,D2:D100)

# --- COUNTING & STATISTICS ---
=COUNT(A:A) | =COUNTA(A:A) | =COUNTBLANK(A:A)
=COUNTIF(A:A,"East") | =COUNTIFS(A:A,"East",B:B,">=100") | =COUNTIF(A:A,A2)>1
=AVERAGE(B:B) | =AVERAGEIF(A:A,"East",D:D) | =AVERAGEIFS(D:D,A:A,"East",B:B,">0")
=SUMIF(A:A,"East",D:D) | =SUMIFS(D:D,A:A,"East",B:B,">0")
=MAX(B:B) | =MIN(B:B) | =MAXIFS(D:D,A:A,"East") | =MINIFS(D:D,A:A,"East")
=LARGE(B:B,2) | =SMALL(B:B,2) | =RANK.EQ(B2,B:B) | =MEDIAN(B:B) | =MODE.SNGL(B:B)
=STDEV.S(B2:B100) | =STDEV.P(B2:B100) | =CORREL(B2:B100,C2:C100)
=PERCENTILE.INC(B:B,0.9) | =QUARTILE.INC(B:B,3) | =FREQUENCY(B2:B100,E2:E6)

# --- DATES, FINANCE & DATABASE ---
=DATE(2026,10,22) | =YEAR(A2) | =MONTH(A2) | =DAY(A2) | =TODAY() | =NOW()
=DAYS(B2,A2) | =DATEDIF(A2,B2,"y") | =EDATE(A2,3) | =EOMONTH(A2,0)
=TIME(14,30,0) | =HOUR(A2) | =MINUTE(A2) | =SECOND(A2)
=WEEKDAY(A2,2) | =WEEKNUM(A2,2) | =ISOWEEKNUM(A2)
=NETWORKDAYS(A2,B2,$H$2:$H$10) | =NETWORKDAYS.INTL(A2,B2,7,$H$2:$H$10)
=WORKDAY(A2,10,$H$2:$H$10) | =WORKDAY.INTL(A2,10,7,$H$2:$H$10)
=PMT(6%/12,5*12,-50000) | =PV(6%/12,60,-1000) | =FV(6%/12,60,-1000) | =RATE(60,-1000,50000) | =NPER(6%/12,-1000,50000)
=NPV(10%,B2:B6)+B1 | =XNPV(10%,B2:B6,A2:A6) | =IRR(B1:B6) | =XIRR(B1:B6,A1:A6)
=DCOUNT(A1:D100,"Sales",F1:F2) | =DCOUNTA(A1:D100,"Name",F1:F2) | =DSUM(A1:D100,"Sales",F1:F2) | =DAVERAGE(A1:D100,"Sales",F1:F2) | =DGET(A1:D100,"Sales",F1:F2)`
      }
    ]
  },
  {
    id: '02',
    numLabel: 'Ch 02',
    seal: '鍵',
    shortTitle: 'All Shortcuts',
    fullTitle: '2. Essential Excel Keyboard Shortcuts (Complete Analyst Speed Guide)',
    tagline: 'Work 3x faster with navigation, formula locking, visible-cells-only, tables, pivots & instant charts',
    accent: '#4F775A',
    voiceSummary:
      'Keyboard speed separates pro analysts from slow mouse clickers. Jump edges with Control plus Arrow and select tables with Control Shift Arrow. Press Alt equals for instant AutoSum, F4 to lock dollar references, Control tilde to inspect all formulas at once, and Alt semicolon to copy only visible filtered rows. Turn raw data into an Excel Table with Control T, toggle filters with Control Shift L, and insert a chart instantly with Alt F1.',
    concepts: [
      {
        heading: '1. Lightning Navigation & Smart Selection',
        items: [
          '**Jump & Select Huge Columns:** `Ctrl + ↑/↓/←/→` jumps to the data edge; add **`Shift`** (`Ctrl + Shift + ↓`) to highlight the entire column down to the last non-blank row!',
          '**Sheet Extremes & Whole Row/Col:** `Ctrl + Home` (jump to `A1`), `Ctrl + End` (last used cell), **`Ctrl + Space`** (select whole column), **`Shift + Space`** (select whole row), `Ctrl + A` (select current table).',
          '**Pro Selection Trick (`Alt + ;` & `Ctrl + G`):** **`Alt + ;`** selects **ONLY visible cells** (stops you from accidentally copying hidden filtered rows!). Press `Ctrl + G` (`F5`) → *Special → Blanks* to select and fill all empty cells at once!'
        ]
      },
      {
        heading: '2. Formula Writing, Auditing & Instant Formatting',
        items: [
          '**Formula Superpowers:** **`F2`** edits the active cell; **`F4`** cycles `$A$1` reference lock (or repeats your last formatting action outside a formula!); **`Alt + =`** inserts instant `=SUM(...)`; **`Ctrl + ~`** toggles **Show All Formulas** across the sheet; **`Ctrl + [`** jumps straight to precedent cells!',
          '**Fill & Clean Fast:** **`Ctrl + D`** copies formula/value down; **`Ctrl + R`** copies right; **`Ctrl + E`** triggers **Flash Fill** (splits `"John Doe"` into `"John"` automatically after 1 example!); `Ctrl + \'` copies the exact formula from the cell above.',
          '**Instant Number & Date Formatting:** **`Ctrl + 1`** opens Format Cells; `Ctrl + Shift + 1` (Number `#,##0.00`); `Ctrl + Shift + 3` (`dd-mmm-yy`); `Ctrl + Shift + 4` (Currency); **`Ctrl + Shift + 5`** (`%`); **`Ctrl + ;`** stamps Today’s static date; `Alt + H + O + I` AutoFits column width!'
        ]
      },
      {
        heading: '3. Tables, Filters, PivotTables & Instant Charts',
        items: [
          '**Tables & Filters:** **`Ctrl + T`** converts raw data into a structured Excel Table (auto-expands formulas & charts!); **`Ctrl + Shift + L`** toggles AutoFilter arrows; **`Alt + ↓`** opens the filter menu by keyboard.',
          '**One-Key Charts & Pivots:** **`Alt + F1`** drops an instant embedded chart on the current sheet; **`F11`** creates a dedicated full-screen Chart Sheet; **`Alt + N + V`** opens Insert PivotTable; **`Alt + F5`** refreshes PivotTables/Power Query!',
          '**Workbook Control:** `Ctrl + PageUp` / `Ctrl + PageDown` switches sheet tabs fast; `Shift + F11` inserts a new worksheet; `Ctrl + F1` collapses/expands the ribbon.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Top 16 High-Speed Analyst Shortcuts (Windows · On Mac replace Ctrl with ⌘)',
      headers: ['Shortcut', 'Action', 'Shortcut (Cont.)', 'Action'],
      rows: [
        ['Ctrl + Shift + Arrow', 'Select to edge of data block', 'Alt + ;', 'Select visible filtered cells ONLY'],
        ['Ctrl + Space / Shift + Space', 'Select entire column / row', 'Ctrl + G (F5)', 'Go To Special (Blanks / Formulas)'],
        ['F2 / F4', 'Edit cell / Cycle $A$1 lock', 'Alt + =', 'Instant AutoSum (=SUM above/left)'],
        ['Ctrl + ~', 'Show / hide all formulas on sheet', 'Ctrl + E', 'Flash Fill smart pattern split'],
        ['Ctrl + D / Ctrl + R', 'Fill down / Fill right', 'Ctrl + ;', 'Insert static Today date'],
        ['Ctrl + 1', 'Open Format Cells dialog', 'Ctrl + Shift + 5 / 4', 'Format as % / Currency'],
        ['Ctrl + T', 'Create Excel Table', 'Ctrl + Shift + L', 'Toggle Filter arrows on/off'],
        ['Alt + F1 / F11', 'Instant Chart on sheet / new sheet', 'Alt + N + V / Alt + F5', 'Insert Pivot / Refresh Pivot']
      ]
    },
    labs: [
      {
        title: 'Analyst Workflow Combo — Clean, Table, Summarize & Chart Without Touching the Mouse',
        note: 'Practice these exact key sequences in order on any raw CSV/Excel sheet.',
        code: `# STEP 1 — Inspect & Select Data Fast
Ctrl + Home              # Jump to A1
Ctrl + G -> Special      # Jump to Blanks / Errors / Formulas
Ctrl + Shift + Arrow     # Highlight whole column or row cleanly
Ctrl + Shift + L         # Turn ON AutoFilter (Alt + Down opens filter menu)
Alt + ;                  # Select Visible Cells ONLY before copying filtered results!

# STEP 2 — Clean, Fill & Format
Alt + H + O + I          # AutoFit column widths cleanly
Ctrl + E                 # Flash Fill (e.g., extract domain/first name after 1 typed sample)
Ctrl + Shift + 1 / 4 / 5 # Apply Number (1), Currency (4), or Percent (5) format
Ctrl + 1                 # Open full Format Cells dialog

# STEP 3 — Formulas, Audit & Visualize
F2  ->  F4               # Edit formula and lock $A$1 cleanly
Alt + =                  # Insert AutoSum in 1 keypress
Ctrl + ~                 # Audit every formula across the sheet
Ctrl + T                 # Convert range into auto-expanding Excel Table
Alt + F1                 # Instant embedded chart on current sheet (or F11 for new sheet!)
Alt + N + V -> Alt + F5  # Insert PivotTable -> Refresh Pivot & Power Query connections`
      }
    ]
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
