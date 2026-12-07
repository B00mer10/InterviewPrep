# Section 6: SQL (206–255)

**Total:** 50 questions · **Priority:** **#1 Technical Priority** for Data Analysts · **Format:** Easy spoken answer + simple example + clean SQL snippet.

---

## Tier 1 — Querying, Joins, Aggregations & Hands-On Coding (Highest Weight)

### A. Filtering, Grouping & Aggregations

- [x] **206.** What is SQL?
  - **Spoken Answer:** **SQL (Structured Query Language)** is the standard language used to store, retrieve, filter, join, and summarize data inside relational databases (**RDBMS**) like PostgreSQL, MySQL, and SQL Server.
  - **Easy Example:** Pulling last month's regional sales totals directly from a database table instead of downloading huge CSVs.

- [x] **207.** Why is SQL important for Data Analysts?
  - **Spoken Answer:** Because almost every company stores business records in databases or cloud warehouses. SQL lets an analyst pull exact slices of millions of rows fast, join multiple tables accurately, and prepare clean datasets for Power BI, Excel, or Python.
  - **Easy Example:** Filtering 5 million transaction rows down to 20,000 relevant records in SQL before loading them into Power BI.

- [x] **218.** What is the difference between WHERE and HAVING?
  - **Spoken Answer:** `WHERE` filters **individual raw rows before grouping**, whereas `HAVING` filters **aggregated groups after `GROUP BY`**. You cannot use aggregate functions like `SUM()` or `COUNT()` inside `WHERE`.
  - **Easy Example:** Use `WHERE status = 'Active'` to keep active employees first, then `HAVING COUNT(*) > 50` to show only large departments.
  - **SQL Snippet:**
    ```sql
    SELECT dept, COUNT(*) AS headcount
    FROM employees
    WHERE status = 'Active'
    GROUP BY dept
    HAVING COUNT(*) > 50;
    ```

- [x] **219.** What is GROUP BY?
  - **Spoken Answer:** `GROUP BY` collapses rows that share the same category values into **one summary row per group** so you can run aggregate calculations like `COUNT`, `SUM`, or `AVG` on each group.
  - **Easy Example:** Grouping 500 employee rows by `department` to see headcount and average salary per department.
  - **SQL Snippet:**
    ```sql
    SELECT dept, AVG(salary) AS avg_salary
    FROM employees
    GROUP BY dept;
    ```

- [x] **220.** What is ORDER BY?
  - **Spoken Answer:** `ORDER BY` sorts the final query result in ascending (`ASC`, default) or descending (`DESC`) order by one or more columns.
  - **Easy Example:** Listing departments from highest exit count to lowest.
  - **SQL Snippet:**
    ```sql
    SELECT dept, exit_count FROM dept_summary ORDER BY exit_count DESC;
    ```

- [x] **221.** What is DISTINCT?
  - **Spoken Answer:** `DISTINCT` removes duplicate values from your `SELECT` output so you see **only unique values or unique column combinations**.
  - **Easy Example:** Listing every unique city where employees work without repeats.
  - **SQL Snippet:**
    ```sql
    SELECT DISTINCT city FROM employees;
    ```

- [x] **222.** What is the use of LIMIT?
  - **Spoken Answer:** `LIMIT` restricts how many rows a query returns (called `TOP` in SQL Server)—super useful for previewing tables or grabbing "Top N" results after `ORDER BY`.
  - **Easy Example:** Finding the top 5 highest-paid employees.
  - **SQL Snippet:**
    ```sql
    SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 5;
    ```

- [x] **223.** What is an alias in SQL?
  - **Spoken Answer:** An alias (`AS`) gives a **temporary, readable name** to a column or table inside a single query—making calculations readable and shortening table names in joins.
  - **Easy Example:** Naming `COUNT(*)` as `total_orders`, or aliasing `employees` as `e`.
  - **SQL Snippet:**
    ```sql
    SELECT e.dept, COUNT(*) AS total_staff FROM employees AS e GROUP BY e.dept;
    ```

- [x] **224.** What are aggregate functions (and CASE WHEN / COALESCE)?
  - **Spoken Answer:** Aggregate functions collapse multiple rows into **one summary metric**. Combine them with **`CASE WHEN`** for conditional counts/totals and **`COALESCE(col, 0)`** when missing `NULL` values should count as zero (since `AVG()` skips `NULL` rows completely!).
  - **Easy Example:** Counting high-salary staff with `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` and treating missing bonuses as `0` via `COALESCE(bonus, 0)` in averages.
  - **SQL Snippet:**
    ```sql
    SELECT dept,
           SUM(CASE WHEN salary >= 80000 THEN 1 ELSE 0 END) AS senior_count,
           AVG(COALESCE(bonus, 0)) AS true_avg_bonus
    FROM employees GROUP BY dept;
    ```

- [x] **225.** Explain COUNT(), SUM(), AVG(), MIN() and MAX() (and the `= NULL` trap).
  - **Spoken Answer:** `COUNT(*)` counts all rows (`COUNT(col)` counts non-null rows), `SUM()` adds numbers, `AVG()` averages non-null values, and `MIN()`/`MAX()` return extremes. **Classic SQL trap:** never write `WHERE bonus = NULL` (that always evaluates Unknown/empty)—always use **`WHERE bonus IS NULL`**.
  - **Easy Example:** Checking headcount, payroll, average salary, and catching missing salaries safely using `WHERE salary IS NULL`.
  - **SQL Snippet:**
    ```sql
    SELECT COUNT(*) AS staff, COUNT(bonus) AS paid_bonus,
           SUM(salary) AS payroll, AVG(salary) AS avg_sal
    FROM employees WHERE exit_date IS NULL;
    ```

### B. Joins & Set Operations

- [x] **226.** What is a JOIN (and the LEFT JOIN `WHERE` vs `ON` trap)?
  - **Spoken Answer:** A `JOIN` combines columns from **two or more tables** side by side using a matching key column. **Crucial interview trap:** filtering the *right* table inside `WHERE` turns a `LEFT JOIN` into an `INNER JOIN` because `NULL` unmatched rows fail the check—put optional right-table filters inside **`ON`** instead!
  - **Easy Example:** Keeping *all* customers even if they never placed a `"Completed"` order by placing `o.status = 'Completed'` inside `ON`, not `WHERE`.
  - **SQL Snippet:**
    ```sql
    SELECT c.name, o.order_id
    FROM customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Completed';
    ```

- [x] **227.** Explain INNER JOIN.
  - **Spoken Answer:** `INNER JOIN` returns **only the rows that have a match in both tables**. Unmatched rows on either side are excluded.
  - **Easy Example:** Showing only customers who have actually placed at least one order.
  - **SQL Snippet:**
    ```sql
    SELECT c.name, o.order_id
    FROM customers c
    INNER JOIN orders o ON c.customer_id = o.customer_id;
    ```

- [x] **228.** Explain LEFT JOIN.
  - **Spoken Answer:** `LEFT JOIN` returns **every row from the left table**, plus matching rows from the right table. When there is no match on the right, SQL fills those right-side columns with `NULL`—making it great for finding missing/unmatched items.
  - **Easy Example:** Listing *all* customers—including those who have never placed an order (`o.order_id IS NULL`).
  - **SQL Snippet:**
    ```sql
    SELECT c.name, o.order_id
    FROM customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id;
    -- Tip: Add WHERE o.order_id IS NULL to find customers with zero orders
    ```

- [x] **229.** Explain RIGHT JOIN.
  - **Spoken Answer:** `RIGHT JOIN` is the mirror image of `LEFT JOIN`—it keeps **all rows from the right table** and returns matching rows (or `NULL`) from the left table. In practice, most analysts prefer `LEFT JOIN` for consistency.
  - **Easy Example:** Keeping every row from `orders` even if a matching customer record was missing.
  - **SQL Snippet:**
    ```sql
    SELECT c.name, o.order_id
    FROM customers c
    RIGHT JOIN orders o ON c.customer_id = o.customer_id;
    ```

- [x] **230.** Explain FULL OUTER JOIN.
  - **Spoken Answer:** `FULL OUTER JOIN` keeps **all rows from both tables**—matching them where keys align and filling `NULL` on whichever side has no match. (Useful for reconciling two tables to find mismatches on either side.)
  - **Easy Example:** Comparing January payroll list vs February payroll list to see both new joiners and exits in one query.
  - **SQL Snippet:**
    ```sql
    SELECT a.emp_id, b.emp_id
    FROM jan_payroll a
    FULL OUTER JOIN feb_payroll b ON a.emp_id = b.emp_id;
    ```

- [x] **231.** What is CROSS JOIN?
  - **Spoken Answer:** `CROSS JOIN` creates a **Cartesian product**—pairing every single row from the first table with every single row from the second table (no `ON` condition needed).
  - **Easy Example:** Generating every combination of `3 sizes × 4 colors = 12 product variants`.
  - **SQL Snippet:**
    ```sql
    SELECT s.size_name, c.color_name FROM sizes s CROSS JOIN colors c;
    ```

- [x] **232.** What is SELF JOIN?
  - **Spoken Answer:** A `SELF JOIN` joins a table **to itself** using two different table aliases—used when rows inside the same table reference other rows in that same table.
  - **Easy Example:** Matching each employee's `manager_id` back to the `emp_id` column in the same `employees` table to show each person's manager name.
  - **SQL Snippet:**
    ```sql
    SELECT e.name AS employee, m.name AS manager
    FROM employees e
    LEFT JOIN employees m ON e.manager_id = m.emp_id;
    ```

- [x] **233.** What is the difference between UNION and UNION ALL?
  - **Spoken Answer:** Both stack query results **vertically** (requiring the same number and compatible types of columns), **but `UNION` removes duplicates** (slower because it sorts/deduplicates), while **`UNION ALL` keeps every row** (much faster).
  - **Easy Example:** Use `UNION ALL` when combining January and February order tables that you know don't overlap; use `UNION` if you need unique emails across two campaign lists.
  - **SQL Snippet:**
    ```sql
    SELECT email FROM campaign_a
    UNION ALL
    SELECT email FROM campaign_b;
    ```

### C. Practical SQL Interview Queries & Tuning

- [x] **251.** Write a query to find the second-highest salary.
  - **Spoken Answer:** The cleanest, tie-safe way uses a CTE with **`DENSE_RANK()`** (so if two people tie for top salary, you still get the true second-highest—whereas `LIMIT 1 OFFSET 1` breaks on ties). You can also use `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)`.
  - **Easy Example:** If salaries are `100, 100, 90`, `DENSE_RANK()` gives `1, 1, 2`—returning `90`.
  - **SQL Snippet:**
    ```sql
    WITH ranked AS (
      SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
      FROM employees
    )
    SELECT DISTINCT salary FROM ranked WHERE rnk = 2;
    ```

- [x] **252.** Write a query to find duplicate records.
  - **Spoken Answer:** Group by the column(s) that should be unique and filter with `HAVING COUNT(*) > 1`.
  - **Easy Example:** Finding any `email` or `order_id` appearing more than once in a table.
  - **SQL Snippet:**
    ```sql
    SELECT email, COUNT(*) AS dup_count
    FROM users
    GROUP BY email
    HAVING COUNT(*) > 1;
    ```

- [x] **253.** Write a query to find employees earning more than the average salary.
  - **Spoken Answer:** Compare each employee's salary against a **scalar subquery** calculating `AVG(salary)` across the table.
  - **Easy Example:** Listing every staff member paid above the company-wide average.
  - **SQL Snippet:**
    ```sql
    SELECT name, salary
    FROM employees
    WHERE salary > (SELECT AVG(salary) FROM employees);
    ```

- [x] **254.** Write a query to find the highest salary in each department.
  - **Spoken Answer:** For just the max number per department, `GROUP BY` + `MAX(salary)` works; to see **which employee(s)** earn that top salary, use a CTE with **`DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC)`** and filter `rnk = 1`.
  - **Easy Example:** Returning the top earner(s) in Finance, Sales, HR, and IT together.
  - **SQL Snippet:**
    ```sql
    WITH ranked AS (
      SELECT name, dept, salary,
             DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk
      FROM employees
    )
    SELECT name, dept, salary FROM ranked WHERE rnk = 1;
    ```

- [x] **255.** How would you optimize a slow SQL query?
  - **Spoken Answer:** I check the execution plan (`EXPLAIN`), avoid `SELECT *` by pulling only needed columns, filter early with `WHERE` before joins, verify join keys aren't causing accidental row explosions, add **indexes** on `WHERE`/`JOIN` columns, keep filters **sargable** (avoid wrapping indexed columns in functions like `YEAR(date)`), and use `UNION ALL` instead of `UNION` when deduplication isn't needed.
  - **Easy Example:** Replacing `WHERE YEAR(order_date) = 2026` with `WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'` so the database can actually use the index on `order_date`.

---

## Tier 2 — Subqueries, CTEs & Window Functions (Differentiators)

### D. Subqueries & CTEs

- [x] **234.** What is a subquery?
  - **Spoken Answer:** A subquery is a **query nested inside another SQL query** (inside `SELECT`, `FROM`, or `WHERE`) used to compute an intermediate value or table on the fly.
  - **Easy Example:** Filtering `WHERE salary > (SELECT AVG(salary) FROM employees)`.

- [x] **235.** What is a correlated subquery?
  - **Spoken Answer:** A correlated subquery references a column from the **outer query**, so it runs **once per row of the outer query**—making it powerful for row-by-row group comparisons, though a `JOIN` or window function is often faster.
  - **Easy Example:** Finding employees earning more than the average salary *of their own department*.
  - **SQL Snippet:**
    ```sql
    SELECT e1.name, e1.dept, e1.salary
    FROM employees e1
    WHERE e1.salary > (
      SELECT AVG(e2.salary) FROM employees e2 WHERE e2.dept = e1.dept
    );
    ```

- [x] **236.** What is a Common Table Expression (CTE)?
  - **Spoken Answer:** A **CTE** (`WITH name AS (...)`) is a **temporary, named result set** that exists only for the duration of that single query. It breaks complex multi-step SQL into clean, readable blocks instead of messy nested subqueries.
  - **Easy Example:** First calculating monthly sales per customer in a CTE, then ranking top spenders in the final `SELECT`.
  - **SQL Snippet:**
    ```sql
    WITH dept_totals AS (
      SELECT dept, SUM(salary) AS total_pay FROM employees GROUP BY dept
    )
    SELECT * FROM dept_totals WHERE total_pay > 500000;
    ```

- [x] **237.** What is a recursive CTE?
  - **Spoken Answer:** A recursive CTE is a CTE that **references itself**—starting from an anchor query and repeating a recursive step until no new rows appear—great for hierarchical trees or generating date series.
  - **Easy Example:** Walking an org chart from CEO -> VP -> Manager -> Analyst across unknown depth levels.
  - **SQL Snippet:**
    ```sql
    WITH RECURSIVE org_tree AS (
      SELECT emp_id, name, manager_id, 1 AS lvl FROM employees WHERE manager_id IS NULL
      UNION ALL
      SELECT e.emp_id, e.name, e.manager_id, t.lvl + 1
      FROM employees e JOIN org_tree t ON e.manager_id = t.emp_id
    )
    SELECT * FROM org_tree;
    ```

### E. Window Functions

- [x] **238.** What are window functions?
  - **Spoken Answer:** Window functions (`OVER (...)`) perform calculations—like ranking, running totals, or `LAG`/`LEAD` comparisons—across a set of related rows **without collapsing individual rows** like `GROUP BY` does.
  - **Easy Example:** Showing each employee's own salary right next to their department's average salary on the same row.
  - **SQL Snippet:**
    ```sql
    SELECT name, dept, salary, AVG(salary) OVER (PARTITION BY dept) AS dept_avg
    FROM employees;
    ```

- [x] **239.** What is ROW_NUMBER()?
  - **Spoken Answer:** `ROW_NUMBER()` assigns a **strictly unique sequential integer** (`1, 2, 3, 4...`) to every row inside each partition—even if two rows have tied values. Great for deduplication!
  - **Easy Example:** Numbering duplicate order attempts `1, 2, 3` so you can keep only `rn = 1`.
  - **SQL Snippet:**
    ```sql
    SELECT name, salary, ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn FROM employees;
    ```

- [x] **240.** What is RANK()?
  - **Spoken Answer:** `RANK()` assigns the **same rank to ties**, **but skips numbers afterward** (just like Olympic medals: `1, 1, 3, 4`).
  - **Easy Example:** If two employees tie at ₹90,000 (`rank 1`), the next salary ₹80,000 gets `rank 3`.

- [x] **241.** What is DENSE_RANK()?
  - **Spoken Answer:** `DENSE_RANK()` assigns the **same rank to ties without skipping any numbers afterward** (`1, 1, 2, 3`).
  - **Easy Example:** Ideal for finding the "2nd highest salary" or "Top 3 salary tiers" even when multiple people share the top salary.

- [x] **242.** What is the difference between RANK() and DENSE_RANK()?
  - **Spoken Answer:** Both give tied rows the same rank, **but `RANK()` leaves gaps after ties (`1, 1, 3`) while `DENSE_RANK()` never leaves gaps (`1, 1, 2`)**.
  - **Easy Example:** For values `100, 100, 90`: `ROW_NUMBER()` gives `1, 2, 3`; `RANK()` gives `1, 1, 3`; `DENSE_RANK()` gives `1, 1, 2`.
  - **SQL Snippet:**
    ```sql
    SELECT salary,
           ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn,
           RANK()       OVER (ORDER BY salary DESC) AS rnk,
           DENSE_RANK() OVER (ORDER BY salary DESC) AS d_rnk
    FROM employees;
    ```

- [x] **243.** What is PARTITION BY (plus LAG/LEAD & Running Totals)?
  - **Spoken Answer:** Inside `OVER (...)`, `PARTITION BY` divides rows into independent buckets so calculations restart per group. Combined with `ORDER BY` and **`LAG()`/`LEAD()`**, you easily compute Month-over-Month comparisons or **`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`** cumulative running totals.
  - **Easy Example:** Showing each region's running sales total alongside the previous month's revenue (`LAG`) on the exact same row.
  - **SQL Snippet:**
    ```sql
    SELECT region, month, sales,
           LAG(sales) OVER (PARTITION BY region ORDER BY month) AS prev_month_sales,
           SUM(sales) OVER (PARTITION BY region ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ytd_sales
    FROM monthly_sales;
    ```

- [x] **244.** What is the difference between GROUP BY and PARTITION BY?
  - **Spoken Answer:** `GROUP BY` **collapses** multiple rows into one summary row per group, whereas `PARTITION BY` (inside a window function) **keeps all original rows intact** while adding the group calculation beside each row.
  - **Easy Example:** `GROUP BY dept` returns 8 rows (one per department); `AVG(salary) OVER (PARTITION BY dept)` returns all 500 employee rows with their department average shown alongside each person.

---

## Tier 3 — Keys, Commands, Normalization & Database Objects

### F. Databases, Keys, Types & Command Categories

- [x] **208.** What is a database?
  - **Spoken Answer:** A database is an organized electronic collection of data managed by a **DBMS**, allowing fast storage, updates, security, and querying across multiple users.
  - **Easy Example:** A PostgreSQL database storing all tables for customers, orders, payments, and products.

- [x] **209.** What is a table?
  - **Spoken Answer:** A table is a structured grid inside a relational database made of **rows (records)** and **columns (fields/attributes)** where each column holds one specific data type.
  - **Easy Example:** An `employees` table with columns `emp_id`, `name`, `dept`, and `salary`.

- [x] **210.** What is a primary key?
  - **Spoken Answer:** A **Primary Key** is a column (or combination of columns) that **uniquely identifies every row** in a table—it **must be unique and cannot be `NULL`**. Each table can have only one Primary Key.
  - **Easy Example:** `employee_id` in the `employees` table.

- [x] **211.** What is a foreign key?
  - **Spoken Answer:** A **Foreign Key** is a column in one table that references the **Primary Key** of another table—creating a relationship and enforcing **referential integrity** so orphan invalid IDs aren't entered.
  - **Easy Example:** `customer_id` inside the `orders` table pointing to `customer_id` in the `customers` table.

- [x] **212.** What is a candidate key?
  - **Spoken Answer:** A **Candidate Key** is any column (or minimal set of columns) that *could* uniquely identify every row in a table—from which one is chosen as the Primary Key, and the rest become Alternate/Unique Keys.
  - **Easy Example:** In an employees table, both `employee_id` and `email` (or `pan_number`) uniquely identify each employee—so both are candidate keys.

- [x] **213.** What is a composite key?
  - **Spoken Answer:** A **Composite Key** is a Primary Key (or unique key) formed by **combining two or more columns** together when no single column alone is unique.
  - **Easy Example:** In an `order_items` table, neither `order_id` nor `product_id` is unique alone, **but `(order_id, product_id)` together uniquely identifies each line item**.

- [x] **214.** What are SQL constraints?
  - **Spoken Answer:** Constraints are **data-quality rules** enforced directly by the database on table columns to prevent bad data from entering—such as `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, and `DEFAULT`.
  - **Easy Example:** Adding `CHECK (salary > 0)` and `email VARCHAR(100) UNIQUE NOT NULL` so invalid or blank entries are blocked automatically.
  - **SQL Snippet:**
    ```sql
    CREATE TABLE staff (
      emp_id INT PRIMARY KEY,
      email VARCHAR(100) UNIQUE NOT NULL,
      salary NUMERIC CHECK (salary > 0)
    );
    ```

- [x] **215.** What is the difference between CHAR and VARCHAR?
  - **Spoken Answer:** `CHAR(n)` stores **fixed-length strings** (always padding unused space up to `n` characters—fast for fixed codes), while `VARCHAR(n)` stores **variable-length strings** using only the actual text length plus minimal overhead—saving storage.
  - **Easy Example:** Use `CHAR(2)` for fixed 2-letter state codes like `"MH"`; use `VARCHAR(100)` for customer names or emails.

- [x] **216.** What are DDL, DML, DQL, DCL and TCL?
  - **Spoken Answer:** They are the five SQL groups: **DDL** (`CREATE, ALTER, DROP, TRUNCATE` — structure), **DML** (`INSERT, UPDATE, DELETE` — rows), **DQL** (`SELECT` — read), **DCL** (`GRANT, REVOKE` — access), and **TCL** (`BEGIN, COMMIT, ROLLBACK` — transaction safety).
  - **Easy Example:** Wrapping a risky bulk `UPDATE` inside a `BEGIN` transaction so if row counts look wrong you can run `ROLLBACK` before calling `COMMIT`.
  - **SQL Snippet:**
    ```sql
    BEGIN;
    UPDATE employees SET salary = salary * 1.10 WHERE dept = 'Sales';
    -- ROLLBACK;  -- Undo if count mismatches, or COMMIT; to save permanently
    ```

- [x] **217.** What is the difference between DELETE, DROP and TRUNCATE?
  - **Spoken Answer:** `DELETE` (DML) removes **specific rows** using `WHERE`, logs each row, and can be rolled back. `TRUNCATE` (DDL) wipes **all rows instantly** while keeping the empty table structure. `DROP` (DDL) deletes **the entire table, data, and structure completely**.
  - **Easy Example:** `DELETE FROM orders WHERE id = 5` removes one order; `TRUNCATE TABLE staging_orders` empties the staging table fast; `DROP TABLE temp_test` removes the table itself.

### G. Indexes, Normalization & Objects

- [x] **245.** What is an index?
  - **Spoken Answer:** An index is a fast lookup structure (usually a **B-tree**) built on specific columns that speeds up `SELECT`, `WHERE`, and `JOIN` searches—just like the index at the back of a book—at the slight cost of extra storage and slightly slower writes (`INSERT`/`UPDATE`).
  - **Easy Example:** Putting an index on `orders(customer_id)` so searching one customer across 10 million orders takes milliseconds instead of scanning every row.
  - **SQL Snippet:**
    ```sql
    CREATE INDEX idx_orders_customer ON orders(customer_id);
    ```

- [x] **246.** What is database normalization?
  - **Spoken Answer:** Database normalization is organizing tables and relationships to **eliminate duplicate data** and prevent update/insert/delete anomalies—splitting big messy tables into clean linked tables.
  - **Easy Example:** Storing each customer's address once in `customers` instead of repeating it on 50 rows in `orders` (so updating an address happens in one place).

- [x] **247.** Explain 1NF, 2NF and 3NF.
  - **Spoken Answer:** **1NF** means every cell holds one single (**atomic**) value—no comma-separated lists or repeating columns. **2NF** builds on 1NF and removes **partial dependencies** (every non-key column depends on the *whole* primary key). **3NF** builds on 2NF and removes **transitive dependencies** (non-key columns depend *only* on the primary key, not on another non-key column).
  - **Easy Example:** Splitting `"Python, SQL"` out of one cell (**1NF**), moving `product_name` out of `(order_id, product_id)` into `products` (**2NF**), and moving `dept_location` out of `employees` into `departments` (**3NF**).

- [x] **248.** What is a view?
  - **Spoken Answer:** A **View** is a **saved virtual table** defined by a `SELECT` query—it doesn't store duplicate data itself (unlike a materialized view), stays up-to-date automatically, and hides complex joins or sensitive columns from BI tools.
  - **Easy Example:** Creating a `vw_active_sales` view that masks customer phone numbers before connecting Power BI.
  - **SQL Snippet:**
    ```sql
    CREATE VIEW vw_dept_summary AS
    SELECT dept, COUNT(*) AS staff, AVG(salary) AS avg_sal FROM employees GROUP BY dept;
    ```

- [x] **249.** What is a stored procedure?
  - **Spoken Answer:** A **Stored Procedure** is a pre-compiled, reusable block of SQL statements (optionally taking parameters) saved inside the database so you can run multi-step jobs with `CALL` or `EXEC`.
  - **Easy Example:** A monthly payroll refresh procedure `CALL refresh_monthly_kpis('2026-11')` that cleans staging rows and loads summary tables in one call.

- [x] **250.** What is a trigger?
  - **Spoken Answer:** A **Trigger** is SQL code that fires **automatically** in response to an event (`INSERT`, `UPDATE`, or `DELETE`) on a table—commonly used for audit logging or enforcing strict rules.
  - **Easy Example:** Automatically inserting a timestamped row into `salary_audit_log` whenever someone updates an employee's salary.
