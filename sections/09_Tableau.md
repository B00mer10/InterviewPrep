# Section 9: Tableau (336–365)

**Total:** 30 questions · **Format:** Easy spoken answer (keeping essential technical terms like *blue/green pills, LOD expressions, Context Filter, Extracts, Data Blending*) + simple example + Tableau snippet where useful.

---

## Tier 1 — Core Fields, Filters, LOD Expressions & Data Connections (High Weight)

### A. Dimensions, Measures, Calculations & Filters

- [x] **343.** What is a dimension in Tableau?
  - **Spoken Answer:** A **dimension** is a qualitative, categorical field (like `Department`, `City`, `Order Date`, or even numeric IDs like `Customer ID`) that sets the **granularity (level of detail)** and slices your chart—normally shown in **blue** when discrete.
  - **Easy Example:** Dragging `Region` onto Columns breaks total sales into separate bars for East, West, North, and South.

- [x] **344.** What is a measure in Tableau?
  - **Spoken Answer:** A **measure** is a quantitative, numeric field (like `Sales`, `Salary`, or `Profit`) that Tableau **aggregates** (`SUM`, `AVG`, `COUNT`) depending on the dimensions in the view—normally shown in **green** when continuous.
  - **Easy Example:** Dragging `Sales` onto Rows automatically plots `SUM(Sales)`.

- [x] **345.** What is the difference between discrete and continuous fields (DATEPART vs DATETRUNC)?
  - **Spoken Answer:** **Discrete** fields (**blue pills**) draw separate **headers/labels** (like `DATEPART`, which groups all `"January"` months across multiple years together). **Continuous** fields (**green pills**) draw an unbroken **axis timeline** (like `DATETRUNC`, which keeps `"Jan 2025"` and `"Jan 2026"` as distinct points in order).
  - **Easy Example:** Use discrete `DATEPART('month', [Order Date])` to compare seasonality across years; use continuous `DATETRUNC('month', [Order Date])` to plot a 24-month trend line without merging years.
  - **Tableau Formula:**
    ```text
    DATETRUNC('month', [Order Date])  -- Keeps 2025-01 and 2026-01 separate on timeline
    ```

- [x] **346.** What is a calculated field?
  - **Spoken Answer:** A **calculated field** is a custom formula you create inside Tableau—using existing fields, functions, and parameters—to compute new metrics or categories not present in the raw table.
  - **Easy Example:** Creating `Profit Margin = SUM([Profit]) / SUM([Sales])` or tagging orders above ₹5,000 as `"High"`.
  - **Tableau Formula:**
    ```text
    IF [Sales] >= 5000 THEN "High" ELSE "Standard" END
    ```

- [x] **355.** What is a calculated field versus a table calculation?
  - **Spoken Answer:** A normal **calculated field** runs against the **underlying data source** (row-level or aggregated groups). A **table calculation** (`RUNNING_SUM`, `WINDOW_AVG`, `RANK`) runs **last, strictly on the numbers already visible in the chart**, controlled by its **Compute Using** direction (*Table Across vs Table Down*).
  - **Easy Example:** `Profit = Sales - Cost` is a regular calculated field; calculating a **3-month rolling average** or ranking regions currently on screen is a table calculation.
  - **Tableau Formula:**
    ```text
    RUNNING_SUM(SUM([Sales]))
    WINDOW_AVG(SUM([Sales]), -2, 0)   // 3-month moving average
    RANK(SUM([Sales]))                // Rank visible categories
    ```

- [x] **347.** What is a parameter?
  - **Spoken Answer:** A **parameter** is a dynamic, single-value input control (like a slider or dropdown) that lets dashboard viewers **swap metrics, change thresholds, or test "what-if" scenarios** inside calculated fields and filters.
  - **Easy Example:** Adding a `Top N` slider (`5, 10, 15`) so a manager toggles between viewing Top 5 and Top 15 customers on the same chart.
  - **Tableau Formula:**
    ```text
    IF [Profit] >= [Target Profit Parameter] THEN "Met Target" ELSE "Below" END
    ```

- [x] **348.** What is a filter in Tableau?
  - **Spoken Answer:** A filter restricts **which rows or aggregated marks** appear in your worksheet or dashboard so viewers focus only on relevant slices of data.
  - **Easy Example:** Filtering a national dashboard to show only `Year = 2026` and `Region = West`.

- [x] **349.** What are the different types of filters?
  - **Spoken Answer:** Following Tableau's **Order of Operations** from earliest to latest: **1. Extract filters** (applied when building an extract), **2. Data source filters**, **3. Context filters**, **4. Dimension filters**, **5. Measure filters**, and **6. Table calculation filters** (applied last on the visual).
  - **Easy Example:** Data source filters block old historical years before loading; dimension filters let users pick specific departments on the chart.

- [x] **350.** What is a context filter?
  - **Spoken Answer:** A **Context filter** is an independent, high-priority filter (turned **gray** on the Filters shelf) that runs **before** standard dimension filters and **`FIXED` LOD** expressions—meaning other filters only run against the subset left by the context filter.
  - **Easy Example:** If you want `"Top 10 Customers"` **strictly inside `"Finance"`**, you must put `Department = Finance` into **Context**—otherwise Tableau computes Top 10 overall first and *then* filters to Finance, returning fewer than 10 rows!

### B. Level of Detail (LOD) & Data Integration

- [x] **356.** What are Level of Detail (LOD) expressions?
  - **Spoken Answer:** **LOD expressions** (`{ FIXED / INCLUDE / EXCLUDE ... }`) let you compute aggregations at a **completely different granularity** than what is currently drawn in your visual—without changing the chart's layout.
  - **Easy Example:** Showing each employee's individual salary right next to their department's overall average on the same chart.

- [x] **357.** Explain FIXED LOD.
  - **Spoken Answer:** `FIXED` calculates an aggregation using **only the exact dimension(s) you name**, completely **ignoring regular dimension filters** in the visual (running right after Context filters).
  - **Easy Example:** Finding each customer's **first-ever order date** (`{ FIXED [Customer ID] : MIN([Order Date]) }`) even if the chart is filtered to only 2026 orders.
  - **Tableau Formula:**
    ```text
    { FIXED [Department] : AVG([Salary]) }
    ```

- [x] **358.** Explain INCLUDE LOD.
  - **Spoken Answer:** `INCLUDE` computes an aggregation using **all dimensions currently in the visual PLUS the extra dimension(s) you specify**—going **deeper (finer granularity)** before aggregating back up.
  - **Easy Example:** Plotting *average order total per customer* inside each Region chart even though `Customer ID` isn't dragged onto the view.
  - **Tableau Formula:**
    ```text
    AVG({ INCLUDE [Customer ID] : SUM([Sales]) })
    ```

- [x] **359.** Explain EXCLUDE LOD.
  - **Spoken Answer:** `EXCLUDE` computes an aggregation by **ignoring specific dimension(s) that ARE present in the visual**—going **broader (coarser granularity)**, great for comparing a sub-category against its parent total.
  - **Easy Example:** Showing `Region` + `State` sales and comparing each state against total Regional sales by excluding `State`.
  - **Tableau Formula:**
    ```text
    { EXCLUDE [State] : SUM([Sales]) }
    ```

- [x] **360.** What is the difference between live connection and extract?
  - **Spoken Answer:** A **Live connection** sends queries directly to the underlying database in real time (fresh data, **but** depends on database speed). An **Extract** (`.hyper` file) imports a compressed snapshot directly into Tableau's fast **Hyper engine**—giving blazing performance and extra functions, updated via scheduled refreshes.
  - **Easy Example:** Use an **Extract** for large slow Excel/SQL datasets so dashboard clicks respond in milliseconds; use **Live** only for real-time operational monitoring on a fast database.

- [x] **361.** What is data blending?
  - **Spoken Answer:** **Data blending** combines data from **two separate data sources** at the **worksheet level**—querying each source independently, aggregating them at a common linking dimension (orange chain link), and combining them like an aggregated left join.
  - **Easy Example:** Combining actual sales from a SQL Server database with monthly sales targets sitting in a separate Excel spreadsheet when you can't join them at row level.

- [x] **362.** What is a join vs a Relationship ("Noodles") in Tableau?
  - **Spoken Answer:** A **physical join** merges tables **row by row upfront** before aggregation—which can accidentally **duplicate numbers** when a `1:Many` relationship mixes grains (e.g., repeating an Order total across line items). Tableau's **Relationships ("Noodles")** keep each table at its own natural granularity and query/join dynamically at runtime without bloating row counts.
  - **Easy Example:** Prefer a **Relationship (Noodle)** between `Orders` and `Returns` or `Targets` so sales never get double-counted; use a **Physical Join** (`Inner`/`Left`) only when you intentionally need one flattened row-level table.
  - **Tableau Modeling Rule:**
    ```text
    Relationships ("Noodles") = flexible, avoids duplicate totals across different table grains
    Physical Join (Inner/Left) = fixed single flattened table created before visuals run
    ```

- [x] **363.** What is the difference between data blending and joining?
  - **Spoken Answer:** A **join** combines rows **before aggregation** inside the Data Source pane (best when tables share a compatible grain and source—watch out for duplicate row counts!). **Data blending** aggregates **each source separately first** and combines results on the sheet (best when two separate data sources have different levels of granularity, like daily orders vs. monthly budget targets).
  - **Easy Example:** Use a **Join** (or Relationship) for `Orders + Customers`; use **Blending** when combining daily SQL sales with monthly Excel targets.

---

## Tier 2 — Dashboards, Visuals & Projects

### C. Dashboards, Stories & Charts

- [x] **352.** What is a worksheet?
  - **Spoken Answer:** A **worksheet** is a single canvas inside Tableau where you drag dimensions and measures onto Shelves (Rows, Columns, Color, Size) to build **one individual chart or table**.
  - **Easy Example:** One worksheet builds a bar chart of exits by department; another builds a monthly attrition trend line.

- [x] **351.** What is a dashboard?
  - **Spoken Answer:** A **dashboard** combines **multiple worksheets**, interactive filters, text KPIs, and actions onto one unified screen so viewers explore connected insights together.
  - **Easy Example:** Placing a KPI header, department bar chart, and exit-reason breakdown on one screen where clicking a department filters the entire view.

- [x] **353.** What is a story in Tableau?
  - **Spoken Answer:** A **Story** is a sequence of **step-by-step slides (story points)** made of worksheets and dashboards with captions—built to walk executives through a structured narrative from problem to recommendation.
  - **Easy Example:** A 4-point story guiding HR from (1) Overall Exit Rate -> (2) Top Departments -> (3) Top Reasons -> (4) Retention Actions.

- [x] **354.** What is a dual-axis chart?
  - **Spoken Answer:** A **dual-axis chart** overlays **two different measures** on the same chart using two independent axes (like Bars for Revenue on the left axis and a Line for Profit Margin % on the right axis)—remembering to **Synchronize Axes** whenever both measures share the same units!
  - **Easy Example:** Showing Monthly Revenue (₹) as bars and Profit Margin (%) as a line on one clean chart.

- [x] **364.** How do you create an interactive dashboard?
  - **Spoken Answer:** I build focused worksheets first, arrange them cleanly in tiled/floating layout containers, add **shared filters** (*Apply to Selected Worksheets*), enable **Use as Filter** or **Dashboard Actions** (Filter, Highlight, Parameter actions), and keep pages uncluttered with **3–4 charts max** and clear tooltips.
  - **Easy Example:** Making a `"Department"` bar chart act as an interactive filter so clicking `"Sales"` immediately updates the trend line and KPI cards beside it.

- [x] **365.** Explain a real-world Tableau project.
  - **Spoken Answer:** In a retail sales or HR workforce project, I connect the cleaned dataset (using an Extract for speed), build separate sheets for executive KPIs, regional map/bars, and category trends using **calculated fields** and **`FIXED` LODs** (e.g., `% of Total` or cohort first-purchase dates), link them on an interactive dashboard with **Dashboard Filter Actions** and **Parameters**, and present clear action takeaways.
  - **Easy Example:** An interactive E-Commerce Profit Dashboard using a `Top N` parameter and `Context` filter so regional managers spot low-margin sub-categories in seconds.

---

## Tier 3 — Tableau Platform & Products

### D. Overview & Product Suite

- [x] **336.** What is Tableau?
  - **Spoken Answer:** **Tableau** is a leading visual **Business Intelligence (BI)** platform that translates SQL tables, warehouses, and spreadsheets into interactive dashboards. Compared to Excel, it handles far larger datasets cleanly and prevents manual copy-paste reporting errors.
  - **Easy Example:** Connecting Tableau to a PostgreSQL database with 5 million order rows and building a live filterable executive view in minutes.

- [x] **337.** Why is Tableau used in Data Analytics?
  - **Spoken Answer:** Teams choose Tableau for fast **visual data discovery**, high-speed **Hyper Extracts** on millions of rows, flexible **LOD expressions**, and strong self-service dashboards where business users explore filters safely without touching SQL or Python.
  - **Easy Example:** Replacing five static weekly Excel exports with one interactive dashboard where regional managers filter product, store, and quarter themselves.

- [x] **338.** What are the different Tableau products (and user roles)?
  - **Spoken Answer:** The suite includes **Tableau Desktop** (authoring), **Tableau Prep Builder** (visual ETL), **Tableau Server** (self-hosted), **Tableau Cloud** (SaaS), and **Tableau Public** (free gallery)—with organization licenses split into **Creator** (builds models/prep), **Explorer** (edits web views), and **Viewer** (reads/filters only).
  - **Easy Example:** Data Analysts hold **Creator** licenses to clean data in Prep + build in Desktop, while sales managers get **Viewer** seats on Server/Cloud.

- [x] **339.** What is Tableau Desktop (.twb vs .twbx)?
  - **Spoken Answer:** **Tableau Desktop** is the authoring software where you connect data, build LODs, and design dashboards locally. Knowing file types is an interview favorite: **`.twb`** stores only XML instructions (tiny, fails if shared without the DB/CSV), whereas **`.twbx`** bundles the workbook **plus packaged data extract/images** together.
  - **Easy Example:** Always send a **`.twbx`** packaged workbook when emailing a dashboard to someone who lacks direct access to your local CSV or SQL network.

- [x] **340.** What is Tableau Server?
  - **Spoken Answer:** **Tableau Server** is the enterprise platform hosted on a **company's own servers or private VPC** (AWS/Azure/on-prem)—giving IT full control over firewall security, Row-Level Data governance, scheduled extract refreshes, and user permissions.
  - **Easy Example:** Healthcare or banking teams running Tableau Server inside a private firewall so regulated patient or card data never leaves company hardware.

- [x] **341.** What is Tableau Public (and its privacy rule)?
  - **Spoken Answer:** **Tableau Public** is the free desktop/web platform for sharing interactive portfolio visuals—but **every published dashboard is publicly visible (and searchable on Google)**, so **never upload confidential company, HR, or customer PII** there.
  - **Easy Example:** Publishing an anonymized IPL cricket or public e-commerce dashboard on Tableau Public to link on your resume, while keeping BlinkIt/Praneta company data strictly off it.

- [x] **342.** What is Tableau Cloud (and Tableau Bridge)?
  - **Spoken Answer:** **Tableau Cloud** (formerly Tableau Online) is Tableau's **fully hosted SaaS platform**—giving teams enterprise sharing and scheduled refreshes without managing servers. Note: to refresh **private on-premise databases or local Excel files**, teams install **Tableau Bridge** as a secure tunnel.
  - **Easy Example:** A startup hosting dashboards on Tableau Cloud and running Tableau Bridge on an office server so private SQL tables refresh automatically every morning.
