# Section 5: Python Programming (156–205)

**Total:** 50 questions · **Format:** Easy spoken answer (keeping essential technical terms) + simple example + short Python code snippet.

---

## Tier 1 — Data Analysis Libraries: Pandas, NumPy & Visualization (Must-Know)

### A. Pandas Core & Data Manipulation

- [x] **185.** What is Pandas?
  - **Spoken Answer:** **Pandas** is Python's primary open-source library for **tabular data manipulation and analysis**. It gives you SQL- and Excel-like power in code using `Series` and `DataFrame` objects.
  - **Easy Example:** Loading a 500,000-row sales CSV, removing nulls, grouping revenue by city, and exporting a clean file in seconds.

- [x] **186.** What is a Pandas DataFrame?
  - **Spoken Answer:** A **DataFrame** is a **2-dimensional, labeled table** in Pandas with rows and columns—where different columns can hold different data types (text, integers, floats, dates), just like a SQL table or Excel sheet.
  - **Easy Example:** Storing employee records with `name` (string), `age` (int), and `salary` (float) in one table.
  - **Code Snippet:**
    ```python
    import pandas as pd
    df = pd.DataFrame({"name": ["Amit", "Neha"], "salary": [50000, 65000]})
    ```

- [x] **187.** What is a Pandas Series?
  - **Spoken Answer:** A **Series** is a **1-dimensional labeled array**—essentially a single column extracted from a DataFrame along with its index.
  - **Easy Example:** Selecting just the `salary` column (`df['salary']`) gives you a Pandas Series.
  - **Code Snippet:**
    ```python
    salaries = pd.Series([50000, 65000, 72000], name="salary")
    ```

- [x] **189.** How do you read a CSV file using Pandas?
  - **Spoken Answer:** You use `pd.read_csv()` and pass the file path—plus optional arguments like `encoding`, `parse_dates`, or `na_values` when cleaning messy files.
  - **Easy Example:** Loading an HR dataset from disk into a DataFrame called `df`.
  - **Code Snippet:**
    ```python
    df = pd.read_csv("employees.csv", parse_dates=["hire_date"])
    ```

- [x] **188.** What is the difference between loc and iloc?
  - **Spoken Answer:** `loc` selects rows and columns by their **label/name** (and its slice end is *inclusive*), while `iloc` selects purely by **integer position** starting at `0` (and its slice end is *exclusive*).
  - **Easy Example:** Use `df.loc[0:2, ['name', 'salary']]` when filtering by column names or conditions; use `df.iloc[0:3, 0:2]` when grabbing the first 3 rows and first 2 columns by position.
  - **Code Snippet:**
    ```python
    df.loc[df["dept"] == "Sales", ["name", "salary"]]  # Label / condition based
    df.iloc[0:5, 0:3]                                  # Position based (rows 0..4, cols 0..2)
    ```

- [x] **196.** What is data filtering in Pandas (and SettingWithCopyWarning)?
  - **Spoken Answer:** Data filtering extracts rows matching boolean rules using `&` (AND), `|` (OR), and `.isin()`. **Important trap:** if you plan to edit values in that filtered subset later, always chain **`.copy()`** to avoid Pandas' `SettingWithCopyWarning` or silently lost updates.
  - **Easy Example:** Filtering Finance/Sales staff earning over ₹60,000 into an independent copy before adding a bonus column safely.
  - **Code Snippet:**
    ```python
    filtered = df[(df["dept"].isin(["Finance", "Sales"])) & (df["salary"] > 60000)].copy()
    ```

- [x] **197.** What is data sorting?
  - **Spoken Answer:** Data sorting arranges rows in ascending or descending order by one or more columns using `sort_values()` (or by index using `sort_index()`).
  - **Easy Example:** Sorting departments from highest average salary down to lowest.
  - **Code Snippet:**
    ```python
    df_sorted = df.sort_values(by=["dept", "salary"], ascending=[True, False])
    ```

- [x] **190.** How do you handle missing values in Pandas?
  - **Spoken Answer:** First I inspect null counts with `df.isnull().sum()`, check *why* values are missing, and then either drop rows (`dropna()`), fill with a constant/median/mean (`fillna()`), or forward-fill (`ffill()`) for time-series data.
  - **Easy Example:** Filling missing `salary` cells with the department median instead of dropping valid employee rows.
  - **Code Snippet:**
    ```python
    df["salary"] = df["salary"].fillna(df["salary"].median())
    df_clean = df.dropna(subset=["employee_id"])
    ```

- [x] **191.** How do you remove duplicate records in Pandas?
  - **Spoken Answer:** You check duplicates with `duplicated().sum()` and remove them using `drop_duplicates()`—ideally specifying `subset=` for the unique business key and `keep='last'` or `'first'`.
  - **Easy Example:** Keeping only the latest record per `order_id` when duplicate rows exist.
  - **Code Snippet:**
    ```python
    df = df.drop_duplicates(subset=["order_id"], keep="last")
    ```

- [x] **192.** What is groupby() in Pandas?
  - **Spoken Answer:** `groupby()` follows a **Split-Apply-Combine** pattern—splitting rows into groups by a category, applying an aggregation (`sum`, `mean`, `count`, `.agg()`), and combining the summary into a new table, just like SQL `GROUP BY`.
  - **Easy Example:** Finding total headcount and average salary per department in one line.
  - **Code Snippet:**
    ```python
    summary = df.groupby("dept").agg(headcount=("emp_id", "count"), avg_sal=("salary", "mean"))
    ```

- [x] **193.** What is merge() in Pandas?
  - **Spoken Answer:** `pd.merge()` combines two DataFrames horizontally based on **matching key columns**—working just like SQL `INNER`, `LEFT`, `RIGHT`, and `OUTER` joins.
  - **Easy Example:** Joining an `orders` DataFrame with a `customers` DataFrame on `customer_id` using `how="left"`.
  - **Code Snippet:**
    ```python
    merged = pd.merge(orders, customers, on="customer_id", how="left")
    ```

- [x] **194.** What is concat() in Pandas?
  - **Spoken Answer:** `pd.concat()` **stacks DataFrames together** either vertically (`axis=0`, appending new rows like SQL `UNION ALL`) or horizontally (`axis=1`, adding columns side by side).
  - **Easy Example:** Stacking January, February, and March sales CSVs into one combined table.
  - **Code Snippet:**
    ```python
    full_q1 = pd.concat([jan_df, feb_df, mar_df], ignore_index=True)
    ```

- [x] **195.** What is the difference between merge and join?
  - **Spoken Answer:** `pd.merge()` is more flexible—it joins two DataFrames on **any columns or keys** (`on=`, `left_on=`, `right_on=`), whereas `df.join()` defaults to joining on **the DataFrame's index** for shorter syntax when indexes match.
  - **Easy Example:** Use `pd.merge(orders, users, on="user_id")` for normal column joins; use `df1.join(df2)` when both tables already share `user_id` as their index.
  - **Code Snippet:**
    ```python
    pd.merge(orders, users, on="user_id", how="inner")  # Joins on columns
    orders.set_index("user_id").join(users.set_index("user_id"))  # Joins on index
    ```

### B. NumPy, Visualization, EDA & Databases

- [x] **182.** What is NumPy?
  - **Spoken Answer:** **NumPy** (Numerical Python) is the core Python library for fast numerical and scientific computing—powering multidimensional arrays, **vectorized math**, and serving as the engine underneath Pandas and scikit-learn.
  - **Easy Example:** Multiplying 1 million price values by a tax rate instantly in one vectorized step without writing a slow `for` loop.

- [x] **183.** What is a NumPy array?
  - **Spoken Answer:** A NumPy `ndarray` is a **fixed-type, multidimensional grid of numbers** stored in contiguous memory, allowing ultra-fast element-wise math and slicing.
  - **Easy Example:** Storing a column of 10,000 salaries in an array to compute mean and standard deviation instantly.
  - **Code Snippet:**
    ```python
    import numpy as np
    arr = np.array([10, 20, 30, 40])
    print(arr * 1.1, arr.mean())
    ```

- [x] **184.** What is the difference between a Python list and a NumPy array?
  - **Spoken Answer:** A Python **list** can mix different data types (strings, numbers, booleans) and is flexible for general coding, but slow for heavy math. A **NumPy array** stores one single data type in contiguous memory, uses far less RAM, and supports fast **vectorized operations**.
  - **Easy Example:** `[1, "abc", True]` works in a Python list, while `np.array([1, 2, 3]) * 2` multiplies every number in one shot (a Python list `[1, 2, 3] * 2` duplicates the list instead!).

- [x] **198.** What is Matplotlib?
  - **Spoken Answer:** **Matplotlib** is Python's foundational 2D plotting library (`pyplot`). It gives you fine-grained control over every part of a chart—axes, titles, colors, annotations, and subplots.
  - **Easy Example:** Customizing chart titles, axis labels, and saving a clean PNG figure for a report.

- [x] **199.** What is Seaborn?
  - **Spoken Answer:** **Seaborn** is a statistical visualization library built **on top of Matplotlib** that integrates directly with Pandas DataFrames and makes attractive charts—like heatmaps, box plots, and pair plots—with very little code.
  - **Easy Example:** Plotting a full correlation matrix heatmap or salary box plot across departments in one line.
  - **Code Snippet:**
    ```python
    import seaborn as sns
    sns.boxplot(data=df, x="dept", y="salary")
    ```

- [x] **200.** How do you create a bar chart using Python?
  - **Spoken Answer:** You aggregate counts or totals by category (e.g., via `groupby` or `value_counts`), then plot with Matplotlib `plt.bar()` or Seaborn `sns.barplot()`, and always label the title and axes.
  - **Easy Example:** Plotting employee exits by department.
  - **Code Snippet:**
    ```python
    import matplotlib.pyplot as plt
    df["dept"].value_counts().plot(kind="bar", title="Headcount by Department")
    plt.show()
    ```

- [x] **201.** How do you create a histogram?
  - **Spoken Answer:** A histogram splits a continuous numeric column into **bins** to show its distribution shape (skewness, peaks, spread)—created easily with `plt.hist()` or `sns.histplot()`.
  - **Easy Example:** Checking how employee salaries or customer ages are distributed across ranges.
  - **Code Snippet:**
    ```python
    sns.histplot(df["salary"], bins=20, kde=True)
    plt.show()
    ```

- [x] **202.** How do you identify outliers using Python?
  - **Spoken Answer:** Visually I use a **box plot**, and mathematically I calculate the **IQR (Interquartile Range)** (`Q1 - 1.5*IQR` to `Q3 + 1.5*IQR`) or **Z-score** (`|z| > 3`) to flag extreme points for investigation.
  - **Easy Example:** Flagging unusually high order totals using IQR before deciding whether they are logging bugs or bulk orders.
  - **Code Snippet:**
    ```python
    q1, q3 = df["salary"].quantile([0.25, 0.75])
    iqr = q3 - q1
    outliers = df[(df["salary"] < q1 - 1.5*iqr) | (df["salary"] > q3 + 1.5*iqr)]
    ```

- [x] **203.** How do you perform EDA using Python?
  - **Spoken Answer:** I check shape and data types (`df.shape`, `df.info()`), inspect null and duplicate counts (`isnull().sum()`, `duplicated().sum()`), view summary statistics (`df.describe()`), and plot distributions and correlations to uncover anomalies and trends.
  - **Easy Example:** Running a 4-line health check right after loading any new CSV.
  - **Code Snippet:**
    ```python
    print(df.shape, df.isnull().sum())
    print(df.describe(include="all"))
    ```

- [x] **204.** How do you connect Python with SQL databases?
  - **Spoken Answer:** You open a database connection using a connector library (like `sqlite3`, `psycopg2` for PostgreSQL, or **SQLAlchemy** `create_engine`) and pull results straight into a Pandas DataFrame with `pd.read_sql()`.
  - **Easy Example:** Querying an orders table directly into Pandas instead of manually exporting CSVs.
  - **Code Snippet:**
    ```python
    from sqlalchemy import create_engine
    engine = create_engine("postgresql://user:pass@localhost:5432/company_db")
    with engine.connect() as conn:
        df = pd.read_sql("SELECT * FROM orders WHERE year = 2026", conn)
    ```

- [x] **205.** Explain a real-world Data Analytics project using Python (with pivot_table).
  - **Spoken Answer:** In a workforce or retention project, I load raw CSVs with **Pandas**, clean columns, compare before-and-after row counts during deduplication, build cross-tab summaries using **`groupby()` or `pd.pivot_table()`**, flag IQR outliers, and export clean **Seaborn** visuals or CSV tables for Power BI.
  - **Easy Example:** Summarizing exit rate (`mean` of `0/1` exit flag) across departments and cities in one `pd.pivot_table()` instead of building manual Excel pivots.
  - **Code Snippet:**
    ```python
    pivot = pd.pivot_table(df, values="exited", index="dept", columns="city", aggfunc="mean")
    ```

---

## Tier 2 — Python Core Language & Data Structures

### C. Variables, Data Types & Collections

- [x] **156.** What is Python?
  - **Spoken Answer:** Python is a high-level, **interpreted**, general-purpose programming language known for clean, readable syntax and a massive ecosystem of data, AI, and automation libraries.
  - **Easy Example:** Writing a 10-line Python script to merge 12 monthly CSVs that would take much longer in lower-level languages.

- [x] **157.** Why is Python used in Data Analytics?
  - **Spoken Answer:** Because it is easy to write, handles messy files and large datasets much faster than Excel, automates repetitive cleaning pipelines, and offers battle-tested libraries like **Pandas, NumPy, Matplotlib, Seaborn, and scikit-learn**.
  - **Easy Example:** Cleaning 500,000 rows in Pandas in two seconds where a spreadsheet would lag or crash.

- [x] **158.** What are the main features of Python?
  - **Spoken Answer:** Python is **easy to read**, **dynamically typed** (no need to declare variable types manually), **interpreted** (runs line by line), **cross-platform**, and backed by huge open-source libraries.
  - **Easy Example:** Assigning `x = 10` directly without writing `int x = 10;`, and running the same script on Windows or Linux.

- [x] **159.** What are Python variables?
  - **Spoken Answer:** A variable is a named label pointing to a value in memory so scripts stay readable and reusable. Always use clear **`snake_case` names** and never overwrite built-in Python names like `sum`, `list`, or `max`.
  - **Easy Example:** Storing `total_employees = 500` and `exits = 96` (not `sum = 96`, which breaks Python's `sum()` function!).
  - **Code Snippet:**
    ```python
    company = "BlinkIt"
    exit_rate_pct = round((96 / 500) * 100, 1)
    ```

- [x] **160.** What are Python data types?
  - **Spoken Answer:** The core built-in data types are **Numeric** (`int`, `float`), **Text** (`str`), **Boolean** (`bool`: `True`/`False`), **Sequence/Collection** (`list`, `tuple`, `set`, `dict`), and `NoneType` (`None`).
  - **Easy Example:** `500` (`int`), `19.2` (`float`), `"Finance"` (`str`), `True` (`bool`).

- [x] **161.** What is the difference between a list and a tuple?
  - **Spoken Answer:** Both are ordered collections, **but a `list` `[...]` is mutable** (you can add, edit, or delete items), while **a `tuple` `(...)` is immutable** (cannot be changed after creation, uses slightly less memory, and can be used as a dictionary key).
  - **Easy Example:** Store monthly sales items you will update in a `list`; store fixed RGB brand colors or `(latitude, longitude)` coordinates in a `tuple`.
  - **Code Snippet:**
    ```python
    my_list = [10, 20]; my_list.append(30)   # Mutable
    my_tuple = (18.52, 73.85)                # Immutable (Pune coords)
    ```

- [x] **162.** What is the difference between a set and a dictionary?
  - **Spoken Answer:** Both use curly braces `{}` and fast hash-table lookup, **but a `set` stores only unique single values** (like `{1, 2, 3}`), whereas **a `dictionary` stores `key: value` pairs** (like `{"HR": 5, "Sales": 16}`).
  - **Easy Example:** Use a `set` to find distinct department names; use a `dict` to map each department name to its exit count.
  - **Code Snippet:**
    ```python
    depts = {"HR", "Sales", "Finance"}                 # Unique items (set)
    exits = {"HR": 5, "Sales": 16, "Finance": 16}      # Key-value pairs (dict)
    ```

- [x] **163.** What is type casting?
  - **Spoken Answer:** Type casting is converting a value from one data type to another—using functions like `int()`, `float()`, `str()`, or in Pandas `astype()` and `pd.to_numeric()`—to fix text numbers or dates before math.
  - **Easy Example:** Converting `"500"` (string) into `500` (`int`) so you can calculate averages.
  - **Code Snippet:**
    ```python
    age = int("25")
    df["amount"] = pd.to_numeric(df["amount"], errors="coerce")
    ```

### D. Control Flow, Functions & Comprehensions

- [x] **164.** What are conditional statements?
  - **Spoken Answer:** Conditional statements decide which code runs based on `True`/`False` logic—essential in data pipelines for flagging anomalies, handling missing files, or validating data-quality thresholds automatically.
  - **Easy Example:** Triggering an alert if `missing_pct > 0.05`, or tagging an order as `"High Value"` when `amount > 10000`.

- [x] **165.** Explain if, elif and else.
  - **Spoken Answer:** `if` checks the first condition, `elif` (*else if*) checks backup conditions only if earlier ones were False, and `else` acts as the final catch-all when nothing above matched.
  - **Easy Example:** Assigning salary bands (`High`, `Mid`, `Entry`) based on salary thresholds.
  - **Code Snippet:**
    ```python
    if salary >= 80000: band = "High"
    elif salary >= 50000: band = "Mid"
    else: band = "Entry"
    ```

- [x] **166.** What are loops in Python?
  - **Spoken Answer:** Loops repeat a block of code automatically—ideal for looping over **multiple CSV files, API pages, or column names** (note: for math across DataFrame rows, prefer fast **vectorized Pandas/NumPy** operations over slow Python `for` loops!).
  - **Easy Example:** Looping over 12 monthly CSV paths via `Path("data").glob("*.csv")` to append them cleanly instead of loading files one by one.

- [x] **167.** What is the difference between for and while loops?
  - **Spoken Answer:** A `for` loop runs over a **known sequence or fixed number of items** (like every row or file in a list), while a `while` loop keeps running **as long as a condition remains `True`** (when you don't know upfront how many steps it will take).
  - **Easy Example:** Use `for file in csv_files:` for 12 files; use `while retries < 3:` when waiting for an API response.
  - **Code Snippet:**
    ```python
    for dept in ["HR", "Sales"]: print(dept)
    while count < 3: count += 1
    ```

- [x] **168.** What is the use of break and continue?
  - **Spoken Answer:** `break` **stops and exits the loop immediately**, whereas `continue` **skips only the rest of the current iteration** and jumps straight to the next loop item.
  - **Easy Example:** Inside a file loop, use `continue` to skip empty rows, and `break` to stop searching the moment you find a corrupted header.
  - **Code Snippet:**
    ```python
    for n in [1, -1, 2, 0]:
        if n < 0: continue  # Skips -1
        if n == 0: break    # Stops loop at 0
        print(n)
    ```

- [x] **169.** What is a function?
  - **Spoken Answer:** A function is a **reusable block of code** defined with `def` that takes inputs, performs a specific task, and usually sends back an output with `return`—keeping code clean and avoiding repetition (**DRY**).
  - **Easy Example:** Writing a `clean_text(s)` function once and applying it across five different text columns.
  - **Code Snippet:**
    ```python
    def clean_city(name):
        return name.strip().title()
    ```

- [x] **170.** What are function arguments?
  - **Spoken Answer:** Arguments are the **inputs passed into a function** when calling it—supporting **positional** arguments, **keyword** arguments (`sep=","`), **default** values, and flexible `*args` / `**kwargs`.
  - **Easy Example:** In `pd.read_csv("data.csv", sep=";")`, `"data.csv"` is positional and `sep=";"` is a keyword argument.
  - **Code Snippet:**
    ```python
    def calc_bonus(salary, rate=0.10):  # rate has a default argument
        return salary * rate
    ```

- [x] **171.** What is a lambda function (and Vectorization vs `.apply()`)?
  - **Spoken Answer:** A `lambda` is an **anonymous one-line function** handy inside `sorted()` or `.apply()` for custom logic—**however, for numeric or string columns in Pandas, avoid `.apply(lambda ...)` whenever direct vectorized math works**, because vectorization runs in C speed (10–100x faster!).
  - **Easy Example:** Writing `df["salary"] * 0.10` directly calculates bonuses across 500,000 rows in milliseconds, whereas `.apply(lambda x: x * 0.10)` loops row by row in Python.
  - **Code Snippet:**
    ```python
    df["bonus_fast"] = df["salary"] * 0.10                      # Preferred: vectorized!
    df["tag"] = df["dept"].apply(lambda d: d.split("-")[0])    # Use apply only for custom row logic
    ```

- [x] **172.** What is list comprehension?
  - **Spoken Answer:** List comprehension is a short, readable one-line syntax for creating a new list by transforming or filtering items from an existing iterable—often faster and cleaner than a multi-line `for` loop.
  - **Easy Example:** Stripping whitespace from every column name in one clean line.
  - **Code Snippet:**
    ```python
    clean_cols = [c.strip().lower() for c in df.columns]
    ```

- [x] **173.** What is dictionary comprehension?
  - **Spoken Answer:** Dictionary comprehension works just like list comprehension, except it builds a **`{key: value}` dictionary** in one concise line.
  - **Easy Example:** Creating a lookup mapping each department name to its character length or uppercase label.
  - **Code Snippet:**
    ```python
    dept_map = {d: d.upper() for d in ["hr", "sales", "it"]}
    ```

- [x] **174.** What is the difference between local and global variables?
  - **Spoken Answer:** A **local variable** is created inside a function and exists only while that function runs; a **global variable** is defined outside all functions and can be read anywhere in the file (though modifying globals inside functions is avoided to prevent bugs).
  - **Easy Example:** `tax_rate = 0.18` at the top of a script is global; `temp_total` inside `calc_bill()` is local.

- [x] **175.** What is recursion?
  - **Spoken Answer:** Recursion is when a function **calls itself** until hitting a **base case**—handy for tree/folder hierarchies, though in Python analytics iterative loops or **`Path.rglob("*.csv")`** are cleaner and avoid recursion depth limits.
  - **Easy Example:** Collecting CSVs nested inside unknown yearly/monthly subfolders (`Path("reports").rglob("*.csv")`), or computing hierarchical tree depth.
  - **Code Snippet:**
    ```python
    def factorial(n):
        return 1 if n <= 1 else n * factorial(n - 1)  # Base case prevents infinite recursion
    ```

---

## Tier 3 — Modules, Exceptions & File I/O

### E. Modules, Errors & Files

- [x] **176.** What are Python modules?
  - **Spoken Answer:** A module is simply a **single `.py` file** containing reusable functions, variables, or classes that you bring into another script using `import`.
  - **Easy Example:** Importing Python's built-in `math` or `datetime` module, or your own `cleaning_utils.py` file.

- [x] **177.** What are Python packages?
  - **Spoken Answer:** A package is a **folder grouping multiple related modules** together (often installed with `pip`), so big libraries stay neatly organized.
  - **Easy Example:** `pandas` and `scikit-learn` are packages made of many sub-modules like `sklearn.model_selection`.

- [x] **178.** What is exception handling?
  - **Spoken Answer:** Exception handling lets your program **catch runtime errors gracefully**—such as a missing file, bad data type, or division by zero—so an automated pipeline logs the issue instead of crashing halfway.
  - **Easy Example:** If one daily CSV is missing from a folder, logging a warning and moving on instead of breaking the whole automation.

- [x] **179.** Explain try, except and finally.
  - **Spoken Answer:** Code that might fail goes in `try`, fallback error handling runs in `except` if an error happens, and `finally` **always runs no matter what**—ideal for closing database connections or files cleanly.
  - **Easy Example:** Safely reading a CSV and always printing/closing resources at the end.
  - **Code Snippet:**
    ```python
    try:
        df = pd.read_csv("daily_data.csv")
    except FileNotFoundError:
        print("File missing—skipping today's run.")
    finally:
        print("Check finished.")
    ```

- [x] **180.** What is file handling?
  - **Spoken Answer:** File handling is reading (`"r"`), writing (`"w"`), or appending (`"a"`) external files on disk using Python's `with open(...)` **context manager** so files close safely even if an error interrupts the pipeline.
  - **Easy Example:** Appending each daily pipeline's timestamp and cleaned row count to `run_log.txt` for audit tracking.
  - **Code Snippet:**
    ```python
    with open("run_log.txt", "a") as f:
        f.write(f"Loaded {len(df)} clean rows\n")
    ```

- [x] **181.** What is the difference between read(), readline() and readlines()?
  - **Spoken Answer:** `read()` pulls the **entire file as one single string**, `readline()` reads **only one line at a time** (great for huge files to save RAM), and `readlines()` reads **all lines into a Python list of strings**.
  - **Easy Example:** Use `readline()` when inspecting just the header or processing a massive 5GB log file line by line.
  - **Code Snippet:**
    ```python
    with open("notes.txt") as f:
        first_line = f.readline()  # Reads 1 line only
    ```
