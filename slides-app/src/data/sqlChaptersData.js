// Complete 12-Chapter Oracle SQL Guide (Ch 00–12)
// Unified 4-Table Company Schema: DEPT, PROJECTS, EMP, PROJECT_BILLING

export const SCHEMA_TABLES = [
  {
    name: 'DEPT',
    role: 'Parent #1',
    accent: '#355070',
    note: 'Holds all departments. Dept 40 (OPERATIONS) has zero employees so we can test Outer Joins and NOT EXISTS.',
    columns: [
      { name: 'DEPTNO', type: 'NUMBER(2)', badge: 'PK' },
      { name: 'DNAME', type: 'VARCHAR2(20)', badge: 'NOT NULL · UQ' },
      { name: 'LOC', type: 'VARCHAR2(20)', badge: 'NOT NULL' },
      { name: 'BUDGET', type: 'NUMBER(10,2)', badge: 'DEF 500000 · CHK >=100k' }
    ],
    rows: [
      [10, 'HR', 'HYD', 400000],
      [20, 'IT', 'BLR', 850000],
      [30, 'SALES', 'MUM', 500000],
      [40, 'OPERATIONS', 'DEL', 300000]
    ]
  },
  {
    name: 'PROJECTS',
    role: 'Parent #2',
    accent: '#4F775A',
    note: 'Holds company projects. Project 103 (Cloud Migration) has no staff assigned, and end_dt must be after start_dt.',
    columns: [
      { name: 'PROJID', type: 'NUMBER(4)', badge: 'PK' },
      { name: 'PNAME', type: 'VARCHAR2(30)', badge: 'NOT NULL · UQ' },
      { name: 'CLIENT', type: 'VARCHAR2(25)', badge: 'NOT NULL' },
      { name: 'START_DT', type: 'DATE', badge: 'DEF SYSDATE' },
      { name: 'END_DT', type: 'DATE', badge: 'TABLE CHK (>start)' },
      { name: 'PROJ_CAP', type: 'NUMBER(10,2)', badge: 'DEF 300000 · CHK >0' }
    ],
    rows: [
      [100, 'HR Attrition BI', 'RetailCorp', '2025-01-10', '2026-06-30', 350000],
      [101, 'Voter Pulse ETL', 'CivicGroup', '2025-05-01', '2026-12-31', 500000],
      [102, 'Sales Forecast ML', 'FinBank', '2026-01-01', 'NULL', 750000],
      [103, 'Cloud Migration', 'HealthPlus', 'SYSDATE', 'NULL', 300000]
    ]
  },
  {
    name: 'EMP',
    role: 'Child + Self-FK (SET NULL)',
    accent: '#C84B31',
    note: 'Holds 10 employees. 109 KAVYA has NULL dept/proj/mgr/bonus. MEENA & SATISH tie at 45,000. VIJAY earns more than Manager CHETAN.',
    columns: [
      { name: 'EMPID', type: 'NUMBER(4)', badge: 'PK' },
      { name: 'ENAME', type: 'VARCHAR2(25)', badge: 'NOT NULL' },
      { name: 'GENDER', type: 'CHAR(1)', badge: "CHK ('M','F')" },
      { name: 'JOB', type: 'VARCHAR2(20)', badge: 'NOT NULL' },
      { name: 'MGR', type: 'NUMBER(4)', badge: 'Self-FK → EMP' },
      { name: 'SAL', type: 'NUMBER(8,2)', badge: 'CHK >=10000' },
      { name: 'BONUS', type: 'NUMBER(7,2)', badge: 'NULLABLE' },
      { name: 'HIREDATE', type: 'DATE', badge: 'DEF SYSDATE · NOT NULL' },
      { name: 'DEPTNO', type: 'NUMBER(2)', badge: 'FK → DEPT (SET NULL)' },
      { name: 'PROJID', type: 'NUMBER(4)', badge: 'FK → PROJ (SET NULL)' },
      { name: 'EMAILID', type: 'VARCHAR2(45)', badge: 'UQ · CHK @' }
    ],
    rows: [
      [100, 'KING', 'M', 'PRESIDENT', 'NULL', 120000, 'NULL', '2020-02-29', 10, 100, 'king@corp.com'],
      [101, 'CHETAN', 'M', 'MANAGER', 100, 75000, 5000, '2021-06-15', 20, 101, 'chetan@corp.com'],
      [102, 'PRIYA', 'F', 'MANAGER', 100, 68000, 4000, '2022-04-10', 30, 102, 'priya@corp.com'],
      [103, 'ROHIT', 'M', 'DATA ANA', 101, 55000, 3000, '2023-01-22', 20, 101, 'rohit@corp.com'],
      [104, 'MEENA', 'F', 'DATA ANA', 101, 45000, 'NULL', '2024-03-17', 20, 100, 'meena@corp.com'],
      [105, 'VIJAY', 'M', 'DEVELOPER', 101, 82000, 6000, '2022-11-05', 20, 102, 'vijay@corp.com'],
      [106, 'SATISH', 'M', 'SALESMAN', 102, 45000, 2500, '2024-07-08', 30, 102, 'satish@corp.com'],
      [107, 'ANANYA', 'F', 'CLERK', 100, 24000, 'NULL', '2025-05-12', 10, 100, 'ananya@corp.com'],
      [108, 'RAHUL', 'M', 'SALESMAN', 102, 32000, 1500, '2025-09-20', 30, 'NULL', 'rahul@corp.com'],
      [109, 'KAVYA', 'F', 'CONSULTANT', 'NULL', 30000, 'NULL', '2026-01-11', 'NULL', 'NULL', 'kavya@corp.com']
    ]
  },
  {
    name: 'PROJECT_BILLING',
    role: 'Bridge (Composite PK + CASCADE)',
    accent: '#B45309',
    note: 'Tracks monthly project billing. Uses a 3-column Composite PK (projid, empid, bill_month) and ON DELETE CASCADE.',
    columns: [
      { name: 'PROJID', type: 'NUMBER(4)', badge: 'CPK · FK → PROJ (CASCADE)' },
      { name: 'EMPID', type: 'NUMBER(4)', badge: 'CPK · FK → EMP (CASCADE)' },
      { name: 'BILL_MONTH', type: 'DATE', badge: 'CPK · NOT NULL' },
      { name: 'HOURS_WORKED', type: 'NUMBER(4)', badge: 'CHK 1..300' },
      { name: 'BILL_AMOUNT', type: 'NUMBER(9,2)', badge: 'CHK >0' },
      { name: 'STATUS', type: 'VARCHAR2(12)', badge: "DEF 'BILLED'" }
    ],
    rows: [
      [100, 104, '2026-01-01', 120, 18000, 'BILLED'],
      [101, 103, '2026-01-01', 140, 24000, 'BILLED'],
      [101, 103, '2026-02-01', 155, 29000, 'BILLED'],
      [102, 105, '2026-02-01', 90, 11000, 'CANCELLED'],
      [102, 106, '2026-03-01', 160, 35000, 'BILLED'],
      [100, 107, '2026-04-01', 110, 26000, 'BILLED'],
      [102, 105, '2026-04-01', 100, 15000, 'PENDING'],
      [101, 101, '2026-05-01', 175, 44000, 'BILLED']
    ]
  }
];

export const SQL_CHAPTERS = [
  {
    id: '00',
    numLabel: 'Ch 00',
    seal: '礎',
    shortTitle: 'DB, Oracle & SQL Basics',
    fullTitle: '0. Database, Oracle Architecture & SQL Basics',
    tagline: 'Easy introduction to Databases, OLTP vs OLAP, RDBMS, Oracle versions, Architecture, and SQL sublanguages',
    accent: '#355070',
    voiceSummary:
      'Chapter zero introduces databases and Oracle basics. Use OLTP for daily transactions like create, read, update, and delete, and OLAP for business reports. In Oracle, permanent data lives on hard disk in the Database, while active work stays temporarily in RAM Instance until you run COMMIT.',
    concepts: [
      {
        heading: 'What Is a Database & DBMS?',
        items: [
          '**Database:** A database is simply an organized collection of related data kept in one place so it is easy to find and update. For example, a company database stores departments, employees, projects, and billing together.',
          '**OLTP vs OLAP:** Organizations use **OLTP** *(Online Transaction Processing)* for day-to-day operations — **CRUD**: Create, Read, Update, and Delete. They use **OLAP** *(Online Analytical Processing)* to check past data, spot trends, and build reports. In short: OLTP runs the business, while OLAP analyzes the business.',
          '**DBMS:** Stands for *Database Management System*. It is the software that sits between you and the database to safely create, store, and manage data.',
          '**How Databases Evolved:** `1960` FMS *(File Management System)* → `1970` HDBMS *(Hierarchical / Tree)* and NDBMS *(Network)* → `1980` **RDBMS** *(Relational)* → `1990` **ORDBMS** *(Object-Relational)*.'
        ]
      },
      {
        heading: 'RDBMS (E.F. Codd) & ORDBMS',
        items: [
          '**RDBMS Rules:** Introduced by **E.F. Codd**. Data is always stored inside **Tables** *(rows and columns)*. Every table should have a **Primary Key** *(like `empid`, `accno`, `aadharno`, `panno`, or `voterid`)* so each row stays unique.',
          '**6 Key Advantages of RDBMS:** (1) Simple English-like commands anyone can learn, (2) Less data duplication because data lives on one central server, (3) Strong security so only authorized users can enter, (4) High data quality that blocks invalid values, (5) Multi-user sharing at the exact same time, and (6) Safe money transactions.',
          '**Popular RDBMS Software:** Oracle, SQL Server *(Microsoft)*, DB2 *(IBM)*, MySQL, and PostgreSQL.',
          '**ORDBMS:** Stands for *Object-Relational DBMS* (`RDBMS + OOP Reusability`). Oracle up to version `7` was RDBMS; from version `8i` onwards, Oracle (along with SQL Server and PostgreSQL) supports ORDBMS features.'
        ]
      },
      {
        heading: 'DB Development Lifecycle & Team Roles',
        items: [
          '**6 Lifecycle Stages:** **Analysis** → **Design** *(using ER Models and Normalization to plan tables)* → **Development** *(actually creating the tables and queries)* → **Testing** *(QA team checks data with tools like Selenium)* → **Implementation** *(moving the database from DEV server to PROD server for real users)* → **Maintenance**.',
          '**Developers vs DBAs:** **Developers** create tables, views, synonyms, sequences, indexes, procedures, functions, packages, triggers, and write SQL queries. **DBAs** *(Database Administrators)* install Oracle, create the database and user accounts, take backups and restores, export/import data, and tune performance.'
        ]
      },
      {
        heading: 'Oracle Versions, Architecture & Schema',
        items: [
          '**Oracle Version Letters:** **`i`** = Internet (`8i, 9i` added web support) · **`g`** = Grid (`10g, 11g` connect multiple servers for better availability) · **`c`** = Cloud (`12c–21c` run either On-Premises on client servers or On-Cloud via providers like AWS, which lowers upfront hardware cost) · **`ai`** = Artificial Intelligence (`23ai, 26ai`).',
          '**Server Architecture (DB vs Instance):** On the server, Oracle manages two parts. The **DB** sits on the **Hard Disk** and acts as permanent storage. The **Instance** sits in **RAM** and acts as temporary memory while you work.',
          '**Client Tools:** Users connect to the server using **`SQL*Plus`** *(text/CUI screen)* or **SQL Developer** *(visual/GUI app)*.',
          '**Schema:** Any user account created inside Oracle is called a **Schema**. Admin users (`SYS` / `SYSTEM`) create practice users like `c##batch10` and grant `CONNECT` and `RESOURCE` permissions.',
          '**Metadata vs Data:** Column names and rules (`EMPID NUMBER(4)`) are **Metadata (Data Definition)**, while the actual values (`100 KING`) are **Data**.'
        ]
      },
      {
        heading: 'SQL Origin & 5 SQL Sublanguages',
        items: [
          '**What Is SQL?** *Structured Query Language* was developed by **IBM** (originally named **SEQUEL**, later renamed **SQL**). It works across all major RDBMS tools like Oracle (`SQL*Plus`), SQL Server (`SSMS`), and MySQL (`Workbench`).',
          '**1. DDL (Data Definition — auto-commits immediately):** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`, `FLASHBACK`, `PURGE`.',
          '**2. DML (Data Manipulation — stays in RAM until `COMMIT`):** `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `INSERT ALL`.',
          '**3. DQL (Data Query):** `SELECT` (displays data).',
          '**4. TCL (Transaction Control):** `COMMIT` *(save RAM to Disk)*, `ROLLBACK` *(cancel unsaved changes)*, `SAVEPOINT` *(bookmark)*.',
          '**5. DCL (Data Control):** `GRANT` *(give permissions)*, `REVOKE` *(take back permissions)*.',
          '**Normal vs Abnormal Exit:** Typing `EXIT;` saves your pending changes cleanly (**Normal Exit**). Clicking the X to close the window loses unsaved RAM work (**Abnormal Exit**).'
        ]
      }
    ],
    comparisonTable: {
      title: 'SQL (Language) vs SQL*Plus (Client Tool)',
      headers: ['Feature', 'SQL (Language)', 'SQL*Plus (Client Tool)'],
      rows: [
        ['Semicolon rule', 'Every SQL command must end with ;', 'Semicolon is not required'],
        ['Short forms', 'Cannot be abbreviated (SELECT, INSERT)', 'Can be abbreviated (DESC, ED)'],
        ['Purpose', 'Performs database data & structure operations', 'Controls screen formatting & buffer (SET LINESIZE 200, PAGESIZE 100, WRAP OFF, SHOW RECYCLEBIN, / to re-run last command)']
      ]
    },
    labs: [
      {
        title: 'Create Schema User & Grant Permissions (Admin Setup)',
        note: 'Only admin users (SYS or SYSTEM) can create a new schema user and grant permissions to connect and build tables.',
        sql: `-- Step 1: Connect as Admin (SYSTEM / MANAGER), then create user:
CREATE USER c##batch10 IDENTIFIED BY oracle
DEFAULT TABLESPACE users
QUOTA UNLIMITED ON users;

-- Step 2: Switch to PDB container if using Oracle XE/CDB:
ALTER SESSION SET CONTAINER = xepdb1;

-- Step 3: Grant permissions (without this, the new user cannot log in or create tables):
GRANT CONNECT, RESOURCE, CREATE VIEW, CREATE SYNONYM TO c##batch10;`
      }
    ]
  },
  {
    id: '01',
    numLabel: 'Ch 01',
    seal: '構',
    shortTitle: '1NF–3NF & 4-Table Schema',
    fullTitle: '1. Normalization (1NF–3NF) & Our One 4-Table Schema',
    tagline: 'How to design clean tables without duplicate data, and how our 4 company tables connect',
    accent: '#4F775A',
    voiceSummary:
      'Chapter one explains database design with First, Second, and Third Normal Form, and introduces our four connected company tables: DEPT, PROJECTS, EMP, and PROJECT_BILLING, designed with intentional NULL values and ties so every SQL concept can be practiced in one place.',
    concepts: [
      {
        heading: 'Normalization (1NF → 2NF → 3NF) in Plain English',
        items: [
          '**Why Normalize?** During the Design stage, we split messy spreadsheets into clean tables so we don’t repeat the same text thousands of times or risk mismatched updates.',
          '**1NF (First Normal Form):** Every cell in a table must hold only **one single value**. Never store comma-separated lists like `"HR, IT"` inside a single box.',
          '**2NF (Second Normal Form):** Must follow `1NF`, AND every non-key column must depend on the **entire** Primary Key. For example, in `PROJECT_BILLING` (which has a 3-column Composite PK), `hours_worked` depends on that exact project + employee + month together.',
          '**3NF (Third Normal Form):** Must follow `2NF`, AND no non-key column should depend on another non-key column. That is why department city `loc` stays inside `DEPT`, instead of being repeated on every `EMP` row.'
        ]
      },
      {
        heading: 'Our 4 Connected Tables (One Company Schema)',
        items: [
          '**1. `DEPT` (Parent #1 — 4 rows):** Stores `deptno`, `dname`, `loc`, and `budget`. Department `40 (OPERATIONS)` intentionally has zero employees so we can test Outer Joins and `NOT EXISTS`.',
          '**2. `PROJECTS` (Parent #2 — 4 rows):** Stores `projid`, `pname`, `client`, `start_dt`, `end_dt`, and `proj_cap`. Project `103 (Cloud Migration)` has no assigned staff.',
          '**3. `EMP` (Child + Self-FK — 10 rows):** Stores employee details and links to `DEPT` (`deptno`), `PROJECTS` (`projid`), and back to itself (`mgr` → `empid`). Employee `109 KAVYA` has `NULL` dept/project/manager/bonus, while `MEENA` and `SATISH` share a `45,000` salary tie.',
          '**4. `PROJECT_BILLING` (Child Bridge — 8 rows):** Links `PROJECTS` and `EMP` by `bill_month` (`Jan–May 2026`). Uses a 3-column Composite Primary Key and `ON DELETE CASCADE`.'
        ]
      }
    ],
    labs: [
      {
        title: 'Verify Your 4 Created Tables in Oracle',
        note: 'Run this after creating the tables to confirm all 4 tables exist in your schema.',
        sql: `SELECT table_name
FROM user_tables
WHERE table_name IN ('DEPT', 'PROJECTS', 'EMP', 'PROJECT_BILLING')
ORDER BY table_name;`
      }
    ]
  },
  {
    id: '02',
    numLabel: 'Ch 02',
    seal: '規',
    shortTitle: 'Datatypes & 6 Constraints',
    fullTitle: '2. Datatypes, Table Rules & All 6 Integrity Constraints',
    tagline: 'Choosing the right Oracle datatypes and protecting data quality with Primary Keys, Foreign Keys & Checks',
    accent: '#C84B31',
    voiceSummary:
      'Chapter two covers all Oracle datatypes including fixed CHAR versus variable VARCHAR2, NUMBER precision and scale, external BFILE versus internal BLOB, plus all six integrity constraints: NOT NULL, UNIQUE, PRIMARY KEY, CHECK, FOREIGN KEY with delete rules, and DEFAULT.',
    concepts: [
      {
        heading: 'Oracle Datatypes (What Values Fit & How Space Works)',
        items: [
          '**ASCII Text (256 characters — a-z, A-Z, 0-9, symbols):** `CHAR(size)` holds up to `2,000` chars with **fixed length** — if you store `"M"` in `CHAR(1)`, zero space is wasted; if you store `"RAVI"` in `CHAR(10)`, 6 spaces are wasted. `VARCHAR2(size)` holds up to `4,000` chars and **releases unused bytes**, making it ideal for names and emails. `LONG` holds up to `2 GB`, and `CLOB` holds up to `4 GB`.',
          '**Unicode Text (65,536 characters — all world languages):** Use `NCHAR`, `NVARCHAR2`, and `NCLOB` when storing non-English text.',
          '**Numbers:** `NUMBER(p)` stores integers up to `38` digits (e.g., `NUMBER(4)` allows `0` to `9999`). `NUMBER(p, s)` stores decimals where **`p`** (Precision) = total digits allowed and **`s`** (Scale) = digits after the decimal point. Extra decimal digits are auto-rounded (`5000.507` becomes `5000.51` in `NUMBER(7,2)`).',
          '**Date & Time:** `DATE` stores date + optional time *(default display format is `DD-MON-YY` / `YYYY`)*. `TIMESTAMP` stores date + time + **milliseconds**.',
          '**Binary Media (Audio, Video, Photos):** `BFILE` is an *external* LOB (file stays on disk and DB only stores the file path). **`BLOB`** is an *internal* LOB (stores the actual binary file up to `4 GB` inside the database).'
        ]
      },
      {
        heading: 'Table Naming Rules',
        items: [
          '**5 Simple Rules:** (1) Table names must start with an alphabet letter (`a–z`), (2) Max length is `128` characters, (3) No spaces or special symbols except `_`, `$`, `#`, (4) Max `1,000` columns per table, and (5) Unlimited rows.'
        ]
      },
      {
        heading: 'All 6 Integrity Constraints (Data Quality Rules)',
        items: [
          '**Why Constraints?** Constraints block invalid data before it ever enters your table. You can write them at **Column Level** *(right next to a column)* or **Table Level** *(at the bottom of `CREATE TABLE` for multi-column rules)*.',
          '**1. `NOT NULL`:** Makes a column mandatory (cannot be blank). **Must** be declared at Column Level *(or added via `ALTER TABLE ... MODIFY col NOT NULL`)*.',
          '**2. `UNIQUE`:** Blocks duplicate values, **but still allows multiple `NULL` values** because two `NULL`s are never considered equal.',
          '**3. `PRIMARY KEY`:** Combines `UNIQUE` + `NOT NULL` to uniquely identify every row. Only **1 Primary Key** is allowed per table (though it can combine columns as a **Composite Primary Key**). If you need extra unique non-null columns like `aadharno` or `panno`, declare them `UNIQUE NOT NULL`.',
          '**4. `CHECK(condition)`:** Enforces a custom business rule (`sal >= 10000`, `gender IN (\'M\', \'F\')`). Use a **Table-Level `CHECK`** to compare two columns (`end_dt > start_dt`). Note: `CHECK` allows `NULL` unless paired with `NOT NULL`.',
          '**5. `FOREIGN KEY`:** Connects a Child column to a Parent table’s Primary Key *(Parent must be created first)*. You can also create a **Composite Foreign Key** (`FOREIGN KEY(a, b) REFERENCES parent(a, b)`) pointing to a Composite PK.',
          '**3 Foreign Key Delete Rules:** `ON DELETE NO ACTION` *(default: blocks deleting Parent if Child rows exist)* · **`ON DELETE SET NULL`** *(deletes Parent and sets Child’s FK to `NULL`)* · **`ON DELETE CASCADE`** *(deletes Parent and automatically deletes its Child rows too)*.',
          '**6. `DEFAULT value`:** Automatically fills a default value (like `SYSDATE` or `500000`) when an `INSERT` skips that column.',
          '**Extra Helpers:** Use **`NOVALIDATE`** to add a new constraint without checking old existing rows. Use **`DROP PRIMARY KEY CASCADE`** to drop a parent PK along with its child FKs. View all rules via `USER_CONSTRAINTS`.'
        ]
      }
    ],
    comparisonTable: {
      title: 'UNIQUE vs PRIMARY KEY Constraint',
      headers: ['Rule', 'UNIQUE', 'PRIMARY KEY'],
      rows: [
        ['Duplicates allowed?', 'No', 'No'],
        ['NULL values allowed?', 'Yes (multiple NULLs allowed)', 'No (NULL is blocked)'],
        ['How many per table?', 'Multiple columns allowed', 'Only 1 Primary Key per table (single or composite)']
      ]
    },
    labs: [
      {
        title: 'Create All 4 Connected Tables (Parent → Child Order)',
        note: 'Creates DEPT and PROJECTS first, then EMP (with Self-FK & ON DELETE SET NULL), then PROJECT_BILLING (Composite PK & ON DELETE CASCADE).',
        sql: `-- 1. Parent #1: DEPT
CREATE TABLE dept (
  deptno NUMBER(2)     CONSTRAINT pk_dept PRIMARY KEY,
  dname  VARCHAR2(20)  NOT NULL UNIQUE,
  loc    VARCHAR2(20)  NOT NULL,
  budget NUMBER(10,2)  DEFAULT 500000 CONSTRAINT chk_dept_budget CHECK (budget >= 100000)
);

-- 2. Parent #2: PROJECTS (Table-Level CHECK compares start_dt and end_dt)
CREATE TABLE projects (
  projid   NUMBER(4)     CONSTRAINT pk_projects PRIMARY KEY,
  pname    VARCHAR2(30)  NOT NULL UNIQUE,
  client   VARCHAR2(25)  NOT NULL,
  start_dt DATE          DEFAULT SYSDATE NOT NULL,
  end_dt   DATE,
  proj_cap NUMBER(10,2)  DEFAULT 300000 CHECK (proj_cap > 0),
  CONSTRAINT chk_proj_dates CHECK (end_dt IS NULL OR end_dt > start_dt)
);

-- 3. Child: EMP (Self-FK mgr, ON DELETE SET NULL, CHAR, CHECK, UNIQUE email)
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

-- Inspect structure, constraints & NOVALIDATE / Composite FK / CASCADE examples:
DESC emp;
SELECT table_name, constraint_name, constraint_type, delete_rule
FROM user_constraints WHERE table_name IN ('DEPT','PROJECTS','EMP','PROJECT_BILLING');

ALTER TABLE emp ADD CONSTRAINT chk_hi_sal CHECK (sal >= 50000) NOVALIDATE;
ALTER TABLE emp DROP CONSTRAINT chk_hi_sal;
-- Composite FK syntax: FOREIGN KEY (projid, empid, bill_month) REFERENCES project_billing(projid, empid, bill_month)
-- Drop locked PK:     ALTER TABLE dept DROP PRIMARY KEY CASCADE;`
      }
    ]
  },
  {
    id: '03',
    numLabel: 'Ch 03',
    seal: '入',
    shortTitle: 'Adding Rows (INSERT)',
    fullTitle: '3. Loading Data (INSERT, INSERT ALL, NULLs & COMMIT)',
    tagline: 'All 4 ways to insert rows, how NULLs work, &var interactive loading, and saving RAM to Disk',
    accent: '#355070',
    voiceSummary:
      'Chapter three covers inserting rows into tables. You can insert all columns in order, name specific columns to trigger defaults or nulls, pass explicit nulls, use ampersand prompts for multiple rows, or use INSERT ALL. Always remember to run COMMIT to save your rows from RAM to hard disk.',
    concepts: [
      {
        heading: '4 Ways to Insert Data + INSERT ALL',
        items: [
          '**1. Positional Insert:** Pass a value for every column in the exact order of `DESC tabname`: `INSERT INTO dept VALUES (10, \'HR\', \'HYD\', 400000);`.',
          '**2. Column-List Insert:** Name only the columns you want to fill. Any skipped column automatically receives its `DEFAULT` value *(or `NULL` if no default exists)*.',
          '**3. Inserting `NULL`s Explicitly:** A `NULL` means completely blank or empty — it is **not** equal to `0` or a space. Pass `NULL` or `\'\'` for nullable fields like `bonus`.',
          '**4. Interactive `&var` Loop (`SQL*Plus`):** Prefix variables with `&` (`&dno`, `\'&dname\'`) so Oracle prompts you for values, then type `/` to re-run for the next row.',
          '**5. `INSERT ALL`:** Inserts multiple rows (even across different tables) in a single round-trip, ending with `SELECT 1 FROM DUAL;`.',
          '**Parent-Before-Child Order & `COMMIT`:** Always insert Parents (`DEPT`, `PROJECTS`, and Manager `100 KING`) before Child rows referencing them. `INSERT` writes to **Instance (RAM)** first — run **`COMMIT;`** to permanently save to **DB (Hard Disk)**!'
        ]
      }
    ],
    labs: [
      {
        title: 'Load All 4 Tables + Safe INSERT ALL Example',
        note: 'Loads DEPT, PROJECTS, EMP (managers before staff), and PROJECT_BILLING, then runs COMMIT.',
        sql: `-- 1. Parents first: DEPT & PROJECTS
INSERT INTO dept VALUES (10, 'HR', 'HYD', 400000);
INSERT INTO dept VALUES (20, 'IT', 'BLR', 850000);
INSERT INTO dept (deptno, dname, loc) VALUES (30, 'SALES', 'MUM'); -- budget defaults to 500000
INSERT INTO dept VALUES (40, 'OPERATIONS', 'DEL', 300000);         -- 0 staff for outer join tests

INSERT INTO projects VALUES (100, 'HR Attrition BI',   'RetailCorp', TO_DATE('2025-01-10','YYYY-MM-DD'), TO_DATE('2026-06-30','YYYY-MM-DD'), 350000);
INSERT INTO projects VALUES (101, 'Voter Pulse ETL',   'CivicGroup', TO_DATE('2025-05-01','YYYY-MM-DD'), TO_DATE('2026-12-31','YYYY-MM-DD'), 500000);
INSERT INTO projects VALUES (102, 'Sales Forecast ML', 'FinBank',    TO_DATE('2026-01-01','YYYY-MM-DD'), NULL, 750000);
INSERT INTO projects (projid, pname, client) VALUES (103, 'Cloud Migration', 'HealthPlus'); -- Uses DEFAULT

-- 2. Child EMP (Managers 100, 101, 102 inserted before staff pointing to them!)
INSERT INTO emp VALUES (100, 'KING',   'M', 'PRESIDENT',  NULL, 120000, NULL, TO_DATE('2020-02-29','YYYY-MM-DD'), 10, 100, 'king@corp.com');
INSERT INTO emp VALUES (101, 'CHETAN', 'M', 'MANAGER',    100,   75000, 5000, TO_DATE('2021-06-15','YYYY-MM-DD'), 20, 101, 'chetan@corp.com');
INSERT INTO emp VALUES (102, 'PRIYA',  'F', 'MANAGER',    100,   68000, 4000, TO_DATE('2022-04-10','YYYY-MM-DD'), 30, 102, 'priya@corp.com');
INSERT INTO emp VALUES (103, 'ROHIT',  'M', 'DATA ANA',   101,   55000, 3000, TO_DATE('2023-01-22','YYYY-MM-DD'), 20, 101, 'rohit@corp.com');
INSERT INTO emp VALUES (104, 'MEENA',  'F', 'DATA ANA',   101,   45000, NULL, TO_DATE('2024-03-17','YYYY-MM-DD'), 20, 100, 'meena@corp.com');
INSERT INTO emp VALUES (105, 'VIJAY',  'M', 'DEVELOPER',  101,   82000, 6000, TO_DATE('2022-11-05','YYYY-MM-DD'), 20, 102, 'vijay@corp.com');
INSERT INTO emp VALUES (106, 'SATISH', 'M', 'SALESMAN',   102,   45000, 2500, TO_DATE('2024-07-08','YYYY-MM-DD'), 30, 102, 'satish@corp.com');
INSERT INTO emp VALUES (107, 'ANANYA', 'F', 'CLERK',      100,   24000, NULL, TO_DATE('2025-05-12','YYYY-MM-DD'), 10, 100, 'ananya@corp.com');
INSERT INTO emp VALUES (108, 'RAHUL',  'M', 'SALESMAN',   102,   32000, 1500, TO_DATE('2025-09-20','YYYY-MM-DD'), 30, NULL,'rahul@corp.com');
INSERT INTO emp (empid, ename, gender, job, sal, hiredate, emailid)
  VALUES (109, 'KAVYA', 'F', 'CONSULTANT', 30000, TO_DATE('2026-01-11','YYYY-MM-DD'), 'kavya@corp.com'); -- NULL dept/proj/mgr/bonus

-- 3. Load Composite PK PROJECT_BILLING + Save Permanently
INSERT INTO project_billing VALUES (100, 104, TO_DATE('2026-01-01','YYYY-MM-DD'), 120, 18000, 'BILLED');
INSERT INTO project_billing VALUES (101, 103, TO_DATE('2026-01-01','YYYY-MM-DD'), 140, 24000, 'BILLED');
INSERT INTO project_billing VALUES (101, 103, TO_DATE('2026-02-01','YYYY-MM-DD'), 155, 29000, 'BILLED');
INSERT INTO project_billing VALUES (102, 105, TO_DATE('2026-02-01','YYYY-MM-DD'),  90, 11000, 'CANCELLED');
INSERT INTO project_billing VALUES (102, 106, TO_DATE('2026-03-01','YYYY-MM-DD'), 160, 35000, 'BILLED');
INSERT INTO project_billing VALUES (100, 107, TO_DATE('2026-04-01','YYYY-MM-DD'), 110, 26000, 'BILLED');
INSERT INTO project_billing VALUES (102, 105, TO_DATE('2026-04-01','YYYY-MM-DD'), 100, 15000, 'PENDING');
INSERT INTO project_billing VALUES (101, 101, TO_DATE('2026-05-01','YYYY-MM-DD'), 175, 44000, 'BILLED');
COMMIT;

-- 4. INSERT ALL demo (multi-row insert inside a SAVEPOINT so seed rows stay clean)
SAVEPOINT sp_insert_all;
INSERT ALL
  INTO dept (deptno, dname, loc, budget) VALUES (50, 'LEGAL', 'PUNE', 250000)
  INTO dept (deptno, dname, loc, budget) VALUES (60, 'R&D',   'BLR',  600000)
SELECT 1 FROM DUAL;
ROLLBACK TO sp_insert_all;

-- Interactive SQL*Plus loop (&var + /): INSERT INTO dept VALUES (&dno, '&dname', '&loc', &budget);`
      }
    ]
  },
  {
    id: '04',
    numLabel: 'Ch 04',
    seal: '選',
    shortTitle: 'Filter, Sort & FETCH',
    fullTitle: '4. Searching, Sorting & Top-N Slices (WHERE, ORDER BY, FETCH)',
    tagline: 'Filtering rows with IN, BETWEEN, LIKE, IS NULL, Aliases, DISTINCT, ORDER BY NULLS LAST & FETCH',
    accent: '#4F775A',
    voiceSummary:
      'Chapter four covers reading and filtering data. Use WHERE with IN, BETWEEN, LIKE wildcards percent and underscore, and IS NULL. Always remember Oracle sorts NULL values as the highest, so add NULLS LAST on descending sorts. Use FETCH FIRST and OFFSET to slice top rows.',
    concepts: [
      {
        heading: 'Operators & Filtering (`WHERE`)',
        items: [
          '**Arithmetic (`+ - * /`):** Used to compute formulas like `sal * 12`. Any math with `NULL` gives `NULL` unless wrapped in `NVL`.',
          '**Relational (`> >= < <= = <> / !=`):** Used inside `WHERE` conditions. In Oracle, string comparisons are **case-sensitive** (`\'KING\'` is NOT equal to `\'king\'`).',
          '**Logical (`AND`, `OR`, `NOT`):** Combine multiple conditions (`AND` requires all true; `OR` requires at least one true; `NOT` flips true/false).',
          '**`IN` vs `BETWEEN`:** Use **`IN (v1, v2)`** to match a list of exact values *(never put `%` wildcards inside `IN`, because `IN (\'MAN%\')` searches for the literal `%` character!)*. Use **`BETWEEN small AND big`** for an inclusive range.',
          '**`LIKE` Patterns:** Uses wildcard **`%`** *(0 or many characters)* and **`_`** *(exactly 1 character)* — e.g., `\'_A%\'` matches names where `A` is the 2nd letter.',
          '**`IS NULL` / `IS NOT NULL`:** Always use `IS NULL` to check for blanks (never `= NULL`).'
        ]
      },
      {
        heading: 'Aliases, DISTINCT, Sorting & Row Limiting',
        items: [
          '**Column Aliases:** Rename a column or formula heading in output (`sal * 0.20 AS hra` or `"Annual Pay"`).',
          '**`DISTINCT`:** Removes duplicate rows from your `SELECT` result (`SELECT DISTINCT sal FROM emp;`).',
          '**`ORDER BY` & `NULLS LAST`:** Sorts rows `ASC` *(default)* or `DESC`, even across multiple columns (`ORDER BY deptno ASC, sal DESC`). **Trap:** Oracle treats `NULL` as the *highest* value, so on `DESC` sorts `NULL`s appear at the top unless you write **`NULLS LAST`**.',
          '**`FETCH` & `OFFSET` (`12c+`):** Grab top rows cleanly with `FETCH FIRST 3 ROWS ONLY` or `FETCH FIRST 50 PERCENT ROWS ONLY`. Skip rows for pagination using `OFFSET 3 ROWS FETCH NEXT 1 ROW ONLY`.'
        ]
      }
    ],
    labs: [
      {
        title: 'Computed Salary Package (HRA/DA/TAX), LIKE, NULLS LAST & FETCH',
        note: 'Applies arithmetic aliases, IN/BETWEEN/IS NOT NULL filtering, LIKE patterns, multi-column sorting, and Top-N slicing.',
        sql: `-- 1. Salary package breakdown with Arithmetic Aliases + IN / BETWEEN / IS NOT NULL
SELECT empid, ename, job, sal,
       sal * 0.20 AS hra, sal * 0.30 AS da, sal * 0.10 AS tax,
       sal + (sal * 0.20) + (sal * 0.30) - (sal * 0.10) AS net_package
FROM emp
WHERE job IN ('DATA ANA', 'DEVELOPER', 'MANAGER')
  AND sal BETWEEN 45000 AND 85000
  AND bonus IS NOT NULL;

-- 2. LIKE patterns (2nd letter 'A', exact 5 chars, 3rd from end 'A')
SELECT empid, ename FROM emp WHERE ename LIKE '_A%' OR ename LIKE '_____';

-- 3. Multi-column sort with NULLS LAST, DISTINCT & FETCH pagination
SELECT empid, ename, deptno, bonus FROM emp ORDER BY deptno ASC NULLS LAST, bonus DESC NULLS LAST;
SELECT DISTINCT sal FROM emp ORDER BY sal DESC FETCH FIRST 3 ROWS ONLY;
SELECT empid, ename, sal FROM emp ORDER BY sal DESC OFFSET 3 ROWS FETCH NEXT 1 ROW ONLY;`
      }
    ]
  },
  {
    id: '05',
    numLabel: 'Ch 05',
    seal: '変',
    shortTitle: 'DML vs DDL & Dictionary',
    fullTitle: '5. Modifying Data & Structure (DELETE vs TRUNCATE vs DROP)',
    tagline: 'Updating with CASE, ALTER shrink rules, FLASHBACK Rescue, PURGE & Data Dictionary Views',
    accent: '#C84B31',
    voiceSummary:
      'Chapter five compares DML DELETE with DDL TRUNCATE and DROP. DELETE removes specific rows and can be rolled back. TRUNCATE deletes all rows at once, frees memory, and cannot be rolled back. DROP removes both structure and data into the Recycle Bin, where FLASHBACK can restore it.',
    concepts: [
      {
        heading: 'Changing Rows (`UPDATE` / `DELETE`) vs Changing Structure (`ALTER`)',
        items: [
          '**`UPDATE`:** Modifies existing row values (`SET col = val WHERE cond`, or `SET bonus = NULL`). You can pair `UPDATE` with `CASE` for conditional raises across departments.',
          '**`DELETE` *(DML)*:** Removes selected rows with `WHERE` (or all rows if `WHERE` is omitted) row-by-row, and can be undone with `ROLLBACK`.',
          '**`ALTER TABLE`:** Modifies table structure using `ADD`, `DROP COLUMN`, `RENAME COLUMN`, or `MODIFY`. **Important Rule:** A numeric column must be empty (`NULL`) to decrease its precision/scale, and any column must be empty (`NULL`) to change its datatype.',
          '**`DROP`, `FLASHBACK` & `PURGE` (`10g+`):** `DROP TABLE` deletes both data and structure, moving the table into the **Recycle Bin** (`SHOW RECYCLEBIN`). Recover an accidentally dropped table using **`FLASHBACK TABLE tab TO BEFORE DROP;`**. Permanently erase it with `PURGE TABLE` or `DROP TABLE ... PURGE;`.',
          '**`RENAME` & Data Dictionary:** Rename tables with `RENAME old_name TO new_name;`. Check your tables and users via **`USER_TABLES`**, **`ALL_USERS`**, and **`USER_CONSTRAINTS`**.'
        ]
      }
    ],
    comparisonTable: {
      title: 'DELETE vs TRUNCATE vs DROP',
      headers: ['Feature', 'DELETE (DML)', 'TRUNCATE (DDL)', 'DROP (DDL)'],
      rows: [
        ['What gets removed?', 'Selected rows (WHERE) or all rows', 'All rows only (WHERE not allowed)', 'Entire table structure + all rows'],
        ['Can you ROLLBACK?', 'Yes (until COMMIT)', 'No (DDL auto-commits)', 'No (moves to Recycle Bin)'],
        ['Memory & Recovery', 'Keeps allocated memory blocks', 'Frees memory blocks immediately', 'Recover via FLASHBACK TABLE ... TO BEFORE DROP']
      ]
    },
    labs: [
      {
        title: 'UPDATE with CASE, Date-Based DELETE, ALTER & Data Dictionary',
        note: 'Tests conditional raises inside SAVEPOINT, safely adds/renames/drops a column on EMP, and queries USER_TABLES & ALL_USERS.',
        sql: `-- 1. Department-based salary hike using UPDATE + CASE & date math DELETE (inside SAVEPOINT)
SAVEPOINT before_raise;
UPDATE emp
SET sal = CASE deptno
            WHEN 10 THEN sal + 2000
            WHEN 20 THEN sal + 5000
            ELSE sal + 1000
          END;
DELETE FROM emp WHERE TRUNC(SYSDATE - hiredate) > 2000;
ROLLBACK TO before_raise;

-- 2. Safe DDL: Add, widen, rename & drop a column cleanly
ALTER TABLE emp ADD (phone VARCHAR2(15));
ALTER TABLE emp MODIFY (phone VARCHAR2(20));
ALTER TABLE emp RENAME COLUMN phone TO mobile;
ALTER TABLE emp DROP COLUMN mobile;

-- 3. Check your tables & schemas (plus Recycle Bin workflow reference)
SELECT table_name FROM user_tables;
SELECT username FROM all_users WHERE ROWNUM <= 10;
-- Recycle Bin flow: DROP TABLE project_billing; -> SHOW RECYCLEBIN; -> FLASHBACK TABLE project_billing TO BEFORE DROP; -> PURGE TABLE project_billing;`
      }
    ]
  },
  {
    id: '06',
    numLabel: 'Ch 06',
    seal: '関',
    shortTitle: 'Functions, Format & CASE',
    fullTitle: '6. Built-In Functions, Conversions & CASE (DUAL Scratchpad)',
    tagline: 'All 13 String, 8 Numeric, 5 Date, TO_CHAR/TO_DATE/TO_NUMBER, NULL helpers & Simple/Searched CASE',
    accent: '#B45309',
    voiceSummary:
      'Chapter six covers Oracle built-in functions using DUAL as a quick one-row scratchpad. Master string functions like SUBSTR, INSTR, LPAD, REPLACE, and TRANSLATE, numeric rounding, date math with ADD_MONTHS and LAST_DAY, conversions, NULLIF to prevent divide-by-zero errors, and Simple versus Searched CASE.',
    concepts: [
      {
        heading: 'What Is DUAL? + String (13) & Numeric (8) Functions',
        items: [
          '**`DUAL` Table:** A built-in 1-row, 1-column dummy table used to test formulas or dates (`SELECT 10*5, SYSDATE FROM DUAL;`).',
          '**13 String Functions:** `UPPER`, `LOWER`, `INITCAP`, `LENGTH`, `SUBSTR(str, start, len)` *(negative start counts from end)*, `INSTR(str, ch, occ)`, `LPAD` / `RPAD` *(pad characters)*, `LTRIM` / `RTRIM` / `TRIM` *(remove spaces/chars)*, **`REPLACE`** *(swaps a whole substring)* vs **`TRANSLATE`** *(swaps character-by-character, useful for masking or stripping symbols)*, and `||` *(joins text)*.',
          '**8 Numeric Functions:** `ABS(-10)` (`10`), `POWER(3,2)` (`9`), `SQRT(25)` (`5`), `MOD(10,3)` *(remainder `1`)*, `ROUND(n, d)` *(rounds using midpoint; `-1` rounds to tens, `-2` to hundreds)*, `TRUNC(n, d)` *(cuts extra digits without rounding up)*, `CEIL(3.1)` *(rounds up to `4`)*, and `FLOOR(3.9)` *(rounds down to `3`)*.',
          '**5 Date Functions:** `SYSDATE +/- n` *(adds/subtracts days)*, `ADD_MONTHS(d, n)`, `MONTHS_BETWEEN(d1, d2)`, `LAST_DAY(d)` *(`+ 1` gives 1st day of next month)*, and `NEXT_DAY(d, \'SUNDAY\')`.'
        ]
      },
      {
        heading: 'Type Conversions, NULL Helpers & Both CASE Forms',
        items: [
          '**Implicit vs Explicit Conversion:** Oracle converts safe types automatically (`1000 + \'3000\' = 4000`). Use **`TO_CHAR`** *(date codes `YYYY, MM, MON, DY, Q`; number formats `L99G999D99` or ISO `C99G999` — change currency with `ALTER SESSION SET NLS_TERRITORY = \'INDIA\';`)*, **`TO_DATE`**, and **`TO_NUMBER`** *(use `\'$9,999\'` for literal `$` across regions)* for explicit control.',
          '**NULL & Special Functions:** **`NVL(a, b)`** replaces `NULL` *(both args must match datatype!)*. **`NVL2(a, if_not_null, if_null)`** picks between two results. **`COALESCE(a, b, c)`** returns first non-NULL. **`NULLIF(a, b)`** returns `NULL` if `a = b` *(prevents divide-by-zero!)*. **`ASCII(\'A\')`** returns `65` and **`CHR(65)`** returns `\'A\'` (`CHR(10)` adds a newline).',
          '**`CASE` Conditions:** Use **Simple `CASE col WHEN v1 ...`** when checking exact `=` matches. Use **Searched `CASE WHEN cond ...`** when checking ranges (`>=`, `BETWEEN`, `AND`).'
        ]
      }
    ],
    labs: [
      {
        title: 'String Masking, TRANSLATE Strip, Numeric & Date Functions',
        note: 'Exercises LPAD salary masking, INSTR/SUBSTR email parsing, ROUND/MOD/CEIL, and ADD_MONTHS on EMP and DUAL.',
        sql: `-- 1. String Functions on EMP & DUAL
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
FROM emp;`
      },
      {
        title: 'Conversions (TO_CHAR/TO_DATE/TO_NUMBER), NULLIF & Both CASE Forms',
        note: 'Shows safe TO_NUMBER parsing, zero-safe NULLIF ratio, and Simple vs Searched CASE.',
        sql: `SELECT ename, TO_CHAR(hiredate, 'YYYY-Q DY') AS qtr_day,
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
FROM DUAL;`
      }
    ]
  },
  {
    id: '07',
    numLabel: 'Ch 07',
    seal: '群',
    shortTitle: 'GROUP BY, HAVING & ROLLUP',
    fullTitle: '7. Grouping, Filtering Groups & Subtotals (GROUP BY, HAVING, ROLLUP, CUBE)',
    tagline: 'SQL Execution Order, Aggregate functions, WHERE vs HAVING, and ROLLUP/CUBE subtotals',
    accent: '#355070',
    voiceSummary:
      'Chapter seven explains grouping and subtotals. Oracle runs FROM, then WHERE, then GROUP BY, then HAVING, then SELECT, and finally ORDER BY. Always filter raw rows with WHERE before grouping, and filter grouped totals with HAVING after grouping.',
    concepts: [
      {
        heading: 'Execution Order, Aggregate Functions & Subtotals',
        items: [
          '**Query Execution Order:** `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`. Because `WHERE` runs before `GROUP BY` and `SELECT`, you can never put `MAX()`, `COUNT()`, or `SELECT` aliases inside `WHERE`.',
          '**5 Aggregate Functions:** `MAX`, `MIN`, `SUM`, `AVG` *(numeric only)*, and `COUNT`. Remember **`COUNT(col)`** ignores `NULL` values (`COUNT(bonus) = 5`), whereas **`COUNT(*)`** counts every row including `NULL`s (`10`).',
          '**`ROLLUP` vs `CUBE`:** Both generate subtotals and a grand total. **`ROLLUP(deptno, job)`** gives step-by-step department subtotals + Grand Total. **`CUBE(deptno, job)`** gives subtotals for *every combination* (dept totals, job totals across all depts, and Grand Total). In `SQL*Plus`, `BREAK ON dname SKIP 1` adds blank spacer lines between departments.'
        ]
      }
    ],
    comparisonTable: {
      title: 'WHERE Clause vs HAVING Clause',
      headers: ['Rule', 'WHERE', 'HAVING'],
      rows: [
        ['When does it run?', 'Before GROUP BY', 'After GROUP BY'],
        ['What does it filter?', 'Individual table rows', 'Summary / grouped buckets'],
        ['Can it use MAX(), SUM(), COUNT()?', 'No! (ORA-00934 error)', 'Yes']
      ]
    },
    labs: [
      {
        title: 'Department Summaries, HAVING >= 2, ROLLUP & CUBE',
        note: 'Counts staff and non-null bonuses per department, then builds hierarchical subtotals with ROLLUP and CUBE.',
        sql: `-- 1. Dept headcount, non-null bonus count, total pay & HAVING filter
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
GROUP BY CUBE(deptno, job);`
      }
    ]
  },
  {
    id: '08',
    numLabel: 'Ch 08',
    seal: '結',
    shortTitle: 'All Joins (Horizontal)',
    fullTitle: '8. Combining Columns Horizontally — All 5 Join Types',
    tagline: 'Connecting related tables side-by-side: Inner, Left/Right/Full Outer, Non-Equi, Self & Cross Joins',
    accent: '#4F775A',
    voiceSummary:
      'Chapter eight covers joining tables horizontally. Always put table connection keys in ON and row filters in WHERE, and remember joining N tables takes N minus one join conditions. Use LEFT, RIGHT, and FULL OUTER JOINs when you want to keep unmatched records like Kavya and empty Department forty.',
    concepts: [
      {
        heading: 'How Joins Work + All 5 Join Types',
        items: [
          '**Golden Rule:** Put how tables match inside **`ON`**, and put extra filters inside **`WHERE`**. To join **`N` tables**, you need **`N - 1`** join conditions. Always use short table aliases (`e.ename`, `d.dname`) to avoid ambiguity and help speed.',
          '**1. `INNER JOIN` (Equi Join):** Returns only rows that match in both tables *(excludes `109 KAVYA` and empty `40 OPERATIONS`)*.',
          '**2. `LEFT` / `RIGHT` / `FULL OUTER JOIN`:** `LEFT` keeps all rows from the Left table (`EMP`) + matches (`109 KAVYA` appears with `NULL` dept). `RIGHT` keeps all rows from the Right table (`40 OPERATIONS` appears). `FULL OUTER` keeps unmatched rows from **both** sides. Add `WHERE other.pk IS NULL` to isolate unmatched rows only.',
          '**3. `NON-EQUI JOIN`:** Joins tables using a range (`BETWEEN`, `<`, `>`) when there is no exact `=` key.',
          '**4. `SELF JOIN`:** Joins a table to itself using two aliases (`EMP e` for worker, `EMP m` for manager) so you can show manager names or compare salaries (`e.sal > m.sal`).',
          '**5. `CROSS JOIN`:** Multiplies every row of Table A × every row of Table B with no `ON` condition (`10 × 4 = 40` rows).'
        ]
      }
    ],
    labs: [
      {
        title: 'All Join Types Applied on Our 4 Tables',
        note: 'Includes a 4-table INNER JOIN, RIGHT/FULL OUTER with unmatched trick, NON-EQUI budget check, SELF JOIN (VIJAY > CHETAN), and CROSS JOIN.',
        sql: `-- 1. Multi-Table 4-Way INNER JOIN (4 tables = 3 ON conditions)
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
SELECT e.ename, d.dname FROM emp e CROSS JOIN dept d;`
      }
    ]
  },
  {
    id: '09',
    numLabel: 'Ch 09',
    seal: '和',
    shortTitle: 'Set Operators (Vertical)',
    fullTitle: '9. Combining Rows Vertically — Set Operators (UNION vs JOIN)',
    tagline: 'Stacking query results with UNION, UNION ALL, INTERSECT & MINUS',
    accent: '#C84B31',
    voiceSummary:
      'Chapter nine covers set operators that stack query rows vertically. Both SELECT queries must return the exact same number of columns with matching datatypes, and ORDER BY goes only at the very end. Use UNION ALL when duplicates are okay because it skips sorting and runs faster.',
    concepts: [
      {
        heading: 'Rules & All 4 Set Operators',
        items: [
          '**3 Strict Rules:** (1) Both `SELECT` queries must return the **exact same number of columns**, (2) Corresponding columns must have **matching datatypes**, and (3) `ORDER BY` is allowed only once at the very end *(column names always come from the 1st query)*.',
          '**`UNION`:** Combines rows from both queries, removes duplicates, and sorts the output.',
          '**`UNION ALL`:** Combines rows and keeps duplicates without sorting — **faster** than `UNION`.',
          '**`INTERSECT`:** Returns only rows that appear in **both** query outputs.',
          '**`MINUS`:** Returns rows present in the 1st query that are **missing** from the 2nd query *(perfect for finding Project `103` which has no billing records)*.',
        ]
      }
    ],
    comparisonTable: {
      title: 'JOIN vs UNION / Set Operators',
      headers: ['Feature', 'JOIN', 'UNION / Set Operators'],
      rows: [
        ['Merge direction', 'Horizontally (adds columns side-by-side)', 'Vertically (stacks rows top-to-bottom)'],
        ['Requirement', 'Connects via related key (ON)', 'Same column count & matching datatypes']
      ]
    },
    labs: [
      {
        title: 'UNION, UNION ALL, INTERSECT & MINUS on Our 4 Tables',
        note: 'Compares job lists, finds managers who also billed a project, and spots unbilled Project 103.',
        sql: `-- 1. UNION (removes duplicates & sorts) vs UNION ALL (keeps duplicates, faster)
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

-- 3. MINUS (Projects with NO active project_billing entries -> reveals 103 Cloud Migration)
SELECT projid FROM projects
MINUS
SELECT projid FROM project_billing;`
      }
    ]
  },
  {
    id: '10',
    numLabel: 'Ch 10',
    seal: '副',
    shortTitle: 'Subqueries & ROWID/ROWNUM',
    fullTitle: '10. Subqueries, NOT EXISTS, Inline Views, Scalar & ROWID / ROWNUM',
    tagline: 'Nested queries, > ANY vs > ALL, Nth max salary, NOT IN NULL trap, Inline Views & Duplicate cleanup',
    accent: '#355070',
    voiceSummary:
      'Chapter ten covers subqueries, inline views, scalar subqueries, and pseudo columns ROWID and ROWNUM. Always watch out for the NOT IN trap: if a subquery returns even one NULL like Kavya, NOT IN gives zero rows, so prefer NOT EXISTS. Wrap ROWNUM or rank filters inside an Inline View before filtering in WHERE.',
    concepts: [
      {
        heading: 'Subquery Types & The NOT IN Null Trap',
        items: [
          '**What Is a Subquery?** A query nested inside another query (`WHERE` condition based on an unknown value). Oracle runs the inner query first and passes its output to the outer query.',
          '**Single-Row (`=`, `>`, `<`):** Inner query returns 1 single value *(e.g., `MAX(sal)` for 2nd highest salary)*.',
          '**Multi-Row (`IN`, `ANY`, `ALL`):** Inner query returns multiple values. **`> ANY`** means greater than the *smallest* value; **`> ALL`** means greater than the *largest* value.',
          '**Correlated Subquery:** Inner query refers to a column from the outer table (`e.deptno`), so it runs once for each outer row *(e.g., above dept avg or Nth max salary `(N-1) = COUNT(DISTINCT ...)` )*.',
          '**CRITICAL `NOT IN` Trap:** If the inner subquery returns **even one `NULL`** *(like `109 KAVYA` having `deptno = NULL`)*, **`NOT IN` returns 0 rows!** Always use **`NOT EXISTS`** to safely find missing parents like Dept `40 OPERATIONS`.'
        ]
      },
      {
        heading: 'Inline Views, Scalar Subqueries, ROWID & ROWNUM',
        items: [
          '**Inline View (`FROM (...)`):** Treats a `SELECT` query as a temporary table. Needed because `WHERE` executes before `SELECT`, so you cannot filter `WHERE rnk <= 3` or `WHERE ROWNUM = 5` directly without wrapping the query first.',
          '**Scalar Subquery (`SELECT (...)`):** Places a 1-value query inside `SELECT` to display an extra summary column beside each row (like company payroll `% share`).',
          '**`ROWID` vs `ROWNUM`:** **`ROWID`** is the permanent physical disk address of every row *(used to delete duplicate rows cleanly via `MIN(ROWID)`)*. **`ROWNUM`** is a dynamic `1, 2, 3...` counter assigned while returning results *(direct `WHERE ROWNUM = 5` never works — use an Inline View alias `rn` instead)*.'
        ]
      }
    ],
    labs: [
      {
        title: 'Single/Multi-Row, Correlated 3rd Max & Safe NOT EXISTS',
        note: 'Shows 2nd highest, > ANY vs > ALL, above dept avg, 3rd highest correlated query, and why NOT EXISTS beats NOT IN.',
        sql: `-- 1. Single-Row (2nd highest salary) & Multi-Row (> ANY vs > ALL)
SELECT MAX(sal) AS second_max_sal FROM emp WHERE sal < (SELECT MAX(sal) FROM emp);
SELECT ename, sal FROM emp WHERE sal > ANY (SELECT sal FROM emp WHERE deptno = 30);
SELECT ename, sal FROM emp WHERE sal > ALL (SELECT sal FROM emp WHERE deptno = 30);

-- 2. Correlated: Earn above own dept avg + Classic Nth Highest Salary (N = 3)
SELECT e.ename, e.deptno, e.sal
FROM emp e WHERE e.sal > (SELECT AVG(sal) FROM emp WHERE deptno = e.deptno);

SELECT DISTINCT a.sal AS third_highest_sal
FROM emp a WHERE (3 - 1) = (SELECT COUNT(DISTINCT b.sal) FROM emp b WHERE a.sal < b.sal);

-- 3. NOT IN Trap (returns 0 rows due to KAVYA) vs Safe NOT EXISTS (finds Dept 40 OPERATIONS):
SELECT d.deptno, d.dname FROM dept d WHERE d.deptno NOT IN (SELECT e.deptno FROM emp e);
SELECT d.deptno, d.dname FROM dept d WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.deptno = d.deptno);`
      },
      {
        title: 'ROWID Duplicate Cleanup, Inline Views (ROWNUM) & Scalar % Share',
        note: 'Cleans duplicates safely inside SAVEPOINT, slices rows 3–5 & even rows, and computes payroll percentage share.',
        sql: `-- 1. ROWID Duplicate Row Cleanup (safe demo inside SAVEPOINT)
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
SELECT ename, sal, ROUND(sal * 100 / (SELECT SUM(sal) FROM emp), 1) AS pct_of_payroll FROM emp;`
      }
    ]
  },
  {
    id: '11',
    numLabel: 'Ch 11',
    seal: '位',
    shortTitle: 'Ranks, CTE, LAG & MERGE',
    fullTitle: '11. Window Ranks, CTE (WITH), LAG/LEAD, Running SUM & MERGE',
    tagline: 'Ranking ties cleanly, PARTITION BY groups, readable CTEs, Month-over-Month growth & Upsert MERGE',
    accent: '#4F775A',
    voiceSummary:
      'Chapter eleven covers modern analytical SQL. See how RANK skips numbers after ties while DENSE_RANK keeps ranks continuous, use PARTITION BY to rank inside each department, write cleaner queries with WITH CTEs, track Month-over-Month revenue with LAG and Running SUM, and perform upserts with MERGE.',
    concepts: [
      {
        heading: 'Window Functions, CTE (`WITH`) & Upsert (`MERGE`)',
        items: [
          '**`RANK` vs `DENSE_RANK` vs `ROW_NUMBER`:** Always require `OVER (ORDER BY ...)`. When two rows tie (like `MEENA` & `SATISH` at `45,000`), **`RANK()`** skips the next number (`1, 2, 2, 4`), **`DENSE_RANK()`** keeps sequence continuous (`1, 2, 2, 3`), and **`ROW_NUMBER()`** gives every row a unique number (`1, 2, 3, 4`).',
          '**`PARTITION BY`:** Divides the table into groups *(e.g. `PARTITION BY deptno`)* so ranking resets cleanly inside each department without collapsing rows.',
          '**`WITH` (CTE — Common Table Expression):** Lets you name an intermediate query at the very top so you avoid deeply nested subqueries.',
          '**`LAG`, `LEAD` & Running `SUM`:** `LAG()` grabs the previous row and `LEAD()` grabs the next row *(great for Month-over-Month `%` revenue growth)*. `SUM(rev) OVER (ORDER BY bill_month)` builds a cumulative running total.',
          '**`MERGE` (Upsert):** Checks if a row exists — if matched it runs `UPDATE`, and if missing it runs `INSERT`, all in **1 atomic statement**.'
        ]
      }
    ],
    comparisonTable: {
      title: 'RANK vs DENSE_RANK vs ROW_NUMBER (With 45k Tie)',
      headers: ['Salary (Desc)', 'RANK()', 'DENSE_RANK()', 'ROW_NUMBER()'],
      rows: [
        ['55,000 (ROHIT)', '1', '1', '1'],
        ['45,000 (MEENA & SATISH — Tie!)', '2, 2', '2, 2', '2, 3'],
        ['32,000 (RAHUL — Next row)', '4 (skips gap!)', '3 (no gap!)', '4 (unique ID)']
      ]
    },
    labs: [
      {
        title: 'CTE + Per-Dept Top Earners, MoM Revenue Growth & MERGE Upsert',
        note: 'Finds top 2 salary tiers per department, tracks Jan–May 2026 billing growth, and tests MERGE inside SAVEPOINT.',
        sql: `-- 1. CTE + DENSE_RANK PARTITION BY deptno (Top 2 unique salary tiers per dept)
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
SELECT TO_CHAR(bill_month, 'YYYY-MM') AS ym, rev,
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
ROLLBACK TO before_merge;`
      }
    ]
  },
  {
    id: '12',
    numLabel: 'Ch 12',
    seal: '鍵',
    shortTitle: 'Transactions, DCL & Objects',
    fullTitle: '12. Transactions (ACID), Security (DCL), Views, Synonyms, Sequences & Indexes',
    tagline: 'Saving/undoing work safely, granting permissions, and speeding up Oracle with DB objects',
    accent: '#C84B31',
    voiceSummary:
      'Chapter twelve completes the SQL course with ACID transactions, COMMIT, ROLLBACK, and SAVEPOINT, DCL security with GRANT and REVOKE, Simple versus Complex Views, permanent Synonyms, Sequences with NEXTVAL, and B-Tree Indexes verified with EXPLAIN PLAN.',
    concepts: [
      {
        heading: 'Database Transactions (`ACID`) & Security (`DCL`)',
        items: [
          '**What Is a Transaction?** A single logical unit of work (like transferring money between two accounts) where either **all** steps succeed together or **none** apply.',
          '**`ACID` Properties:** **A**tomicity *(all-or-nothing)* · **C**onsistency *(all rules valid before and after)* · **I**solation *(unfinished work hidden from other users)* · **D**urability *(saved permanently once committed)*.',
          '**Begin & End:** A transaction starts automatically on your first DML (`INSERT`/`UPDATE`/`DELETE`) and ends on `COMMIT` *(successful)*, `ROLLBACK` *(aborted)*, or any **DDL** *(auto-commits)*. Use **`SAVEPOINT sp1;`** + **`ROLLBACK TO sp1;`** to cancel only part of a transaction.',
          '**`DCL` (`GRANT` / `REVOKE`):** Share (`GRANT SELECT, UPDATE ON emp TO c##user2;`) or remove (`REVOKE ALL ...`) access. Another user accesses your table as `schema.table` (`c##batch10.emp`), and their changes appear to you only after **`COMMIT`**.'
        ]
      },
      {
        heading: 'Views, Synonyms, Sequences & B-Tree Indexes',
        items: [
          '**Views (Virtual Tables):** A view is a saved query that takes **zero table storage** and is created for **security** *(hide sensitive columns/rows)* and **simplicity** *(save complex joins)*. Dropping the base table breaks view queries.',
          '**Synonyms:** A permanent short alias for a table or view stored in the DB (`CREATE SYNONYM e FOR emp;`).',
          '**Sequences:** Auto-increment generators for Primary Keys (`CREATE SEQUENCE seq_emp_id START WITH 111 INCREMENT BY 1 MAXVALUE 9999;`). Use `.NEXTVAL` *(stops at `MAXVALUE`)* and `.CURRVAL`.',
          '**Indexes (`B-Tree`):** Like a textbook index, a B-Tree index lets Oracle jump directly to matching rows on frequent `WHERE` and `JOIN` columns. **Tip:** Avoid wrapping indexed columns inside functions in `WHERE` (like `UPPER(ename) = \'KING\'`), or Oracle falls back to a slow Table Scan! Clean up objects with `DROP VIEW / SYNONYM / SEQUENCE / INDEX`.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Views, Synonyms & Index Scans Comparison',
      headers: ['Topic', 'Option A', 'Option B'],
      rows: [
        ['Simple vs Complex View', 'Simple: 1 base table; allows DML on listed columns & Row-Level Security (WHERE deptno=20)', 'Complex: Multiple tables / GROUP BY / DISTINCT / Aggregates / Set Ops / Subqueries — read-only!'],
        ['Synonym vs Alias', 'Synonym (CREATE SYNONYM e FOR emp): Permanent, stored in DB across all queries', 'Alias: Temporary nickname valid in 1 single query only'],
        ['Index Scan vs Table Scan', 'Index Scan: Uses sorted B-Tree on indexed WHERE/JOIN cols (=, >=, <=)', 'Table Scan: Reads entire table (e.g., SELECT * FROM emp or unindexed/function-wrapped cols)']
      ]
    },
    labs: [
      {
        title: 'FK Delete Rules Test, Sequence, Views, Synonym & B-Tree EXPLAIN PLAN',
        note: 'Tests ON DELETE SET NULL vs CASCADE inside SAVEPOINT, creates DB objects, inserts via NEXTVAL, and verifies Index Scan.',
        sql: `-- 1. Live Test of ON DELETE SET NULL (EMP) vs ON DELETE CASCADE (PROJECT_BILLING)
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

-- 3. Insert using Sequence NEXTVAL (+ CURRVAL email pattern) inside SAVEPOINT
SAVEPOINT before_seq;
INSERT INTO emp (empid, ename, gender, job, sal, deptno, emailid)
  VALUES (seq_emp_id.NEXTVAL, 'POOJA', 'F', 'DATA ANA', 49000, 20, 'pooja' || seq_emp_id.CURRVAL || '@corp.com');
ROLLBACK TO before_seq;

-- 4. Composite B-Tree Index & Execution Plan Check + DCL & Cleanup Reference
CREATE INDEX idx_emp_dept_sal ON emp (deptno, sal);
EXPLAIN PLAN FOR SELECT * FROM emp WHERE deptno = 20 AND sal >= 50000;
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);
-- GRANT SELECT ON v_it_emp TO c##user2;  |  REVOKE SELECT ON v_it_emp FROM c##user2;
-- DROP VIEW v_it_emp; DROP VIEW v_dept_summary; DROP SYNONYM e; DROP SEQUENCE seq_emp_id; DROP INDEX idx_emp_dept_sal;`
      }
    ]
  }
];
