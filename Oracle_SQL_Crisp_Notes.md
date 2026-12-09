# Oracle SQL — Complete Easy Guide & 4-Table Practice Workbook

> **100% of `sql batch 10 am.txt` + Top Interview Add-Ons (`CTE`, `LAG/LEAD`, `MERGE`, `1NF–3NF`, `ACID`, `EXPLAIN PLAN`)** — written in **super easy, plain English**, and **every single concept is practiced right below it on ONE 4-table schema (`DEPT`, `PROJECTS`, `EMP`, `PROJECT_BILLING`)**.
> Full runnable single script: [Oracle_SQL_OneDB_Practice.sql](file:///c:/Users/giris/Desktop/interview/Oracle_SQL_OneDB_Practice.sql)

---

## 0. Database, Oracle Architecture & SQL Basics

### Database Basics, OLTP vs OLAP & Evolution

- **Database:** An organized collection of related data stored in one place (example: a company stores departments, employees, projects, and billing together).
- **OLTP vs OLAP:**
  - **OLTP (Online Transaction Processing):** Runs daily business work using **CRUD** (*Create, Read, Update, Delete* — e.g., banking, hiring an employee, logging billing).
  - **OLAP (Online Analytical Processing):** Reads historical data to create charts, trends, and management reports.
- **DBMS (Database Management System):** Software that sits between the user and storage to safely create, read, update, and manage databases.
- **Evolution Timeline:** `1960` **FMS** *(File system)* → `1970` **HDBMS** *(Tree)* & **NDBMS** *(Network)* → `1980` **RDBMS** *(Tables)* → `1990` **ORDBMS** *(Tables + OOP)*.
- **RDBMS (by E.F. Codd):** Stores everything in **Tables (Rows & Columns)**, where every table has a **Primary Key** *(like `empid`, `accno`, `aadharno`, `panno`, `voterid`)* to keep every row unique.
  - **6 Advantages:** Easy SQL commands, less duplicate data *(single central server)*, strict security *(only authorized users)*, guaranteed data quality *(blocks invalid values)*, multi-user sharing at once, and reliable money transactions.
  - **Popular RDBMS Tools:** Oracle, SQL Server *(SSMS)*, DB2 *(IBM)*, MySQL *(MySQL Workbench)*, PostgreSQL.
- **ORDBMS (`RDBMS + OOP Reusability`):** Supports reusable objects alongside relational tables. Oracle versions `1–7` were **RDBMS**; Oracle `8i+`, SQL Server, and PostgreSQL are **ORDBMS**.

### DB Development Lifecycle & Roles

- **6 Stages:** **Analysis** → **Design** *(ER Model + Normalization)* → **Development** *(Build tables & SQL)* → **Testing** *(QA / Selenium)* → **Implementation** *(Move DEV → PROD)* → **Maintenance**.
- **Developers vs DBAs:**
  - **Developers:** Create tables, views, synonyms, sequences, indexes, procedures, functions, packages, triggers, and write SQL queries.
  - **DBAs:** Install Oracle, create databases & users, backup & restore, export & import, and handle performance tuning.

### Oracle Versions, Architecture, SQL Origin & Client Tools

- **SQL Origin & Cross-DB Standard:** Created by **IBM** (originally called **SEQUEL**, later renamed **SQL**). SQL is common across Oracle (`SQL*Plus`), SQL Server (`SSMS`), MySQL (`Workbench`), and PostgreSQL.
- **Version Suffixes:** `i` = Internet (`8i, 9i`) · `g` = Grid multi-server high availability (`10g, 11g`) · `c` = Cloud/On-Premises vs Cloud (`12c–21c` — Cloud cuts upfront hardware cost) · `ai` = Artificial Intelligence (`23ai, 26ai`).
- **Server vs Client:**
  - **Server holds 2 parts:** **DB** *(Hard Disk = permanent storage)* and **Instance** *(RAM = temporary memory while you work)*.
  - **Client tools:** **SQL\*Plus** *(CUI text screen)* and **SQL Developer** *(GUI desktop app)*.
- **Schema & Metadata vs Data:** Any user account inside Oracle is a **Schema** (`SYS` / `SYSTEM` are admins). Column definitions (`EMPID NUMBER(4)`) are **Metadata (Data Definition)**; actual rows (`100 KING`) are **Data**.

| Feature | SQL *(Language)* | SQL\*Plus *(Client Tool)* |
| :--- | :--- | :--- |
| Ending symbol | Must end with semicolon `;` | Semicolon is optional |
| Short forms | Cannot be abbreviated (`SELECT`, `INSERT`) | Can be abbreviated (`DESC`, `ED`) |
| Main purpose | Database data & structure queries | Formatting & tool controls (`SET LINESIZE 200`, `SET PAGESIZE 100`, `SET WRAP OFF`, `SHOW RECYCLEBIN`, `/` re-runs last query) |

### 5 SQL Sublanguages

1. **DDL (Data Definition — auto-commits!):** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`, `FLASHBACK`, `PURGE`.
2. **DML (Data Manipulation — stays in RAM until `COMMIT`):** `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `INSERT ALL`.
3. **DQL (Data Query):** `SELECT`.
4. **TCL (Transaction Control):** `COMMIT` *(save to disk)*, `ROLLBACK` *(undo)*, `SAVEPOINT` *(bookmark)*.
5. **DCL (Data Control):** `GRANT`, `REVOKE`.

> **Exit Tip:** Typing `EXIT;` (**Normal Exit**) saves pending work cleanly; forcefully closing the terminal (**Abnormal Exit**) loses unsaved RAM work!

### Practical Query — Schema Setup & Permissions

```sql
-- Admin Setup (run as SYSTEM when creating a fresh practice user/schema):
CREATE USER c##batch10 IDENTIFIED BY oracle
DEFAULT TABLESPACE users
QUOTA UNLIMITED ON users;

-- For CDB/PDB setups (like Oracle XE):
ALTER SESSION SET CONTAINER = xepdb1;
GRANT CONNECT, RESOURCE, CREATE VIEW, CREATE SYNONYM TO c##batch10;
```

---

## 1. Normalization (`1NF–3NF`) & Our One 4-Table Schema

- **Why Normalize?** Eliminates repeating text, prevents update mismatches, and keeps tables clean:
  - **1NF:** Every box holds only **1 single value** (never store `"HR, IT"` in one cell).
  - **2NF:** Must be `1NF` + every non-key column must depend on the **entire** Primary Key *(crucial for Composite PK tables like `PROJECT_BILLING`)*.
  - **3NF:** Must be `2NF` + no indirect columns depending on another non-key column *(we keep department city `loc` inside `DEPT`, NOT repeated in every `EMP` row)*.

### Our 4 Connected Tables (One Schema for All Practice)

1. **`DEPT`** (`deptno`, `dname`, `loc`, `budget`) — Parent #1. Has `40 OPERATIONS` *(with 0 employees)* for outer join & `NOT EXISTS` testing.
2. **`PROJECTS`** (`projid`, `pname`, `client`, `start_dt`, `end_dt`, `proj_cap`) — Parent #2. Has `103 Cloud Migration` *(0 employees)* and a table-level date check.
3. **`EMP`** (`empid`, `ename`, `gender`, `job`, `mgr`, `sal`, `bonus`, `hiredate`, `deptno`, `projid`, `emailid`) — Child of `DEPT`, `PROJECTS`, and **Self-FK** `mgr → empid`. Includes `109 KAVYA` *(NULL dept/proj/mgr/bonus)* and `45000` salary ties.
4. **`PROJECT_BILLING`** (`projid`, `empid`, `bill_month`, `hours_worked`, `bill_amount`, `status`) — Child bridge table with **Composite Primary Key `(projid, empid, bill_month)`**, **`ON DELETE CASCADE`**, and Jan–May 2026 billing entries.

---

## 2. Datatypes, Table Rules & All 6 Integrity Constraints

### Oracle Datatypes (What Values Fit & How Much Space)

- **ASCII Text *(256 chars)*:**
  - `CHAR(size)`: Fixed length *(up to 2,000 chars)*. Pads spare spaces — use for fixed codes like `GENDER CHAR(1)`, `PANNO CHAR(10)`.
  - `VARCHAR2(size)`: Variable length *(up to 4,000 chars)*. Releases spare space — use for `ENAME`, `EMAILID`.
  - `LONG`: Legacy big text *(up to 2 GB)*.
  - `CLOB`: Modern huge text *(up to 4 GB)*.
- **Unicode Text *(65,536 multi-language chars)*:** `NCHAR`, `NVARCHAR2`, `NCLOB`.
- **Numbers:**
  - `NUMBER(p)`: Whole numbers up to `38` digits *(example: `NUMBER(4)` allows up to `9999`)*.
  - `NUMBER(p, s)`: Decimals — **`p`** = total digits allowed, **`s`** = digits after decimal *(auto-rounds extra decimals, e.g., `5000.507` → `5000.51` in `NUMBER(7,2)`)*.
- **Dates & Times:**
  - `DATE`: Stores date + time *(default display format is `DD-MON-YY` / `YYYY`)*.
  - `TIMESTAMP`: Stores date + time + **milliseconds**.
- **Binary Media *(audio, video, photos)*:**
  - `BFILE`: External LOB *(file stays on hard disk; DB only saves the file path)*.
  - **`BLOB`**: Internal LOB *(actual file stored inside the DB, up to 4 GB)*.

### Table Naming Rules

Must start with a letter (`a–z`), max `128` characters, allows only letters, digits, `_`, `$`, `#` (no spaces or `*`), max `1,000` columns per table, unlimited rows.

### All 6 Integrity Constraints

1. **`NOT NULL`**: Blocks empty values. **Must** be written at Column Level *(or via `ALTER TABLE ... MODIFY col NOT NULL`)*.
2. **`UNIQUE`**: Blocks duplicate values, **but allows multiple `NULL`s**.
3. **`PRIMARY KEY`**: **`UNIQUE` + `NOT NULL`** combined. Only **one PK per table** *(either 1 column, or combined columns = **Composite PK**)*.
4. **`CHECK(condition)`**: Custom rule *(like `sal >= 10000` or `gender IN ('M','F')`)*. Table-level `CHECK` compares 2 columns *(like `end_dt > start_dt`)*. Allows `NULL` unless paired with `NOT NULL`.
5. **`FOREIGN KEY`**: Links a Child column to a Parent PK *(Parent must be created first!)*. Also supports **Composite FK**: `FOREIGN KEY(a, b) REFERENCES parent(a, b)`.
   - **3 Delete Rules:** `ON DELETE NO ACTION` *(default: blocks deleting Parent if Child rows exist)* · **`ON DELETE SET NULL`** *(keeps Child row, sets FK to `NULL`)* · **`ON DELETE CASCADE`** *(automatically deletes Child rows too)*.
6. **`DEFAULT value`**: Automatically fills a value when `INSERT` skips that column.

| Feature | `UNIQUE` | `PRIMARY KEY` |
| :--- | :--- | :--- |
| Duplicates allowed? | No | No |
| `NULL` values allowed? | Yes *(multiple allowed)* | **No** |
| Max allowed per table | Multiple *(use `UNIQUE NOT NULL` for extra unique IDs)* | **Only 1 per table** |

- **Extra Constraint Tricks:** Add a rule for *new* rows without checking existing rows using **`NOVALIDATE`**; drop a locked parent PK using **`DROP PRIMARY KEY CASCADE`**. View rules via `USER_CONSTRAINTS`.

### Practical Query — Creating All 4 Tables, Composite FK & `NOVALIDATE`

```sql
-- 1. Parent: DEPT
CREATE TABLE dept (
  deptno NUMBER(2)     CONSTRAINT pk_dept PRIMARY KEY,
  dname  VARCHAR2(20)  NOT NULL UNIQUE,
  loc    VARCHAR2(20)  NOT NULL,
  budget NUMBER(10,2)  DEFAULT 500000 CONSTRAINT chk_dept_budget CHECK (budget >= 100000)
);

-- 2. Parent: PROJECTS (uses Table-Level CHECK comparing two columns)
CREATE TABLE projects (
  projid   NUMBER(4)     CONSTRAINT pk_projects PRIMARY KEY,
  pname    VARCHAR2(30)  NOT NULL UNIQUE,
  client   VARCHAR2(25)  NOT NULL,
  start_dt DATE          DEFAULT SYSDATE NOT NULL,
  end_dt   DATE,
  proj_cap NUMBER(10,2)  DEFAULT 300000 CHECK (proj_cap > 0),
  CONSTRAINT chk_proj_dates CHECK (end_dt IS NULL OR end_dt > start_dt)
);

-- 3. Child: EMP (Self-FK mgr, ON DELETE SET NULL, CHAR + CHECK + UNIQUE email)
CREATE TABLE emp (
  empid    NUMBER(4)     CONSTRAINT pk_emp PRIMARY KEY,
  ename    VARCHAR2(25)  NOT NULL,
  gender   CHAR(1)       NOT NULL CONSTRAINT chk_emp_gender CHECK (gender IN ('M', 'F')),
  job      VARCHAR2(20)  NOT NULL,
  mgr      NUMBER(4)     CONSTRAINT fk_emp_mgr REFERENCES emp(empid) ON DELETE SET NULL,
  sal      NUMBER(8,2)   CONSTRAINT chk_emp_sal CHECK (sal >= 10000),
  bonus    NUMBER(7,2),
  hiredate DATE          DEFAULT SYSDATE NOT NULL,
  deptno   NUMBER(2)     CONSTRAINT fk_emp_dept REFERENCES dept(deptno) ON DELETE SET NULL,
  projid   NUMBER(4)     CONSTRAINT fk_emp_proj REFERENCES projects(projid) ON DELETE SET NULL,
  emailid  VARCHAR2(45)  UNIQUE CONSTRAINT chk_emp_email CHECK (emailid LIKE '%@%.%')
);

-- 4. Child Bridge: PROJECT_BILLING (Composite PK + ON DELETE CASCADE)
CREATE TABLE project_billing (
  projid       NUMBER(4)    CONSTRAINT fk_bill_proj REFERENCES projects(projid) ON DELETE CASCADE,
  empid        NUMBER(4)    CONSTRAINT fk_bill_emp  REFERENCES emp(empid)      ON DELETE CASCADE,
  bill_month   DATE         NOT NULL,
  hours_worked NUMBER(4)    NOT NULL CHECK (hours_worked BETWEEN 1 AND 300),
  bill_amount  NUMBER(9,2)  NOT NULL CHECK (bill_amount > 0),
  status       VARCHAR2(12) DEFAULT 'BILLED' CHECK (status IN ('BILLED','PENDING','CANCELLED')),
  CONSTRAINT pk_proj_billing PRIMARY KEY (projid, empid, bill_month)
);

-- Inspect structure + constraints, plus NOVALIDATE / Composite FK / CASCADE syntax:
DESC emp;
SELECT table_name, constraint_name, constraint_type, delete_rule
FROM user_constraints WHERE table_name IN ('DEPT','PROJECTS','EMP','PROJECT_BILLING');

-- Example adding rule without failing on older rows:
ALTER TABLE emp ADD CONSTRAINT chk_hi_sal CHECK (sal >= 50000) NOVALIDATE;
ALTER TABLE emp DROP CONSTRAINT chk_hi_sal;
-- Composite FK syntax: FOREIGN KEY (projid, empid, bill_month) REFERENCES project_billing(projid, empid, bill_month)
-- Drop locked PK:     ALTER TABLE dept DROP PRIMARY KEY CASCADE;
```

---

## 3. Adding Rows (`INSERT` & `INSERT ALL`)

- **4 Ways to Insert:**
  1. **All columns in order:** `INSERT INTO dept VALUES (10, 'HR', 'HYD', 400000);`
  2. **Named columns only:** Skips optional columns so Oracle automatically applies `DEFAULT` or `NULL`.
  3. **Explicit `NULL` or `''`:** Sets nullable fields like `bonus` cleanly to empty (`NULL` is **not** `0` or space!).
  4. **Interactive `&var` prompt (SQL\*Plus):** Prompts user for values (`&dno`, `'&dname'`); type `/` to re-run quickly for the next row.
- **`INSERT ALL`:** Loads multiple rows (even into different tables) in a single round-trip, ending with `SELECT 1 FROM DUAL;`.
- **Save to Disk:** `INSERT` puts rows in **Instance (RAM)** first — run **`COMMIT;`** to save permanently to **DB (Hard Disk)**!

### Practical Query — Loading All 4 Tables Safely (Parent → Child Order)

```sql
-- 1. Load Parents first: DEPT & PROJECTS
INSERT INTO dept VALUES (10, 'HR', 'HYD', 400000);
INSERT INTO dept VALUES (20, 'IT', 'BLR', 850000);
INSERT INTO dept (deptno, dname, loc) VALUES (30, 'SALES', 'MUM'); -- budget defaults to 500000
INSERT INTO dept VALUES (40, 'OPERATIONS', 'DEL', 300000);         -- 0 staff for outer join tests

INSERT INTO projects VALUES (100, 'HR Attrition BI',   'RetailCorp', TO_DATE('2025-01-10','YYYY-MM-DD'), TO_DATE('2026-06-30','YYYY-MM-DD'), 350000);
INSERT INTO projects VALUES (101, 'Voter Pulse ETL',   'CivicGroup', TO_DATE('2025-05-01','YYYY-MM-DD'), TO_DATE('2026-12-31','YYYY-MM-DD'), 500000);
INSERT INTO projects VALUES (102, 'Sales Forecast ML', 'FinBank',    TO_DATE('2026-01-01','YYYY-MM-DD'), NULL, 750000);
INSERT INTO projects (projid, pname, client) VALUES (103, 'Cloud Migration', 'HealthPlus'); -- Uses DEFAULT

-- 2. Load EMP (Parent managers 100, 101, 102 MUST be inserted before staff pointing to them!)
INSERT INTO emp VALUES (100, 'KING',   'M', 'PRESIDENT',  NULL, 120000, NULL, TO_DATE('2020-02-29','YYYY-MM-DD'), 10, 100, 'king@corp.com');
INSERT INTO emp VALUES (101, 'CHETAN', 'M', 'MANAGER',    100,   75000, 5000, TO_DATE('2021-06-15','YYYY-MM-DD'), 20, 101, 'chetan@corp.com');
INSERT INTO emp VALUES (102, 'PRIYA',  'F', 'MANAGER',    100,   68000, 4000, TO_DATE('2022-04-10','YYYY-MM-DD'), 30, 102, 'priya@corp.com');
INSERT INTO emp VALUES (103, 'ROHIT',  'M', 'DATA ANA',   101,   55000, 3000, TO_DATE('2023-01-22','YYYY-MM-DD'), 20, 101, 'rohit@corp.com');
INSERT INTO emp VALUES (105, 'VIJAY',  'M', 'DEVELOPER',  101,   82000, 6000, TO_DATE('2022-11-05','YYYY-MM-DD'), 20, 102, 'vijay@corp.com');
INSERT INTO emp VALUES (106, 'SATISH', 'M', 'SALESMAN',   102,   45000, 2500, TO_DATE('2024-07-08','YYYY-MM-DD'), 30, 102, 'satish@corp.com');
INSERT INTO emp (empid, ename, gender, job, sal, hiredate, emailid)
  VALUES (109, 'KAVYA', 'F', 'CONSULTANT', 30000, TO_DATE('2026-01-11','YYYY-MM-DD'), 'kavya@corp.com'); -- NULL dept/proj/mgr/bonus

-- 3. Load Composite PK PROJECT_BILLING + Save Permanently
INSERT INTO project_billing VALUES (101, 103, TO_DATE('2026-01-01','YYYY-MM-DD'), 140, 24000, 'BILLED');
INSERT INTO project_billing VALUES (101, 103, TO_DATE('2026-02-01','YYYY-MM-DD'), 155, 29000, 'BILLED');
INSERT INTO project_billing VALUES (102, 106, TO_DATE('2026-03-01','YYYY-MM-DD'), 160, 35000, 'BILLED');
COMMIT;

-- 4. INSERT ALL demo (multi-row insert inside a SAVEPOINT so baseline tables stay clean)
SAVEPOINT sp_insert_all;
INSERT ALL
  INTO dept (deptno, dname, loc, budget) VALUES (50, 'LEGAL', 'PUNE', 250000)
  INTO dept (deptno, dname, loc, budget) VALUES (60, 'R&D',   'BLR',  600000)
SELECT 1 FROM DUAL;
ROLLBACK TO sp_insert_all;

-- SQL*Plus prompt loop (&var + /): INSERT INTO dept VALUES (&dno, '&dname', '&loc', &budget);
```

---

## 4. Filtering, Sorting & Top-N (`WHERE`, `ORDER BY`, `FETCH`)

- **All Operators:**
  - **Arithmetic:** `+`, `-`, `*`, `/` *(remember: any math with `NULL` gives `NULL`, e.g., `5000 + NULL = NULL` unless wrapped in `NVL`)*.
  - **Relational:** `>`, `>=`, `<`, `<=`, `=`, `<>` *(or `!=`)*. **Strings are case-sensitive** (`'KING'` ≠ `'king'`).
  - **Logical:** `AND` *(all true)*, `OR` *(any true)*, `NOT` *(flip)*.
  - **Special:** `IN (v1, v2)` *(exact list match — never put `%` wildcards inside `IN`!)* · `BETWEEN v1 AND v2` *(inclusive range — smaller value first)* · `LIKE` *(pattern: **`%`** = 0+ chars, **`_`** = 1 exact char)* · `IS NULL` / `IS NOT NULL` *(never write `= NULL`!)*.
- **Column Aliases:** Rename column headers or expressions (`sal * 0.2 AS hra`, `"Annual Pay"`).
- **`DISTINCT` & `ORDER BY`:** `DISTINCT` removes duplicate rows. `ORDER BY` sorts `ASC` (default) or `DESC`. **Trap:** Oracle treats `NULL` as the *highest* value, so always write **`ORDER BY bonus DESC NULLS LAST`** to push empty values to the bottom!
- **Row Limiting (`12c+`):** `FETCH FIRST N ROWS ONLY`, `FETCH FIRST 50 PERCENT ROWS ONLY`, or pagination via `OFFSET 3 ROWS FETCH NEXT 2 ROWS ONLY`.

### Practical Query — Filtering, Aliases (`HRA/DA/TAX`), Sorting & Slicing

```sql
-- 1. List, Range, NULL & Wildcard LIKE checks on EMP
SELECT empid, ename, job, sal,
       sal * 0.20 AS hra, sal * 0.30 AS da, sal * 0.10 AS tax,
       sal + (sal * 0.20) + (sal * 0.30) - (sal * 0.10) AS net_package
FROM emp
WHERE job IN ('DATA ANA', 'DEVELOPER', 'MANAGER')
  AND sal BETWEEN 45000 AND 85000
  AND bonus IS NOT NULL;

-- 2. LIKE patterns (exact 2nd char 'A', exact length 5, 3rd from last 'A')
SELECT empid, ename FROM emp WHERE ename LIKE '_A%' OR ename LIKE '_____';

-- 3. Multi-column sort with NULLS LAST, DISTINCT & FETCH pagination
SELECT empid, ename, deptno, bonus FROM emp ORDER BY deptno ASC NULLS LAST, bonus DESC NULLS LAST;
SELECT DISTINCT sal FROM emp ORDER BY sal DESC FETCH FIRST 3 ROWS ONLY;
SELECT empid, ename, sal FROM emp ORDER BY sal DESC OFFSET 3 ROWS FETCH NEXT 1 ROW ONLY; -- 4th highest row
```

---

## 5. Changing Data, Deleting & Table Changes (`DML` vs `DDL`)

| Feature | `DELETE` *(DML)* | `TRUNCATE` *(DDL)* | `DROP` *(DDL)* |
| :--- | :--- | :--- | :--- |
| What gets removed? | Selected rows (`WHERE`) or all rows | **All rows only** (no `WHERE`) | **Entire table structure + rows** |
| Can you `ROLLBACK`? | **Yes** *(until `COMMIT`)* | **No** *(auto-commits)* | **No** *(goes to Recycle Bin)* |
| Frees memory / Recover? | Keeps allocated blocks | Frees memory blocks | Recover via **`FLASHBACK TABLE ... TO BEFORE DROP;`** |

- **`ALTER TABLE` Rules:** Use `ADD`, `DROP COLUMN`, `RENAME COLUMN`, or `MODIFY`. **Important:** To shrink a `NUMBER` column's size or change its datatype (e.g., `NUMBER` → `VARCHAR2`), that column must be empty (`NULL`).
- **`PURGE` & `RENAME`:** `PURGE TABLE emp;` empties a dropped table from Recycle Bin (`DROP TABLE emp PURGE;` skips Recycle Bin directly). `RENAME old_tab TO new_tab;` renames objects.
- **Data Dictionary Views:** `USER_TABLES` *(your tables)*, `ALL_USERS` *(all schemas)*, `USER_CONSTRAINTS` *(rules)*.

### Practical Query — `UPDATE` with `CASE`, `DELETE`, `ALTER` & Dictionary

```sql
-- 1. Department-based salary hike using UPDATE + CASE & date math DELETE (inside SAVEPOINT)
SAVEPOINT before_raise;
UPDATE emp
SET sal = CASE deptno WHEN 10 THEN sal + 2000 WHEN 20 THEN sal + 5000 ELSE sal + 1000 END;
DELETE FROM emp WHERE TRUNC(SYSDATE - hiredate) > 2000;
ROLLBACK TO before_raise;

-- 2. Safe DDL: Add, widen, rename & drop a column cleanly
ALTER TABLE emp ADD (phone VARCHAR2(15));
ALTER TABLE emp MODIFY (phone VARCHAR2(20));
ALTER TABLE emp RENAME COLUMN phone TO mobile;
ALTER TABLE emp DROP COLUMN mobile;

-- 3. Check your tables & schemas (plus Recycle Bin recovery workflow)
SELECT table_name FROM user_tables;
SELECT username FROM all_users WHERE ROWNUM <= 10;
-- Recycle Bin flow: DROP TABLE project_billing; -> SHOW RECYCLEBIN; -> FLASHBACK TABLE project_billing TO BEFORE DROP; -> PURGE TABLE project_billing;
```

---

## 6. Built-In Functions, Conversions & `CASE` (`DUAL` Scratchpad)

- **`DUAL` Table:** A tiny built-in **1-row, 1-column** dummy table used to test formulas or dates (`SELECT 10*5, SYSDATE FROM DUAL;`).
- **13 String Functions:** `UPPER`, `LOWER`, `INITCAP`, `LENGTH`, `SUBSTR(str, start, len)` *(negative start counts from end)*, `INSTR(str, ch, occ)`, `LPAD`, `RPAD`, `LTRIM`, `RTRIM`, `TRIM`, **`REPLACE(str, old, new)`** *(swaps whole word)* vs **`TRANSLATE(str, from, to)`** *(swaps letter-for-letter)*, and `||` *(concatenation)*.
- **8 Numeric Functions:** `ABS`, `POWER`, `SQRT`, `MOD` *(remainder)*, `ROUND(n, d)` *(`-1` tens, `-2` hundreds)*, `TRUNC(n, d)` *(cuts down)*, `CEIL` *(up)*, `FLOOR` *(down)*.
- **5 Date Functions:** `SYSDATE +/- n` *(days)*, `ADD_MONTHS(d, n)`, `MONTHS_BETWEEN(d1, d2)`, `LAST_DAY(d)`, `NEXT_DAY(d, 'SUNDAY')`.
- **Conversion Functions (Implicit vs Explicit):**
  - **Implicit:** Oracle auto-converts when safe (`1000 + '2000'` = `3000`).
  - **Explicit:** **`TO_CHAR`** *(dates: `YYYY, YY, YEAR, MM, MON, MONTH, DD, DDD, D, HH24, MI, SS, Q, W, WW, DY, DAY`; numbers: `9, 0, G, D, L` symbol, `C` currency ISO like `'C99G999'` — switch region via `ALTER SESSION SET NLS_TERRITORY = 'INDIA';`)* · **`TO_DATE`** · **`TO_NUMBER`**.
- **NULL & Special Functions:**
  - `NVL(a, b)` *(replaces `NULL` — both args must match datatype!)* · `NVL2(a, if_val, if_null)` · `COALESCE(a, b, c)` *(first non-NULL)* · **`NULLIF(a, b)`** *(returns `NULL` if equal — prevents divide-by-zero!)*.
  - `ASCII('A')` (`65`) & `CHR(65)` (`'A'`), `CHR(10)` *(newline)*.
- **`CASE` Conditions:** **Simple `CASE col WHEN v1 ...`** *(only `=` checks)* vs **Searched `CASE WHEN cond ...`** *(supports `>=`, `BETWEEN`, `AND`)*.

### Practical Query 6A — String, Numeric & Date Functions

```sql
-- 1. String Mastery on EMP & DUAL (all 13 functions applied)
SELECT empid, UPPER(ename) AS up, LOWER(ename) AS lo, INITCAP(ename) AS cap, LENGTH(ename) AS chars,
       SUBSTR(emailid, 1, INSTR(emailid, '@') - 1) AS email_user,
       LPAD(SUBSTR(TO_CHAR(sal), -2), LENGTH(TO_CHAR(sal)), '*') AS masked_sal,
       RPAD(ename, 8, '.') AS padded_r, TRIM('  hi  ') AS trimmed
FROM emp WHERE SUBSTR(ename, 1, 1) IN ('K', 'S', 'R');

SELECT REPLACE('@@he@@ll@@o@@', '@', '') AS rep_clean,
       REPLACE(TRANSLATE('@*he%$ll^#o!*', '@*%$^#!', '@@@@@@@'), '@', '') AS strip_special
FROM DUAL;

-- 2. Numeric & Date Mastery on EMP & DUAL
SELECT ABS(-10) AS abs_v, POWER(3,2) AS pwr, SQRT(25) AS sq, MOD(10,3) AS rem,
       ROUND(386,-2) AS rnd_100, TRUNC(38.6789,2) AS trn, CEIL(3.1) AS cl, FLOOR(3.9) AS fl
FROM DUAL WHERE MOD(100, 10) = 0;

SELECT ename, hiredate, ADD_MONTHS(hiredate, 12) AS yr_later, NEXT_DAY(hiredate, 'SUNDAY') AS next_sun,
       FLOOR(MONTHS_BETWEEN(SYSDATE, hiredate)/12) AS yrs, MOD(FLOOR(MONTHS_BETWEEN(SYSDATE, hiredate)),12) AS mos,
       LAST_DAY(hiredate) + 1 AS next_month_1st
FROM emp;
```

### Practical Query 6B — Conversions, NULL Helpers & Both `CASE` Types

```sql
SELECT ename, TO_CHAR(hiredate, 'YYYY-Q DY') AS qtr_day,
       TO_CHAR(sal, 'L999G999D00') AS local_cur, TO_CHAR(sal, 'C999G999') AS iso_cur,
       COALESCE(TO_CHAR(bonus), 'NO BONUS') AS bonus_txt,
       NVL2(bonus, sal + bonus, sal) AS comp_nvl2,
       ROUND(sal / NULLIF(bonus, 0), 2) AS sal_to_bonus_ratio,
       CASE job WHEN 'PRESIDENT' THEN 'Exec' WHEN 'MANAGER' THEN 'Lead' ELSE 'Staff' END AS role_simple,
       CASE WHEN sal >= 80000 THEN 'High' WHEN sal >= 45000 THEN 'Mid' ELSE 'Entry' END AS sal_searched
FROM emp;

SELECT TO_DATE('02/22/23', 'MM/DD/YY') + 20 AS plus_20_days,
       ASCII('A') AS a_code, CHR(65) AS code_char,
       TO_NUMBER('$1,200', '$9,999') + 800 AS parsed_usd
FROM DUAL;
```

---

## 7. Grouping, Filtering Groups & Subtotals (`GROUP BY`, `HAVING`, `ROLLUP`, `CUBE`)

- **Query Execution Order:** **`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`**.
- **5 Aggregate Functions:** `MAX`, `MIN`, `SUM`, `AVG`, `COUNT(col)` *(skips `NULL`s)* vs **`COUNT(*)`** *(counts every row including `NULL`s)*.

| Feature | `WHERE` Clause | `HAVING` Clause |
| :--- | :--- | :--- |
| When does it run? | **Before** `GROUP BY` | **After** `GROUP BY` |
| What does it filter? | Individual table rows | Summary / grouped buckets |
| Can it use `MAX()`, `SUM()`, `COUNT()`? | **No!** (causes ORA-00934 error) | **Yes** |

- **`ROLLUP` vs `CUBE`:** **`ROLLUP(a, b)`** adds progressive subtotals + 1 Grand Total. **`CUBE(a, b)`** gives subtotals for *every possible combination* `(a, b)`, `(a)`, `(b)` + Grand Total. *(In SQL\*Plus, `BREAK ON dname SKIP 1` visually inserts blank spacer lines between departments.)*

### Practical Query — Department Summaries, `HAVING`, `ROLLUP` & `CUBE`

```sql
-- 1. Dept headcount, non-null bonus count, total pay & HAVING filter
SELECT d.dname, COUNT(e.empid) AS headcount, COUNT(e.bonus) AS bonus_receivers,
       NVL(SUM(e.sal), 0) AS dept_sal, ROUND(AVG(e.sal), 0) AS avg_sal
FROM dept d LEFT JOIN emp e ON d.deptno = e.deptno
GROUP BY d.dname
HAVING COUNT(e.empid) >= 2;

-- 2. Subtotals + Grand Total across Dept & Job
SELECT deptno, job, SUM(sal) AS total_sal
FROM emp WHERE deptno IS NOT NULL
GROUP BY ROLLUP(deptno, job);

SELECT deptno, job, SUM(sal) AS total_sal
FROM emp WHERE deptno IS NOT NULL
GROUP BY CUBE(deptno, job);
```

---

## 8. Combining Columns Horizontally — All Join Types

- **Golden Rule:** Put how tables connect in **`ON`**, and put extra row filters in **`WHERE`**. To join **`N` tables**, you need **`N - 1`** join conditions! Use short **table aliases** (`e.`, `d.`) for speed and to avoid duplicate-column ambiguity.
- **All Join Types:**
  - **`INNER JOIN`**: Returns only rows that match in both tables *(skips `109 KAVYA` and `40 OPERATIONS`)*.
  - **`LEFT OUTER JOIN`**: Keeps **all** rows from the Left table (`EMP`) + matches (`109 KAVYA` appears with `NULL` dept). Add `WHERE d.deptno IS NULL` to find unassigned employees!
  - **`RIGHT OUTER JOIN`**: Keeps **all** rows from the Right table (`DEPT`), so empty dept `40 OPERATIONS` appears (`WHERE e.empid IS NULL` shows only empty departments).
  - **`FULL OUTER JOIN`**: Keeps unmatched rows from **both** sides (`109 KAVYA` AND `40 OPERATIONS`).
  - **`NON-EQUI JOIN`**: Connects rows using a range (`BETWEEN`, `<`, `>`) instead of `=`.
  - **`SELF JOIN`**: Connects a table to itself using two aliases (`EMP e` for worker, `EMP m` for manager).
  - **`CROSS JOIN`**: Multiplies every row of Table A × every row of Table B (no `ON` condition).

### Practical Query — All Joins Applied on Our 4 Tables

```sql
-- 1. Multi-Table 4-Way INNER JOIN (4 tables = 3 ON conditions)
SELECT e.ename, d.dname, p.pname, b.bill_month, b.bill_amount
FROM project_billing b
JOIN emp e      ON b.empid  = e.empid
JOIN dept d     ON e.deptno = d.deptno
JOIN projects p ON b.projid = p.projid
WHERE b.status = 'BILLED';

-- 2. RIGHT OUTER (empty Dept 40), FULL OUTER (KAVYA + Dept 40) & Unmatched-Only trick
SELECT e.ename, d.dname FROM emp e RIGHT OUTER JOIN dept d ON e.deptno = d.deptno;
SELECT e.ename, d.dname FROM emp e FULL  OUTER JOIN dept d ON e.deptno = d.deptno;
SELECT d.dname AS empty_dept FROM emp e RIGHT JOIN dept d ON e.deptno = d.deptno WHERE e.empid IS NULL;

-- 3. NON-EQUI JOIN (Compare annual salary against 1x to 2x project budget cap)
SELECT e.ename, (e.sal * 12) AS annual_sal, p.pname, p.proj_cap
FROM emp e JOIN projects p ON (e.sal * 12) BETWEEN p.proj_cap AND (p.proj_cap * 2);

-- 4. SELF JOIN (All staff + managers, plus who earns more OR joined earlier than their manager)
SELECT e.ename AS employee, m.ename AS manager FROM emp e LEFT JOIN emp m ON e.mgr = m.empid;
SELECT e.ename AS employee, e.sal, m.ename AS manager, m.sal AS mgr_sal
FROM emp e INNER JOIN emp m ON e.mgr = m.empid
WHERE e.sal > m.sal OR e.hiredate < m.hiredate;

-- 5. CROSS JOIN (All employee x department combinations)
SELECT e.ename, d.dname FROM emp e CROSS JOIN dept d;
```

---

## 9. Combining Rows Vertically — Set Operators (`UNION` vs `JOIN`)

- **3 Rules:** Both `SELECT` queries must return the **exact same number of columns**, in **matching datatypes**, and **`ORDER BY`** is allowed only once at the very end *(column headings always come from the 1st query)*.

| Feature | `JOIN` | `UNION` / Set Operators |
| :--- | :--- | :--- |
| Direction combined | **Horizontally** *(adds columns side-by-side)* | **Vertically** *(stacks rows top-to-bottom)* |
| Match rule | Connects via related key (`ON e.deptno = d.deptno`) | Needs same column count & types |

- **4 Operators:** **`UNION`** *(stacks rows, removes duplicates & sorts)* · **`UNION ALL`** *(keeps duplicates, faster because no sort)* · **`INTERSECT`** *(only rows present in BOTH queries)* · **`MINUS`** *(rows in 1st query that are missing from 2nd)*.

### Practical Query — Set Operators on Our 4 Tables

```sql
-- 1. UNION (removes duplicates & sorts) vs UNION ALL (keeps duplicates, faster)
SELECT job FROM emp WHERE deptno = 20
UNION
SELECT job FROM emp WHERE deptno = 30;

SELECT 'DEPT: ' || dname AS entity_name FROM dept
UNION ALL
SELECT 'PROJ: ' || pname FROM projects ORDER BY entity_name;

-- 2. INTERSECT (Employees who BOTH manage someone AND appear in project_billing)
SELECT mgr FROM emp WHERE mgr IS NOT NULL
INTERSECT
SELECT empid FROM project_billing;

-- 3. MINUS (Projects with NO active project_billing entries — reveals 103 Cloud Migration)
SELECT projid FROM projects
MINUS
SELECT projid FROM project_billing;
```

---

## 10. Subqueries, `NOT EXISTS`, Inline Views, Scalar & `ROWID`/`ROWNUM`

- **Single-Row (`=`, `>`, `<`):** Inner query returns 1 single value.
- **Multi-Row (`IN`, `ANY`, `ALL`):** **`> ANY(45000, 68000)`** means greater than the *smallest* (`> 45000`); **`> ALL(45000, 68000)`** means greater than the *largest* (`> 68000`).
- **Correlated Subquery:** Inner query references the outer query row and executes once for each outer row.
- **`NOT IN` vs `NOT EXISTS` Interview Trap:** If the inner subquery returns **even one `NULL`** *(like `109 KAVYA`'s `deptno`)*, **`NOT IN` returns 0 rows!** Always prefer **`NOT EXISTS`** for "find missing parent" queries.
- **Inline View (`FROM (...)`):** Treats a `SELECT` query as a temporary table — solves why you can't filter a window function alias (`WHERE rnk <= 3`) or `ROWNUM = 5` directly in `WHERE`.
- **Scalar Subquery (`SELECT (...)`):** Embeds a 1-value summary inside the `SELECT` list (e.g., show `%` of total payroll beside each employee).
- **`ROWID` vs `ROWNUM`:** **`ROWID`** is the permanent physical disk address of every row *(ideal for deleting duplicate rows cleanly)*; **`ROWNUM`** is a dynamic `1, 2, 3...` counter assigned while returning results *(never works as `ROWNUM = 5` directly — wrap inside an Inline View first!)*.

### Practical Query 10A — Single-Row, Multi-Row (`ANY/ALL`), Correlated & `NOT EXISTS`

```sql
-- 1. Single-Row (2nd highest salary) & Multi-Row (> ANY vs > ALL)
SELECT MAX(sal) AS second_max_sal FROM emp WHERE sal < (SELECT MAX(sal) FROM emp);
SELECT ename, sal FROM emp WHERE sal > ANY (SELECT sal FROM emp WHERE deptno = 30);
SELECT ename, sal FROM emp WHERE sal > ALL (SELECT sal FROM emp WHERE deptno = 30);

-- 2. Correlated: Earn above own dept avg + Classic Nth Highest Salary (N = 3)
SELECT e.ename, e.deptno, e.sal
FROM emp e WHERE e.sal > (SELECT AVG(sal) FROM emp WHERE deptno = e.deptno);

SELECT DISTINCT a.sal AS third_highest_sal
FROM emp a WHERE (3 - 1) = (SELECT COUNT(DISTINCT b.sal) FROM emp b WHERE a.sal < b.sal);

-- 3. Safe NOT EXISTS (Correctly finds Dept 40 OPERATIONS even though KAVYA has NULL deptno!)
SELECT d.deptno, d.dname FROM dept d
WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.deptno = d.deptno);
```

### Practical Query 10B — `ROWID` Dedup, Inline Views (`ROWNUM`), & Scalar Subqueries

```sql
-- 1. ROWID Duplicate Row Cleanup (safe demo inside SAVEPOINT)
SAVEPOINT sp_rowid;
INSERT INTO emp VALUES (998, 'DUP', 'M', 'CLERK', 100, 20000, NULL, SYSDATE, 10, NULL, 'd1@corp.com');
INSERT INTO emp VALUES (999, 'DUP', 'M', 'CLERK', 100, 20000, NULL, SYSDATE, 10, NULL, 'd2@corp.com');
DELETE FROM emp a WHERE ROWID <> (SELECT MIN(ROWID) FROM emp b WHERE b.ename = a.ename AND b.sal = a.sal);
ROLLBACK TO sp_rowid;

-- 2. Inline Views (Top-3 Rank filter, Rows 3..5, and Even-numbered rows)
SELECT * FROM (SELECT ename, sal, DENSE_RANK() OVER (ORDER BY sal DESC) AS rnk FROM emp) WHERE rnk <= 3;
SELECT * FROM (SELECT ROWNUM AS rn, t.* FROM (SELECT empid, ename, sal FROM emp ORDER BY sal DESC) t)
WHERE rn BETWEEN 3 AND 5;
SELECT * FROM (SELECT ROWNUM AS rn, empid, ename FROM emp) WHERE MOD(rn, 2) = 0;

-- 3. Scalar Subqueries (Summary counts on DUAL + % share of company payroll)
SELECT (SELECT COUNT(*) FROM emp) AS emp_cnt, (SELECT COUNT(*) FROM dept) AS dept_cnt FROM DUAL;
SELECT ename, sal, ROUND(sal * 100 / (SELECT SUM(sal) FROM emp), 1) AS pct_of_payroll FROM emp;
```

---

## 11. Ranks, `CTE` (`WITH`), `LAG`/`LEAD` & `MERGE`

| Input Salaries | `RANK()` | `DENSE_RANK()` | `ROW_NUMBER()` |
| :--- | :--- | :--- | :--- |
| `55000` | `1` | `1` | `1` |
| `45000`, `45000` *(Tie!)* | `2`, `2` | `2`, `2` | `2`, `3` |
| `32000` *(Next row)* | **`4`** *(Skips gap!)* | **`3`** *(No gap!)* | `4` *(Unique IDs)* |

- **`WITH` (CTE — Common Table Expression):** Gives a clean top-level name to an intermediate query so you avoid unreadable nested subqueries.
- **`LAG()`, `LEAD()` & Running `SUM()`:** Look at previous/next rows or calculate cumulative running totals **without** collapsing rows via `GROUP BY`. Use `PARTITION BY` to reset calculations per department/project.
- **`MERGE` (Upsert):** Updates matched rows AND inserts missing rows in **1 single statement** inside `PROJECT_BILLING`.

### Practical Query — Per-Dept Top Earners (`CTE`), `LAG`/`LEAD` MoM Growth & `MERGE`

```sql
-- 1. CTE + DENSE_RANK PARTITION BY deptno (Top 2 unique salary tiers per dept)
WITH ranked_emp AS (
  SELECT ename, deptno, sal,
         DENSE_RANK() OVER (PARTITION BY deptno ORDER BY sal DESC) AS dept_rnk
  FROM emp WHERE deptno IS NOT NULL
)
SELECT * FROM ranked_emp WHERE dept_rnk <= 2;

-- 2. Monthly Billed Revenue, Previous Month (LAG), Next Month (LEAD) & Running Total
WITH monthly_rev AS (
  SELECT bill_month, SUM(bill_amount) AS rev
  FROM project_billing WHERE status = 'BILLED' GROUP BY bill_month
)
SELECT bill_month, rev,
       LAG(rev)  OVER (ORDER BY bill_month) AS prev_month_rev,
       LEAD(rev) OVER (ORDER BY bill_month) AS next_month_rev,
       ROUND((rev - LAG(rev) OVER (ORDER BY bill_month)) * 100
             / NULLIF(LAG(rev) OVER (ORDER BY bill_month), 0), 1) AS mom_pct_growth,
       SUM(rev) OVER (ORDER BY bill_month) AS running_total
FROM monthly_rev;

-- 3. MERGE Upsert into PROJECT_BILLING (tested inside SAVEPOINT)
SAVEPOINT before_merge;
MERGE INTO project_billing b
USING (SELECT 102 AS projid, 106 AS empid, TO_DATE('2026-03-01','YYYY-MM-DD') AS bill_month,
              165 AS hrs, 38000 AS amt FROM DUAL) src
ON (b.projid = src.projid AND b.empid = src.empid AND b.bill_month = src.bill_month)
WHEN MATCHED     THEN UPDATE SET b.hours_worked = src.hrs, b.bill_amount = src.amt
WHEN NOT MATCHED THEN INSERT (projid, empid, bill_month, hours_worked, bill_amount, status)
                      VALUES (src.projid, src.empid, src.bill_month, src.hrs, src.amt, 'BILLED');
ROLLBACK TO before_merge;
```

---

## 12. Transactions (`ACID`), Security (`DCL`), Views, Synonyms, Sequences & Indexes

- **`ACID` Properties:** **A**tomicity *(all-or-nothing, e.g., debit + credit transfer)* · **C**onsistency *(all rules valid before & after)* · **I**solation *(unfinished work hidden from others)* · **D**urability *(saved permanently after `COMMIT`)*.
- **Transaction Boundaries:** Starts at first DML (`INSERT`/`UPDATE`/`DELETE`) and ends cleanly at `COMMIT`, `ROLLBACK`, `SAVEPOINT sp1` + `ROLLBACK TO sp1`, or any **DDL** *(auto-commits)*.
- **DCL (`GRANT` / `REVOKE`):** Shares (`GRANT ALL ON emp TO c##user2;`) or removes (`REVOKE ALL ON emp FROM c##user2;`) privileges. Changes become visible to other users only after **`COMMIT`**.

| Object / Concept | Difference Summary |
| :--- | :--- |
| **Simple View** vs **Complex View** | **Simple** uses 1 base table & allows `INSERT/UPDATE/DELETE` on its listed columns *(cannot update unlisted columns; also gives **Row-Level Security**, e.g. `WHERE deptno = 20`)*. **Complex** uses Joins / `GROUP BY` / `DISTINCT` / Aggregates & is **read-only**. *(Dropping base table breaks view queries!)* |
| **Synonym** vs **Alias** | **Synonym** (`CREATE SYNONYM e FOR emp`) is stored permanently in DB for all queries. **Alias** works only inside one single query. |
| **Table Scan** vs **Index Scan** | **Table Scan** checks every row slowly; **Index Scan** uses a sorted **B-Tree** to jump right to matching rows. *(Avoid functions on indexed columns in `WHERE`, like `UPPER(ename) = 'KING'`!)* |

- **Sequence & Cleanup:** Sequences generate PK IDs (`seq_emp_id.NEXTVAL`, stops cleanly at `MAXVALUE`). Drop unused objects via `DROP VIEW`, `DROP SYNONYM`, `DROP SEQUENCE`.

### Practical Query — Transactions, Delete Rules, Sequence Insert, Views & Index

```sql
-- 1. Live Test of ON DELETE SET NULL (EMP) vs ON DELETE CASCADE (PROJECT_BILLING)
SAVEPOINT before_del_test;
DELETE FROM projects WHERE projid = 100;
SELECT empid, ename, projid FROM emp WHERE empid IN (100, 104, 107); -- Set to NULL!
SELECT * FROM project_billing WHERE projid = 100;                   -- Auto-deleted!
ROLLBACK TO before_del_test;

-- 2. Create Sequence, Synonym, Simple (Row-Level Security) View & Complex View
CREATE SEQUENCE seq_emp_id START WITH 111 INCREMENT BY 1 MAXVALUE 9999;
CREATE SYNONYM e FOR emp;

CREATE VIEW v_it_emp AS SELECT empid, ename, job, sal FROM e WHERE deptno = 20;
CREATE VIEW v_dept_summary AS
  SELECT d.dname, COUNT(e.empid) AS cnt, NVL(SUM(e.sal), 0) AS totsal
  FROM dept d LEFT JOIN e ON d.deptno = e.deptno GROUP BY d.dname;

-- 3. Insert using Sequence NEXTVAL (+ prefixed text ID pattern) inside SAVEPOINT
SAVEPOINT before_seq;
INSERT INTO emp (empid, ename, gender, job, sal, deptno, emailid)
  VALUES (seq_emp_id.NEXTVAL, 'POOJA', 'F', 'DATA ANA', 49000, 20, 'pooja' || seq_emp_id.CURRVAL || '@corp.com');
ROLLBACK TO before_seq;

-- 4. Composite B-Tree Index & Execution Plan Check + DCL Security Reference
CREATE INDEX idx_emp_dept_sal ON emp (deptno, sal);
EXPLAIN PLAN FOR SELECT * FROM emp WHERE deptno = 20 AND sal >= 50000;
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);
-- DCL & Cleanup: GRANT SELECT ON v_it_emp TO c##user2;  |  REVOKE SELECT ON v_it_emp FROM c##user2;
-- DROP VIEW v_it_emp; DROP VIEW v_dept_summary; DROP SYNONYM e; DROP SEQUENCE seq_emp_id;
```
