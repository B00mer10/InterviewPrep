// 4 Formula Groups (34 Parameter-by-Parameter Slides covering all 6 PDF pages)

export const EXCEL_FORMULA_SLIDES = [
  // =========================================================================
  // GROUP 1: TEXT, BASICS, LOGIC & ERRORS
  // =========================================================================
  {
    id: 'xl-refs-info',
    group: '1. Text, Logic & Errors',
    name: '1. Cell Refs (F4 Lock), Criteria & Info Checks',
    badge: 'Foundations · PDF Pages 1, 4 & 5',
    what: 'Lock rows or columns with $ before dragging formulas, join comparison operators cleanly with &, and inspect unknown cells using CELL, TYPE, and ISFORMULA.',
    params: [
      { arg: 'A1 / $A$1 / $A1 / A$1', desc: 'Relative (moves), Absolute ($ locks both Col & Row), Mixed ($A1 locks Col; A$1 locks Row). Press F4 to cycle!' },
      { arg: 'CELL(info_type, [ref])', desc: 'Returns cell info like "address" ("$A$2") without manual inspection.' },
      { arg: 'TYPE(value) / ISFORMULA(ref)', desc: 'TYPE returns 1=number, 2=text, 4=bool, 16=error. ISFORMULA tells if a cell has a live formula or hardcoded text.' },
      { arg: '"," vs ";" (Locale)', desc: 'US/India Excel separates arguments with commas =SUM(A1,A2); some European locales use semicolons =SUM(A1;A2).' }
    ],
    formula: `=B2 * $G$1\n=$B2 * C$1\n=CELL("address", A2)\n=TYPE(A2)  |  =ISFORMULA(A2)\n=SUM(A2:A20)`,
    sampleInput: 'A2 = 250  |  B2 = 10  |  $G$1 = 18% Tax',
    sampleOutput: '1.8 (B2*$G$1 drags safely)  |  CELL → "$A$2"  |  ISFORMULA → TRUE',
    trap: 'Never type fixed tax/discount cells like =B2*G1 without pressing F4 ($G$1)—otherwise dragging down shifts G1 to blank G2, G3, G4!'
  },
  {
    id: 'xl-left-right-mid',
    group: '1. Text, Logic & Errors',
    name: '2. LEFT, RIGHT, MID & LEN',
    badge: 'Text Extraction · PDF Page 1',
    what: 'Slices characters from the start (LEFT), end (RIGHT), or middle (MID) of any text string, while LEN counts exact character length including spaces.',
    params: [
      { arg: 'text', desc: 'The text cell or string you want to slice or measure (e.g., A2).' },
      { arg: '[num_chars]', desc: 'How many characters to grab in LEFT/RIGHT (defaults to 1 if omitted).' },
      { arg: 'start_num (MID only)', desc: '1-based starting position inside the string (position 1 = very first character).' }
    ],
    formula: `=LEFT(A2, 3)\n=RIGHT(A2, 4)\n=MID(A2, 2, 5)\n=LEN(A2)`,
    sampleInput: 'A2 = "IND-2026-BLR"',
    sampleOutput: 'LEFT → "IND"  |  RIGHT → "-BLR"  |  MID → "ND-20"  |  LEN → 12',
    trap: 'LEFT/RIGHT/MID always return TEXT—even when slicing digits like "2026"! Wrap in VALUE() if you need math afterward.'
  },
  {
    id: 'xl-find-search-exact',
    group: '1. Text, Logic & Errors',
    name: '3. FIND vs SEARCH & EXACT',
    badge: 'Text Matching · PDF Page 1',
    what: 'Locates the numeric position of a substring inside text (FIND is case-sensitive; SEARCH ignores case), while EXACT tests whether two strings match case-for-case.',
    params: [
      { arg: 'find_text', desc: 'Substring you are searching for (e.g., "-" or "abc"). SEARCH allows * and ? wildcards; FIND does not.' },
      { arg: 'within_text', desc: 'The cell containing the full text string (e.g., A2).' },
      { arg: '[start_num]', desc: 'Optional character index to begin searching from (defaults to 1).' },
      { arg: 'text1, text2 (EXACT)', desc: 'Returns TRUE only if both strings match identically including UPPER/lower case.' }
    ],
    formula: `=FIND("-", A2)\n=SEARCH("abc", A2)\n=EXACT(A2, B2)`,
    sampleInput: 'A2 = "emp-ABC-101"  |  B2 = "EMP-ABC-101"',
    sampleOutput: 'FIND("-") → 4  |  SEARCH("abc") → 5  |  EXACT → FALSE',
    trap: 'Ordinary =A2=B2 in Excel ignores uppercase vs lowercase ("Apple"="apple" is TRUE). Always use EXACT(A2,B2) when case matters!'
  },
  {
    id: 'xl-trim-clean-case',
    group: '1. Text, Logic & Errors',
    name: '4. TRIM, CLEAN & UPPER / LOWER / PROPER',
    badge: 'Text Cleaning · PDF Page 1',
    what: 'Removes extra spaces and hidden control characters from imported data, then standardizes text into ALL CAPS, lowercase, or Title Case.',
    params: [
      { arg: 'text (TRIM)', desc: 'Removes all leading, trailing, and duplicate spaces between words (keeps single spaces).' },
      { arg: 'text (CLEAN)', desc: 'Strips non-printing ASCII 0–31 control codes (like line breaks) imported from ERP/web systems.' },
      { arg: 'text (UPPER / LOWER / PROPER)', desc: 'UPPER → "RAVI"; LOWER → "ravi"; PROPER → "Ravi Kumar" (Capitalizes Each Word).' }
    ],
    formula: `=TRIM(A2)  |  =CLEAN(A2)\n=UPPER(A2)  |  =LOWER(A2)  |  =PROPER(A2)\n=TRIM(CLEAN(PROPER(A2)))`,
    sampleInput: 'A2 = "  ravi   KUMAR \\n"',
    sampleOutput: 'TRIM(CLEAN(PROPER(A2))) → "Ravi Kumar"',
    trap: 'Leading/trailing spaces inside IDs are the #1 cause of #N/A lookup errors—always TRIM(CLEAN()) both sides!'
  },
  {
    id: 'xl-concat-textjoin',
    group: '1. Text, Logic & Errors',
    name: '5. CONCAT, CONCATENATE, & and TEXTJOIN',
    badge: 'Joining Text · PDF Page 1',
    what: 'Combines multiple cells into one string. TEXTJOIN is the cleanest option because it inserts your delimiter once and automatically skips empty cells.',
    params: [
      { arg: 'delimiter (TEXTJOIN)', desc: 'Separator placed between values, e.g. ", " or "-".' },
      { arg: 'ignore_empty (TEXTJOIN)', desc: 'TRUE skips blank cells (avoids ugly ", , "); FALSE keeps blanks.' },
      { arg: 'text1, [text2...]', desc: 'Individual cells or a whole range (A2:A10) to join together.' }
    ],
    formula: `=CONCAT(A2, " ", B2)\n=CONCATENATE(A2, " ", B2)\n=A2 & " " & B2\n=TEXTJOIN(", ", TRUE, A2:A10)`,
    sampleInput: 'A2:A4 = ["HYD", "", "BLR"]',
    sampleOutput: 'TEXTJOIN(", ", TRUE, A2:A4) → "HYD, BLR"',
    trap: 'CONCATENATE is legacy and cannot accept a range like A2:A10 cleanly—use TEXTJOIN(", ", TRUE, range) instead!'
  },
  {
    id: 'xl-text-value-sub-rep',
    group: '1. Text, Logic & Errors',
    name: '6. TEXT, VALUE, SUBSTITUTE, REPLACE & REPT/CHAR',
    badge: 'Transform & Format · PDF Page 1',
    what: 'Converts between formatted text strings and real numbers, swaps text by pattern (SUBSTITUTE) or position (REPLACE), and generates symbols/repeats.',
    params: [
      { arg: 'TEXT(value, format_text)', desc: 'Formats numbers/dates as display text (e.g. "dd-mmm-yyyy" or "mmm").' },
      { arg: 'VALUE(text)', desc: 'Converts numeric strings like "450" back into real numbers for math.' },
      { arg: 'SUBSTITUTE(text, old, new, [inst])', desc: 'Replaces matching characters ("-" → "/"). REPLACE(text, start, num_chars, new) replaces by exact position!' },
      { arg: 'CHAR(num) / UNICHAR(num) / REPT(text, n)', desc: 'CHAR(10) = newline; UNICHAR(9733) = ★; REPT("*", 5) = "*****".' }
    ],
    formula: `=TEXT(B2, "dd-mmm-yyyy")  |  =VALUE(A2)\n=SUBSTITUTE(A2, "-", "/")\n=REPLACE(A2, 1, 3, "ID")\n=CHAR(10)  |  =UNICHAR(9733)  |  =REPT("*", 5)`,
    sampleInput: 'A2 = "OLD-101"  |  B2 = 2026-10-15',
    sampleOutput: 'SUBSTITUTE → "OLD/101"  |  REPLACE → "ID-101"  |  TEXT → "15-Oct-2026"',
    trap: 'Outputs of TEXT() are plain text strings—you CANNOT sum or sort dates chronologically after wrapping them in TEXT()!'
  },
  {
    id: 'xl-textbefore-split',
    group: '1. Text, Logic & Errors',
    name: '7. TEXTBEFORE, TEXTAFTER & TEXTSPLIT (Modern 365)',
    badge: 'Instant Delimiter Splitters · PDF Page 1',
    what: 'Extracts text before or after any delimiter without nested FIND/MID math, and TEXTSPLIT breaks comma/tag strings directly into separate cells.',
    params: [
      { arg: 'text', desc: 'Source cell containing a delimiter like "@", "-", or ",".' },
      { arg: 'delimiter', desc: 'Character(s) where Excel splits (e.g. "@" or ",").' },
      { arg: '[instance_num]', desc: 'Optional (defaults to 1). Pass -1 to split from the very last delimiter!' },
      { arg: '[row_delimiter] (TEXTSPLIT)', desc: 'Second optional delimiter to spill across both columns and rows.' }
    ],
    formula: `=TEXTBEFORE(A2, "@")\n=TEXTAFTER(A2, "-")\n=TEXTSPLIT(B2, ",")`,
    sampleInput: 'A2 = "rohit-hr@corp.com"  |  B2 = "SQL,Python,Excel"',
    sampleOutput: 'TEXTBEFORE → "rohit-hr"  |  TEXTAFTER → "hr@corp.com"  |  TEXTSPLIT → 3 cells',
    trap: 'These 3 functions require Excel 365 / 2024+—if shared with Excel 2019 users, they display #NAME?!'
  },
  {
    id: 'xl-if-ifs-switch',
    group: '1. Text, Logic & Errors',
    name: '8. IF, IFS, SWITCH & AND / OR / NOT / XOR',
    badge: 'Logical Branching · PDF Page 1',
    what: 'Evaluates true/false business rules: IF checks 1 condition, IFS checks ordered tiers top-to-bottom, SWITCH maps exact values, and AND/OR/NOT/XOR combine tests.',
    params: [
      { arg: 'logical_test, [val_true], [val_false]', desc: 'IF runs 1 check; returns val_true or val_false.' },
      { arg: 'IFS(test1, val1, ..., TRUE, "Other")', desc: 'Stops at the FIRST true condition—always end with TRUE as default fallback!' },
      { arg: 'SWITCH(expr, val1, res1, ..., [default])', desc: 'Cleaner than IFS when checking exact codes ("N"→"North", "S"→"South").' },
      { arg: 'AND / OR / NOT / XOR', desc: 'AND = all true; OR = any true; NOT = flips TRUE↔FALSE; XOR = TRUE when an ODD count of inputs are TRUE.' }
    ],
    formula: `=IF(B2 >= 70, "Pass", "Fail")\n=IFS(B2 >= 90, "A", B2 >= 75, "B", TRUE, "Other")\n=SWITCH(A2, "N", "North", "S", "South", "Other")\n=AND(A2>0, B2="Yes")  |  =OR(A2="N", A2="S")  |  =NOT(A2="N")  |  =XOR(A2>0, B2>0)`,
    sampleInput: 'A2 = "N"  |  B2 = 92',
    sampleOutput: 'IFS → "A"  |  SWITCH → "North"',
    trap: 'In IFS, always put highest threshold first (90 before 75) AND end with TRUE,"Fallback" so unmatched rows don’t throw #N/A!'
  },
  {
    id: 'xl-errors-checks',
    group: '1. Text, Logic & Errors',
    name: '9. IFERROR, IFNA, IS* Tests & All 6 Errors',
    badge: 'Error Guards · PDF Pages 1 & 5',
    what: 'Safely replaces ugly error codes with clean messages, tests whether cells are blank/numbers/text/errors, and diagnoses all 6 standard Excel errors.',
    params: [
      { arg: 'IFERROR(value, value_if_error)', desc: 'Catches ALL errors (#N/A, #DIV/0!, #VALUE!, #REF!, #NAME?, #SPILL!).' },
      { arg: 'IFNA(value, value_if_na)', desc: 'Safer! Catches ONLY #N/A so real formula typos (#NAME?) are not hidden silently.' },
      { arg: 'ISBLANK / ISNUMBER / ISTEXT', desc: 'Returns TRUE/FALSE to verify cell contents before calculating.' },
      { arg: 'ISERROR / ISERR / NA() / ERROR.TYPE', desc: 'ISERR skips #N/A; NA() marks missing chart points intentionally; ERROR.TYPE returns 1..8 error code.' }
    ],
    formula: `=IFERROR(A2 / B2, 0)\n=IFNA(XLOOKUP(E2, A:A, C:C), "Missing")\n=ISBLANK(A2)  |  =ISNUMBER(A2)  |  =ISTEXT(A2)\n=ISERROR(A2)  |  =ISERR(A2)  |  =NA()  |  =ERROR.TYPE(A2)`,
    sampleInput: 'Common Errors: #N/A, #VALUE!, #REF!, #DIV/0!, #NAME?, #SPILL!',
    sampleOutput: '#N/A (not found) | #VALUE! (bad type) | #REF! (deleted) | #DIV/0! (/0) | #NAME? (typo) | #SPILL! (blocked)',
    trap: 'Only pass 0 in =IFERROR(A2/B2, 0) if 0 is a valid business number—otherwise return "" or "Check" so averages don’t drop!'
  },

  // =========================================================================
  // GROUP 2: LOOKUPS & DYNAMIC ARRAYS
  // =========================================================================
  {
    id: 'xl-xlookup-xmatch',
    group: '2. Lookups & Arrays',
    name: '10. XLOOKUP & XMATCH (Modern Default)',
    badge: 'Modern Lookups · PDF Page 2',
    what: 'Modern replacement for VLOOKUP/HLOOKUP/INDEX-MATCH: searches left or right, defaults to Exact Match, and includes a built-in fallback if not found.',
    params: [
      { arg: 'lookup_value', desc: 'ID, email, or key you want to look up (e.g., E2).' },
      { arg: 'lookup_array', desc: 'Column or row where Excel searches for lookup_value.' },
      { arg: 'return_array', desc: 'Column/row whose matching value you want back (can sit to the LEFT!).' },
      { arg: '[if_not_found], [match_mode], [search_mode]', desc: 'Fallback ("Not found"); match_mode: 0=exact (default), -1=next smaller, 2=wildcard; XMATCH returns row position.' }
    ],
    formula: `=XLOOKUP(E2, A2:A100, C2:C100, "Not found")\n=XMATCH(E2, A2:A100, 0)`,
    sampleInput: 'E2 = "E105"  |  A2:A4 = E101..E105  |  C2:C4 = Salaries',
    sampleOutput: 'XLOOKUP → 82000 (or "Not found")  |  XMATCH → Row index 3',
    trap: 'Always lock lookup_array and return_array ($A$2:$A$100) before dragging XLOOKUP down!'
  },
  {
    id: 'xl-vlookup-hlookup',
    group: '2. Lookups & Arrays',
    name: '11. VLOOKUP (Exact vs Approx), HLOOKUP & LOOKUP',
    badge: 'Legacy Lookups · PDF Page 2',
    what: 'Searches vertically down column 1 of a table (VLOOKUP) or horizontally across row 1 (HLOOKUP). Pass FALSE for exact IDs and TRUE only for sorted bracket tiers.',
    params: [
      { arg: 'lookup_value', desc: 'Value to find in the FIRST column (VLOOKUP) or TOP row (HLOOKUP).' },
      { arg: 'table_array', desc: 'Full table block starting at the lookup column ($A$2:$D$100).' },
      { arg: 'col_index_num', desc: '1-based column count from table start to return (e.g., 3 = 3rd column).' },
      { arg: '[range_lookup]', desc: 'FALSE (or 0) = Exact Match (mandatory for IDs!). TRUE (or 1) = Sorted ascending bracket tier (Legacy LOOKUP also defaults to approx).' }
    ],
    formula: `=VLOOKUP(E2, A2:D100, 3, FALSE)\n=VLOOKUP(E2, $A$2:$B$10, 2, TRUE)\n=HLOOKUP("Q2", A1:M5, 2, FALSE)\n=LOOKUP(E2, A2:A10, B2:B10)`,
    sampleInput: 'Exact: E2="ID102"  |  Tier Table: [0→"0%", 50000→"10%"], E2=62000',
    sampleOutput: 'FALSE finds exact ID  |  TRUE returns "10%" tier safely',
    trap: 'Leaving VLOOKUP’s 4th argument blank defaults to TRUE (Approximate) and silently returns wrong numbers for unsorted IDs!'
  },
  {
    id: 'xl-index-match',
    group: '2. Lookups & Arrays',
    name: '12. INDEX / MATCH (Left Lookup & 2-Way Matrix)',
    badge: 'Flexible Classic Lookup · PDF Page 2',
    what: 'Combines MATCH (finds row/column position) inside INDEX (grabs cell at that coordinate). Works in every Excel version, looks LEFT, and handles 2D grid intersections.',
    params: [
      { arg: 'array (INDEX)', desc: 'Result column (for 1D) or 2D grid B2:F10 (for 2-way lookup).' },
      { arg: 'row_num (MATCH)', desc: '=MATCH(key, col, 0) returns exact row position inside array.' },
      { arg: '[column_num] (2-Way)', desc: 'Optional second MATCH(col_label, header_row, 0) picks exact column dynamically!' }
    ],
    formula: `=INDEX(A:A, MATCH(E2, B:B, 0))\n=INDEX(B2:F10, MATCH(H2, A2:A10, 0), MATCH(H3, B1:F1, 0))`,
    sampleInput: 'H2 = "IT" (row)  |  H3 = "Q3" (col)',
    sampleOutput: 'Left Lookup fetches Col A from Col B key  |  2-Way returns IT × Q3 cell',
    trap: 'Never forget the 0 inside MATCH(..., 0)—otherwise MATCH assumes your list is sorted ascending!'
  },
  {
    id: 'xl-choose-address-rowcol',
    group: '2. Lookups & Arrays',
    name: '13. CHOOSE, ADDRESS & ROW / COLUMN / ROWS / COLUMNS',
    badge: 'Positions & Dimensions · PDF Page 2',
    what: 'Picks an item by numeric index (CHOOSE), builds cell address text ("$B$3"), or counts row/column numbers and table dimensions dynamically.',
    params: [
      { arg: 'index_num, val1, val2... (CHOOSE)', desc: 'Returns the Nth item from your argument list (2 → "Medium").' },
      { arg: 'row_num, col_num (ADDRESS)', desc: 'Builds text cell coordinates like (3, 2) → "$B$3".' },
      { arg: '[reference] (ROW / COLUMN / ROWS / COLUMNS)', desc: 'ROW(A5)=5, COLUMN(C1)=3; ROWS/COLUMNS count total rows or columns in a range.' }
    ],
    formula: `=CHOOSE(2, "Low", "Medium", "High")\n=ADDRESS(3, 2)\n=ROW(A5)  |  =COLUMN(C1)  |  =ROWS(A2:C10)  |  =COLUMNS(A2:C10)`,
    sampleInput: 'CHOOSE index = 2  |  Range = A2:C10 (9 rows × 3 cols)',
    sampleOutput: 'CHOOSE → "Medium"  |  ADDRESS → "$B$3"  |  ROWS → 9  |  COLUMNS → 3',
    trap: 'ADDRESS returns plain text, not a live cell reference (pair with INDIRECT only when truly required).'
  },
  {
    id: 'xl-indirect-offset-pivot',
    group: '2. Lookups & Arrays',
    name: '14. INDIRECT, OFFSET & GETPIVOTDATA',
    badge: 'Dynamic References · PDF Page 2',
    what: 'Turns text into a live reference (INDIRECT), shifts away from an anchor cell (OFFSET), or safely extracts a KPI figure from a PivotTable (GETPIVOTDATA).',
    params: [
      { arg: 'ref_text (INDIRECT)', desc: 'String address like "B" & E2 (if E2=5, points live to B5).' },
      { arg: 'reference, rows, cols (OFFSET)', desc: 'Anchor cell (A1) shifted down N rows & right N cols.' },
      { arg: 'data_field, pivot_table (GETPIVOTDATA)', desc: 'Field name ("Sales") + Pivot anchor ($A$3) + optional field/item pairs.' }
    ],
    formula: `=INDIRECT("B" & E2)\n=OFFSET(A1, 1, 2)\n=GETPIVOTDATA("Sales", $A$3)`,
    sampleInput: 'E2 = 5  |  Anchor = A1 shifted +1 row, +2 cols',
    sampleOutput: 'INDIRECT → value of B5  |  OFFSET → value of C2',
    trap: 'Both INDIRECT and OFFSET are volatile—they recalculate after ANY edit in the workbook and can slow giant spreadsheets!'
  },
  {
    id: 'xl-filter-sort-unique',
    group: '2. Lookups & Arrays',
    name: '15. FILTER, SORT, SORTBY & UNIQUE (Dynamic Reports)',
    badge: 'Live Dynamic Arrays · PDF Page 2',
    what: 'Pulls matching rows dynamically without PivotTables (FILTER), sorts them live (SORT / SORTBY), and extracts distinct category lists (UNIQUE).',
    params: [
      { arg: 'array, include, [if_empty] (FILTER)', desc: 'Data table + boolean test (D2:D100="East") + fallback ("No rows").' },
      { arg: '[sort_index], [sort_order] (SORT)', desc: 'Column number to sort by (e.g. 4) + order (1=Ascending, -1=Descending).' },
      { arg: 'by_array1, [sort_order1] (SORTBY)', desc: 'Sort table using a separate column even outside your selected range.' },
      { arg: 'array (UNIQUE)', desc: 'Returns one distinct list/table automatically.' }
    ],
    formula: `=FILTER(A2:D100, D2:D100="East", "No rows")\n=SORT(FILTER(A2:D100, D2:D100="East"), 4, -1)\n=SORTBY(A2:C100, C2:C100, -1)\n=UNIQUE(A2:A100)`,
    sampleInput: 'Rows matching "East" sorted by 4th column highest → lowest',
    sampleOutput: 'Live sorted table spills automatically (updates on every edit!)',
    trap: 'Always clear cells below and right of dynamic array formulas—any leftover text triggers a #SPILL! error.'
  },
  {
    id: 'xl-seq-take-drop-cols',
    group: '2. Lookups & Arrays',
    name: '16. SEQUENCE, RANDARRAY, TAKE, DROP & CHOOSECOLS/ROWS',
    badge: 'Slice & Generate · PDF Page 2',
    what: 'Auto-generates number grids or test integers (SEQUENCE/RANDARRAY), slices Top-N rows or removes headers (TAKE/DROP), and picks exact columns/rows.',
    params: [
      { arg: 'rows, [cols], [start], [step] (SEQUENCE)', desc: 'SEQUENCE(12,1,1,1) generates 1..12 vertically.' },
      { arg: '[rows], [cols], [min], [max], [whole] (RANDARRAY)', desc: 'RANDARRAY(5,2,1,100,TRUE) creates 5×2 random integers.' },
      { arg: 'array, rows (TAKE / DROP)', desc: 'TAKE(tbl, 10) keeps Top 10 rows (-10 keeps bottom 10); DROP(tbl, 1) drops header row.' },
      { arg: 'array, col_num1... (CHOOSECOLS / CHOOSEROWS)', desc: 'Picks columns 1 and 3 cleanly: CHOOSECOLS(A2:F20, 1, 3).' }
    ],
    formula: `=SEQUENCE(12, 1, 1, 1)  |  =RANDARRAY(5, 2, 1, 100, TRUE)\n=TAKE(A2:D100, 10)  |  =DROP(A2:D100, 1)\n=CHOOSECOLS(A2:F20, 1, 3)  |  =CHOOSEROWS(A2:F20, 1, 3)`,
    sampleInput: 'Top 5 sorted rows keeping only Columns 1 & 3',
    sampleOutput: '=TAKE(CHOOSECOLS(SORT(A2:D100,4,-1), 1, 3), 5)',
    trap: 'RANDARRAY recalculates whenever you edit any cell—Copy → Paste Values once test data is generated.'
  },
  {
    id: 'xl-stack-tocol-wrap',
    group: '2. Lookups & Arrays',
    name: '17. VSTACK, HSTACK, TOCOL/TOROW, WRAPROWS/COLS & EXPAND',
    badge: 'Stack & Reshape · PDF Page 2',
    what: 'Appends multiple sheets vertically (VSTACK) or horizontally (HSTACK), flattens tables to 1 column/row, wraps 1D vectors into grids, or pads shapes.',
    params: [
      { arg: 'array1, array2 (VSTACK / HSTACK)', desc: 'VSTACK stacks tables vertically (SQL UNION ALL); HSTACK joins side-by-side.' },
      { arg: 'array (TOCOL / TOROW)', desc: 'Flattens a 2D table into a single vertical column or horizontal row.' },
      { arg: 'vector, wrap_count (WRAPROWS / WRAPCOLS)', desc: 'Folds a 12-item vector into neat rows/cols of width 4.' },
      { arg: 'array, rows, [cols], [pad_with] (EXPAND)', desc: 'Grows an array to exact row/col size filling blanks with pad_with.' }
    ],
    formula: `=VSTACK(A2:C10, E2:G10)  |  =HSTACK(A2:A10, D2:D10)\n=TOCOL(A2:C10)  |  =TOROW(A2:C10)\n=WRAPROWS(A2:A12, 4)  |  =WRAPCOLS(A2:A12, 4)\n=EXPAND(A2:B5, 6, 4, "")`,
    sampleInput: '2 regional tables (A2:C10 & E2:G10)',
    sampleOutput: 'VSTACK combines both seamlessly into one continuous dynamic table',
    trap: 'When VSTACKing sheets of unequal widths, smaller rows pad with #N/A unless wrapped cleanly or expanded.'
  },
  {
    id: 'xl-let-lambda-scan',
    group: '2. Lookups & Arrays',
    name: '18. LET, LAMBDA, MAP, BYROW/BYCOL & REDUCE/SCAN',
    badge: 'Functional Excel · PDF Page 2',
    what: 'Names intermediate variables inside formulas (LET), builds reusable zero-VBA custom functions (LAMBDA), and loops over rows, columns, or running totals.',
    params: [
      { arg: 'name1, val1, ..., calc (LET)', desc: 'LET(x, A2*B2, x+10) calculates A2*B2 once instead of repeating it.' },
      { arg: 'param..., calculation (LAMBDA)', desc: 'Define inline logic =LAMBDA(x, x*2)(5) → 10 (or save in Name Manager).' },
      { arg: 'array, LAMBDA (MAP / BYROW / BYCOL)', desc: 'Applies your LAMBDA to every item (MAP), row (BYROW), or column (BYCOL).' },
      { arg: 'initial, array, LAMBDA(acc, v, ...)', desc: 'REDUCE returns ONE final accumulated value; SCAN spills every step (running totals!).' }
    ],
    formula: `=LET(x, A2*B2, x+10)  |  =LAMBDA(x, x*2)(5)\n=MAP(A2:A10, LAMBDA(x, x*2))\n=BYROW(A2:C10, LAMBDA(r, SUM(r)))  |  =BYCOL(A2:C10, LAMBDA(c, SUM(c)))\n=REDUCE(0, A2:A10, LAMBDA(a,v, a+v))  |  =SCAN(0, A2:A10, LAMBDA(a,v, a+v))`,
    sampleInput: 'A2:A4 = [10, 20, 30]',
    sampleOutput: 'REDUCE → 60 (single total)  |  SCAN → [10, 30, 60] (running total!)',
    trap: 'Keep helper LAMBDA functions inside LET or Name Manager when sharing with beginners for readability.'
  },

  // =========================================================================
  // GROUP 3: MATH, ROUNDING & COUNTING / STATS
  // =========================================================================
  {
    id: 'xl-sum-product',
    group: '3. Math & Stats',
    name: '19. SUM, PRODUCT & SUMPRODUCT',
    badge: 'Weighted Math · PDF Page 3',
    what: 'Adds numbers (SUM), multiplies numbers together (PRODUCT), and SUMPRODUCT multiplies paired columns row-by-row then sums them with zero helper columns.',
    params: [
      { arg: 'number1, [number2...]', desc: 'Ranges or cells to add (SUM) or multiply (PRODUCT).' },
      { arg: 'array1, [array2...] (SUMPRODUCT)', desc: 'All arrays MUST have the exact same row/column length! Multiplies item-by-item, then adds total.' }
    ],
    formula: `=SUM(B2:B100)\n=PRODUCT(B2:B5)\n=SUMPRODUCT(B2:B10, C2:C10)`,
    sampleInput: 'Qty B2:B3 = [2, 3]  |  Price C2:C3 = [100, 50]',
    sampleOutput: 'SUMPRODUCT → (2×100) + (3×50) = 350',
    trap: 'SUMPRODUCT throws #VALUE! immediately if array1 is B2:B10 (9 rows) and array2 is C2:C11 (10 rows)!'
  },
  {
    id: 'xl-int-trunc-math',
    group: '3. Math & Stats',
    name: '20. ABS, SIGN, INT vs TRUNC, MOD, QUOTIENT, POWER, SQRT, PI, RAND',
    badge: 'Core Math & Traps · PDF Page 3',
    what: 'Computes absolute value, +/- sign, integer division, remainder, exponents, square roots, pi, random values, and INT vs TRUNC integer conversions.',
    params: [
      { arg: 'ABS(num) / SIGN(num)', desc: 'ABS strips minus sign (-15 → 15); SIGN returns 1, 0, or -1.' },
      { arg: 'INT(num) vs TRUNC(num)', desc: 'INT rounds DOWN toward -∞ (-2.3 → -3); TRUNC chops decimal toward 0 (-2.3 → -2)!' },
      { arg: 'MOD(num, div) / QUOTIENT(num, div)', desc: 'MOD(17,5)=2 (remainder); QUOTIENT(17,5)=3 (integer part).' },
      { arg: 'POWER(n,p) / SQRT(n) / PI() / RAND() / RANDBETWEEN(lo,hi)', desc: '3^2=9; √81=9; 3.14159; RAND() 0..1; RANDBETWEEN(1,6) inclusive.' }
    ],
    formula: `=ABS(-15)  |  =SIGN(A2)  |  =INT(-2.3)  |  =TRUNC(-2.3)\n=MOD(17, 5)  |  =QUOTIENT(17, 5)\n=POWER(3, 2)  |  =SQRT(81)  |  =PI()  |  =RAND()  |  =RANDBETWEEN(1, 6)`,
    sampleInput: 'x = -2.3  |  Division = 17 ÷ 5',
    sampleOutput: 'INT(-2.3) → -3 vs TRUNC(-2.3) → -2  |  MOD → 2, QUOTIENT → 3',
    trap: 'INT and TRUNC only match on positive numbers—on negative values INT(-2.3) surprises people with -3!'
  },
  {
    id: 'xl-rounding',
    group: '3. Math & Stats',
    name: '21. ROUND, ROUNDUP, ROUNDDOWN, MROUND, CEILING & FLOOR',
    badge: 'Precision Rounding · PDF Page 3',
    what: 'Rounds numbers to exact decimal places (ROUND/UP/DOWN) or snaps values cleanly to any multiple like 5 or 10 (MROUND, CEILING.MATH, FLOOR.MATH).',
    params: [
      { arg: 'number, num_digits (ROUND/UP/DOWN)', desc: 'num_digits=2 keeps 2 decimals; 0 rounds to integer; -2 rounds to nearest 100.' },
      { arg: 'number, multiple (MROUND)', desc: 'Snaps to nearest multiple (47 to multiple 5 → 45).' },
      { arg: 'number, [significance] (CEILING.MATH / FLOOR.MATH)', desc: 'Always rounds UP (47 → 50) or DOWN (47 → 40) to nearest significance.' }
    ],
    formula: `=ROUND(B2, 2)  |  =ROUNDUP(B2, 0)  |  =ROUNDDOWN(B2, 0)\n=MROUND(47, 5)\n=CEILING.MATH(47, 10)  |  =FLOOR.MATH(47, 10)`,
    sampleInput: 'B2 = 47.234',
    sampleOutput: 'ROUND → 47.23 | MROUND(,5) → 45 | CEILING(,10) → 50 | FLOOR(,10) → 40',
    trap: 'Remember changing Display Format decimals in Home tab only hides digits—only ROUND() actually changes the stored math value!'
  },
  {
    id: 'xl-subtotal-aggregate',
    group: '3. Math & Stats',
    name: '22. SUBTOTAL (9 vs 109) & AGGREGATE',
    badge: 'Filtered Dashboards · PDF Page 3',
    what: 'Calculates totals ONLY across visible rows in filtered lists, unlike plain SUM. AGGREGATE adds an option to ignore errors inside ranges too!',
    params: [
      { arg: 'function_num (SUBTOTAL)', desc: '9 = SUM skipping filter-hidden rows; 109 = SUM skipping BOTH filtered AND manually hidden rows!' },
      { arg: 'function_num, options, array (AGGREGATE)', desc: 'function_num 9=SUM, 1=AVERAGE; options 6 = ignore error values (#N/A, #DIV/0!), 5 = ignore hidden rows.' },
      { arg: 'ref1 (D2:D100)', desc: 'Range containing values to summarize.' }
    ],
    formula: `=SUBTOTAL(9, D2:D100)\n=SUBTOTAL(109, D2:D100)\n=AGGREGATE(9, 6, D2:D100)`,
    sampleInput: 'D2:D5 = [100, 200(hidden), #N/A, 300]',
    sampleOutput: 'SUBTOTAL(109) skips hidden row  |  AGGREGATE(9,6) sums cleanly ignoring #N/A',
    trap: 'Using plain =SUM() at the bottom of a filtered Excel report is wrong—filtered-out rows still get added!'
  },
  {
    id: 'xl-count-family',
    group: '3. Math & Stats',
    name: '23. COUNT, COUNTA, COUNTBLANK, COUNTIF & COUNTIFS',
    badge: 'Counting & Audit · PDF Pages 3 & 5',
    what: 'Counts numbers only (COUNT), all non-empty cells (COUNTA), missing blanks (COUNTBLANK), or rows matching single/multiple conditions with wildcards.',
    params: [
      { arg: 'value1... (COUNT / COUNTA / COUNTBLANK)', desc: 'COUNT = numeric cells only; COUNTA = text + numbers; COUNTBLANK = empty cells.' },
      { arg: 'criteria_range, criteria (COUNTIF/S)', desc: 'Range + quoted rule ("East", ">="&E2, or wildcards "North*": *=any, ?=1 char, ~=escape).' },
      { arg: 'Duplicate Flagger', desc: '=COUNTIF(A:A, A2) > 1 returns TRUE whenever A2 appears 2+ times.' }
    ],
    formula: `=COUNT(A:A)  |  =COUNTA(A:A)  |  =COUNTBLANK(A:A)\n=COUNTIF(A:A, "East")  |  =COUNTIF(A:A, "North*")\n=COUNTIFS(A:A, "East", B:B, ">=100")\n=COUNTIF(A:A, A2) > 1`,
    sampleInput: 'A2:A4 = ["North1", "East", "North2"]  |  B2:B4 = [50, 120, 150]',
    sampleOutput: 'COUNTIF("North*") → 2  |  COUNTBLANK checks missing gaps',
    trap: 'Never use COUNT() on a text Employee ID column like "E101"—it returns 0! Use COUNTA() for non-empty text/IDs.'
  },
  {
    id: 'xl-sumif-averageif',
    group: '3. Math & Stats',
    name: '24. SUMIF / SUMIFS & AVERAGE / AVERAGEIF / AVERAGEIFS',
    badge: 'Conditional KPIs · PDF Pages 3 & 5',
    what: 'Adds or averages rows that pass 1 or multiple business criteria—notice SUMIFS and AVERAGEIFS flip the target range to the VERY FIRST argument!',
    params: [
      { arg: 'sum_range FIRST (SUMIFS / AVERAGEIFS)', desc: 'D:D comes FIRST, followed by pairs: range1, criteria1, range2, criteria2.' },
      { arg: 'range, criteria, [sum_range] (SUMIF / AVERAGEIF)', desc: 'In single-condition SUMIF/AVERAGEIF, the sum_range sits LAST!' },
      { arg: 'Range Alignment Rule', desc: 'Every criteria range MUST have exact same row/column length as sum_range (e.g. D2:D100 paired with A2:A100).' }
    ],
    formula: `=SUMIF(A:A, "East", D:D)\n=SUMIFS(D:D, A:A, "East", B:B, ">0")\n=AVERAGE(B:B)  |  =AVERAGEIF(A:A, "East", D:D)  |  =AVERAGEIFS(D:D, A:A, "East", B:B, ">0")`,
    sampleInput: 'A="East", B=150, D=5000',
    sampleOutput: 'SUMIFS adds D where A="East" AND B>0 cleanly',
    trap: 'SUMIFS(D2:D100, A2:A50, "East") fails with #VALUE! because the range lengths (99 vs 49 rows) do not align!'
  },
  {
    id: 'xl-max-large-rank',
    group: '3. Math & Stats',
    name: '25. MAX / MIN / MAXIFS / MINIFS & LARGE / SMALL / RANK.EQ',
    badge: 'Extremes & Ranking · PDF Page 3',
    what: 'Finds overall or conditional highest/lowest values, retrieves the exact Nth largest/smallest score (Top-2 / Top-3), and assigns ranks cleanly.',
    params: [
      { arg: 'max_range, range1, crit1... (MAXIFS / MINIFS)', desc: 'Just like SUMIFS: target value column goes FIRST, then criteria pairs.' },
      { arg: 'array, k (LARGE / SMALL)', desc: 'k = position (e.g. LARGE(B:B, 2) = 2nd highest salary!).' },
      { arg: 'number, ref, [order] (RANK.EQ)', desc: 'Ranks cell B2 against list B:B (order 0/omitted = highest is #1; 1 = lowest is #1).' }
    ],
    formula: `=MAX(B:B)  |  =MIN(B:B)\n=MAXIFS(D:D, A:A, "East")  |  =MINIFS(D:D, A:A, "East")\n=LARGE(B:B, 2)  |  =SMALL(B:B, 2)\n=RANK.EQ(B2, B:B)`,
    sampleInput: 'B2:B5 = [45000, 82000, 75000, 45000]',
    sampleOutput: 'MAX → 82000  |  LARGE(,2) → 75000  |  RANK.EQ(75000) → 2',
    trap: 'Two tied items in RANK.EQ get the same rank and skip the next rank (1, 2, 2, 4)—similar to SQL RANK()!'
  },
  {
    id: 'xl-median-stdev-correl',
    group: '3. Math & Stats',
    name: '26. MEDIAN, MODE.SNGL, STDEV.S / STDEV.P & CORREL',
    badge: 'Statistical Distribution · PDF Page 3',
    what: 'Measures true center without outlier skew (MEDIAN), most repeated value (MODE.SNGL), spread around average (STDEV), and relationship between 2 columns (CORREL).',
    params: [
      { arg: 'MEDIAN / MODE.SNGL(number1...)', desc: 'MEDIAN = 50% middle value (best for property prices/salaries!); MODE.SNGL = most frequent item.' },
      { arg: 'STDEV.S vs STDEV.P', desc: 'STDEV.S = Sample standard deviation (divide by n-1, default in analytics); STDEV.P = full Population.' },
      { arg: 'array1, array2 (CORREL)', desc: 'Returns Pearson correlation between -1.0 (opposite) and +1.0 (move together).' }
    ],
    formula: `=MEDIAN(B:B)  |  =MODE.SNGL(B:B)\n=STDEV.S(B2:B100)  |  =STDEV.P(B2:B100)\n=CORREL(B2:B100, C2:C100)`,
    sampleInput: 'Salaries = [30k, 40k, 45k, 500k]  |  Area vs Price',
    sampleOutput: 'MEDIAN = 42.5k (resists 500k outlier!)  |  CORREL = +0.89',
    trap: 'Use MEDIAN instead of AVERAGE whenever extreme luxury or executive outliers distort your average!'
  },
  {
    id: 'xl-percentile-frequency',
    group: '3. Math & Stats',
    name: '27. PERCENTILE.INC, QUARTILE.INC & FREQUENCY',
    badge: 'Quartiles & Bins · PDF Page 3',
    what: 'Finds exact percentile cutoffs (top 10% = 0.9), box-plot quartiles (Q1/Q2/Q3), and FREQUENCY buckets raw values into histogram bins.',
    params: [
      { arg: 'array, k (PERCENTILE.INC)', desc: 'k between 0 and 1 (e.g. 0.9 = 90th percentile cutoff).' },
      { arg: 'array, quart (QUARTILE.INC)', desc: 'quart = 0 (Min), 1 (Q1 25%), 2 (Median 50%), 3 (Q3 75%), 4 (Max).' },
      { arg: 'data_array, bins_array (FREQUENCY)', desc: 'Spills bin counts cleanly (counts <= bin1, between bin1..bin2, etc., plus overflow count!).' }
    ],
    formula: `=PERCENTILE.INC(B:B, 0.9)\n=QUARTILE.INC(B:B, 3)\n=FREQUENCY(B2:B100, E2:E6)`,
    sampleInput: 'k = 0.9 (Top 10% threshold)  |  quart = 3 (75th % Box Q3)',
    sampleOutput: 'FREQUENCY outputs 1 extra overflow bucket above highest bin!',
    trap: 'Notice FREQUENCY always returns (count of bins + 1) rows so values larger than the last bin aren’t dropped.'
  },

  // =========================================================================
  // GROUP 4: DATES, FINANCE, DATABASE & 12 PATTERNS
  // =========================================================================
  {
    id: 'xl-dates-time',
    group: '4. Dates, Finance & Patterns',
    name: '28. DATE, YEAR/MONTH/DAY, TODAY/NOW & TIME Functions',
    badge: 'Date & Time Core · PDF Page 4',
    what: 'Builds true Excel dates/times from separate numbers, pulls Year/Month/Day or Hour/Minute/Second out of timestamps, and inserts live TODAY/NOW values.',
    params: [
      { arg: 'year, month, day (DATE)', desc: 'DATE(2026, 10, 22) creates a real Excel serial date that sorts and calculates properly.' },
      { arg: 'YEAR / MONTH / DAY / HOUR / MINUTE / SECOND', desc: 'Extracts individual calendar/clock numbers from any timestamp cell.' },
      { arg: 'TODAY() / NOW() / TIME(hr, min, sec)', desc: 'Volatile live date (TODAY) or date + time (NOW) updating automatically on open/recalc.' }
    ],
    formula: `=DATE(2026, 10, 22)  |  =YEAR(A2)  |  =MONTH(A2)  |  =DAY(A2)\n=TODAY()  |  =NOW()\n=TIME(14, 30, 0)  |  =HOUR(A2)  |  =MINUTE(A2)  |  =SECOND(A2)`,
    sampleInput: 'A2 = 2026-10-22 14:30:00',
    sampleOutput: 'YEAR → 2026  |  MONTH → 10  |  HOUR → 14',
    trap: 'Don’t use TODAY() when stamping a permanent invoice date—use shortcut Ctrl + ; so the date does not change tomorrow!'
  },
  {
    id: 'xl-days-edate-eomonth',
    group: '4. Dates, Finance & Patterns',
    name: '29. DAYS, DATEDIF, EDATE & EOMONTH',
    badge: 'Durations & Month Shifts · PDF Page 4',
    what: 'Counts exact days or completed years between dates, shifts forward/back by exact months (EDATE), and jumps cleanly to month-end dates (EOMONTH).',
    params: [
      { arg: 'end_date, start_date (DAYS)', desc: 'Notice END comes FIRST! DAYS(B2, A2) = exact days between B2 and A2.' },
      { arg: 'start_date, end_date, unit (DATEDIF)', desc: 'START comes first! unit: "y"=full years, "m"=months, "d"=days.' },
      { arg: 'start_date, months (EDATE / EOMONTH)', desc: 'EDATE(A2, 3) shifts 3 months; EOMONTH(A2, 0) snaps to last day of current month!' }
    ],
    formula: `=DAYS(B2, A2)\n=DATEDIF(A2, B2, "y")\n=EDATE(A2, 3)\n=EOMONTH(A2, 0)`,
    sampleInput: 'A2 = 2024-03-10  |  B2 = 2026-10-22',
    sampleOutput: 'DATEDIF("y") → 2 yrs  |  EDATE(,3) → 2024-06-10  |  EOMONTH(,0) → 2024-03-31',
    trap: 'Check argument order carefully: DAYS puts end_date first, whereas DATEDIF puts start_date first (and won’t autocomplete!).'
  },
  {
    id: 'xl-workdays-week',
    group: '4. Dates, Finance & Patterns',
    name: '30. WEEKDAY, WEEKNUM, ISOWEEKNUM, NETWORKDAYS & WORKDAY',
    badge: 'Business Calendar · PDF Page 4',
    what: 'Identifies day of week or week number and calculates SLA due dates or business working days excluding weekends and custom holiday lists.',
    params: [
      { arg: 'serial_number, [return_type] (WEEKDAY / WEEKNUM)', desc: 'Pass return_type = 2 so Monday = 1 ... Sunday = 7! ISOWEEKNUM follows ISO Mon-start standard.' },
      { arg: 'start, end, [weekend], [holidays] (NETWORKDAYS / .INTL)', desc: 'Counts working days between dates. Use .INTL when weekend is NOT Sat–Sun (e.g. Fri–Sat = 7).' },
      { arg: 'start, days, [weekend], [holidays] (WORKDAY / .INTL)', desc: 'Finds target delivery date exactly N working days after start date.' }
    ],
    formula: `=WEEKDAY(A2, 2)  |  =WEEKNUM(A2, 2)  |  =ISOWEEKNUM(A2)\n=NETWORKDAYS(A2, B2, $H$2:$H$10)  |  =NETWORKDAYS.INTL(A2, B2, 7, $H$2:$H$10)\n=WORKDAY(A2, 10, $H$2:$H$10)  |  =WORKDAY.INTL(A2, 10, 7, $H$2:$H$10)`,
    sampleInput: 'Project Start → End with Holiday List $H$2:$H$10',
    sampleOutput: 'Automatically skips Sat/Sun + listed company holidays cleanly',
    trap: 'Always lock your holiday range ($H$2:$H$10) with F4 before dragging NETWORKDAYS or WORKDAY down!'
  },
  {
    id: 'xl-pmt-pv-fv-rate',
    group: '4. Dates, Finance & Patterns',
    name: '31. PMT, PV, FV, RATE & NPER (Time-Value Finance)',
    badge: 'Loans & Savings · PDF Page 4',
    what: 'Calculates loan EMIs (PMT), today’s value of cash flows (PV), future compounded balance (FV), implied interest rate (RATE), and payment count (NPER).',
    params: [
      { arg: 'rate', desc: 'Interest rate PER PERIOD (divide annual rate by 12 for monthly payments: 6%/12).' },
      { arg: 'nper', desc: 'Total payment periods (multiply years by 12 for monthly: 5*12 = 60).' },
      { arg: 'pmt / pv / [fv]', desc: 'Sign convention: money you PAY OUT is negative (-50000 or -1000); money received is positive.' }
    ],
    formula: `=PMT(6%/12, 5*12, -50000)\n=PV(6%/12, 60, -1000)  |  =FV(6%/12, 60, -1000)\n=RATE(60, -1000, 50000)  |  =NPER(6%/12, -1000, 50000)`,
    sampleInput: '6% annual loan · 5 years (60 months) · ₹50,000',
    sampleOutput: 'PMT → Monthly EMI (matching monthly rate & monthly nper!)',
    trap: 'Mismatching annual rate (6%) with monthly nper (60) is the #1 financial modeling error—rate and nper MUST match time units!'
  },
  {
    id: 'xl-npv-irr-xnpv',
    group: '4. Dates, Finance & Patterns',
    name: '32. NPV vs XNPV & IRR vs XIRR (Investment Analysis)',
    badge: 'Valuation · PDF Page 4',
    what: 'Evaluates investment profitability using Net Present Value or Internal Rate of Return—use XNPV / XIRR whenever cash flows arrive on irregular calendar dates.',
    params: [
      { arg: 'rate, value1, [value2...] (NPV)', desc: 'Assumes regular equal periods AND starts discounting from Period 1 (add initial t=0 cash flow outside!).' },
      { arg: 'rate, values, dates (XNPV)', desc: 'Uses exact real calendar dates directly (no t=0 workaround needed!).' },
      { arg: 'values, [dates] (IRR / XIRR)', desc: 'Finds discount rate where NPV=0. Requires at least one negative AND one positive cash flow.' }
    ],
    formula: `=NPV(10%, B2:B6) + B1\n=XNPV(10%, B2:B6, A2:A6)\n=IRR(B1:B6)\n=XIRR(B1:B6, A1:A6)`,
    sampleInput: 'B1 = -10000 (Year 0 initial outlay)  |  B2:B6 = Inflows',
    sampleOutput: 'Add B1 OUTSIDE NPV(10%, B2:B6) + B1 so t=0 isn’t wrongly discounted!',
    trap: 'Standard =NPV(10%, B1:B6) wrongly discounts your Day-0 investment by 1 period—always keep t=0 (+B1) outside NPV()!'
  },
  {
    id: 'xl-database-funcs',
    group: '4. Dates, Finance & Patterns',
    name: '33. Classic Database Functions (DCOUNT, DSUM, DAVERAGE, DGET)',
    badge: 'Criteria Block Queries · PDF Page 4',
    what: 'Queries structured tables using a dedicated 2-row header + criteria cell block (F1:F2). Handy for complex AND/OR criteria grids without nested *IFS.',
    params: [
      { arg: 'database', desc: 'Entire table range INCLUDING headers (A1:D100).' },
      { arg: 'field', desc: 'Quoted header name ("Sales" or "Name") or column position number.' },
      { arg: 'criteria', desc: 'Separate 2+ row block with matching header + filter rule (F1:F2).' }
    ],
    formula: `=DCOUNT(A1:D100, "Sales", F1:F2)\n=DCOUNTA(A1:D100, "Name", F1:F2)\n=DSUM(A1:D100, "Sales", F1:F2)\n=DAVERAGE(A1:D100, "Sales", F1:F2)\n=DGET(A1:D100, "Sales", F1:F2)`,
    sampleInput: 'A1:D100 table + F1="Region", F2="East"',
    sampleOutput: 'DSUM sums East Sales  |  DGET returns single unique matching record',
    trap: 'DGET returns #NUM! if 2 or more rows match your criteria block, and #VALUE! if 0 rows match!'
  },
  {
    id: 'xl-12-patterns',
    group: '4. Dates, Finance & Patterns',
    name: '34. All 12 Reusable Production Formula Patterns (Quick Checklist)',
    badge: 'Production Patterns · PDF Page 5',
    what: 'Combines everything from all 4 formula groups into the 12 exact everyday analyst patterns tested in practical tests and interviews.',
    params: [
      { arg: 'Patterns 1–4 (Lookups)', desc: 'XLOOKUP fallback, Left INDEX/MATCH, 2-Way INDEX/MATCH, Sorted Tier VLOOKUP(TRUE).' },
      { arg: 'Patterns 5–8 (Clean & Dedup)', desc: '2-Condition SUMIFS, Flag duplicates COUNTIF>1, Join Names TRIM(A2&" "&B2), Email Username TEXTBEFORE(A2,"@").' },
      { arg: 'Patterns 9–12 (Reports)', desc: 'Live SORT(FILTER(...)), Visible rows SUBTOTAL(9,...), Safe division IFERROR(A2/B2,0), Month text TEXT(A2,"mmm").' }
    ],
    formula: `=XLOOKUP(E2, A:A, C:C, "Not found")  |  =INDEX(A:A, MATCH(E2, B:B, 0))\n=INDEX(B2:F10, MATCH(H2,A2:A10,0), MATCH(H3,B1:F1,0))  |  =VLOOKUP(E2,$A$2:$B$10,2,TRUE)\n=SUMIFS(D:D, A:A, "East", B:B, ">=100")  |  =COUNTIF(A:A, A2) > 1\n=TRIM(A2 & " " & B2)  |  =TEXTBEFORE(A2, "@")\n=SORT(FILTER(A2:D100, D2:D100="East"), 4, -1)  |  =SUBTOTAL(9, D2:D100)\n=IFERROR(A2 / B2, 0)  |  =TEXT(A2, "mmm")`,
    sampleInput: 'All 12 PDF Page 5 Production Recipes',
    sampleOutput: 'Covers ~90% of daily data analyst Excel formula tasks',
    trap: 'Pattern #12 (=TEXT(A2,"mmm") → "Oct") returns plain TEXT—use MONTH(A2) or raw dates when sorting months Jan→Dec!'
  }
];
