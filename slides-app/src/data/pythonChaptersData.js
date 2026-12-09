// Complete 11-Chapter Python Data Analytics Guide (Ch 01–11)
// Covers Core Python Data Mechanics + 4 Libraries (NumPy, Pandas, Matplotlib, Seaborn) + Capstone EDA Project

export const PYTHON_LIBRARIES = [
  {
    name: 'Core Python',
    role: 'Built-in Foundation (Ch 01–04)',
    accent: '#355070',
    importStmt: '# Built into Python — no pip install needed',
    note: 'Clean loops, comprehensions, memory-saving generators, and avoiding hidden copy bugs before touching large datasets.',
    highlights: [
      { name: 'for x in data', desc: 'Loops smoothly over lists, strings, dicts & files' },
      { name: '[x for x in ... if ...]', desc: 'One-line filter & transform comprehensions' },
      { name: '{k: v for ... zip()}', desc: 'Dictionary & Set comprehensions (auto-unique)' },
      { name: 'yield / (x for ...)', desc: 'Lazy generators that save RAM on big files' },
      { name: 'next(gen)', desc: 'Fetches one item at a time (single-use only!)' },
      { name: 'a.copy()', desc: 'Shallow copy prevents b = a mutation bugs' }
    ]
  },
  {
    name: '1. NumPy',
    role: 'Library #1 · Fast Math Arrays (Ch 05)',
    accent: '#2B5B84',
    importStmt: 'import numpy as np   # pip install numpy',
    note: 'Replaces slow Python loops with fixed-type C arrays that compute whole columns at once (vectorization).',
    highlights: [
      { name: 'np.array([...])', desc: 'Creates 1D vector, 2D matrix, or 3D tensor' },
      { name: 'zeros / ones / arange', desc: 'Quickly generates sequences & starter arrays' },
      { name: 'a + 10 / a * 2 / a > 1', desc: 'Vectorized bulk math — zero explicit loops' },
      { name: '.sum() / .mean()', desc: 'Instant totals and averages across arrays' },
      { name: '.max() / .min()', desc: 'Finds extreme values cleanly in one call' },
      { name: 'matrix / tensor', desc: 'Handles 2D grids & 3D multi-dimensional data' }
    ]
  },
  {
    name: '2. Pandas',
    role: 'Library #2 · Tables, Cleaning & I/O (Ch 06–08)',
    accent: '#4F775A',
    importStmt: 'import pandas as pd  # pip install pandas openpyxl',
    note: 'Your code-controlled spreadsheet. Loads messy CSV/Excel files, cleans nulls & duplicates, groups data, and exports reports.',
    highlights: [
      { name: 'head / info / describe', desc: 'Inspect shape, types, nulls & stats first' },
      { name: 'df[df["p"] > 500]', desc: 'Filter rows & select columns by name' },
      { name: 'isna / dropna / fillna', desc: 'Detect, remove, or impute missing values' },
      { name: 'rename / astype / str', desc: 'Fix column headers, types & whitespace' },
      { name: 'drop_duplicates()', desc: 'Stop duplicate rows from skewing averages' },
      { name: 'read_csv / to_excel', desc: 'Load/save CSVs, chunks & multi-sheet Excel' }
    ]
  },
  {
    name: '3. Matplotlib',
    role: 'Library #3 · Custom Base Plotting (Ch 09)',
    accent: '#C84B31',
    importStmt: 'import matplotlib.pyplot as plt  # pip install matplotlib',
    note: 'Low-level plotting engine behind Seaborn & Pandas. Gives 100% control over Figure, Axes, ticks, DPI & layout.',
    highlights: [
      { name: 'plt.plot() / scatter()', desc: 'Time trends & 2-variable relationships' },
      { name: 'plt.bar() / barh()', desc: 'Vertical & horizontal category comparisons' },
      { name: 'plt.hist() / boxplot()', desc: 'Distribution buckets & outlier detection' },
      { name: 'plt.subplots(1, 2)', desc: 'Side-by-side multi-chart layouts' },
      { name: 'title / xlabel / legend', desc: 'Clear labels for business presentations' },
      { name: 'savefig() before show()', desc: 'Export crisp high-DPI PNGs cleanly' }
    ]
  },
  {
    name: '4. Seaborn',
    role: 'Library #4 · Statistical EDA Charts (Ch 10–11)',
    accent: '#B45309',
    importStmt: 'import seaborn as sns  # pip install seaborn',
    note: 'Built on Matplotlib for DataFrames. Pass x, y, hue, data=df to spot correlations, means & outliers in one line.',
    highlights: [
      { name: 'sns.scatterplot(hue=...)', desc: 'Correlations + category color clusters' },
      { name: 'sns.lineplot()', desc: 'Trends with automatic mean & shaded band' },
      { name: 'sns.countplot()', desc: 'Category frequency & class imbalance' },
      { name: 'sns.barplot()', desc: 'Plots MEAN per category (not sum!) + CI' },
      { name: 'sns.boxplot()', desc: 'Group medians, spread & outliers side-by-side' },
      { name: 'sns.heatmap(corr)', desc: 'Color matrix of all numeric correlations' }
    ]
  }
];

export const CAPSTONE_DATASET = {
  file: 'gurgaon_real_estate.csv',
  role: 'Capstone EDA Dataset (Ch 11)',
  columns: [
    'price',
    'area',
    'rate_per_sqft',
    'bhk_count',
    'status',
    'rera_approval',
    'flat_type',
    'locality',
    'company_name'
  ]
};

export const PYTHON_CHAPTERS = [
  {
    id: '01',
    numLabel: 'Ch 01',
    seal: '循',
    shortTitle: 'Iterables & Loops',
    fullTitle: '1. Iterables & How Python Loops Over Data',
    tagline: 'Understanding why one simple for-loop works across lists, strings, dictionaries, and files',
    accent: '#355070',
    voiceSummary:
      'In data work, you almost never process just one number—you work with collections. Anything you can loop over with a for loop in Python is called an iterable: lists, strings, dictionaries, and even open files. Python automatically pulls one value at a time for you, so the exact same loop syntax works everywhere.',
    concepts: [
      {
        heading: 'What Is an Iterable? (In One Simple Sentence)',
        items: [
          '**The Core Problem:** Real data comes as collections of rows, names, or numbers—never just one isolated value.',
          '**One-Line Rule:** If you can loop over something using a `for` loop, it is an **iterable**.',
          '**Everyday Iterables:** `list`, `str` (character by character), `dict` (loops over keys by default), and open **files** (loops line by line).',
          '**What the `for` Loop Actually Does:** It pulls items one by one automatically—you never write `i = i + 1` counters by hand.'
        ]
      },
      {
        heading: 'Same Loop, Different Data + Intro to Lazy Iteration',
        items: [
          '**Looping a Dictionary:** `for key in record:` visits each key (`"name"`, `"age"`). Use `record.items()` when you need both key and value.',
          '**Looping a String:** `for ch in "data":` inspects one character at a time—handy for checking messy characters.',
          '**Peek Ahead — Generators:** Sometimes loading 10 million rows into memory crashes your laptop. Generators let you iterate one value at a time **without storing everything in RAM** (covered deeply in Ch 03).'
        ]
      }
    ],
    comparisonTable: {
      title: 'How Python Loops Over Common Iterables',
      headers: ['Data Type', 'Example Object', 'What Each Loop Step Gives You'],
      rows: [
        ['List', '[10, 20, 30]', 'Each element: 10, then 20, then 30'],
        ['String', '"data"', 'Each character: "d", "a", "t", "a"'],
        ['Dictionary', '{"name": "Ali", "age": 20}', 'Each key by default: "name", then "age"'],
        ['File Object', 'open("sales.csv")', 'One text line at a time without loading whole file']
      ]
    },
    labs: [
      {
        title: 'Iterating Over Lists, Strings, Dictionaries & Records',
        note: 'Notice how Python uses the exact same for-loop pattern regardless of which collection type you pass.',
        code: `# 1. Iterating over a List
scores = [10, 20, 30]
for x in scores:
    print(x)

# 2. Iterating over a String (character by character)
for ch in "data":
    print(ch)

# 3. Iterating over a Dictionary (keys by default, or .items() for key + value)
record = {"name": "Ali", "age": 20}
for key in record:
    print(key, "->", record[key])`
      }
    ]
  },
  {
    id: '02',
    numLabel: 'Ch 02',
    seal: '縮',
    shortTitle: 'Comprehensions',
    fullTitle: '2. List, Dictionary & Set Comprehensions',
    tagline: 'Clean one-line transformations, filtering, text cleaning, zip mapping, and when to skip them',
    accent: '#4F775A',
    voiceSummary:
      'Comprehensions let you build a brand-new list, dictionary, or set in a single clean line instead of writing an empty container and appending inside a for loop. You can transform text like strip and lower, filter with an if condition, pair two lists with zip, or remove duplicates using curly braces for a set comprehension. Keep them simple—switch back to a normal loop if nested logic gets hard to read.',
    concepts: [
      {
        heading: 'Transforming & Filtering Lists in One Clean Line',
        items: [
          '**Why Use Comprehensions?** Instead of 4 lines (`result = []` + `for` + `.append()`), you write `[expression for item in data]` — same logic, zero boilerplate noise.',
          '**Adding Filters (`if`):** `[x for x in numbers if x % 2 == 0]` keeps only matching rows.',
          '**Real Data Cleaning Pattern:** `[name.strip().lower() for name in names]` trims messy spaces and fixes capitalization across a list in one shot.'
        ]
      },
      {
        heading: 'Dictionary, Set & Nested Comprehensions (Plus When NOT to Use)',
        items: [
          '**Dictionary Comprehension (`zip` & filter):** `{item: price for item, price in zip(items, prices)}` pairs two lists into a dict; `{k: v for k, v in scores.items() if v >= 80}` filters records cleanly.',
          '**Set Comprehension (`{...}` without `:`):** `{x * x for x in values}` automatically **removes duplicates** because sets only keep unique items.',
          '**Nested Comprehension:** `[(x, y) for x in [1, 2] for y in [3, 4]]` builds pairs—use sparingly!',
          '**When NOT to Use Comprehensions:** Skip them whenever logic becomes hard to read, has side effects (like writing files/DB), or is tough to debug. **Readability always beats clever one-liners.**'
        ]
      }
    ],
    comparisonTable: {
      title: 'All 3 Comprehension Types at a Glance',
      headers: ['Type', 'Brackets', 'Key Feature', 'Data Analytics Use Case'],
      rows: [
        ['List Comprehension', '[ ... ]', 'Keeps order & duplicates', 'Clean column names / filter numbers'],
        ['Dict Comprehension', '{k: v ...}', 'Maps key → value pairs', 'Pair lists with zip() or filter scores'],
        ['Set Comprehension', '{x ...}', 'Auto-removes duplicates', 'Find unique transformed IDs/tags']
      ]
    },
    labs: [
      {
        title: 'List, Text Cleaning, Dict (zip) & Set Comprehensions',
        note: 'Compare the verbose loop against crisp List, Dictionary, and Set comprehensions.',
        code: `# 1. Loop vs List Comprehension
numbers = [1, 2, 3, 4, 5, 6]
squared = [x * x for x in numbers]
evens   = [x for x in numbers if x % 2 == 0]

# 2. Text Cleaning (Very common before analysis)
raw_names = [" Ali ", "Sara ", " JOHN"]
clean_names = [name.strip().lower() for name in raw_names]

# 3. Dictionary Comprehensions (Pairing with zip + Filtering)
items  = ["apple", "banana", "cherry"]
prices = [0.5, 0.3, 0.2]
price_dict = {item: price for item, price in zip(items, prices)}

scores = {"math": 80, "science": 90, "english": 75}
passed = {k: v for k, v in scores.items() if v >= 80}

# 4. Set Comprehension (Auto-removes duplicates) & Nested Pairs
values = [1, 2, 2, 3, 3, 4]
unique_squares = {x * x for x in values}      # {1, 4, 9, 16}
pairs = [(x, y) for x in [1, 2] for y in [3, 4]]`
      }
    ]
  },
  {
    id: '03',
    numLabel: 'Ch 03',
    seal: '生',
    shortTitle: 'Generators & yield',
    fullTitle: '3. Generators, yield & Lazy Evaluation',
    tagline: 'Producing one value at a time to process huge files without blowing up your RAM',
    accent: '#B45309',
    voiceSummary:
      'Normal lists store every single item in memory at the same time. Generators produce values lazily, one by one, only when you ask for the next item. You can create a generator using a function with the yield keyword, or with parentheses instead of square brackets—remember parentheses never make a tuple comprehension, they always make a generator. Watch out for the biggest trap: a generator is single-use and becomes empty after one pass.',
    concepts: [
      {
        heading: 'Why Generators Exist & Two Ways to Build Them',
        items: [
          '**The Core Idea:** A generator does **not** hold all values in memory at once. It pauses and hands you the next value only when asked (**lazy evaluation**).',
          '**Way 1 — Function with `yield`:** Replace `return` with `yield`. Every time a loop asks for the next item, the function resumes right after `yield`.',
          '**Way 2 — Generator Expression `(...)`:** Replace `[ ]` with `( )`: `(i for i in range(5))`. **Interview Trap:** Parentheses do **not** create a tuple comprehension—they create a generator!'
        ]
      },
      {
        heading: 'next(), Real File Streaming & The Single-Use Trap',
        items: [
          '**Manual Stepping with `next(gen)`:** Pulls one item at a time manually (`0`, then `1`, then `4`). Raises `StopIteration` when exhausted.',
          '**Best Real-World Use Case:** Streaming huge multi-GB log/CSV files line by line (`with open(path) as f: yield line.strip()`) without crashing RAM.',
          '**Critical Limitation (Single-Use!):** Once you loop through a generator or convert `list(gen)` once, it is **exhausted**. Calling `list(gen)` a second time returns `[]`!'
        ]
      }
    ],
    comparisonTable: {
      title: 'List Comprehension [...] vs Generator Expression (...)',
      headers: ['Feature', 'List [i for i in range(n)]', 'Generator (i for i in range(n))'],
      rows: [
        ['Memory Usage', 'High — stores all n values in RAM now', 'Tiny — generates 1 item on demand'],
        ['Reusable?', 'Yes — loop over it 100 times', 'No — exhausted after 1 full pass'],
        ['Indexing (x[0])', 'Supported (random access)', 'Not supported (must iterate / next())'],
        ['Best For', 'Small datasets needing reuse/sorting', 'Huge files & streaming data pipelines']
      ]
    },
    labs: [
      {
        title: 'yield Functions, Generator Expressions, File Streaming & Single-Use Proof',
        note: 'See how yield pauses state, how next() pulls items, and why the second list(gen) is empty.',
        code: `# 1. Generator function using yield
def get_numbers():
    for i in range(5):
        yield i

for x in get_numbers():
    print(x)

# 2. List vs Generator Expression (() is a generator, NOT tuple comprehension!)
nums_list = [i for i in range(5)]   # Stored in RAM
nums_gen  = (i for i in range(5))   # Lazy generator

# 3. Pulling values manually with next()
sq_gen = (x * x for x in range(3))
print(next(sq_gen))  # 0
print(next(sq_gen))  # 1
print(next(sq_gen))  # 4

# 4. Real File Reader (Memory safe for huge files)
def read_lines(filepath):
    with open(filepath) as file:
        for line in file:
            yield line.strip()

# 5. Single-Use Trap!
g = (x for x in range(3))
print(list(g))  # [0, 1, 2]
print(list(g))  # []  <-- Exhausted on second pass!`
      }
    ]
  },
  {
    id: '04',
    numLabel: 'Ch 04',
    seal: '写',
    shortTitle: 'Mutability & Copies',
    fullTitle: '4. Mutability, Shallow Copies & Hidden Bugs',
    tagline: 'Why assigning b = a silently mutates your original data—and how to copy safely',
    accent: '#C84B31',
    voiceSummary:
      'Many tough Python data bugs are not syntax errors—your data quietly changes somewhere you did not expect. Immutable types like integers, floats, strings, and tuples cannot be modified in place. Mutable types like lists, dictionaries, and sets can. Writing b equals a does not copy the list; both names point to the exact same object. Use dot copy for a shallow copy, and beware that functions can mutate mutable arguments you pass into them.',
    concepts: [
      {
        heading: 'Mutable vs Immutable + The b = a Alias Bug',
        items: [
          '**Immutable (Cannot Change In-Place):** `int`, `float`, `str`, `tuple` — modifying creates a brand-new object.',
          '**Mutable (Can Change In-Place):** `list`, `dict`, `set` — modifying changes the existing object directly.',
          '**The #1 Bug (`b = a`):** Writing `b = a` does **not** copy anything! Both `a` and `b` are just labels pointing to the **exact same list** in memory. `b.append(4)` changes `a` too!'
        ]
      },
      {
        heading: 'Shallow Copy (.copy()) & Hidden Function Mutations',
        items: [
          '**Safe Shallow Copy:** `b = a.copy()` creates a fresh outer container so adding/removing top-level items in `b` will **not** touch `a`.',
          '**Shallow Copy Catch:** In nested data like `{"marks": [80, 90]}`, `.copy()` copies the outer dict, **but the inner list is still shared** (use `copy.deepcopy()` if nested!).',
          '**Hidden Function Mutation:** Passing a list into `def add_item(items): items.append(10)` mutates the caller’s original `data` list silently. Always pass `data.copy()` if the caller still needs the clean original.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Mutable vs Immutable & Copy Behavior',
      headers: ['Pattern', 'What Happens in Memory', 'Affects Original?'],
      rows: [
        ['b = a (on a list)', 'Both variables point to the same list', 'YES — edits to b change a'],
        ['b = a.copy() (flat list)', 'New outer list created', 'NO — safe for 1-level lists/dicts'],
        ['rec.copy() (nested list inside dict)', 'Outer dict copied, inner list shared', 'YES — mutating inner list affects original'],
        ['def f(items): items.append(x)', 'Function receives reference to caller list', 'YES — caller list is mutated silently']
      ]
    },
    labs: [
      {
        title: 'Reference Alias Bug, .copy() Fix, Nested Catch & Function Mutation',
        note: 'Run these 4 snippets to see exactly when data shares memory vs stays isolated.',
        code: `# 1. The Classic Alias Bug (b = a shares the SAME list!)
a = [1, 2, 3]
b = a
b.append(4)
print("Buggy a:", a)  # [1, 2, 3, 4] <-- Changed unexpectedly!

# 2. Fix with Shallow Copy
a = [1, 2, 3]
b = a.copy()
b.append(4)
print("Safe a:", a, "| b:", b)  # a=[1,2,3], b=[1,2,3,4]

# 3. Shallow Copy Nested Catch
record = {"name": "Ali", "marks": [80, 90]}
copy_record = record.copy()
copy_record["marks"].append(100)  # Inner list is STILL shared!
print("Original marks:", record["marks"])  # [80, 90, 100]

# 4. Hidden Mutation Inside Functions
def add_item(items):
    items.append(10)

data = [1, 2, 3]
add_item(data)        # Mutates caller's list silently!
print("After func:", data)  # [1, 2, 3, 10]`
      }
    ]
  },
  {
    id: '05',
    numLabel: 'Ch 05',
    seal: '数',
    shortTitle: 'NumPy Arrays',
    fullTitle: '5. NumPy Basics, Vectorization & Multi-D Arrays',
    tagline: 'Library #1: Replacing slow Python loops with fast bulk math on numeric arrays',
    accent: '#2B5B84',
    voiceSummary:
      'NumPy is our first core library. Regular Python lists get slow and loop-heavy on large numbers because each item is stored separately with extra overhead. NumPy uses fixed-type arrays stored together in memory so you can do vectorized math—meaning data times 2 multiplies a million numbers at once with zero loops. You can also build matrices, tensors, and run sum, mean, max, and min instantly.',
    concepts: [
      {
        heading: 'Why NumPy Exists & Creating Arrays',
        items: [
          '**Problem with Python Lists:** Flexible for mixed types, but **slow**, **RAM-heavy**, and **loop-heavy** when doing math on thousands/millions of numbers.',
          '**What NumPy Gives You:** Fixed data-type `ndarray` arrays that run bulk C-speed math across the whole collection at once.',
          '**4 Everyday Constructors:** `np.array([10, 20, 30])`, `np.zeros(5)`, `np.ones(3)`, and `np.arange(1, 6)` (stop `6` is excluded → `1..5`).'
        ]
      },
      {
        heading: 'Vectorized Ops, Aggregations & 2D/3D Shapes',
        items: [
          '**Vectorized Math (Zero Loops):** `a + 10`, `a * 2`, or boolean comparisons `a > 1` apply to every element at once cleanly.',
          '**4 Must-Know Aggregations:** `a.sum()`, `a.mean()`, `a.max()`, `a.min()`.',
          '**2D & 3D Data:** `np.array([[1, 2], [3, 4]])` creates a **2D Matrix** (rows × cols); nesting 3 levels creates a **3D Tensor**.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Python List vs NumPy Array',
      headers: ['Feature', 'Python List', 'NumPy ndarray'],
      rows: [
        ['Element Types', 'Mixed (int, str, float together)', 'Fixed uniform type (much compact RAM)'],
        ['Multiply by 2', 'Needs a for-loop + .append()', 'data * 2 (one step, vectorized)'],
        ['Large Numerical Speed', 'Slow (Python loop overhead)', 'Very fast (compiled C loops underneath)'],
        ['Dimensions', 'Clunky nested lists', 'Native 1D, 2D Matrix, 3D+ Tensor']
      ]
    },
    labs: [
      {
        title: 'Arrays, Vectorized Operations, Stats & 2D/3D Tensors',
        note: 'Standard import alias is always import numpy as np.',
        code: `import numpy as np

# 1. Creating NumPy Arrays
a = np.array([10, 20, 30])
z = np.zeros(5)         # [0., 0., 0., 0., 0.]
o = np.ones(3)          # [1., 1., 1.]
r = np.arange(1, 6)     # [1, 2, 3, 4, 5]

# 2. Vectorized Operations (No loops needed!)
print(r * 2)            # [2, 4, 6, 8, 10]
print(r + 10)           # [11, 12, 13, 14, 15]
print(r > 2)            # [False, False, True, True, True]

# 3. Quick Statistical Aggregations
print("Sum:", a.sum(), "| Mean:", a.mean(), "| Max:", a.max(), "| Min:", a.min())

# 4. 2D Matrix & 3D Tensor
matrix = np.array([[1, 2], [3, 4]])
tensor = np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])`
      }
    ]
  },
  {
    id: '06',
    numLabel: 'Ch 06',
    seal: '表',
    shortTitle: 'Pandas DataFrames',
    fullTitle: '6. Pandas Basics — DataFrames, Inspection & Index',
    tagline: 'Library #2 (Part 1): A code-powered spreadsheet for real-world messy tabular data',
    accent: '#4F775A',
    voiceSummary:
      'Pandas is the #1 library in data analytics. Real data lives in messy tables full of missing values, mixed column types, and text. A Pandas DataFrame gives you rows, named columns, and a row index that keeps everything aligned—like Excel controlled by Python code. Before changing anything, always run head, info, and describe to inspect column names, data types, nulls, and summary stats.',
    concepts: [
      {
        heading: 'What a DataFrame Is & First-Look Inspection',
        items: [
          '**Why Pandas Solves Lists/Dicts Pain:** Lists of dicts get messy fast when columns have nulls or need group averages. A **DataFrame** keeps every column aligned automatically.',
          '**Build from a Dictionary:** `pd.DataFrame({"name": [...], "marks": [...]})` turns every dict key into a column.',
          '**Always Inspect First (3 Commands):** `df.head()` shows top 5 rows; `df.info()` shows columns, types & non-null counts; `df.describe()` summarizes numeric stats (count, mean, min, quartiles, max).'
        ]
      },
      {
        heading: 'Column Selection, loc vs iloc & Value Counts',
        items: [
          '**Single Column (`Series`):** `df["marks"]` returns 1 column with its index.',
          '**Multiple Columns (`DataFrame`):** `df[["name", "marks"]]` uses **double brackets** because you pass a Python list of column names.',
          '**`df.loc[]` vs `df.iloc[]` (Used Daily in Analysis):** `df.loc[row_label, "col"]` slices by **labels** (end is **inclusive**); `df.iloc[0:2, 0:2]` slices by **integer position** (end is **exclusive**).',
          '**Quick Category Counts (`value_counts()`):** `df["grade"].value_counts()` instantly counts how many times each category appears—plus **`Index`** keeps every row aligned across operations.'
        ]
      }
    ],
    comparisonTable: {
      title: 'First-Look Inspection & Slicing Commands',
      headers: ['Command', 'What It Answers', 'Example Insight'],
      rows: [
        ['df.head()', 'What do actual rows look like?', 'Spot weird formatting or column names'],
        ['df.shape', 'How big is the dataset?', '(rows, columns) tuple e.g. (3500, 9)'],
        ['df.info()', 'Are types wrong or values missing?', 'Sees "object" strings where numbers belong'],
        ['df.describe()', 'What is the numeric range & spread?', 'Checks mean, median (50%), min, max & outliers'],
        ['df.loc[] / df.iloc[]', 'Slice rows + cols by name vs position?', 'loc includes stop label; iloc excludes stop index'],
        ['df["col"].value_counts()', 'How frequent is each category?', 'Reveals dominant groups or rare typos immediately']
      ]
    },
    labs: [
      {
        title: 'Creating a DataFrame, Inspecting, Selecting, loc/iloc & value_counts()',
        note: 'Run head(), info(), describe(), loc/iloc, and value_counts() on every dataset before analysis.',
        code: `import pandas as pd

# 1. Build DataFrame from a Dictionary (each key becomes a column)
data = {
    "name":  ["Ali", "Sara", "John"],
    "marks": [85, 90, 78],
    "city":  ["HYD", "BLR", "HYD"]
}
df = pd.DataFrame(data)

# 2. First-Look Inspection (Never skip this!)
print(df.head())
df.info()
print(df.describe())

# 3. Selecting 1 Column (Series) vs Multiple Columns (DataFrame)
single_col = df["marks"]
subset_df  = df[["name", "marks"]]

# 4. loc (label-based, end inclusive) vs iloc (position-based, end exclusive)
print(df.loc[0:1, ["name", "marks"]])   # Rows 0 & 1 by label
print(df.iloc[0:2, 0:2])                # Rows 0..1, Cols 0..1 by position
print(df["city"].value_counts())        # Frequency per category`
      }
    ]
  },
  {
    id: '07',
    numLabel: 'Ch 07',
    seal: '浄',
    shortTitle: 'Pandas Clean & Filter',
    fullTitle: '7. Selecting, Filtering & Data Cleaning in Pandas',
    tagline: 'Library #2 (Part 2): Boolean filters, missing values, type casting, duplicates & .str cleaning',
    accent: '#2D6A4F',
    voiceSummary:
      'Before asking business questions, you must filter what matters and clean broken data—otherwise your numbers will lie. Filter rows using boolean conditions inside square brackets, wrapping multiple conditions in parentheses with an ampersand. Check nulls with isna dot sum, remove with dropna or fill with fillna, rename messy headers, cast string numbers with astype, drop duplicates, and clean categories using dot str dot lower dot strip.',
    concepts: [
      {
        heading: 'Row Filtering & Handling Missing Values (NaN)',
        items: [
          '**Single Filter:** `df[df["price"] > 500]` keeps only rows where the condition is `True`.',
          '**Multiple Conditions (Parens + `&` Trap!):** Write `df[(df["price"] > 500) & (df["rating"] >= 4)]`. **Always wrap each condition in `(...)`** and use `&` / `|` (never `and` / `or`!).',
          '**Finding Nulls:** `df.isna().sum()` counts missing values per column.',
          '**Fixing Nulls:** `df.dropna()` removes incomplete rows; `df["rating"].fillna(df["rating"].mean())` fills blanks using the column average (choose drop vs fill based on context!).'
        ]
      },
      {
        heading: 'Renaming, Types, Dates (.dt) & Feature Columns (np.where / apply)',
        items: [
          '**Clean Headers & Types Early:** `df.rename(columns={"Product Name": "product_name"})`, check `df.dtypes`, cast `df["price"].astype(float)`, and clean text with `df["category"].str.lower().str.strip()`.',
          '**Remove Duplicates:** `df.drop_duplicates()` stops repeated rows from inflating counts & averages.',
          '**Dates in Analysis (`pd.to_datetime` & `.dt`):** CSV dates load as text! Convert with `pd.to_datetime(df["order_date"])`, then extract `.dt.year`, `.dt.month`, and `.dt.day_name()`.',
          '**Conditional Columns (`np.where`, `pd.cut`, `.apply`):** Create business tiers (like SQL `CASE WHEN`): `np.where(df["price"] >= 500, "Premium", "Budget")`, `pd.cut(...)` buckets, or `.apply(lambda x: ...)`. '
        ]
      }
    ],
    comparisonTable: {
      title: '14 Must-Know Pandas Cleaning & Transformation Functions',
      headers: ['Purpose', 'Pandas Syntax', 'Purpose (Cont.)', 'Pandas Syntax'],
      rows: [
        ['View first rows', 'df.head()', 'Change data type', 'df["col"].astype(float)'],
        ['Dataset summary', 'df.info()', 'Remove duplicates', 'df.drop_duplicates()'],
        ['Statistical summary', 'df.describe()', 'String lower / strip', 'df["col"].str.lower().str.strip()'],
        ['Select / filter', 'df["col"] / df[condition]', 'Parse dates & parts', 'pd.to_datetime(col).dt.month'],
        ['Check / drop nulls', 'df.isna().sum() / dropna()', 'If/Else column', 'np.where(cond, val_t, val_f)'],
        ['Fill missing values', 'df.fillna(val)', 'Custom row transform', 'df["col"].apply(lambda x: ...)'],
        ['Rename columns', 'df.rename(columns={...})', 'Numeric bins/buckets', 'pd.cut(df["col"], bins=[...])']
      ]
    },
    labs: [
      {
        title: 'Filter, Nulls, Dedup, .str Clean, to_datetime (.dt) & np.where / apply',
        note: 'Covers all cleaning essentials plus real-world date parsing and conditional tier columns.',
        code: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "Product Name": [" Laptop ", "Mouse", "Mouse", "Phone"],
    "category":     [" Tech ", "TECH", "TECH", " tech"],
    "price":        ["1200", "25", "25", "700"],
    "rating":       [4.6, None, None, 4.3],
    "order_date":   ["2026-01-15", "2026-01-20", "2026-01-20", "2026-02-10"]
})

# 1. Rename columns, cast types & clean strings + duplicates
df = df.rename(columns={"Product Name": "product_name"})
df["price"]        = df["price"].astype(float)
df["product_name"] = df["product_name"].str.strip()
df["category"]     = df["category"].str.lower().str.strip()
df = df.drop_duplicates()

# 2. Inspect & fill missing rating values
print("Nulls:\n", df.isna().sum())
df["rating"] = df["rating"].fillna(df["rating"].mean())

# 3. Date Parsing (.dt) & Conditional Columns (np.where / pd.cut / apply)
df["order_date"]  = pd.to_datetime(df["order_date"])
df["order_month"] = df["order_date"].dt.month
df["order_day"]   = df["order_date"].dt.day_name()
df["tier"]        = np.where(df["price"] >= 500, "Premium", "Budget")
df["price_tax"]   = df["price"].apply(lambda p: round(p * 1.18, 2))

# 4. Multi-condition filter (always wrap each condition in parentheses!)
top_items = df[(df["price"] > 500) & (df["rating"] >= 4)]
print(top_items)`
      }
    ]
  },
  {
    id: '08',
    numLabel: 'Ch 08',
    seal: '入',
    shortTitle: 'I/O, Merge & Pivot',
    fullTitle: '8. CSV/Excel I/O, pd.merge, pd.concat & Pivot Tables',
    tagline: 'Library #2 (Part 3): File loading/exporting plus combining multi-file tables & 2D pivot summaries',
    accent: '#355070',
    voiceSummary:
      'Real-world data lives in multiple CSV and Excel files, and your job is to load, combine, summarize, and export clean results. When loading CSVs, know sep, skiprows, usecols, na_values, dtype, and chunksize. Combine multi-table data using pd dot merge like SQL joins, or stack monthly files vertically with pd dot concat like UNION ALL. Build fast 2D Excel summaries with pd dot pivot_table, and always pass index equals False when exporting.',
    concepts: [
      {
        heading: 'Smart File Loading (read_csv & read_excel)',
        items: [
          '**Always Inspect After Loading:** Immediately run `df.head()` and `df.info()` — never assume a file parsed right.',
          '**Fix Messy CSVs on Read:** `sep=";"` (custom delimiter), `skiprows=2` (skip title rows), `usecols=["name", "price"]` (save RAM), `na_values=["NA", "missing", "-"]` (convert fake text into real `NaN`), and `dtype={"price": float, "quantity": int}`.',
          '**Huge Files Safely:** `pd.read_csv("big.csv", chunksize=10000)` reads 10,000 rows per batch instead of crashing RAM.',
          '**Multi-Sheet Excel:** `pd.ExcelFile("data.xlsx").sheet_names` lists sheets; `pd.read_excel("data.xlsx", sheet_name="Sheet1")` loads a specific tab.'
        ]
      },
      {
        heading: 'Combining Tables (merge / concat), Pivot Tables & Exporting',
        items: [
          '**`pd.merge()` (SQL `JOIN` in Pandas):** `pd.merge(orders, customers, on="cust_id", how="left")` joins two tables horizontally by key (`inner`, `left`, `right`, `outer`).',
          '**`pd.concat()` (SQL `UNION ALL` in Pandas):** `pd.concat([jan_df, feb_df], ignore_index=True)` stacks monthly files vertically cleanly.',
          '**`pd.pivot_table()` (Excel Pivot in 1 Line):** `pd.pivot_table(df, values="sales", index="region", columns="month", aggfunc="sum")` creates a crisp 2D report.',
          '**Clean Exporting (`index=False` & `ExcelWriter`):** Always pass `index=False` in `to_csv()` / `to_excel()`; use `with pd.ExcelWriter("report.xlsx") as writer:` for multi-tab Excel, `mode="a"` to append, and `sep=";"` / `na_rep="NA"` for formatting.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Essential Pandas Read, Combine, Pivot & Export Options',
      headers: ['Goal', 'Method / Parameter', 'Example'],
      rows: [
        ['Semicolon CSV / skip headers', 'sep=";" / skiprows=2', 'pd.read_csv("data.csv", sep=";", skiprows=2)'],
        ['Map "-", "missing" & stream big CSV', 'na_values / chunksize', 'pd.read_csv("big.csv", na_values=["NA", "-"], chunksize=10000)'],
        ['Join 2 tables side-by-side (SQL JOIN)', 'pd.merge(..., how="left")', 'pd.merge(orders, users, on="user_id", how="left")'],
        ['Stack monthly CSVs vertically', 'pd.concat([...])', 'pd.concat([jan_df, feb_df], ignore_index=True)'],
        ['2D Excel-style summary table', 'pd.pivot_table(...)', 'pd.pivot_table(df, values="amt", index="dept", columns="yr", aggfunc="sum")'],
        ['Clean export & multi-sheet Excel', 'index=False / ExcelWriter', 'df.to_excel(writer, sheet_name="Sales", index=False)']
      ]
    },
    labs: [
      {
        title: 'CSV/Excel I/O, pd.merge, pd.concat, Pivot Table & Multi-Sheet Export',
        note: 'Combines Pages 21–26 file I/O with everyday analyst multi-table merging and pivoting.',
        code: `import pandas as pd

# --- 1. READING FILES SAFELY ---
df = pd.read_csv(
    "data.csv",
    sep=",",                           # Or sep=";" for semicolon CSVs
    skiprows=0,                        # Or skiprows=2 to skip messy header notes
    usecols=["name", "price", "quantity"],
    na_values=["NA", "missing", "-"],
    dtype={"price": float, "quantity": int}
)
df.head()
df.info()

# Streaming huge CSVs + reading Excel sheets
for chunk in pd.read_csv("data.csv", chunksize=10000):
    print("Loaded chunk rows:", len(chunk))
sheets = pd.ExcelFile("data.xlsx").sheet_names
df_s1  = pd.read_excel("data.xlsx", sheet_name="Sheet1")

# --- 2. COMBINING TABLES & PIVOT SUMMARIES (Used Daily in Analysis!) ---
orders    = pd.DataFrame({"order_id": [1, 2], "cust_id": [10, 20], "region": ["West", "South"], "sales": [500, 900]})
customers = pd.DataFrame({"cust_id": [10, 20], "segment": ["VIP", "Retail"]})

# SQL LEFT JOIN in Pandas
merged = pd.merge(orders, customers, on="cust_id", how="left")

# Stack two monthly DataFrames vertically (SQL UNION ALL)
stacked = pd.concat([orders, orders], ignore_index=True)

# 2D Excel-style Pivot Summary
summary_pivot = pd.pivot_table(merged, values="sales", index="region", columns="segment", aggfunc="sum", fill_value=0)

# --- 3. WRITING CLEAN RESULTS ---
df[["name", "price"]].to_csv("final_output.csv", index=False, na_rep="NA")
df.to_excel("clean_data.xlsx", index=False)

with pd.ExcelWriter("report.xlsx") as writer:
    merged.to_excel(writer, sheet_name="Orders", index=False)
    summary_pivot.to_excel(writer, sheet_name="PivotSummary")

# Custom delimiter / append CSV: df.to_csv("log.csv", mode="a", header=False, index=False, sep=";")`
      }
    ]
  },
  {
    id: '09',
    numLabel: 'Ch 09',
    seal: '画',
    shortTitle: 'Matplotlib Plots',
    fullTitle: '9. Matplotlib for Data Analysts (Full Plot Control)',
    tagline: 'Library #3: Anatomy, 6 chart types, subplots, styles & saving presentation visuals',
    accent: '#C84B31',
    voiceSummary:
      'Matplotlib is our third library and the foundation underneath Seaborn and Pandas plotting. Think of every chart in 3 parts: the Figure is the entire canvas, Axes is the plotting box, and Data is the lines, bars, or dots inside. Master the 6 core plots—line, scatter, bar, histogram, boxplot, and pie—plus labels, legends, subplots, styles like ggplot, and one golden rule: always call plt savefig before plt show, because show clears the canvas.',
    concepts: [
      {
        heading: 'Plot Anatomy & The 6 Must-Know Chart Types',
        items: [
          '**3-Layer Anatomy:** **Figure** (whole canvas) → **Axes** (actual chart area) → **Data** (lines, bars, points).',
          '**1. Line (`plt.plot`)** for trends over time; **2. Scatter (`plt.scatter`)** for relationships between two numbers (`s=`, `c=`, `alpha=`).',
          '**3. Bar (`plt.bar` / `barh`)** for category comparisons; **4. Histogram (`plt.hist(data, bins=30, edgecolor="black")`)** for numeric distributions.',
          '**5. Box Plot (`plt.boxplot`)** to spot outliers & spread; **6. Pie (`plt.pie(..., autopct="%1.1f%%")`)** strictly for 2–4 small categories.'
        ]
      },
      {
        heading: 'Presentation Polish, Subplots & The savefig() Gotcha',
        items: [
          '**Always Label Your Charts:** Call `plt.title()`, `plt.xlabel()`, `plt.ylabel()`, `plt.legend()` (paired with `label="..."`), and `plt.grid(True)`.',
          '**Size & Subplots:** `plt.figure(figsize=(8, 4), dpi=100)` sharpens visuals; `fig, axes = plt.subplots(1, 2, figsize=(10, 4))` puts charts side-by-side.',
          '**One-Line Themes & Controls:** `plt.style.use("ggplot")` (or `"seaborn-v0_8"`, `"dark_background"`), plus `xlim`/`ylim`/`xticks`/`yticks`.',
          '**Critical Gotcha:** Always run `plt.savefig("plot.png", bbox_inches="tight")` **BEFORE** `plt.show()` — `show()` clears the figure and would otherwise save a blank white image!'
        ]
      }
    ],
    comparisonTable: {
      title: 'Which Matplotlib Chart Should You Pick?',
      headers: ['Question You Want to Answer', 'Chart Type', 'Function'],
      rows: [
        ['How do sales trend over days/months?', 'Line Plot', 'plt.plot(x, y, marker="o")'],
        ['Do two numbers move together?', 'Scatter Plot', 'plt.scatter(x, y, alpha=0.7)'],
        ['Which category is biggest?', 'Bar / Horizontal Bar', 'plt.bar(cat, val) / plt.barh(...)'],
        ['How are values distributed?', 'Histogram', 'plt.hist(data, bins=30, edgecolor="black")'],
        ['Are there outliers & skew?', 'Box Plot', 'plt.boxplot(data)']
      ]
    },
    labs: [
      {
        title: 'Weekly Sales Trend, 6 Core Charts, Subplots & Safe PNG Export',
        note: 'Remember: savefig() always goes BEFORE plt.show()!',
        code: `import matplotlib.pyplot as plt
import numpy as np

plt.style.use("ggplot")

# 1. Multiple Lines + Axis Limits, Ticks, Grid, Legend & Safe PNG Export
days   = np.arange(1, 8)
sales  = [120, 150, 170, 160, 180, 200, 220]
sales2 = [100, 130, 145, 155, 170, 185, 210]

plt.figure(figsize=(6, 4), dpi=100)
plt.plot(days, sales,  color="red", linewidth=2, linestyle="--", marker="o", label="Product A")
plt.plot(days, sales2, marker="s", label="Product B")
plt.title("Weekly Sales Trend")
plt.xlabel("Day")
plt.ylabel("Revenue")
plt.xlim(1, 7)
plt.ylim(80, 240)
plt.xticks([1, 2, 3, 4, 5, 6, 7])
plt.yticks([100, 150, 200])
plt.grid(True)
plt.legend()
plt.savefig("weekly_sales.png", bbox_inches="tight")  # MUST come BEFORE plt.show()!
plt.show()

# 2. Side-by-Side Subplots + Scatter, Horizontal Bar, Histogram, Boxplot & Pie
categories = ["A", "B", "C"]
values     = [20, 35, 30]
fig, axes = plt.subplots(1, 2, figsize=(10, 4))
axes[0].scatter([1, 2, 3, 4], [10, 20, 15, 25], s=100, c="green", alpha=0.7)
axes[0].set_title("Scatter Plot")
axes[1].barh(categories, values)
axes[1].set_title("Horizontal Bar")
plt.show()

# 3. Distribution (Histogram), Outliers (Boxplot) & Pie Chart
dist_data = np.random.randn(1000)
plt.hist(dist_data, bins=30, edgecolor="black")
plt.show()
plt.boxplot(dist_data)
plt.show()
plt.pie([40, 35, 25], labels=["A", "B", "C"], autopct="%1.1f%%")
plt.show()`
      }
    ]
  },
  {
    id: '10',
    numLabel: 'Ch 10',
    seal: '統',
    shortTitle: 'Seaborn Analytics',
    fullTitle: '10. Statistical Visualization with Seaborn',
    tagline: 'Library #4: Understanding patterns in 1 line directly from Pandas DataFrames',
    accent: '#B45309',
    voiceSummary:
      'Seaborn is our fourth library, built on top of Matplotlib specifically for DataFrames and quick statistical exploration. Instead of passing raw arrays, almost every Seaborn plot follows one simple pattern: sns dot plot_name with x, y, optional hue for color groups, and data equals df. Master 6 essential plots: scatterplot, lineplot, countplot, barplot which shows the average not the sum, boxplot, and correlation heatmap. Use Seaborn first for fast insight, and Matplotlib when you need fine pixel control.',
    concepts: [
      {
        heading: 'The Analyst Mindset & Universal sns.plot(..., data=df) Syntax',
        items: [
          '**Why Both Exist:** **Seaborn** is for fast statistical insight (works straight with DataFrame column names); **Matplotlib** is for custom final pixel control.',
          '**One Universal Pattern:** Almost every Seaborn chart is `sns.plot_name(x="col1", y="col2", hue="group", data=df)`.',
          '**Quick Practice Dataset & Theme:** `df = sns.load_dataset("tips")` gives instant tabular data; `sns.set_theme(style="whitegrid")` styles everything cleanly.'
        ]
      },
      {
        heading: 'The 6 Seaborn Plots That Cover 95% of Analytics EDA',
        items: [
          '**1. `scatterplot`:** Relationship & clusters between 2 numeric columns (`hue="sex"` splits categories by color).',
          '**2. `lineplot`:** Auto-calculates the **mean** and confidence band so you see the clean trend, not noisy dots.',
          '**3. `countplot`:** Counts category frequency (spots class imbalance instantly; add `hue=` to split).',
          '**4. `barplot` (Interview Trap!):** Shows the **MEAN** (average) per category with a confidence bar—**NOT the sum**!',
          '**5. `boxplot`:** Shows median, spread & outliers side-by-side (e.g., `x="day", y="tip", hue="sex"`).',
          '**6. `heatmap`:** `sns.heatmap(df.corr(numeric_only=True), annot=True)` finds correlated/redundant numeric features fast.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Matplotlib vs Seaborn — Analyst Decision Guide (Pages 34–35 & 40)',
      headers: ['Dimension', 'Matplotlib (plt)', 'Seaborn (sns)'],
      rows: [
        ['Primary Strength', 'Full low-level layout & customization', 'Fast statistical exploration (EDA)'],
        ['Default Visuals', 'Basic (needs manual styling)', 'Clean & modern out of the box'],
        ['Statistics Built-In', 'Manual (you compute mean/CI)', 'Automatic (means, CI, correlations)'],
        ['Pandas DataFrames', 'Okay (pass df["col"] series)', 'Native (pass col names + data=df)'],
        ['When to Choose', 'Final polished dashboards & custom grids', 'Opening a new dataset & finding insights']
      ]
    },
    labs: [
      {
        title: 'All 6 Essential Seaborn EDA Plots + Correlation Heatmap',
        note: 'Notice how barplot computes mean automatically and corr(numeric_only=True) prevents string-column errors.',
        code: `import seaborn as sns
import matplotlib.pyplot as plt

sns.set_theme(style="whitegrid")
df = sns.load_dataset("tips")

# 1. Scatter Plot + hue category split
sns.scatterplot(x="total_bill", y="tip", hue="sex", data=df)
plt.show()

# 2. Line Plot (auto-mean) & 3. Count Plot (frequency)
sns.lineplot(x="size", y="tip", data=df)
plt.show()
sns.countplot(x="day", hue="sex", data=df)
plt.show()

# 4. Bar Plot (MEAN, not sum!) & 5. Multi-dimensional Box Plot
sns.barplot(x="day", y="total_bill", data=df)
plt.show()
sns.boxplot(x="day", y="tip", hue="sex", data=df)
plt.show()

# 6. Correlation Heatmap (Must-have for feature selection)
corr = df.corr(numeric_only=True)
sns.heatmap(corr, annot=True, cmap="coolwarm")
plt.show()`
      }
    ]
  },
  {
    id: '11',
    numLabel: 'Ch 11',
    seal: '実',
    shortTitle: 'Capstone EDA Project',
    fullTitle: '11. Capstone EDA Project: Gurgaon Real Estate Analysis',
    tagline: 'Combining Pandas, Matplotlib & Seaborn end-to-end to clean raw data and answer 10 business questions',
    accent: '#8B3A2B',
    voiceSummary:
      'In this final capstone project, we combine Pandas, Matplotlib, and Seaborn on a real Gurgaon Real Estate dataset to answer 10 business questions. Follow the 4-step analyst workflow every single time: first load and inspect with shape and info; second clean data by standardizing headers, stripping commas before casting numeric columns to integer, lowercasing categories, and dropping duplicates; third run idxmax, groupby mean and median, and scatterplots to answer all 10 business questions; and fourth summarize clear business insights.',
    concepts: [
      {
        heading: 'The 4-Step Real-World EDA Workflow (Pages 41–44)',
        items: [
          '**Step 1 — Load & Inspect:** Import `pandas`, `matplotlib.pyplot`, `seaborn`. Load `gurgaon_real_estate.csv` and inspect `df.head()`, `df.shape`, `df.info()` to catch strings hiding inside numeric columns.',
          '**Step 2 — Standardize Column Names:** `df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")` makes every header lowercase snake_case.',
          '**Step 3 — Fix Comma Numbers & Clean Text:** Strip commas from `"price"`, `"area"`, `"rate_per_sqft"` (`.astype(str).str.replace(",", "").astype(int)`), `.str.strip().str.lower()` on categories (`status`, `rera_approval`, `flat_type`), and call `df.drop_duplicates()`.',
          '**Step 4 — Mean vs Median Rule:** Compare skewed prices (`ready-to-move` vs `under-construction`, `rera_approval`) using **`.median()`** so extreme luxury flats do not distort the comparison!'
        ]
      },
      {
        heading: 'All 10 Business Questions & Key Findings (Pages 45–48)',
        items: [
          '**Q1–Q3 (Top Flat & Localities):** Use `df.loc[df["price"].idxmax()]` for the single costliest flat; `.groupby("locality")[col].mean().sort_values(ascending=False)` for top price & rate per sqft localities.',
          '**Q4–Q5 (Status & RERA Premium):** `.groupby("status")["price"].median()` and `.groupby("rera_approval")["price"].median()` reveal that Ready-to-Move and RERA-approved homes command higher trust premiums.',
          '**Q6–Q10 (Area, BHK, Property Type, Builders & Economies of Scale):** Check `bhk_count`, `flat_type`, and `company_name` via `.groupby(...)`, plus `sns.scatterplot` for `area vs price` & `area vs rate_per_sqft`.',
          '**Key Insight:** Larger homes cost more overall, **but are NOT always more expensive per sqft** — Apartments generally carry a higher rate/sqft than Plots and Floors!'
        ]
      }
    ],
    comparisonTable: {
      title: '10 Business Questions → Exact Code Mapping (Gurgaon Real Estate)',
      headers: ['#', 'Business Question', 'Core Technique Used'],
      rows: [
        ['Q1', 'Costliest single flat in dataset', 'df.loc[df["price"].idxmax()]'],
        ['Q2–Q3', 'Top locality by avg price & rate/sqft', 'groupby("locality")[col].mean().sort_values(ascending=False)'],
        ['Q4–Q5', 'Ready-to-move & RERA price premium', 'groupby("status" / "rera_approval")["price"].median()'],
        ['Q6 & Q10', 'How area impacts price & rate/sqft', 'sns.scatterplot(x="area", y="price" / "rate_per_sqft", data=df)'],
        ['Q7–Q9', 'Costliest BHK, flat_type & builders', 'groupby("bhk_count" / "flat_type" / "company_name")["price"].mean()']
      ]
    },
    labs: [
      {
        title: 'Complete End-to-End Gurgaon Real Estate EDA Pipeline (All 10 Questions)',
        note: 'Every cleaning step and all 10 business queries straight from the Capstone EDA guide.',
        code: `import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# 1. Load & Initial Inspection
df = pd.read_csv("gurgaon_real_estate.csv")
print(df.head())
print("Shape:", df.shape)
df.info()

# 2. Data Cleaning & Preparation
df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")

for col in ["price", "area", "rate_per_sqft"]:
    df[col] = df[col].astype(str).str.replace(",", "").astype(int)

for col in ["status", "rera_approval", "flat_type"]:
    df[col] = df[col].str.strip().str.lower()

df = df.drop_duplicates()

# Bonus Real-World Prep: Size Bucketing (pd.cut / np.where) & Category Counts
df["size_tier"]   = pd.cut(df["area"], bins=[0, 1200, 2200, 100000], labels=["Compact", "Standard", "Large"])
print("RERA Breakdown:\n", df["rera_approval"].value_counts())

# 3. Answering All 10 Business Questions + 2D Pivot Summary
q1_costliest   = df.loc[df["price"].idxmax()]
q2_top_loc     = df.groupby("locality")["price"].mean().sort_values(ascending=False)
q3_top_sqft    = df.groupby("locality")["rate_per_sqft"].mean().sort_values(ascending=False)
q4_status_med  = df.groupby("status")["price"].median()          # Median avoids outlier skew!
q5_rera_med    = df.groupby("rera_approval")["price"].median()
q7_bhk_avg     = df.groupby("bhk_count")["price"].mean()
q8_type_avg    = df.groupby("flat_type")["price"].mean()
q9_builder_top = df.groupby("company_name")["price"].mean().sort_values(ascending=False)

# Executive 2D Pivot Table: Median Price across Locality x BHK
loc_bhk_pivot  = pd.pivot_table(df, values="price", index="locality", columns="bhk_count", aggfunc="median")

# Q6 & Q10: Visual correlation & economies-of-scale check
sns.scatterplot(x="area", y="price", data=df)
plt.title("Area (sqft) vs Property Price")
plt.show()

sns.scatterplot(x="area", y="rate_per_sqft", data=df)
plt.title("Area (sqft) vs Rate per Sqft")
plt.show()`
      }
    ]
  }
];
