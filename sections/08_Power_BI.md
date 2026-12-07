# Section 8: Power BI (296–335)

**Total:** 40 questions · **Format:** Easy spoken answer (keeping essential technical terms like *filter context, row context, star schema, DAX*) + simple example + clean DAX snippet.

---

## Tier 1 — Data Modeling, DAX & Performance (Highest Weight)

### A. Data Modeling & Schemas

- [x] **306.** What is a relationship in Power BI (Active vs `USERELATIONSHIP`)?
  - **Spoken Answer:** A relationship links tables using a **matching key column** (`1:*` from Dimension to Fact) so slicers filter visuals dynamically. Only **one active path** can link two tables at once—any secondary link (like `ShipDate`) stays **inactive** (dotted line) and is turned on inside a measure using **`USERELATIONSHIP()`**.
  - **Easy Example:** Keeping `Dim_Date[Date]` -> `Orders[OrderDate]` active by default, and writing `USERELATIONSHIP` when HR or Ops needs revenue by `ShipDate`.
  - **DAX Snippet:**
    ```dax
    Shipped Sales = CALCULATE([Total Sales], USERELATIONSHIP(Fact_Orders[ShipDate], Dim_Date[Date]))
    ```

- [x] **307.** What are the types of relationships?
  - **Spoken Answer:** Power BI supports **One-to-Many (`1:*`)** (or `*:1`, the ideal standard), **One-to-One (`1:1`)**, and **Many-to-Many (`*:*`)**—though in clean Star Schemas we avoid `Many-to-Many` using a **bridge table** whenever possible.
  - **Easy Example:** One `Department` row in `Departments` links to many employee rows in `Employees` (`1:*`).

- [x] **308.** What is cardinality?
  - **Spoken Answer:** Cardinality defines the **uniqueness relationship** between two linked columns—telling Power BI how many matching rows can exist on each side (`1:*`, `*:1`, `1:1`, or `*:*`).
  - **Easy Example:** `customer_id` appears once in `Customers` (`1` side) and many times in `Orders` (`*` side), creating `1:*` cardinality.

- [x] **309.** What is cross-filter direction?
  - **Spoken Answer:** Cross-filter direction controls **which way filters flow** between related tables—**Single** (dimension filters fact, recommended for speed and avoiding ambiguity) or **Both / Bi-directional** (filters flow both ways, used carefully only when needed).
  - **Easy Example:** Single direction lets `Calendar[Year]` filter `Sales[Revenue]`; bi-directional can cause ambiguous filter paths in multi-table models if overused.

- [x] **310.** What is a star schema?
  - **Spoken Answer:** A **Star Schema** is the gold-standard Power BI data model: one central **Fact table** (transactions/events with numeric measures) surrounded by clean, denormalized **Dimension tables** (lookup attributes like Customers, Products, Dates) connected via `1:*` single-direction relationships—making DAX simple and queries super fast.
  - **Easy Example:** `Fact_Sales` in the center connected directly to `Dim_Date`, `Dim_Customer`, `Dim_Product`, and `Dim_Store`.

- [x] **311.** What is a snowflake schema?
  - **Spoken Answer:** A **Snowflake Schema** normalizes dimension tables into **sub-dimensions** (e.g., `Product -> Subcategory -> Category`), creating multi-hop chains. It saves tiny amounts of storage, **but** makes Power BI relationships slower and DAX harder than a Star Schema.
  - **Easy Example:** Instead of keeping `Category` and `Subcategory` together inside `Dim_Product` (Star), splitting them into three separate chained tables (Snowflake).

- [x] **312.** What is a fact table?
  - **Spoken Answer:** A **Fact table** stores **measurable business events or transactions**—mostly numeric metric columns (`sales_amount`, `quantity`) and foreign keys linking to dimension tables. Fact tables are usually tall (many rows) and narrow.
  - **Easy Example:** An `Orders` table with `order_id`, `date_key`, `product_id`, `quantity`, and `revenue`.

- [x] **313.** What is a dimension table?
  - **Spoken Answer:** A **Dimension table** stores descriptive attributes used to **filter, slice, and group** facts—containing a unique primary key and text/category labels. Dimension tables are usually shorter (fewer rows) and wider.
  - **Easy Example:** `Dim_Employee` storing `emp_id`, `name`, `department`, `city`, and `hire_date` to slice HR metrics.

### B. DAX Core & Key Functions

- [x] **302.** What is DAX?
  - **Spoken Answer:** **DAX (Data Analysis Expressions)** is the formula and query language used in Power BI, Power Pivot, and Analysis Services to create dynamic **measures**, calculated columns, and custom tables.
  - **Easy Example:** Writing a DAX measure for Year-over-Year `% Sales Growth` that updates automatically for any selected city or date slicer.

- [x] **303.** What is a calculated column?
  - **Spoken Answer:** A calculated column adds a **new physical column** inside a table, evaluated **row by row during data refresh** using **row context**—and its values are stored permanently in RAM inside the model.
  - **Easy Example:** Creating an `Age Group` column (`"20-30"`, `"31-40"`) on `Dim_Employee` so you can put it on a chart axis or slicer.
  - **DAX Snippet:**
    ```dax
    Salary Band = IF(Employees[Salary] >= 80000, "High", "Standard")
    ```

- [x] **304.** What is a measure?
  - **Spoken Answer:** A **measure** is a dynamic calculation evaluated **at query time on the fly** based on the report's current **filter context** (slicers, rows, visuals). Measures don't consume extra RAM per row and are the best choice for aggregations and ratios.
  - **Easy Example:** Calculating `Attrition Rate %` dynamically so it shows `19.2%` overall, or updates instantly when you click `"Sales"` in a slicer.
  - **DAX Snippet:**
    ```dax
    Exit Rate % = DIVIDE([Total Exits], [Total Employees], 0)
    ```

- [x] **305.** What is the difference between a calculated column and a measure?
  - **Spoken Answer:** A **calculated column** runs once at refresh using **row context**, stores values in RAM, and is best for **slicers, filters, or chart axes**. A **measure** runs dynamically at query time using **filter context**, saves RAM, and is best for **KPIs, sums, ratios, and percentages**.
  - **Easy Example:** Putting `"High/Low"` salary tags into a slicer needs a **calculated column**; calculating `Average Salary` or `Exit %` across any slicer selection needs a **measure**.

- [x] **324.** What is the CALCULATE function (and Context Transition)?
  - **Spoken Answer:** `CALCULATE` is DAX's most important function—it evaluates an expression inside a **modified filter context**, AND performs **Context Transition** (turning the current row's values into a filter context whenever called inside a row loop or calculated column!).
  - **Easy Example:** Filtering revenue strictly for `"Online"` regardless of slicers, OR calling a `[Total Orders]` measure inside a `Customers` calculated column so Power BI counts only orders for that single customer row.
  - **DAX Snippet:**
    ```dax
    Sales Exits = CALCULATE(COUNTROWS(Employees), Employees[Status] = "Resigned")
    ```

- [x] **325.** What is the FILTER function?
  - **Spoken Answer:** `FILTER` is an **iterator table function** that scans a table row by row and returns a filtered virtual table containing only rows matching your condition—commonly used inside `CALCULATE()` when you need complex row-level conditions or measure comparisons.
  - **Easy Example:** Filtering only products whose calculated profit margin exceeds 20% before summing sales.
  - **DAX Snippet:**
    ```dax
    High Earner Count =
    CALCULATE(COUNTROWS(Employees), FILTER(Employees, Employees[Salary] > 100000))
    ```

- [x] **326.** What is the ALL function?
  - **Spoken Answer:** `ALL` **removes all filters** from a table or specified columns—making it essential for calculating grand totals and **`% of Total`** ratios.
  - **Easy Example:** Dividing each department's exits by total exits across *all* departments (ignoring the department filter).
  - **DAX Snippet:**
    ```dax
    % of All Sales = DIVIDE([Total Sales], CALCULATE([Total Sales], ALL(Dim_Region)))
    ```

- [x] **330.** What is the difference between ALL and ALLSELECTED?
  - **Spoken Answer:** `ALL()` ignores **every filter** (including external page slicers) to give the absolute grand total, whereas `ALLSELECTED()` ignores only the **inner visual/row filters** while still respecting **external report slicers**.
  - **Easy Example:** If you filter a page to `"2026"` and `"West"`, `ALL(Region)` still divides by *all-time all-regions* sales, while `ALLSELECTED(Region)` divides by the total of just your selected `"2026 West"` slice so percentages inside the chart add up to `100%`.
  - **DAX Snippet:**
    ```dax
    % of Selected = DIVIDE([Total Sales], CALCULATE([Total Sales], ALLSELECTED(Dim_Region)))
    ```

- [x] **327.** What is the RELATED function?
  - **Spoken Answer:** `RELATED` fetches a column value from the **"1" (dimension) side** of a relationship down into the **"Many" (fact) side** inside a row-context expression (like a calculated column or `SUMX`).
  - **Easy Example:** Pulling `Unit_Price` from `Dim_Product` into `Fact_Orders` inside `SUMX` to multiply `Quantity * Unit_Price`.
  - **DAX Snippet:**
    ```dax
    Total Revenue = SUMX(Fact_Orders, Fact_Orders[Qty] * RELATED(Dim_Product[UnitPrice]))
    ```

- [x] **328.** What is the DISTINCTCOUNT function?
  - **Spoken Answer:** `DISTINCTCOUNT` counts the number of **unique (non-duplicate) values** in a column (note: it counts `BLANK` as one distinct value if present, unlike `DISTINCTCOUNTNOBLANK`).
  - **Easy Example:** Counting how many unique customers placed orders even if they ordered multiple times.
  - **DAX Snippet:**
    ```dax
    Unique Customers = DISTINCTCOUNT(Fact_Orders[CustomerID])
    ```

- [x] **329.** What is the difference between SUM and SUMX?
  - **Spoken Answer:** `SUM` simply adds up values in a **single existing column** fast. `SUMX` is an **iterator** that loops row by row over a table, evaluates an expression (like `Qty * Price`) on each row, and then sums the results—saving you from creating extra calculated columns in RAM.
  - **Easy Example:** Use `SUM(Orders[Total])` if `Total` already exists; use `SUMX(Orders, Orders[Qty] * Orders[Price])` to multiply and sum dynamically.
  - **DAX Snippet:**
    ```dax
    Dynamic Revenue = SUMX(Fact_Orders, Fact_Orders[Qty] * Fact_Orders[UnitPrice])
    ```

- [x] **331.** What is time intelligence in DAX?
  - **Spoken Answer:** Time Intelligence is a set of built-in DAX functions (like `TOTALYTD`, `SAMEPERIODLASTYEAR`, and `DATEADD`) that calculate **Year-to-Date (YTD), Month-over-Month (MoM), and Year-over-Year (YoY)** comparisons—requiring a proper continuous **Date table**.
  - **Easy Example:** Comparing this quarter's revenue against the exact same quarter last year in one measure.
  - **DAX Snippet:**
    ```dax
    Sales YTD = TOTALYTD([Total Sales], Dim_Date[Date])
    Sales PY  = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Dim_Date[Date]))
    ```

- [x] **332.** What is a date table?
  - **Spoken Answer:** A **Date table** (`Calendar` table) is a dedicated dimension table containing **every single contiguous date** with no gaps (full years from Jan 1 to Dec 31), marked via *Mark as Date Table*, with helper columns like Year, Quarter, Month, and Weekday—required for accurate DAX Time Intelligence.
  - **Easy Example:** Generating a continuous calendar from 2022–2026 via `CALENDARAUTO()` or Power Query and linking it `1:*` to `Fact_Orders[OrderDate]`.

### C. Connection Modes, Refresh & Performance

- [x] **314.** What is the difference between Import and DirectQuery?
  - **Spoken Answer:** **Import mode** loads compressed data directly into Power BI's **VertiPaq** memory engine—making visuals blazing fast and supporting full DAX, though data updates only on refresh. **DirectQuery** leaves data in the source database and sends live SQL queries whenever a user clicks—giving real-time data for massive databases, **but** slower visuals and limited DAX/Power Query support.
  - **Easy Example:** Use **Import** for almost all analytical dashboards (standard Pro datasets up to 1 GB compressed); use **DirectQuery** only when real-time minute-by-minute numbers or massive multi-terabyte tables forbid importing.

- [x] **315.** What is a Live Connection?
  - **Spoken Answer:** **Live Connection** connects Power BI directly to an **existing semantic model** (like SQL Server Analysis Services, Azure Analysis Services, or a published Power BI semantic model)—reusing all existing relationships and DAX measures without copying data or letting you modify the data model locally.
  - **Easy Example:** Connecting a thin visualization report to your company's central certified `"Finance Semantic Model"` in Power BI Service.

- [x] **316.** What is a Power BI Gateway?
  - **Spoken Answer:** A **Power BI Gateway** (*On-premises data gateway*) acts as a secure bridge allowing the cloud **Power BI Service** to reach and refresh data stored on **private local servers or company networks** (like local SQL Server or internal network Excel files).
  - **Easy Example:** Scheduling a 6 AM daily refresh in Power BI Service for an on-premise PostgreSQL database sitting inside your office network.

- [x] **333.** How do you improve Power BI dashboard performance (including DAX `VAR`)?
  - **Spoken Answer:** I follow four rules: **1. Trim data early** (drop unused columns in Power Query, disable auto date/time, use Star Schema), **2. Use Import mode** and measures over heavy calculated columns, **3. Write lean DAX** using **`VAR ... RETURN`** (so expressions calculate once instead of twice!) and `DIVIDE()`, and **4. Keep 3–4 visuals per page** verified with **Performance Analyzer**.
  - **Easy Example:** Storing `[Total Sales]` inside a `VAR` once before computing growth % instead of calling the same slow measure multiple times, plus removing 15 unused columns.
  - **DAX Snippet:**
    ```dax
    YoY Growth % =
    VAR Curr = [Total Sales]
    VAR Prev = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Dim_Date[Date]))
    RETURN DIVIDE(Curr - Prev, Prev)
    ```

- [x] **334.** What is scheduled data refresh?
  - **Spoken Answer:** Scheduled data refresh automatically updates an **Import-mode** semantic model in **Power BI Service** on a set timetable (e.g., daily or hourly—up to 8x/day on Pro, 48x/day on Premium) using saved credentials and a Gateway if on-premise.
  - **Easy Example:** Setting Power BI Service to auto-refresh the HR attrition dataset every morning at 8:00 AM before HR opens their dashboard.

- [x] **335.** Explain a complete Power BI dashboard project.
  - **Spoken Answer:** In a survey and workforce analysis project, I started by clarifying stakeholder KPIs, cleaned and shaped raw data in **Power Query** (removing duplicates, fixing types, splitting tables into a clean **Star Schema** with a **Date table**), wrote reusable **DAX measures** (`DIVIDE`, `CALCULATE`, Time Intelligence), kept pages clean with **2–4 focused visuals**, **Slicers**, and **Drill-through** details, and published to Power BI Service with scheduled refresh.
  - **Easy Example:** Simplifying a cluttered 10-chart draft down to two crisp bar charts per page with interactive slicers so leadership spotted top drivers in seconds.

---

## Tier 2 — Power BI Components & Interactive Reporting

### D. Ecosystem & Power Query

- [x] **296.** What is Power BI?
  - **Spoken Answer:** **Power BI** is Microsoft's business intelligence (BI) platform for connecting to hundreds of data sources, cleaning and modeling data, writing DAX calculations, and publishing interactive visual dashboards across teams.
  - **Easy Example:** Connecting SQL Server and Excel files to build a live company KPI dashboard shared across management.

- [x] **297.** What are the main components of Power BI?
  - **Spoken Answer:** The core workflow revolves around **Power Query** (clean & transform), **Power Pivot / Data Model** (relationships & DAX), **Power View** (visualizations), **Power BI Desktop** (authoring), **Power BI Service** (cloud sharing & refresh), **Power BI Mobile**, and **Data Gateway**.
  - **Easy Example:** Build the report in **Desktop** using **Power Query** + **DAX**, publish to **Service**, and view on **Mobile**.

- [x] **298.** What is Power BI Desktop?
  - **Spoken Answer:** **Power BI Desktop** is the free Windows authoring application where analysts connect data sources, run Power Query transformations, build the Star Schema data model, write DAX, and design report pages before publishing.
  - **Easy Example:** Opening Power BI Desktop to build a `.pbix` report locally from CSV or SQL databases.

- [x] **299.** What is Power BI Service?
  - **Spoken Answer:** **Power BI Service** (`app.powerbi.com`) is the cloud web platform where you publish `.pbix` reports into **Workspaces**, configure scheduled refreshes, manage **Row-Level Security**, build executive **Apps/Dashboards**, and share securely with stakeholders.
  - **Easy Example:** Publishing an HR `.pbix` file to a workspace so managers open live dashboards in their browser without needing Power BI Desktop.

- [x] **300.** What is Power BI Mobile?
  - **Spoken Answer:** **Power BI Mobile** is the iOS and Android app allowing leaders and field teams to view live dashboards, interact with filters, and receive KPI data alerts right on their phones using mobile-optimized layouts.
  - **Easy Example:** Checking daily regional sales KPIs from a phone during a client visit.

- [x] **301.** What is Power Query (and M Language)?
  - **Spoken Answer:** **Power Query** is the data preparation (ETL) layer inside Power BI and Excel—generating repeatable **M language** steps behind the GUI so cleaning, trimming spaces, fixing types, and unpivoting happen automatically on every refresh.
  - **Easy Example:** Unpivoting 12 monthly columns (`Jan..Dec`) into tidy `Month` and `Sales` rows so Star Schema slicing works cleanly on every refresh.
  - **Power Query M Snippet:**
    ```text
    Table.UnpivotOtherColumns(Source, {"Department", "Year"}, "Month", "Sales")
    ```

### E. Interactive Report Features

- [x] **319.** What is a slicer?
  - **Spoken Answer:** A **slicer** is an interactive on-canvas filter widget (like buttons, dropdowns, or date sliders) that lets report viewers slice all connected visuals dynamically without opening the Filters pane.
  - **Easy Example:** Adding a `Department` button slicer at the top of an HR report so clicking `"Finance"` updates every chart immediately.

- [x] **320.** What is a drill-down feature?
  - **Spoken Answer:** **Drill-down** lets users click into a visual built with a **hierarchy** (like `Year -> Quarter -> Month` or `Country -> State -> City`) to inspect deeper granularity **within that same chart**.
  - **Easy Example:** Clicking on `"2026"` in a yearly revenue bar chart to drill down into `Q1, Q2, Q3, Q4` and then into monthly sales.

- [x] **321.** What is drill-through?
  - **Spoken Answer:** **Drill-through** lets a user right-click a specific item on a summary page (like `"Sales Department"`) and jump to a **separate detailed target page** automatically filtered just for that item.
  - **Easy Example:** Right-clicking `"Finance"` on an Overview page to jump to an `"Employee Details"` page showing only Finance employees.

- [x] **322.** What are bookmarks in Power BI?
  - **Spoken Answer:** **Bookmarks** save the exact current state of a report page—filters, slicers, visual visibility (Selection pane), and sort order—so you can build app-like toggle buttons, reset-filter buttons, or guided presentation stories.
  - **Easy Example:** Creating a `"Reset All Filters"` button or toggling between `"Chart View"` and `"Table View"` using Bookmarks.

- [x] **323.** What is a tooltip?
  - **Spoken Answer:** A **tooltip** is the small info pop-up that appears when you hover your mouse over a data point—showing extra metrics, or even a **custom Report Page Tooltip** displaying a mini chart on hover without cluttering the main page.
  - **Easy Example:** Hovering over a department bar to see a mini tooltip showing `"Avg Salary"`, `"Avg Tenure"`, and `"Top Exit Reason"`.

---

## Tier 3 — Security & Governance

### F. Access Control

- [x] **317.** What is Row-Level Security (RLS)?
  - **Spoken Answer:** **Row-Level Security (RLS)** restricts **which rows of data** specific users can see inside the *same* shared Power BI report—defined with DAX role filters in Desktop (static or dynamic via `USERPRINCIPALNAME()`) and assigned to users in Power BI Service.
  - **Easy Example:** One single national sales report where the Pune manager sees only Pune rows and the Mumbai manager sees only Mumbai rows.
  - **DAX Snippet:**
    ```dax
    [Manager_Email] = USERPRINCIPALNAME()
    ```

- [x] **318.** What is Object-Level Security (OLS)?
  - **Spoken Answer:** **Object-Level Security (OLS)** restricts access to **entire tables or specific sensitive columns** (usually configured via **Tabular Editor**)—completely hiding sensitive fields like `Salary` or `Margin` from unauthorized users even in field lists and visuals.
  - **Easy Example:** Allowing team leads to view the HR report for attendance and headcount while completely hiding the `Annual_Salary` column via OLS.
