# Section 2: Data Analytics Fundamentals (41–75)

**Total:** 35 questions · **Format:** Easy spoken answer (keeping essential technical terms) + simple example + small code/formula snippet where useful.

---

## Tier 1 — Core Analytics, Roles & Data Quality (High Frequency)

### A. Core Concepts & Role Distinctions

- [x] **41.** What is Data Analytics?
  - **Spoken Answer:** Data Analytics is the process of collecting, cleaning, and examining raw data to find patterns, answer questions, and help a business make smarter decisions instead of guessing.
  - **Easy Example:** Checking six months of store orders to find out which marketing channel brings customers who actually come back.

- [x] **42.** What are the different types of Data Analytics?
  - **Spoken Answer:** There are four main stages that move from past facts to future action: **Descriptive** (*what happened?*), **Diagnostic** (*why did it happen?*), **Predictive** (*what will happen?*), and **Prescriptive** (*what action should we take?*).
  - **Easy Example:** For website sales: tracking total monthly revenue (**Descriptive**), finding a drop came from a mobile checkout bug (**Diagnostic**), forecasting next month's churn (**Predictive**), and recommending a targeted discount to keep those users (**Prescriptive**).

- [x] **43.** Explain Descriptive Analytics.
  - **Spoken Answer:** Descriptive Analytics summarizes historical data using totals, averages, and dashboards to show **what already happened** in the business. It is the foundation of everyday reporting and KPI tracking.
  - **Easy Example:** A monthly Power BI dashboard showing total sales by region and overall employee exit rate (like my BlinkIt HR Dashboard showing 96 exits out of 500 employees).
  - **Mini Snippet (SQL):**
    ```sql
    SELECT region, SUM(sales_amount) AS total_sales
    FROM orders
    GROUP BY region;
    ```

- [x] **44.** Explain Diagnostic Analytics.
  - **Spoken Answer:** Diagnostic Analytics digs deeper into historical data—using **drill-downs**, slicing, filtering, and root-cause analysis—to explain **why something happened**.
  - **Easy Example:** Noticing overall orders dropped by 15%, then slicing the data by device and discovering the drop happened only on iOS because of a checkout bug.
  - **Mini Snippet (SQL):**
    ```sql
    SELECT device_type, COUNT(*) AS orders
    FROM orders
    WHERE order_date >= '2026-11-01'
    GROUP BY device_type;
    ```

- [x] **45.** Explain Predictive Analytics.
  - **Spoken Answer:** Predictive Analytics uses historical patterns, statistical modeling, and Machine Learning to forecast **what is likely to happen next**.
  - **Easy Example:** Looking at past user login activity and support tickets to predict which subscription customers are most likely to cancel next month.

- [x] **46.** Explain Prescriptive Analytics.
  - **Spoken Answer:** Prescriptive Analytics goes one step beyond forecasting—it uses optimization and business rules to recommend **the best action to take** for a better outcome.
  - **Easy Example:** Not just predicting which grocery items will go unsold before expiry, but automatically recommending a 20% discount two days early to clear stock and protect profit.

- [x] **47.** What is the difference between Data Analytics and Data Science?
  - **Spoken Answer:** Data Analytics focuses on inspecting existing data—using SQL, Excel, Python, and BI dashboards—to explain today's business questions. Data Science goes further into advanced statistics, **Machine Learning**, and algorithms to build automated models that predict future outcomes.
  - **Easy Example:** A Data Analyst finds out why customer churn spiked last quarter; a Data Scientist builds an ML model inside the app that scores churn risk automatically every night.

- [x] **48.** What is the difference between Data Analyst and Business Analyst?
  - **Spoken Answer:** Both solve business problems, but a Data Analyst spends more time hands-on with raw data—querying databases in SQL, cleaning datasets in Python or Power Query, and building dashboards. A Business Analyst acts more as the bridge between business stakeholders and technical teams—gathering requirements, mapping processes, and shaping operational strategy.
  - **Easy Example:** The Business Analyst meets stakeholders to define what "customer retention" means for a new feature; the Data Analyst writes the SQL queries and builds the retention dashboard.

- [x] **75.** Explain the complete Data Analytics lifecycle.
  - **Spoken Answer:** I follow a repeatable six-step lifecycle: **1. Clarify** the business question and KPIs, **2. Gather** raw data from sources, **3. Clean** and validate nulls, duplicates, and types, **4. Explore (EDA)** to spot distributions and anomalies, **5. Analyze** using statistical checks or models, and **6. Present** simple, actionable recommendations to stakeholders.
  - **Easy Example:** In my BlinkIt HR Dashboard, I defined exit KPIs first, pulled 500+ employee rows, set up Power Query and VBA cleaning rules, explored attrition across departments, analyzed exit reasons, and built a one-click visual report for HR.

---

### B. Data Types, Cleaning & EDA

- [x] **49.** What is structured data?
  - **Spoken Answer:** Structured data is data organized into a fixed **schema** of rows and columns, making it easy to store in relational SQL tables and spreadsheets.
  - **Easy Example:** A customer transaction log with fixed columns like `customer_id`, `order_date`, `amount`, and `status`.

- [x] **50.** What is unstructured data?
  - **Spoken Answer:** Unstructured data has no predefined row-and-column format or fixed schema, so it cannot fit neatly into a standard SQL table without processing first.
  - **Easy Example:** Customer support call audio recordings, product review paragraphs, PDFs, and images.

- [x] **51.** What is semi-structured data?
  - **Spoken Answer:** Semi-structured data sits in between—it doesn't follow rigid relational table columns, but it uses **tags or key-value pairs** to keep information organized and readable by machines.
  - **Easy Example:** Website event logs or API responses stored in JSON or XML format.
  - **Mini Snippet (JSON):**
    ```json
    { "id": 12345, "action": "click", "tags": ["web_app", "checkout"] }
    ```

- [x] **56.** What is a dataset?
  - **Spoken Answer:** A dataset is a structured collection of related data—usually organized as a single table or set of linked files—where each **row** represents one observation (record) and each **column** represents one attribute (feature).
  - **Easy Example:** A CSV table of 500 employee records where each row is one employee and columns hold `department`, `salary`, `tenure`, and `exit_flag`.

- [x] **52.** What is data cleaning?
  - **Spoken Answer:** Data cleaning is fixing errors in raw data before analysis—removing duplicates, handling missing values and **outliers**, correcting wrong data types, and standardizing messy text.
  - **Easy Example:** Merging `"Mumbai"` and `"Bombay"`, fixing `"Meet"` vs `"Meets Expectations"`, and trimming extra spaces before building Pivot Tables.
  - **Mini Snippet (Python/Pandas):**
    ```python
    df['city'] = df['city'].str.strip().replace({'Bombay': 'Mumbai'})
    df = df.drop_duplicates()
    ```

- [x] **53.** Why is data preprocessing important?
  - **Spoken Answer:** Because of **"Garbage In, Garbage Out."** Even the cleanest SQL query or best-looking Power BI chart will produce wrong decisions if the underlying data has duplicates, wrong data types, or unaddressed nulls.
  - **Easy Example:** If 100 duplicate order rows stay in a table, total revenue looks inflated—so leadership might think a campaign succeeded when it actually lost money.

- [x] **66.** What is an outlier?
  - **Spoken Answer:** An outlier is a value sitting far outside the normal range, usually spotted using **IQR** (interquartile range) or **Z-score**. You should **always investigate before deleting** it—because it could be a logging error or an important real-world edge case.
  - **Easy Example:** Most customer orders are around ₹500, and one order is ₹50,000—before filtering it out, check whether it's a typo (extra zeros) or a real bulk corporate buyer.
  - **Mini Snippet (Python IQR check):**
    ```python
    q1, q3 = df['amount'].quantile([0.25, 0.75])
    iqr = q3 - q1
    outliers = df[(df['amount'] < q1 - 1.5*iqr) | (df['amount'] > q3 + 1.5*iqr)]
    ```

- [x] **67.** What is missing data?
  - **Spoken Answer:** Missing data happens when values are blank or `NULL` in a dataset. Instead of blindly deleting rows, you check **why** they are missing—then decide whether to drop them, flag them as `"Unknown"`, or **impute** them using the mean, **median** (safer when skewed), or forward-fill.
  - **Easy Example:** If `exit_date` is blank for active employees, that's normal—you keep them. If `salary` is missing on a few rows, filling with the median keeps your average from getting skewed.
  - **Mini Snippet (Python/Pandas):**
    ```python
    df['salary'] = df['salary'].fillna(df['salary'].median())
    ```

- [x] **68.** How do you handle duplicate records?
  - **Spoken Answer:** First, I define the **unique business key** (like `order_id` + `product_id`) and check whether extra rows are exact copies or real status updates. Then I keep only one clean master record using SQL `ROW_NUMBER()` with `PARTITION BY` or Python `drop_duplicates()`, and compare before-and-after row counts.
  - **Easy Example:** If a payment retry logged two rows for the same `order_id`, I keep the latest completed row instead of counting the order twice.
  - **Mini Snippet (SQL):**
    ```sql
    WITH ranked AS (
      SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) AS rn
      FROM orders
    )
    SELECT * FROM ranked WHERE rn = 1;
    ```

- [x] **55.** What is Exploratory Data Analysis (EDA)?
  - **Spoken Answer:** EDA is the first check you run on a new dataset—using summary statistics (`mean`, `median`, `min`, `max`, null counts) and quick charts (histograms, scatter plots, box plots) to understand distributions, spot anomalies, and uncover early relationships before formal modeling.
  - **Easy Example:** Running `df.info()` and `df.describe()` plus a quick histogram on employee salaries to spot skewed ranges and missing ages before building an HR report.
  - **Mini Snippet (Python/Pandas):**
    ```python
    print(df.isnull().sum())
    print(df.describe())
    ```

- [x] **54.** What is data visualization?
  - **Spoken Answer:** Data visualization translates raw numbers into clear, honest charts—picking the right visual for the question (**bar** for categories, **line** for time trends, **histogram/box plot** for spread, **scatter** for correlations) while avoiding misleading tricks like truncated bar axes or overcrowded 10-chart pages.
  - **Easy Example:** Turning a 500-row HR spreadsheet into two clean bar charts starting at zero on the axis so management spots top exit departments accurately in five seconds.

---

## Tier 2 — Business Metrics, Storage Pipelines & Statistics

### C. Business Metrics & KPIs

- [x] **62.** What is a KPI?
  - **Spoken Answer:** A **KPI (Key Performance Indicator)** is a core, high-priority metric tied directly to a critical business goal. It tells leadership whether the company is actually winning or missing its target.
  - **Easy Example:** **Monthly Recurring Revenue (MRR)**, **30-day customer retention**, or **employee attrition rate** for HR.

- [x] **63.** What is a business metric?
  - **Spoken Answer:** A business metric is any measurable number used to track a specific day-to-day activity or process. Every KPI is a business metric, **but** only the most goal-critical metrics are KPIs.
  - **Easy Example:** Daily website visits or email open rate are business **metrics** (useful for tracking activity), whereas checkout conversion rate is a **KPI** tied directly to revenue.

---

### D. Data Storage & Pipelines

- [x] **57.** What is a data warehouse (and SCD Type 1 vs Type 2)?
  - **Spoken Answer:** A data warehouse is a central analytics repository using **schema-on-write** (data is cleaned and modeled before loading from CRM, ERP, and billing). To track changing attributes—like a customer moving cities—warehouses use **Slowly Changing Dimensions (SCD)**: **Type 1** overwrites the old value, while **Type 2** adds a new versioned row with dates to preserve full history.
  - **Easy Example:** If an employee moves from Pune to Bengaluru, **SCD Type 1** replaces `"Pune"` (losing past history), whereas **SCD Type 2** closes the Pune row (`end_date = 2026-06-30`) and opens an active Bengaluru row.
  - **Mini SCD Concept:**
    ```text
    SCD Type 1: Overwrites old value  (Simple, no history)
    SCD Type 2: Adds new row + valid_from / valid_to / is_current  (Full audit history)
    ```

- [x] **58.** What is a data lake?
  - **Spoken Answer:** A data lake is a massive storage pool that uses **schema-on-read**—holding raw structured, semi-structured, and unstructured data in its native format until needed for ML or analytics.
  - **Easy Example:** An AWS S3 bucket storing raw CSV exports, JSON website logs, PDF invoices, and customer support audio files all together.

- [x] **59.** What is ETL?
  - **Spoken Answer:** **ETL (Extract, Transform, Load)** pulls raw data, cleans and reshapes it on a staging server *first*, and then loads the clean tables into the warehouse. It is ideal when sensitive data needs masking before storage.
  - **Easy Example:** Pulling customer rows from an app, masking phone/Aadhaar numbers and fixing dates in Python or Power Query, and then loading the clean table into the warehouse.
  - **Mini Pipeline:**
    ```text
    Source App -> Staging (Clean / Mask) -> Data Warehouse
    ```

- [x] **60.** What is ELT?
  - **Spoken Answer:** **ELT (Extract, Load, Transform)** loads raw data straight into a modern cloud warehouse first, and runs transformations *inside* the warehouse using SQL or tools like **dbt**. It is faster and more flexible for cloud analytics.
  - **Easy Example:** Dumping raw event logs directly into BigQuery or Snowflake and running modular SQL queries afterward to build clean reporting tables.
  - **Mini Pipeline:**
    ```text
    Source App -> Cloud Warehouse -> Transform Inside (SQL / dbt)
    ```

- [x] **61.** What is data mining?
  - **Spoken Answer:** Data mining searches large historical datasets using statistical or algorithmic rules to uncover **hidden associations, segments, or frequent patterns**—always checking new months of data afterward so we don't act on noisy one-week coincidences.
  - **Easy Example:** Market-basket analysis finding that 38% of laptop buyers also add sleeves—then verifying that lift across three quarters before launching a permanent bundle discount.

---

### E. Statistics & Experimentation Basics

- [x] **64.** What is correlation?
  - **Spoken Answer:** Correlation is a statistical measure (the **correlation coefficient `r`**, ranging from **-1 to +1**) showing how strongly two variables move together—positive means both rise together, negative means one rises while the other falls, and zero means no linear link.
  - **Easy Example:** Ad spend and website traffic rising together (`r = +0.85`).
  - **Mini Snippet (Python):**
    ```python
    df['ad_spend'].corr(df['website_visits'])
    ```

- [x] **65.** What is causation?
  - **Spoken Answer:** Causation means one variable **directly triggers** a change in another—usually proved through controlled experiments like **A/B testing**. **Correlation does not imply causation** because a hidden **confounding variable** can drive both.
  - **Easy Example:** Ice cream sales and sunburns both rise together, not because ice cream causes sunburns, but because **summer heat** drives both.

- [x] **69.** What is data normalization?
  - **Spoken Answer:** Data normalization rescales numeric values onto a fixed boundary—usually **0 to 1** (Min-Max scaling)—so features with huge numbers don't mathematically overpower smaller-scale features in distance-based models.
  - **Easy Example:** Scaling `annual_salary` (₹3,00,000–₹20,00,000) and `age` (22–60) both between `0` and `1` before running KNN or K-Means clustering.
  - **Mini Formula:**
    ```text
    x_norm = (x - min) / (max - min)
    ```

- [x] **70.** What is data standardization?
  - **Spoken Answer:** Data standardization (Z-score scaling) centers values around a **mean of 0** and a **standard deviation of 1**, making it easy to compare how far any value sits from the average—and it handles outliers better than Min-Max normalization.
  - **Easy Example:** Converting student marks across two different exams onto a Z-score scale so a `+1.5` means 1.5 standard deviations above average in both.
  - **Mini Formula:**
    ```text
    z = (x - mean) / std_dev
    ```

- [x] **71.** What is sampling?
  - **Spoken Answer:** Sampling is picking a smaller, **representative subset** of a large population—using methods like **random sampling** or **stratified sampling**—to estimate trends quickly without bias.
  - **Easy Example:** Surveying 1,000 randomly chosen users (covering all cities and age groups) to measure satisfaction across a 1-million-user app.
  - **Mini Snippet (Python):**
    ```python
    sample_df = df.sample(n=1000, random_state=42)
    ```

- [x] **72.** What is hypothesis testing (Type I vs Type II Errors & Sample Size)?
  - **Spoken Answer:** Hypothesis testing checks whether an observed result is **real or random luck** by comparing **null (`H0`, no effect)** against **alternative (`H1`)**. Strong analysts guard against two mistakes: **Type I error** (False Positive—claiming a win when there isn't one) and **Type II error** (False Negative—missing a real win due to too small a sample), and never peek/stop an A/B test early.
  - **Easy Example:** Stopping an A/B checkout test after just 50 clicks might falsely declare Button B the winner (**Type I**); running with fixed sample size prevents false launches.
  - **Mini Error Guide:**
    ```text
    Type I Error  (False Positive, alpha): Flagging a fake difference -> Fix: strict p < 0.05
    Type II Error (False Negative, beta):  Missing a real difference -> Fix: larger sample size
    ```

- [x] **73.** What is a p-value?
  - **Spoken Answer:** A **p-value** tells you how likely it is to see results at least this extreme just by random luck if the **null hypothesis (`H0`)** were true. A small p-value (typically **`p < 0.05`**) gives strong evidence that the difference is real.
  - **Easy Example:** In an A/B test, `p = 0.01` (`< 0.05`) means there is only a 1% chance of seeing such a big conversion jump by pure luck—so we reject `H0`.
  - **Mini Decision Rule:**
    ```python
    if p_value < 0.05:
        print("Reject H0: statistically significant difference")
    ```

- [x] **74.** What is statistical significance?
  - **Spoken Answer:** Statistical significance means a result is **unlikely to be random chance** (usually when `p < 0.05`). However, a strong analyst also checks **practical significance**—whether the size of the effect is actually big enough to matter in business.
  - **Easy Example:** With 10 million users, a `0.2%` conversion lift might be *statistically significant* (`p < 0.01`), yet still not worth 3 months of engineering effort to build (**not practically significant**).
