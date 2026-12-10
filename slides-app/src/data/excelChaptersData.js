// Complete 12-Chapter Excel Mastery & Visual Charts Guide (Ch 01–12)
// Covers all 6 PDF Cheat-Sheet Pages + Interactive Washi Chart Slides for Every Excel Graph Type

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
    seal: '基',
    shortTitle: 'Formulas, Refs & Info',
    fullTitle: '1. Formula Foundations, Cell Locking (F4) & Info Checks',
    tagline: 'Relative vs absolute references ($A$1), info functions (CELL/TYPE/ISFORMULA) & locale commas',
    accent: '#355070',
    voiceSummary:
      'Every Excel formula begins with an equals sign. Pressing F4 cycles cell references through four modes: relative A1, locked row and column dollar-A dollar-1, locked column only dollar-A 1, and locked row only A dollar-1. When auditing unfamiliar sheets, CELL, TYPE, and ISFORMULA tell you what is inside a cell before you edit.',
    concepts: [
      {
        heading: 'Formula Basics & The F4 Reference Lock Rule',
        items: [
          '**Always Start with `=`:** Every calculation begins with `=` (e.g., `=SUM(A2:A20)`).',
          '**Relative (`A1`):** Moves both row and column when copied/dragged across cells.',
          '**Absolute (`$A$1`):** Locks **both** column and row—essential for tax rates, lookup tables & targets.',
          '**Mixed (`$A1` vs `A$1`):** `$A1` locks only column A while rows move; `A$1` locks only row 1 while columns move. **Press `F4` repeatedly** to cycle all 4!',
          '**Regional Locale Trap:** US/India Excel uses `,` (`=SUM(A1,A2)`); many European locales use `;` (`=SUM(A1;A2)`).'
        ]
      },
      {
        heading: 'Cell Auditing & Criteria Formatting Rules',
        items: [
          '**`CELL("address", A2)` & `TYPE(A2)`:** Inspect exact cell location/format info or numeric type code (`1`=number, `2`=text, `16`=error).',
          '**`ISFORMULA(A2)`:** Returns `TRUE` if `A2` holds a live formula vs a hardcoded value—crucial when auditing broken workbooks.',
          '**Joining Criteria & Operators:** Always quote text (`"East"`) and join comparison operators + cells with `&` (`">"&E2`).'
        ]
      }
    ],
    comparisonTable: {
      title: 'Cell Reference Modes (Press F4 to Cycle)',
      headers: ['Syntax', 'Name', 'Column Behavior', 'Row Behavior'],
      rows: [
        ['A1', 'Relative', 'Changes horizontally', 'Changes vertically'],
        ['$A$1', 'Absolute (Full Lock)', 'Locked to A', 'Locked to 1'],
        ['$A1', 'Mixed (Col Lock)', 'Locked to A', 'Changes vertically'],
        ['A$1', 'Mixed (Row Lock)', 'Changes horizontally', 'Locked to 1']
      ]
    },
    labs: [
      {
        title: 'Reference Locking ($A$1, $A1, A$1) & Cell Auditing Formulas',
        note: 'Copy formula examples directly into your formula bar (F4 toggles lock mode).',
        code: `# 1. Relative vs Absolute & Mixed Reference Patterns
=SUM(A2:A20)                  # Relative range sum
=B2 * $G$1                    # Multiply every row by locked GST tax rate in G1
=$B2 * C$1                    # Multiplication matrix: lock Col B and Row 1!

# 2. Auditing Unknown Workbooks (Information Functions)
=CELL("address", A2)          # Returns "$A$2"
=TYPE(A2)                     # Returns 1 (Number), 2 (Text), 4 (Bool), 16 (Error)
=ISFORMULA(A2)                # TRUE if cell contains formula, FALSE if hardcoded

# 3. Criteria & Wildcard Operators with Cell References
=COUNTIF(B:B, ">"&E2)         # Join comparison operator to cell E2 using &
=COUNTIF(A:A, "North*")       # * any characters | ? single char | ~* literal star`
      }
    ]
  },
  {
    id: '02',
    numLabel: 'Ch 02',
    seal: '文',
    shortTitle: 'Text Functions',
    fullTitle: '2. All Excel Text Cleaning, Parsing & Splitting Functions',
    tagline: 'From TRIM/CLEAN & FIND vs SEARCH to modern TEXTBEFORE, TEXTAFTER & TEXTSPLIT (PDF Page 1)',
    accent: '#4F775A',
    voiceSummary:
      'Messy imported CSVs are full of extra spaces, wrong capitalization, and numbers stored as text. Use TRIM and CLEAN first to remove extra spaces and hidden characters. Remember FIND is case-sensitive while SEARCH ignores case. Combine names cleanly with TEXTJOIN, flip numeric text back into real math numbers with VALUE, and use modern TEXTBEFORE, TEXTAFTER, and TEXTSPLIT to break emails or CSV tags apart cleanly.',
    concepts: [
      {
        heading: 'Extracting, Locating & Cleaning Text',
        items: [
          '**`LEFT` / `RIGHT` / `MID`:** Extract slices from start (`=LEFT(A2,3)`), end (`=RIGHT(A2,4)`), or middle (`=MID(A2,2,5)`).',
          '**`LEN` / `FIND` vs `SEARCH`:** `LEN(A2)` counts characters. **`FIND` is case-sensitive** (`"A"` ≠ `"a"`); **`SEARCH` is case-insensitive** and supports wildcards.',
          '**`TRIM` / `CLEAN`:** `TRIM` removes extra leading/trailing/middle spaces; `CLEAN` strips non-printing control characters from web/ERP exports.',
          '**`UPPER` / `LOWER` / `PROPER` & `EXACT`:** Change case (`PROPER` = Title Case); `EXACT(A2,B2)` checks equality **with** case sensitivity.'
        ]
      },
      {
        heading: 'Joining, Replacing, Converting & Modern Splitting',
        items: [
          '**Joining Text:** `&` (`=A2&" "&B2`), `CONCAT(A2," ",B2)`, `CONCATENATE`, and **`TEXTJOIN(", ", TRUE, A2:A10)`** (best—lets you set a delimiter and skip blanks with `TRUE`!).',
          '**`SUBSTITUTE` vs `REPLACE`:** `SUBSTITUTE(A2,"-","/")` swaps matching text; `REPLACE(A2,1,3,"ID")` swaps by numeric character position.',
          '**`TEXT` vs `VALUE`:** `TEXT(B2,"dd-mmm-yyyy")` turns values into **formatted text labels**; `VALUE(A2)` turns numeric text (`"100"`) back into math numbers.',
          '**`CHAR`/`UNICHAR`/`REPT` & Modern Splitters:** `CHAR(10)` adds a line break, `UNICHAR(9733)` inserts ★, `REPT("*",5)` repeats stars; **`TEXTBEFORE`**, **`TEXTAFTER`**, and **`TEXTSPLIT`** split strings effortlessly in Excel 365.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Key Text Pairs Often Tested in Excel Interviews',
      headers: ['Pair', 'Left Function', 'Right Function', 'Rule of Thumb'],
      rows: [
        ['FIND vs SEARCH', 'Case-sensitive, no wildcards', 'Case-insensitive, supports * ?', 'Use SEARCH unless case matters'],
        ['SUBSTITUTE vs REPLACE', 'Replaces matching text ("-"→"/")', 'Replaces by position (1 to 3)', 'Use SUBSTITUTE for cleaning; REPLACE for fixed codes'],
        ['TEXT vs VALUE', 'Turns number/date → Text label', 'Turns numeric Text → Number', 'Never SUM outputs of TEXT()!'],
        ['TRIM vs CLEAN', 'Removes extra ASCII spaces', 'Removes hidden ASCII 0–31 codes', 'Wrap =TRIM(CLEAN(A2)) on dirty exports']
      ]
    },
    labs: [
      {
        title: 'Complete Text Cleaning, Extraction & Modern Split Patterns',
        note: 'Includes all 23 text functions indexed on Page 1 of your Excel Cheat Sheet.',
        code: `# 1. Extract & Measure Text
=LEFT(A2, 3)                  # First 3 chars
=RIGHT(A2, 4)                 # Last 4 chars
=MID(A2, 2, 5)                # 5 chars starting at position 2
=LEN(A2)                      # Character length

# 2. Clean Dirty Exports & Standardize Case
=TRIM(CLEAN(A2))              # Strip extra spaces + hidden nonprinting chars
=UPPER(A2)  |  =LOWER(A2)  |  =PROPER(A2)
=EXACT(A2, B2)                # Case-sensitive match test

# 3. Locate & Replace (FIND = case-sensitive, SEARCH = case-insensitive)
=FIND("-", A2)                # Exact case position of "-"
=SEARCH("abc", A2)            # Any-case position of "abc"
=SUBSTITUTE(A2, "-", "/")     # Swap matching characters
=REPLACE(A2, 1, 3, "ID")      # Swap positions 1..3 with "ID"

# 4. Join, Format, Convert & Special Chars
=A2 & " " & B2                # Compact join
=CONCAT(A2, " ", B2)          # Modern range/cell join
=TEXTJOIN(", ", TRUE, A2:A10) # Delimiter join; TRUE skips blanks!
=TEXT(B2, "dd-mmm-yyyy")      # Format number/date as display text
=VALUE(A2)                    # Convert numeric text "450" -> 450
=CHAR(10)                     # Line break | =UNICHAR(9733) -> ★ | =REPT("*", 5)

# 5. Modern Excel 365 Splitters
=TEXTBEFORE(A2, "@")          # Email username before "@"
=TEXTAFTER(A2, "-")           # Everything after first "-"
=TEXTSPLIT(A2, ",")           # Spill comma-separated items across cells`
      }
    ]
  },
  {
    id: '03',
    numLabel: 'Ch 03',
    seal: '論',
    shortTitle: 'Logic & Errors',
    fullTitle: '3. Logical Branching, Type Checks & All 6 Error Fixes',
    tagline: 'IF, IFS, SWITCH, AND/OR/NOT/XOR, IFERROR/IFNA, IS* checks & decoding #N/A to #SPILL!',
    accent: '#C84B31',
    voiceSummary:
      'Clean spreadsheets never show ugly errors like hash-N-A or hash-DIV-zero. Use IF for single checks, IFS for ordered thresholds with a TRUE fallback at the end, and SWITCH for exact code mapping. Remember IFERROR catches every error including typos, whereas IFNA catches only missing lookups so bugs do not hide silently. Always verify inputs using ISBLANK, ISNUMBER, and ISTEXT.',
    concepts: [
      {
        heading: 'Conditionals & Boolean Gates',
        items: [
          '**`IF` & `IFS`:** `=IF(B2>=70,"Pass","Fail")` handles 2 outcomes; `=IFS(B2>=90,"A", B2>=75,"B", TRUE,"Other")` avoids nested IF spaghetti—always put `TRUE` last as fallback!',
          '**`SWITCH`:** `=SWITCH(A2,"N","North","S","South","Other")` evaluates `A2` once and maps exact codes cleanly.',
          '**`AND` / `OR` / `NOT` / `XOR`:** Combine rules (`AND` = all true; `OR` = any true; `NOT` = flips boolean; `XOR` = true when an **odd number** of inputs are true).'
        ]
      },
      {
        heading: 'Error Guards, `IS*` Tests & The 6 Excel Error Codes',
        items: [
          '**`IFERROR` vs `IFNA`:** `IFERROR(A2/B2, 0)` catches **every** error (use carefully so `#NAME?` typos aren’t hidden!); `IFNA(XLOOKUP(...), "Missing")` catches **only `#N/A`**.',
          '**Type & Error Testers:** `ISBLANK`, `ISNUMBER`, `ISTEXT`, `ISERROR` (any error), `ISERR` (**excludes `#N/A`**!), `NA()` (inserts `#N/A` intentionally for charts), and `ERROR.TYPE(A2)`.',
          '**6 Errors to Know Cold:** **`#N/A`** (lookup missing), **`#VALUE!`** (wrong data type e.g. math on text), **`#REF!`** (deleted cell reference), **`#DIV/0!`** (zero/blank denominator), **`#NAME?`** (typo/old Excel version), **`#SPILL!`** (non-empty cell blocking dynamic array).'
        ]
      }
    ],
    comparisonTable: {
      title: 'Excel Error Codes Cheat Sheet (PDF Page 5)',
      headers: ['Error', 'Root Cause', 'How to Fix It'],
      rows: [
        ['#N/A', 'Lookup key not found or mismatch', 'Check spaces/types or wrap in IFNA(..., "Missing")'],
        ['#VALUE!', 'Wrong argument type (e.g. text in math)', 'Clean text with VALUE()/TRIM() or fix argument order'],
        ['#REF!', 'Row/col referenced by formula was deleted', 'Undo deletion or rebuild cell range cleanly'],
        ['#DIV/0!', 'Dividing by 0 or an empty cell', 'Guard with IF(B2=0, 0, A2/B2) or IFERROR'],
        ['#NAME?', 'Misspelled function or missing quotes', 'Fix spelling (e.g. XLOOKUP on older Excel causes #NAME?)'],
        ['#SPILL!', 'Dynamic array output blocked by data', 'Clear cells below/right of the formula cell']
      ]
    },
    labs: [
      {
        title: 'IFS, SWITCH, Boolean Gates, IFNA/IFERROR & IS* Type Checks',
        note: 'Covers all 16 Logical & Error Handling functions from PDF Pages 1 & 5.',
        code: `# 1. Conditional Branching & Multi-Mapping
=IF(B2 >= 70, "Pass", "Fail")
=IFS(B2 >= 90, "A", B2 >= 80, "B", TRUE, "Other")
=SWITCH(A2, "N", "North", "S", "South", "Other")

# 2. Boolean Combinators
=AND(A2 > 0, B2 = "Yes")
=OR(A2 = "N", A2 = "S")
=NOT(A2 = "Cancelled")
=XOR(A2 > 10, B2 > 10)        # TRUE only when an ODD count of checks are TRUE

# 3. Safe Error Traps & Explicit #N/A
=IFERROR(A2 / B2, 0)          # Catches all errors (use meaningful fallback!)
=IFNA(XLOOKUP(E2, A:A, C:C), "Missing")  # Safe: catches ONLY #N/A!
=NA()                         # Marks unavailable chart point as #N/A
=ERROR.TYPE(A2)               # Returns numeric error code (1=#NULL!, 2=#DIV/0!, 7=#N/A)

# 4. Data Validation Type Checks
=ISBLANK(A2)  |  =ISNUMBER(A2)  |  =ISTEXT(A2)
=ISERROR(A2)  |  =ISERR(A2)   # ISERR is TRUE for all errors EXCEPT #N/A`
      }
    ]
  },
  {
    id: '04',
    numLabel: 'Ch 04',
    seal: '探',
    shortTitle: 'Lookups & Index',
    fullTitle: '4. XLOOKUP, VLOOKUP, 2-Way INDEX/MATCH & Reference Helpers',
    tagline: 'Connecting tables cleanly—exact vs approximate matches, left lookups & GETPIVOTDATA (PDF Page 2)',
    accent: '#2B5B84',
    voiceSummary:
      'Lookups are how analysts join tables inside Excel. Always prefer XLOOKUP because it defaults to exact match, handles missing values natively without IFNA, and returns columns from either left or right. On older Excel, use INDEX combined with MATCH zero for left lookups and two-way row-plus-column grid lookups. Only use VLOOKUP with TRUE when looking up sorted ascending slab thresholds like tax brackets.',
    concepts: [
      {
        heading: 'Modern XLOOKUP vs Legacy VLOOKUP / HLOOKUP & INDEX/MATCH',
        items: [
          '**`XLOOKUP` (Modern Default):** `=XLOOKUP(E2, A2:A100, C2:C100, "Not found")` uses **exact match by default**, returns values from **left OR right**, and has built-in fallback text.',
          '**`VLOOKUP` Exact vs Approx:** `=VLOOKUP(E2, A2:D100, 3, FALSE)` (or `0`) searches Col 1 only. Use `TRUE` **strictly on ascending sorted threshold tiers** (never for IDs!). `HLOOKUP` searches across row 1.',
          '**`INDEX` / `MATCH` & 2-Way Grid:** `=INDEX(C:C, MATCH(E2, A:A, 0))` looks **left** cleanly. Two-way grid: pass row `MATCH` AND column `MATCH` inside `INDEX(body, r, c)`.',
          '**`XMATCH` & Legacy `LOOKUP`:** `XMATCH` adds reverse/wildcard match modes; legacy `LOOKUP` assumes ascending sorted vectors.'
        ]
      },
      {
        heading: 'Dynamic Position & Reference Helpers',
        items: [
          '**`CHOOSE(2,"Low","Medium","High")`:** Returns `"Medium"` by 1-based position.',
          '**`ROW` / `COLUMN` / `ROWS` / `COLUMNS` & `ADDRESS(3,2)`:** Return index numbers, dimensions, or cell text `"$B$3"`.',
          '**`INDIRECT` & `OFFSET`:** Turn strings into live refs (`INDIRECT("B"&E2)`) or shift anchors (`OFFSET(A1,1,2)`). **Caution:** Both are volatile (recalculate on every sheet change!).',
          '**`GETPIVOTDATA("Sales", $A$3)`:** Safely pulls an exact summary figure out of a PivotTable by field/item name even when layout shifts.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Which Lookup Function Should You Pick?',
      headers: ['Function', 'Searches Left?', 'Default Match', 'Best Use Case'],
      rows: [
        ['XLOOKUP', 'Yes (Any side)', 'Exact (0)', 'Default choice for all modern Excel lookups + fallback'],
        ['VLOOKUP(..., FALSE)', 'No (Col 1 only)', 'Approx (Must set FALSE!)', 'Quick table lookups in older Excel files'],
        ['VLOOKUP(..., TRUE)', 'No (Sorted Col 1)', 'Approximate tier', 'Commission / tax brackets sorted ascending'],
        ['INDEX / MATCH', 'Yes (Any side)', 'None (Pass 0)', 'Legacy left lookups + dynamic 2-way row×col matrices']
      ]
    },
    labs: [
      {
        title: 'All 13 Lookup & Reference Patterns (PDF Pages 2 & 5)',
        note: 'For IDs, names, and SKUs, always force Exact Match (FALSE or 0 in legacy lookups).',
        code: `# 1. Modern XLOOKUP & XMATCH
=XLOOKUP(E2, A2:A100, C2:C100, "Not found")  # Exact match + left/right + fallback
=XMATCH(E2, A2:A100, 0)                      # Modern position finder

# 2. VLOOKUP Exact vs Sorted Tier Approx + HLOOKUP + Legacy LOOKUP
=VLOOKUP(E2, A2:D100, 3, FALSE)              # Exact match on ID/Name (Col 1)
=VLOOKUP(E2, $A$2:$B$10, 2, TRUE)            # Sorted ascending threshold lookup!
=HLOOKUP("Q2", A1:M5, 2, FALSE)              # Horizontal top-row lookup
=LOOKUP(E2, A2:A10, B2:B10)                  # Legacy sorted-vector lookup

# 3. INDEX / MATCH (Left Lookup & Two-Way Row x Column Lookup)
=INDEX(A:A, MATCH(E2, B:B, 0))               # Returns Col A left of lookup Col B
=INDEX(B2:F10, MATCH(H2, A2:A10, 0), MATCH(H3, B1:F1, 0))  # 2D Grid Intersection

# 4. Reference & Pivot Helpers
=CHOOSE(2, "Low", "Medium", "High")          # Returns "Medium"
=ADDRESS(3, 2)  |  =ROW(A5)  |  =COLUMN(C1)  |  =ROWS(A2:C10)  |  =COLUMNS(A2:C10)
=INDIRECT("B" & E2)  |  =OFFSET(A1, 1, 2)    # Dynamic refs (volatile; use sparingly)
=GETPIVOTDATA("Sales", $A$3)                 # Pull live figure from PivotTable`
      }
    ]
  },
  {
    id: '05',
    numLabel: 'Ch 05',
    seal: '配',
    shortTitle: 'Dynamic Arrays & LAMBDA',
    fullTitle: '5. Dynamic Arrays, Shaping & Functional Excel (LET / LAMBDA)',
    tagline: 'Spill reports with FILTER, SORT, UNIQUE, VSTACK, TOCOL, TAKE & custom LAMBDA helpers (PDF Page 2)',
    accent: '#4F775A',
    voiceSummary:
      'Modern Excel lets a single formula spill dynamic tables automatically without VBA or Pivot refreshes. Combine SORT around FILTER to return matching rows sorted highest-first, use UNIQUE for clean dropdown lists, stack multiple sheets vertically with VSTACK, reshape vectors using TOCOL or WRAPROWS, and define readable intermediate variables with LET and reusable custom functions via LAMBDA, MAP, and BYROW.',
    concepts: [
      {
        heading: 'Live Reporting Arrays & Reshaping Tools',
        items: [
          '**`FILTER` / `SORT` / `SORTBY` / `UNIQUE`:** `=SORT(FILTER(A2:D100, D2:D100="East", "No rows"), 4, -1)` filters rows and sorts descending automatically!',
          '**Generating & Slicing:** `SEQUENCE(12,1,1,1)` makes 1..12; `RANDARRAY(5,2,1,100,TRUE)` fills random integers; **`TAKE(A2:D100, 10)`** keeps first 10 rows; **`DROP(..., 1)`** skips header row.',
          '**Selecting & Combining:** `CHOOSECOLS(A2:F20,1,3)` / `CHOOSEROWS`; **`VSTACK`** appends tables vertically; **`HSTACK`** glues columns side-by-side.',
          '**Flattening & Wrapping:** `TOCOL` / `TOROW` collapse grids into 1 line; `WRAPROWS` / `WRAPCOLS` fold lists into tables; `EXPAND` pads to target size.'
        ]
      },
      {
        heading: '`LET` Variables & `LAMBDA` Functional Programming',
        items: [
          '**`LET(x, A2*B2, x + 10)`:** Names intermediate calculations inside one formula—faster speed and zero repeated logic.',
          '**`LAMBDA(x, x*2)(5)`:** Write your own custom reusable Excel functions with zero VBA.',
          '**`MAP` / `BYROW` / `BYCOL`:** Apply any `LAMBDA` cleanly across every cell, row (`BYROW(A2:C10, LAMBDA(r, SUM(r)))`), or column.',
          '**`REDUCE` vs `SCAN`:** `REDUCE(0, A2:A10, LAMBDA(a,v,a+v))` returns the single grand total; `SCAN` returns **running totals step-by-step**!'
        ]
      }
    ],
    comparisonTable: {
      title: 'Modern Array Reshaping & Functional Helpers',
      headers: ['Function Family', 'Purpose', 'Quick Syntax'],
      rows: [
        ['FILTER + SORT + UNIQUE', 'Dynamic live reports & clean lists', '=SORT(UNIQUE(FILTER(A2:A100, B2:B100="East")))'],
        ['TAKE / DROP / CHOOSECOLS', 'Top-N slice & pick specific columns', '=TAKE(CHOOSECOLS(A2:F20,1,3), 10)'],
        ['VSTACK / HSTACK / TOCOL', 'Combine tables or flatten matrices', '=VSTACK(Sheet1!A2:C10, Sheet2!A2:C10)'],
        ['WRAPROWS / EXPAND / SEQUENCE', 'Build calendars, grids & padded arrays', '=WRAPROWS(SEQUENCE(12,1,1,1), 4)'],
        ['LET / LAMBDA / BYROW / SCAN', 'Readable variables & running totals', '=SCAN(0, A2:A10, LAMBDA(a,v, a+v))']
      ]
    },
    labs: [
      {
        title: 'All 24 Dynamic Array, Reshaping & Functional LAMBDA Formulas (PDF Page 2)',
        note: 'Remember: Keep spill cells empty below/right of dynamic formulas to avoid #SPILL!.',
        code: `# 1. Filter, Sort & Deduplicate Dynamically
=FILTER(A2:D100, D2:D100="East", "No rows")
=SORT(FILTER(A2:D100, D2:D100="East"), 4, -1)  # Filter first, sort col 4 desc
=SORTBY(A2:C100, C2:C100, -1)
=UNIQUE(A2:A100)

# 2. Sequence, Slice, Pick & Stack
=SEQUENCE(12, 1, 1, 1)        |  =RANDARRAY(5, 2, 1, 100, TRUE)
=TAKE(A2:D100, 10)            |  =DROP(A2:D100, 1)
=CHOOSECOLS(A2:F20, 1, 3)     |  =CHOOSEROWS(A2:F20, 1, 3)
=VSTACK(A2:C10, E2:G10)       |  =HSTACK(A2:A10, D2:D10)

# 3. Reshape, Flatten & Expand
=TOCOL(A2:C10)                |  =TOROW(A2:C10)
=WRAPROWS(A2:A12, 4)          |  =WRAPCOLS(A2:A12, 4)
=EXPAND(A2:B5, 6, 4, "")

# 4. LET & LAMBDA Functional Helpers
=LET(x, A2 * B2, x + 10)
=LAMBDA(x, x * 2)(5)
=BYROW(A2:C10, LAMBDA(r, SUM(r)))             # Row-by-row totals (or BYCOL / MAP)
=REDUCE(0, A2:A10, LAMBDA(a, v, a + v))       # Single accumulated sum (SCAN = running)`
      }
    ]
  },
  {
    id: '06',
    numLabel: 'Ch 06',
    seal: '算',
    shortTitle: 'Math & SUBTOTAL',
    fullTitle: '6. Math, Rounding Rules, SUMPRODUCT, AGGREGATE & SUBTOTAL',
    tagline: 'INT(-2.3) vs TRUNC(-2.3), rounding to multiples, and visible-rows SUBTOTAL 9 vs 109 (PDF Page 3)',
    accent: '#B45309',
    voiceSummary:
      'Excel has subtle rounding traps interviewers love asking about. On negative numbers like minus 2.3, INT rounds downward to minus 3 while TRUNC chops the decimal toward zero giving minus 2. Use SUMPRODUCT to multiply prices by quantities and add them in one cell with zero helper columns. And when summing a filtered report, always use SUBTOTAL 9 or 109 instead of plain SUM, because plain SUM accidentally adds hidden filtered rows.',
    concepts: [
      {
        heading: 'Core Math, SUMPRODUCT & Rounding Subtlety',
        items: [
          '**`SUM` / `PRODUCT` & `SUMPRODUCT`:** `=SUMPRODUCT(B2:B10, C2:C10)` multiplies Qty × Price across rows and sums them—no helper column needed!',
          '**`INT(-2.3)` vs `TRUNC(-2.3)` (Classic Trap!):** `INT` rounds **down** toward negative infinity (`-3`); `TRUNC` slices decimals toward zero (`-2`).',
          '**`ROUND` / `ROUNDUP` / `ROUNDDOWN` & Multiples:** Control exact decimals, or snap to multiples via `MROUND(47,5)` (`45`), `CEILING.MATH(47,10)` (`50`), and `FLOOR.MATH(47,10)` (`40`).',
          '**Arithmetic & Random:** `ABS`, `SIGN`, `MOD(17,5)` (remainder `2`), `QUOTIENT(17,5)` (integer `3`), `POWER`, `SQRT`, `PI()`, plus volatile `RAND()` / `RANDBETWEEN(1,6)`.'
        ]
      },
      {
        heading: 'Filtered Sums: `SUBTOTAL` (9 vs 109) & `AGGREGATE`',
        items: [
          '**Why Plain `SUM` Fails on Filtered Tables:** `SUM` adds hidden rows too! Always use **`SUBTOTAL`** on filtered tables.',
          '**`SUBTOTAL(9, D2:D100)` vs `SUBTOTAL(109, ...)`:** Function `9` excludes **filter-hidden** rows (and nested subtotals); `109` **also excludes manually hidden rows**!',
          '**`AGGREGATE(9, 6, D2:D100)`:** Super-SUBTOTAL—option `6` lets you sum visible rows **while ignoring `#N/A` / `#DIV/0!` errors** automatically!'
        ]
      }
    ],
    comparisonTable: {
      title: 'Rounding & Visible-Row Summary Rules',
      headers: ['Formula', 'Input = -2.3 or 47', 'Output', 'Key Difference'],
      rows: [
        ['=INT(-2.3) vs =TRUNC(-2.3)', '-2.3', '-3 vs -2', 'INT goes down (-∞); TRUNC drops decimals toward 0'],
        ['=MROUND / CEILING / FLOOR', '47 (to 5 or 10)', '45 / 50 / 40', 'MROUND nearest multiple; CEILING up; FLOOR down'],
        ['=SUBTOTAL(9, D2:D100)', 'Filtered table', 'Visible rows only', 'Ignores filtered-out rows'],
        ['=SUBTOTAL(109, D2:D100)', 'Manually hidden rows', 'Visible rows only', 'Ignores BOTH filtered AND manual hidden rows']
      ]
    },
    labs: [
      {
        title: 'All 22 Math, Rounding, Weighted Sum & Filtered Total Formulas (PDF Page 3)',
        note: 'Replace plain SUM with SUBTOTAL(109,...) or AGGREGATE(9,6,...) inside dashboards.',
        code: `# 1. Weighted Math & Signs
=SUM(B2:B100)                 |  =PRODUCT(B2:B5)
=SUMPRODUCT(B2:B10, C2:C10)   # Qty * Price summed directly (zero helper column)
=ABS(-15)  |  =SIGN(A2)       |  =POWER(3, 2)  |  =SQRT(81)  |  =PI()
=MOD(17, 5)                   # Remainder = 2 | =QUOTIENT(17, 5) -> Integer = 3

# 2. Rounding Rules (Watch Negative Numbers!)
=INT(-2.3)                    # -3 (rounds down)  vs  =TRUNC(-2.3) -> -2 (cuts decimal)
=ROUND(B2, 2)                 |  =ROUNDUP(B2, 0)  |  =ROUNDDOWN(B2, 0)
=MROUND(47, 5)                # Nearest multiple of 5 -> 45
=CEILING.MATH(47, 10)         # Next 10 up -> 50  |  =FLOOR.MATH(47, 10) -> 40
=RAND()                       |  =RANDBETWEEN(1, 6)

# 3. Filtered Lists & Error-Safe Aggregation
=SUBTOTAL(9, D2:D100)         # Excludes filtered-out rows
=SUBTOTAL(109, D2:D100)       # Excludes filtered AND manually hidden rows
=AGGREGATE(9, 6, D2:D100)     # 9=SUM, 6=Ignore errors cleanly!`
      }
    ]
  },
  {
    id: '07',
    numLabel: 'Ch 07',
    seal: '統',
    shortTitle: 'Count & Stats',
    fullTitle: '7. Conditional Aggregation & Statistics Functions',
    tagline: 'COUNT vs COUNTA vs COUNTBLANK, SUMIFS order, RANK, CORREL, QUARTILE & FREQUENCY (PDF Page 3)',
    accent: '#355070',
    voiceSummary:
      'Counting and conditional sums are the backbone of KPI reporting. Remember COUNT counts only numbers, COUNTA counts all non-empty cells including text, and COUNTBLANK counts empty cells. In SUMIF, the sum range goes at the end, whereas in SUMIFS, the sum range moves to the very first argument, and every criteria range must have identical row counts. Use MEDIAN, STDEV, CORREL, QUARTILE, and FREQUENCY for statistical distribution prep.',
    concepts: [
      {
        heading: 'Counting & Conditional KPI Aggregations (`*IF` / `*IFS`)',
        items: [
          '**`COUNT` / `COUNTA` / `COUNTBLANK`:** `COUNT` = numbers only; `COUNTA` = any non-empty cell; `COUNTBLANK` = empty cells (missing data audit!).',
          '**`COUNTIF` / `COUNTIFS` & Flag Duplicates:** `=COUNTIF(A:A, A2)>1` returns `TRUE` on duplicate IDs! Supports wildcards `*`, `?`, `~` and `">"&E2`.',
          '**`SUMIF` vs `SUMIFS` (Argument Order Trap!):** **`SUMIFS` puts `sum_range` FIRST** (`=SUMIFS(D:D, A:A, "East", B:B, ">0")`). All criteria ranges must align in size!',
          '**`AVERAGE*` & `MAXIFS` / `MINIFS`:** Conditional averages, maximums & minimums without creating helper columns.'
        ]
      },
      {
        heading: 'Ranking, Spread, Correlation & Histogram Bins',
        items: [
          '**`LARGE` / `SMALL` / `RANK.EQ`:** `LARGE(B:B, 2)` gets the **2nd highest** salary; `RANK.EQ(B2, B:B)` assigns ties the same rank cleanly.',
          '**`MEDIAN` / `MODE.SNGL` / `STDEV.S` vs `STDEV.P`:** Median resists extreme outliers; use `STDEV.S` for samples and `STDEV.P` for whole populations.',
          '**`CORREL(B2:B100, C2:C100)`:** Measures linear relationship (`-1` to `+1`) between two numeric columns.',
          '**`PERCENTILE.INC` / `QUARTILE.INC` & `FREQUENCY`:** `QUARTILE.INC(B:B, 3)` finds Q3 (75th %); `FREQUENCY(data, bins)` counts how many numbers fall into each histogram bucket!'
        ]
      }
    ],
    comparisonTable: {
      title: 'COUNT* & Conditional Argument Order Reference',
      headers: ['Function', 'What It Counts / Does', 'Common Pitfall to Avoid'],
      rows: [
        ['COUNT vs COUNTA', 'Numbers only vs All non-empty cells', 'COUNT ignores text IDs like "E101"!'],
        ['SUMIFS(sum, r1, c1, ...)', 'Multi-condition sum', 'sum_range goes FIRST (opposite of SUMIF) + match range sizes'],
        ['COUNTIF(A:A, A2) > 1', 'Flags duplicate values', 'Locks range sizes properly if using fixed rows ($A$2:$A$100)'],
        ['FREQUENCY(data, bins)', 'Counts per numeric bin', 'Creates dynamic spill array in modern Excel (prepares Histograms!)']
      ]
    },
    labs: [
      {
        title: 'All 25 Counting, KPI Criteria & Statistical Formulas (PDF Pages 3 & 5)',
        note: 'Notice SUMIFS starts with sum_range, while SUMIF puts sum_range at the end.',
        code: `# 1. Basic & Conditional Counting (Numbers vs Text vs Blanks)
=COUNT(A:A)  |  =COUNTA(A:A)  |  =COUNTBLANK(A:A)
=COUNTIF(A:A, "East")
=COUNTIFS(A:A, "East", B:B, ">=100")
=COUNTIF(A:A, A2) > 1         # Duplicate row flagger (TRUE = appears >1 time)

# 2. Conditional Sums, Averages & Extremes (Criteria Ranges Must Align!)
=SUMIF(A:A, "East", D:D)      # Single condition: sum_range LAST
=SUMIFS(D:D, A:A, "East", B:B, ">0")  # Multi-condition: sum_range FIRST!
=AVERAGE(B:B)  |  =AVERAGEIF(A:A, "East", D:D)  |  =AVERAGEIFS(D:D, A:A, "East", B:B, ">0")
=MAX(B:B)      |  =MIN(B:B)  |  =MAXIFS(D:D, A:A, "East")  |  =MINIFS(D:D, A:A, "East")

# 3. Ranking, Spread, Correlation & Bins
=LARGE(B:B, 2)                # 2nd largest value | =SMALL(B:B, 2) -> 2nd smallest
=RANK.EQ(B2, B:B)             # Rank position in column B
=MEDIAN(B:B)                  |  =MODE.SNGL(B:B)
=STDEV.S(B2:B100)             |  =STDEV.P(B2:B100)
=CORREL(B2:B100, C2:C100)     # Correlation (-1 to +1)
=PERCENTILE.INC(B:B, 0.9)     |  =QUARTILE.INC(B:B, 3)
=FREQUENCY(B2:B100, E2:E6)    # Bin frequency counts for Histograms`
      }
    ]
  },
  {
    id: '08',
    numLabel: 'Ch 08',
    seal: '暦',
    shortTitle: 'Dates, Finance & DB',
    fullTitle: '8. Date/Time Calculations, Financial Models & Database Functions',
    tagline: 'NETWORKDAYS, EOMONTH, DATEDIF, PMT/NPV/XNPV/XIRR & classic DSUM/DGET (PDF Page 4)',
    accent: '#2D6A4F',
    voiceSummary:
      'Business modeling runs on accurate dates and cash flows. Use EOMONTH zero to snap to month-end, DAYS or DATEDIF for durations, WEEKDAY with type 2 so Monday equals 1, and NETWORKDAYS to count business working days excluding holidays. In finance, always match rate and periods to the same time unit like dividing annual rate by 12 for monthly payments, and add initial time-zero cash flow separately outside standard NPV.',
    concepts: [
      {
        heading: 'Date, Time & Working-Day Functions (19 Functions)',
        items: [
          '**Build & Extract:** `DATE(2026,10,22)`, `YEAR`, `MONTH`, `DAY`, `TIME(14,30,0)`, `HOUR`, `MINUTE`, `SECOND`, plus volatile `TODAY()` and `NOW()`.',
          '**Date Shifts & Durations:** `DAYS(end, start)` counts days; `DATEDIF(start, end, "y")` counts full years; **`EDATE(A2, 3)`** shifts 3 months; **`EOMONTH(A2, 0)`** returns month-end date.',
          '**Weekdays & Workdays:** `WEEKDAY(A2, 2)` makes Mon=1..Sun=7; `WEEKNUM` / `ISOWEEKNUM`; **`NETWORKDAYS(A2,B2,$H$2:$H$10)`** & `WORKDAY` skip weekends & holidays (`.INTL` customizes weekend days like Fri–Sat!).'
        ]
      },
      {
        heading: 'Financial Cash Flows (9) & Database Functions (5)',
        items: [
          '**Loan & Time-Value (`PMT`, `PV`, `FV`, `RATE`, `NPER`):** Keep rate & periods on the **exact same clock** (`6%/12` monthly rate with `5*12` = `60` months!).',
          '**`NPV` vs `XNPV` & `IRR` vs `XIRR`:** `NPV` assumes regular equal periods and **starts at t=1** (add initial `t=0` investment `+B1` outside!). **`XNPV` & `XIRR`** use exact real calendar dates.',
          '**Classic Database Functions (`DCOUNT`, `DCOUNTA`, `DSUM`, `DAVERAGE`, `DGET`):** Use a 2-row header+criteria block (`F1:F2`)—`DGET` extracts a single matching record cleanly.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Date, Financial & Database Highlights',
      headers: ['Function', 'Typical Formula', 'Important Gotcha'],
      rows: [
        ['NETWORKDAYS / WORKDAY', '=NETWORKDAYS(A2,B2,$H$2:$H$10)', 'Use .INTL version when Sat/Sun are NOT the weekend'],
        ['EOMONTH(A2, 0)', 'Returns last day of A2’s month', 'Use 0 for current month end, -1 for previous month end'],
        ['NPV vs XNPV', '=NPV(10%,B2:B6) + B1', 'NPV assumes equal gaps & starts at period 1 (add t=0 separately)'],
        ['DSUM / DGET', '=DSUM(A1:D100,"Sales",F1:F2)', 'DGET throws #NUM! if 2+ records match criteria!']
      ]
    },
    labs: [
      {
        title: 'All Date, Time, Financial & Classic Database Functions (PDF Page 4)',
        note: 'All 19 Date/Time, 9 Financial & 5 Database functions from PDF Page 4.',
        code: `# 1. Date & Time Building, Shifting & Working Days
=DATE(2026, 10, 22)  |  =YEAR(A2)  |  =MONTH(A2)  |  =DAY(A2)
=TODAY()             |  =NOW()
=DAYS(B2, A2)        |  =DATEDIF(A2, B2, "y")
=EDATE(A2, 3)        |  =EOMONTH(A2, 0)
=TIME(14, 30, 0)     |  =HOUR(A2)  |  =MINUTE(A2)  |  =SECOND(A2)
=WEEKDAY(A2, 2)      |  =WEEKNUM(A2, 2)  |  =ISOWEEKNUM(A2)
=NETWORKDAYS(A2, B2, $H$2:$H$10)      # Or NETWORKDAYS.INTL for custom weekends
=WORKDAY(A2, 10, $H$2:$H$10)          # Or WORKDAY.INTL

# 2. Financial Modeling (Match Rate & Period Units!)
=PMT(6%/12, 5*12, -50000)             # Monthly payment on 5-yr 6% loan
=PV(6%/12, 60, -1000)  |  =FV(6%/12, 60, -1000)
=RATE(60, -1000, 50000) | =NPER(6%/12, -1000, 50000)
=NPV(10%, B2:B6) + B1                 # Add initial t=0 cash flow outside NPV!
=XNPV(10%, B2:B6, A2:A6)              # Dated cash flows
=IRR(B1:B6)  |  =XIRR(B1:B6, A1:A6)

# 3. Classic Database Functions (Header + Criteria Range F1:F2)
=DCOUNT(A1:D100, "Sales", F1:F2)  |  =DCOUNTA(A1:D100, "Name", F1:F2)
=DSUM(A1:D100, "Sales", F1:F2)    |  =DAVERAGE(A1:D100, "Sales", F1:F2)  |  =DGET(A1:D100, "Sales", F1:F2)`
      }
    ]
  },
  {
    id: '09',
    numLabel: 'Ch 09',
    seal: '型',
    shortTitle: '12 Formula Patterns',
    fullTitle: '9. The 12 Production Formula Patterns (PDF Page 5 Checklist)',
    tagline: 'Copy-ready analyst patterns for lookups, cleanup, filtering, duplicates & dashboards',
    accent: '#355070',
    voiceSummary:
      'These 12 reusable formula patterns solve 90 percent of everyday Excel analyst tasks—from safe XLOOKUP fallbacks and left lookups to flagging duplicate rows with COUNTIF greater than 1, summing two conditions with SUMIFS, dynamically sorting filtered tables, summing only visible rows with SUBTOTAL, and safely formatting month text labels.',
    concepts: [
      {
        heading: 'Patterns 1–6: Lookups, Multi-Sums & Duplicate Flagging',
        items: [
          '**1. Lookup with Fallback:** `=XLOOKUP(E2, A:A, C:C, "Not found")` avoids `#N/A` cleanly.',
          '**2. Lookup to the Left:** `=INDEX(A:A, MATCH(E2, B:B, 0))` fetches a column to the left of the key.',
          '**3. Two-Way Matrix Lookup:** `=INDEX(B2:F10, MATCH(H2,A2:A10,0), MATCH(H3,B1:F1,0))`.',
          '**4. Tier Threshold Lookup:** `=VLOOKUP(E2, $A$2:$B$10, 2, TRUE)` on ascending sorted brackets.',
          '**5. Two-Condition Sum:** `=SUMIFS(D:D, A:A, "East", B:B, ">=100")` (aligned ranges!).',
          '**6. Flag Duplicates:** `=COUNTIF(A:A, A2) > 1` returns `TRUE` for repeated IDs/emails.'
        ]
      },
      {
        heading: 'Patterns 7–12: Text Cleanup, Live Filtering & Dashboards',
        items: [
          '**7. Join First & Last Name:** `=TRIM(A2&" "&B2)` prevents awkward spaces when middle/last name is missing.',
          '**8. Extract Email Username:** `=TEXTBEFORE(A2, "@")` cleanly grabs `"rohit"` from `"rohit@corp.com"`.',
          '**9. Filter & Sort Live:** `=SORT(FILTER(A2:D100, D2:D100="East"), 4, -1)`.',
          '**10. Visible Rows Total Only:** `=SUBTOTAL(9, D2:D100)` (or `109` for manually hidden rows).',
          '**11. Safe Division:** `=IFERROR(A2/B2, 0)` — use `0` only if `0` makes business sense, else `"Check"`.',
          '**12. Month Text Label:** `=TEXT(A2, "mmm")` turns dates into `"Oct"` — **remember output is text, not a sortable date!**'
        ]
      }
    ],
    comparisonTable: {
      title: 'All 12 Production Patterns at a Glance (PDF Page 5)',
      headers: ['#', 'Task', 'Exact Production Formula'],
      rows: [
        ['1–3', 'Fallback / Left / 2D Lookup', 'XLOOKUP(..., "Not found")  |  INDEX/MATCH  |  2-Way INDEX/MATCH'],
        ['4–6', 'Tier Lookup / 2-Cond Sum / Dups', 'VLOOKUP(...,TRUE)  |  SUMIFS(D:D,A:A,"East",B:B,">=100")  |  COUNTIF(A:A,A2)>1'],
        ['7–9', 'Join Names / Email / Filter+Sort', 'TRIM(A2&" "&B2)  |  TEXTBEFORE(A2,"@")  |  SORT(FILTER(...),4,-1)'],
        ['10–12', 'Visible Sum / Safe Div / Month Text', 'SUBTOTAL(9,D2:D100)  |  IFERROR(A2/B2,0)  |  TEXT(A2,"mmm")']
      ]
    },
    labs: [
      {
        title: 'All 12 Copy-Ready Reusable Production Formulas (PDF Page 5)',
        note: 'Keep this sheet bookmarked—it covers almost every daily Excel analyst formula task.',
        code: `# 1–4. Lookup Patterns
=XLOOKUP(E2, A:A, C:C, "Not found")
=INDEX(A:A, MATCH(E2, B:B, 0))
=INDEX(B2:F10, MATCH(H2, A2:A10, 0), MATCH(H3, B1:F1, 0))
=VLOOKUP(E2, $A$2:$B$10, 2, TRUE)

# 5–8. Aggregation, Deduplication & Text Cleanup Patterns
=SUMIFS(D:D, A:A, "East", B:B, ">=100")
=COUNTIF(A:A, A2) > 1
=TRIM(A2 & " " & B2)
=TEXTBEFORE(A2, "@")

# 9–12. Dynamic Reporting & Safe Formatting Patterns
=SORT(FILTER(A2:D100, D2:D100="East"), 4, -1)
=SUBTOTAL(9, D2:D100)
=IFERROR(A2 / B2, 0)
=TEXT(A2, "mmm")              # Output is display TEXT ("Oct"), not a real date!`
      }
    ]
  },
  {
    id: '10',
    numLabel: 'Ch 10',
    seal: '選',
    shortTitle: 'Which Graph When?',
    fullTitle: '10. Which Excel Chart to Use When? (Visual Decision Guide)',
    tagline: 'Choose the right graph in 3 seconds by question type — never build a messy 3D pie again',
    accent: '#C84B31',
    voiceSummary:
      'Picking the wrong Excel chart ruins even great data analysis. Start with one question: what story are you telling? For comparisons, use Column or Horizontal Bar if names are long. For trends over time, use Line or Area charts. For part-to-whole shares with 2 to 5 slices, use Pie or Doughnut—or Stacked Column/Treemap when you have more groups. For relationships, use Scatter or Bubble. For spread and outliers, use Histogram or Box and Whisker. And for profit walks or 80/20 root-cause analysis, use Waterfall, Funnel, or Pareto.',
    concepts: [
      {
        heading: 'The 4-Family Chart Chooser (Ask: What Is Your Question?)',
        items: [
          '**1. Comparison ("Who is biggest?"):** Use **Clustered Column** (3–8 short categories) or **Horizontal Bar** (long text labels or 8+ items).',
          '**2. Trend Over Time ("How is it changing?"):** Use **Line Chart** for rates/KPIs and **Area / Stacked Area** for cumulative volume across months/years.',
          '**3. Part-to-Whole Share ("What makes up 100%?"):** Use **Pie / Doughnut** ONLY for 2–5 categories! Use **100% Stacked Bar** or **Treemap / Sunburst** for 6+ or nested groups.',
          '**4. Relationship, Distribution & Bridge:** **Scatter / Bubble** (correlation), **Combo** (2 scales), **Histogram / Box & Whisker** (spread & outliers), **Waterfall** (opening → closing bridge), **Pareto** (80/20 causes), **Funnel** (stage drop-off).'
        ]
      },
      {
        heading: '5 Chart Mistakes That Fail Analyst Interviews',
        items: [
          '**Trap 1 — 8+ Slice Pie Charts:** Human eyes cannot judge thin pie angles—switch to a sorted **Horizontal Bar** or **Treemap**.',
          '**Trap 2 — 3D Charts:** Tilted 3D bars/pies distort size visually and are banned in executive dashboards.',
          '**Trap 3 — Dual Scale on One Y-Axis:** Never plot `₹50,00,000 Revenue` next to `12% Margin` on one axis (`12%` flattens to zero!)—use a **Combo Chart with Secondary Axis**.',
          '**Trap 4 — Line Chart for Unordered Categories:** Lines imply time/sequence—never connect `"Mumbai → Delhi → Pune"` with a line! Use **Column/Bar** instead.',
          '**Trap 5 — Bar Charts Truncated Not Starting at Zero:** Always start Column/Bar axes at `0` so bar length stays honest!'
        ]
      }
    ],
    comparisonTable: {
      title: '1-Second Master Chart Selector Matrix',
      headers: ['Your Goal', 'Best Excel Chart(s)', 'Data Shape Required', 'Avoid Using'],
      rows: [
        ['Compare categories', 'Clustered Column / Horizontal Bar', '1 Category + 1 Value', 'Line Chart / 12-slice Pie'],
        ['Trend over time', 'Line / Multi-Line / Area', 'Date/Time + 1+ Metrics', 'Unordered Pie / Scattered Bars'],
        ['Share of 100% total', 'Pie / Doughnut (<=5) or Stacked Column', '2–5 Slices summing to 100%', 'Pie when slices > 5 or sum ≠ 100%'],
        ['Two metrics, two scales', 'Combo (Clustered Col + Line 2nd Axis)', 'Category + Big ₹ + Small %', 'Single-axis Clustered Column'],
        ['Correlation (X vs Y)', 'Scatter (XY) / Bubble (X, Y, Size)', '2 or 3 Numeric columns', 'Category Bar Chart'],
        ['Distribution & outliers', 'Histogram / Box & Whisker', '1 Numeric col (optional group)', 'Line/Bar averages alone'],
        ['Bridge / Funnel / 80-20', 'Waterfall / Funnel / Pareto / Treemap', 'Steps, stages, or hierarchy', 'Plain Pie or Line']
      ]
    },
    visualCharts: [
      {
        id: 'decision-compare-vs-trend',
        family: 'Decision',
        name: 'Categories vs Time Rule',
        type: 'bar_vs_line',
        when: 'Use Bars/Columns for distinct categories; use Lines ONLY when X has a natural time/numeric order.',
        data: 'Discrete Labels → Column/Bar | Continuous Dates → Line',
        avoid: 'Connecting unrelated cities or products with a continuous line'
      },
      {
        id: 'decision-pie-vs-bar',
        family: 'Decision',
        name: '<=5 Slices vs Many Categories',
        type: 'pie_limit',
        when: 'Pie/Doughnut shines ONLY for 2–5 bold shares. For 6+ groups, switch to a sorted Horizontal Bar.',
        data: '2–5 Categories summing to 100% vs 6+ ranked categories',
        avoid: 'Tiny 10-slice rainbow pie charts that require squinting at legends'
      },
      {
        id: 'decision-combo-dual',
        family: 'Decision',
        name: 'Two Different Scales → Combo Chart',
        type: 'combo',
        when: 'Whenever one metric is huge (Sales ₹) and the other is tiny (Growth % or Margin %), put the Line on a Secondary Axis.',
        data: '1 Category + Volume (₹) + Rate (%)',
        avoid: 'Plotting Revenue & % Margin on the same Y-axis (the % line vanishes at bottom!)'
      },
      {
        id: 'decision-bridge-vs-total',
        family: 'Decision',
        name: 'Net Bridge → Waterfall vs Plain Bars',
        type: 'waterfall',
        when: 'Show how an Opening balance rises (+Revenue) and drops (-Costs) step-by-step to Net Ending value.',
        data: 'Opening Total + Positive/Negative Changes + Final Total',
        avoid: 'Regular Stacked Bars when you have both positive and negative movements'
      }
    ],
    labs: [
      {
        title: 'Excel Prep Formulas Before Inserting Key Charts',
        note: 'Clean sorted helper summaries make your Column, Pareto, and Histogram charts sharp automatically.',
        code: `# 1. Sort Categories Descending Before Bar/Pareto Chart (Dynamic Array)
=SORTBY(A2:B10, B2:B10, -1)

# 2. Compute Cumulative % Column for a Pareto 80/20 Chart
=SUM($B$2:B2) / SUM($B$2:$B$10)

# 3. Compute Pearson R Before Inserting a Scatter (XY) + Trendline
=CORREL(B2:B100, C2:C100)

# 4. Prepare Histogram Bin Counts When Using Legacy Excel
=FREQUENCY(B2:B100, E2:E6)`
      }
    ]
  },
  {
    id: '11',
    numLabel: 'Ch 11',
    seal: '図',
    shortTitle: 'Core Charts (8 Slides)',
    fullTitle: '11. Visual Washi Gallery: Core Excel Charts (Comparison, Trend, Share & XY)',
    tagline: '8 essential visual Washi slides showing exact chart look, when to use, data shape & mistakes to skip',
    accent: '#4F775A',
    voiceSummary:
      'These 8 core charts handle 80 percent of all business reporting in Excel. Clustered Column compares categories side-by-side, while Horizontal Bar handles long product or state names cleanly. Stacked and 100-percent Stacked Columns show part-to-whole composition across periods. Line and Area charts track trends over time. Pie and Doughnut show 2 to 5 simple shares, while Scatter and Bubble charts expose numeric correlations and 3-variable clusters.',
    concepts: [
      {
        heading: 'How to Read Each Washi Visual Slide Below',
        items: [
          '**Insert → Charts in Excel:** Every slide below shows the exact Washi ink diagram, **When to Use**, **Data Shape**, and **Avoid** rule.',
          '**Formatting Tip:** Remove chart junk—turn off heavy gridlines, label direct data values where helpful, and title every chart with the **key takeaway** (e.g., *"Search Converts 3× Higher Than Ads"* rather than just *"Marketing Chart"*).'
        ]
      }
    ],
    visualCharts: [
      {
        id: 'clustered-col',
        family: 'Compare',
        name: '1. Clustered Column Chart',
        type: 'clustered_col',
        when: 'Compare values cleanly across 3–8 short categories or 2 grouped series side-by-side (e.g., Actual vs Target by Dept).',
        data: '1 Category col + 1–3 Numeric cols',
        avoid: '15+ long category labels (they tilt diagonally and get unreadable)'
      },
      {
        id: 'stacked-col',
        family: 'Share & Compare',
        name: '2. Stacked & 100% Stacked Column',
        type: 'stacked_col',
        when: 'Show BOTH the total height AND the internal mix (or exact % share using 100% Stacked) across months or regions.',
        data: 'X Category + Series Legend + Values',
        avoid: 'Comparing middle stacked segments precisely (bases aren’t aligned!)'
      },
      {
        id: 'horizontal-bar',
        family: 'Compare',
        name: '3. Horizontal Bar Chart (Clustered/Stacked)',
        type: 'horizontal_bar',
        when: 'Ranked top-10 lists, survey rankings, or anytime category names are long (e.g., "Gurgaon Sector 56").',
        data: 'Sorted Category names + Value col',
        avoid: 'Time series left-to-right (time naturally belongs on horizontal X-axis!)'
      },
      {
        id: 'line-chart',
        family: 'Trend',
        name: '4. Line & Multi-Line Chart',
        type: 'line_chart',
        when: 'Track continuous trends over Days, Months, Quarters, or Years—especially comparing 2–4 trend lines together.',
        data: 'Ordered Time col + 1–4 Numeric series',
        avoid: 'Plotting 8+ spaghetti lines on one chart or unordered categories'
      },
      {
        id: 'area-chart',
        family: 'Trend & Volume',
        name: '5. Area & Stacked Area Chart',
        type: 'area_chart',
        when: 'Emphasize cumulative volume/magnitude growth over time (e.g., Total Revenue stacked by Product Line over 12 months).',
        data: 'Time col + Cumulative non-negative metrics',
        avoid: 'Overlapping non-stacked areas that hide smaller series behind big ones'
      },
      {
        id: 'pie-doughnut',
        family: 'Share',
        name: '6. Pie & Doughnut Chart',
        type: 'pie_doughnut',
        when: 'Show a quick 2–5 slice breakdown of a 100% whole (Doughnut leaves a crisp center for the Total KPI!).',
        data: '2–5 Positive Categories summing to 100%',
        avoid: 'More than 5 slices, negative values, or 3D tilted explosions'
      },
      {
        id: 'scatter-xy',
        family: 'Relationship',
        name: '7. Scatter (XY) Plot + Trendline',
        type: 'scatter_xy',
        when: 'Spot correlations, clusters, and outliers between two numeric variables (e.g., Area Sqft vs Property Price) + R² Trendline.',
        data: '2 Numeric columns (X number, Y number)',
        avoid: 'Passing text categories as X (Excel silently treats X as 1, 2, 3!)'
      },
      {
        id: 'bubble-chart',
        family: 'Relationship',
        name: '8. Bubble Chart (3-Variable XY)',
        type: 'bubble_chart',
        when: 'Extend a Scatter Plot with a 3rd numeric dimension controlling bubble area (e.g., Ad Spend × Conversions × Revenue).',
        data: '3 Numeric columns (X, Y, Size)',
        avoid: 'Too many overlapping bubbles without transparency / data labels'
      }
    ],
    labs: [
      {
        title: 'Quick Excel Data Prep for Stacked, Doughnut & Scatter Charts',
        note: 'Clean helper formulas to prevent common Excel plotting bugs.',
        code: `# 1. Rank Top-N Before Inserting Horizontal Bar (Keeps bars ordered cleanly!)
=TAKE(SORTBY(A2:B20, B2:B20, -1), 8)

# 2. Doughnut Total Center Label (Link a TextBox directly to this cell!)
=TEXT(SUM(B2:B5), "₹#,##0")

# 3. Correlation Strength Check Before Adding Scatter Trendline
=CORREL(B2:B100, C2:C100)     # Close to +1 or -1 = strong linear relationship`
      }
    ]
  },
  {
    id: '12',
    numLabel: 'Ch 12',
    seal: '析',
    shortTitle: 'Analyst Charts (7 Slides)',
    fullTitle: '12. Visual Washi Gallery: Advanced Analyst Charts (Combo, Bridge, Distribution & Hierarchy)',
    tagline: '7 high-impact Excel charts—Combo, Histogram, Box & Whisker, Waterfall, Pareto, Funnel & Hierarchy/Maps/Sparklines',
    accent: '#2B5B84',
    voiceSummary:
      'Advanced analyst charts answer questions basic bars cannot. Combo charts put Revenue bars and Growth percent lines on dual axes. Histograms group raw numbers into frequency bins, while Box and Whisker plots reveal medians, quartiles, and extreme outliers at a glance. Waterfall charts walk an opening figure step-by-step to an ending total, Pareto charts spotlight the vital 20 percent causing 80 percent of impact, Funnel charts track pipeline drop-off, and Treemap, Sunburst, Radar, Maps, and Sparklines handle hierarchies, multi-KPI scorecards, and inline tables.',
    concepts: [
      {
        heading: 'Modern Excel Built-In Analyst Charts (Excel 2016+ & 365)',
        items: [
          '**Waterfall, Funnel, Histogram, Box & Whisker, Pareto, Treemap & Sunburst** are all built straight into `Insert → Charts`—no messy workaround tables needed!',
          '**Waterfall Pro Tip:** Right-click Opening, Subtotals, and Final Net Total bars and choose **`Set as Total`** so they anchor to zero cleanly instead of floating!'
        ]
      }
    ],
    visualCharts: [
      {
        id: 'combo-dual',
        family: 'Dual Scale',
        name: '9. Combo Chart (Column + Line + 2nd Axis)',
        type: 'combo',
        when: 'Compare two completely different units together—e.g., Monthly Revenue Bars (₹) + Conversion / Growth % Line on a Secondary Axis.',
        data: '1 Category + Large Scale Col + Small % Col',
        avoid: 'Using two different scales on a single shared Y-axis'
      },
      {
        id: 'histogram',
        family: 'Distribution',
        name: '10. Histogram (Frequency Bins)',
        type: 'histogram',
        when: 'Inspect distribution shape (bell curve vs right-skewed), peak range, and gaps across continuous values like Salaries or Ages.',
        data: '1 Continuous Numeric column (100+ values recommended)',
        avoid: 'Using Histogram for categorical names (that is a Column Chart!)'
      },
      {
        id: 'box-whisker',
        family: 'Distribution',
        name: '11. Box & Whisker Plot (Quartiles + Outliers)',
        type: 'box_whisker',
        when: 'Compare Median, Q1–Q3 middle 50% spread, and extreme outlier dots across groups (e.g., Salaries across IT, HR, Sales).',
        data: '1 Category (optional) + 1 Numeric value col',
        avoid: 'Tiny 3-row datasets where quartiles carry no meaning'
      },
      {
        id: 'waterfall',
        family: 'Bridge / Walk',
        name: '12. Waterfall Chart (Profit / Headcount Bridge)',
        type: 'waterfall',
        when: 'Explain how an Opening figure becomes a Closing figure step-by-step (+Sales, +Upsells, -Returns, -Costs = Net Profit).',
        data: 'Sequential Step labels + Signed (+/-) Values',
        avoid: 'Forgetting to right-click Opening/Ending bars → "Set as Total"!'
      },
      {
        id: 'pareto',
        family: 'Root Cause 80/20',
        name: '13. Pareto Chart (Sorted Bars + Cumulative %)',
        type: 'pareto',
        when: 'Run 80/20 analysis—immediately see which vital 20% of defects, SKUs, or customers create 80% of complaints or revenue.',
        data: '1 Defect/Category col + Frequency/Impact col',
        avoid: 'Unsorted bars (Excel auto-sorts highest-to-lowest in built-in Pareto!)'
      },
      {
        id: 'funnel',
        family: 'Pipeline Flow',
        name: '14. Funnel Chart (Conversion Drop-Off)',
        type: 'funnel',
        when: 'Track sequential shrinkage across a single flow: Website Visits → Leads → Demos → Proposals → Closed Won.',
        data: 'Ordered Stages (largest at top → smallest) + Counts',
        avoid: 'Unordered stages or steps where counts increase mid-flow'
      },
      {
        id: 'hierarchy-map-spark',
        family: 'Hierarchy · Geo · Micro',
        name: '15. Treemap, Sunburst, Radar, Map & Sparklines',
        type: 'hierarchy_micro',
        when: 'Treemap/Sunburst show nested hierarchies (Region→City); Filled Map plots states/countries; Radar compares 5 KPIs; Sparklines embed mini-trends inside table rows!',
        data: 'Hierarchy cols (Treemap) | Geo names (Map) | Row trends (Sparkline)',
        avoid: 'Sunburst with 4+ deep unreadable rings or Maps with ambiguous city names'
      }
    ],
    labs: [
      {
        title: 'Analyst Formulas Supporting Box Plot, Histogram, Waterfall & Sparklines',
        note: 'Excel computes quartiles, correlations & bins natively to back up every visual slide.',
        code: `# 1. Verify Exact Numbers Behind a Box & Whisker Plot
=MIN(B2:B100)
=QUARTILE.INC(B2:B100, 1)    # Q1 (25th percentile)
=MEDIAN(B2:B100)              # Q2 (50th percentile)
=QUARTILE.INC(B2:B100, 3)    # Q3 (75th percentile)
=MAX(B2:B100)

# 2. Check Waterfall Net Bridge Integrity (Must equal Closing Total!)
=SUM(B2:B7)                   # Opening + Signed Changes = Closing Total

# 3. Sparklines Quick Tip (Insert -> Sparklines -> Line / Column / Win-Loss)
# Select horizontal data range (e.g. Jan:Jun = B2:G2) -> Location Range = H2`
      }
    ]
  }
];
