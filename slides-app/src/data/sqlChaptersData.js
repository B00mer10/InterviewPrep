// Complete 12-Chapter Oracle SQL Studio Data (Ch 00–12)
// Unified 4-Table Company Schema: DEPT, PROJECTS, EMP, PROJECT_BILLING

export const SCHEMA_TABLES = [
  {
    name: 'DEPT',
    role: 'Parent #1',
    accent: '#355070',
    note: 'Dept 40 OPERATIONS has 0 employees — built intentionally for Outer Join & NOT EXISTS tests.',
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
    note: 'Project 103 Cloud Migration has 0 assigned staff & uses Table-Level CHECK (end_dt > start_dt).',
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
    note: '109 KAVYA has NULL dept/proj/mgr/bonus. 45000 salary ties (MEENA & SATISH). VIJAY earns > Manager CHETAN.',
    columns: [
      { name: 'EMPID', type: 'NUMBER(4)', badge: 'PK' },
      { name: 'ENAME', type: 'VARCHAR2(25)', badge: 'NOT NULL' },
      { name: 'GENDER', type: 'CHAR(1)', badge: "CHK ('M','F')" },
      { name: 'JOB', type: 'VARCHAR2(20)', badge: 'NOT NULL' },
      { name: 'MGR', type: 'NUMBER(4)', badge: 'Self-FK → EMP' },
      { name: 'SAL', type: 'NUMBER(8,2)', badge: 'CHK >=10000' },
      { name: 'BONUS', type: 'NUMBER(7,2)', badge: 'NULLABLE' },
      { name: 'DEPTNO', type: 'NUMBER(2)', badge: 'FK → DEPT (SET NULL)' },
      { name: 'PROJID', type: 'NUMBER(4)', badge: 'FK → PROJ (SET NULL)' }
    ],
    rows: [
      [100, 'KING', 'M', 'PRESIDENT', 'NULL', 120000, 'NULL', 10, 100],
      [101, 'CHETAN', 'M', 'MANAGER', 100, 75000, 5000, 20, 101],
      [102, 'PRIYA', 'F', 'MANAGER', 100, 68000, 4000, 30, 102],
      [103, 'ROHIT', 'M', 'DATA ANA', 101, 55000, 3000, 20, 101],
      [104, 'MEENA', 'F', 'DATA ANA', 101, 45000, 'NULL', 20, 100],
      [105, 'VIJAY', 'M', 'DEVELOPER', 101, 82000, 6000, 20, 102],
      [106, 'SATISH', 'M', 'SALESMAN', 102, 45000, 2500, 30, 102],
      [107, 'ANANYA', 'F', 'CLERK', 100, 24000, 'NULL', 10, 100],
      [108, 'RAHUL', 'M', 'SALESMAN', 102, 32000, 1500, 30, 'NULL'],
      [109, 'KAVYA', 'F', 'CONSULTANT', 'NULL', 30000, 'NULL', 'NULL', 'NULL']
    ]
  },
  {
    name: 'PROJECT_BILLING',
    role: 'Bridge (Composite PK + CASCADE)',
    accent: '#B45309',
    note: 'Composite PK = (PROJID, EMPID, BILL_MONTH). Deleting a Parent cascades and cleans child billing entries.',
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
    tagline: 'OLTP vs OLAP, E.F. Codd RDBMS, ORDBMS, Dev vs DBA, Versions & 5 Sublanguages',
    accent: '#355070',
    voiceSummary:
      'Chapter zero covers core database fundamentals. Use OLTP for daily transactions like Create, Read, Update, Delete, and OLAP for analyzing business trends. In Oracle, your permanent data lives on Disk in the Database, while active work stays temporarily in RAM Instance until you run COMMIT.',
    concepts: [
      {
        heading: 'Database, OLTP vs OLAP & DBMS Evolution',
        items: [
          '**Database:** Organized collection of related tables kept together (our company links `DEPT`, `PROJECTS`, `EMP`, and `PROJECT_BILLING`).',
          '**OLTP vs OLAP:** **OLTP** runs daily business (`CRUD`: Create, Read, Update, Delete). **OLAP** analyzes historical data for reports & decisions.',
          '**Timeline:** `1960` FMS *(File)* → `1970` HDBMS *(Tree)* & NDBMS *(Network)* → `1980` **RDBMS** *(Tables)* → `1990` **ORDBMS** *(Tables + OOP)*.',
          '**RDBMS (by E.F. Codd):** Organizes everything as rows & columns with a Primary Key (`empid`, `accno`, `aadharno`, `panno`, `voterid`). **6 Perks:** easy commands, less duplication via one server, security, data quality, multi-user sharing, and money transactions.',
          '**ORDBMS:** `RDBMS + OOP reusability`. Oracle `1–7` = RDBMS; Oracle `8i+`, SQL Server, and PostgreSQL = ORDBMS.'
        ]
      },
      {
        heading: 'DB Lifecycle, Oracle Versions & Architecture',
        items: [
          '**Lifecycle:** `Analysis` → `Design` *(ER Model + Normalization)* → `Development` *(Devs build tables/views/queries/procs; DBAs install, create users, backup & tune)* → `Testing` *(QA / Selenium)* → `Implementation` *(DEV → PROD)* → `Maintenance`.',
          '**SQL Origin:** Created by **IBM** *(originally SEQUEL)*. Common across Oracle (`SQL*Plus`), SQL Server (`SSMS`), MySQL (`Workbench`), and PostgreSQL.',
          '**Versions:** `i` = Internet (`8i,9i`) · `g` = Grid multi-server high availability (`10g,11g`) · `c` = Cloud vs On-Premises (`12c–21c`, Cloud cuts upfront hardware cost) · `ai` = AI (`23ai,26ai`).',
          "**Server & Client:** Server has **DB** *(Hard Disk = permanent)* + **Instance** *(RAM = temporary)*. Clients: **`SQL*Plus`** *(CUI)* & **SQL Developer** *(GUI)*. A user in Oracle = a **Schema** (`SYS`/`SYSTEM` admins).",
          '**Metadata vs Data:** Column rules (`EMPID NUMBER(4)`) = **Metadata**; actual rows (`100 KING`) = **Data**. Normal **`EXIT;`** saves work; abrupt close loses RAM changes.'
        ]
      },
      {
        heading: '5 SQL Sublanguages',
        items: [
          '**DDL (Auto-commits!):** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`, `FLASHBACK`, `PURGE`.',
          '**DML (RAM until `COMMIT`):** `INSERT`, `UPDATE`, `DELETE`, `MERGE`, `INSERT ALL`.',
          '**DQL:** `SELECT` · **TCL:** `COMMIT`, `ROLLBACK`, `SAVEPOINT` · **DCL:** `GRANT`, `REVOKE`.'
        ]
      }
    ],
    comparisonTable: {
      title: 'SQL (Language) vs SQL*Plus (Client Tool)',
      headers: ['Feature', 'SQL (Language)', 'SQL*Plus (Client Tool)'],
      rows: [
        ['Ending symbol', 'Must end with semicolon ;', 'Semicolon is optional'],
        ['Short forms', 'Cannot be abbreviated (SELECT, INSERT)', 'Can be abbreviated (DESC, ED)'],
        ['Purpose', 'Queries DB data & structures', 'Formatting & session tools (SET LINESIZE 200, PAGESIZE 100, WRAP OFF, SHOW RECYCLEBIN, / re-run)']
      ]
    },
    magicWidget: { type: 'dbRam' },
    labs: [
      {
        title: 'Create Schema User & Grant Privileges (Admin Setup)',
        note: 'Admins (SYS/SYSTEM) create user schemas, allocate table quota, switch PDB container, and grant CONNECT + RESOURCE.',
        sql: `-- Run as SYSTEM (Admin) once to create your schema user:
CREATE USER c##batch10 IDENTIFIED BY oracle
DEFAULT TABLESPACE users
QUOTA UNLIMITED ON users;

ALTER SESSION SET CONTAINER = xepdb1;
GRANT CONNECT, RESOURCE, CREATE VIEW, CREATE SYNONYM TO c##batch10;`,
        resultTitle: 'Oracle Admin Console Output',
        columns: ['Step', 'Command Executed', 'Status'],
        rows: [
          [1, 'CREATE USER c##batch10 ...', 'User created (dummy until granted)'],
          [2, 'ALTER SESSION SET CONTAINER = xepdb1', 'Session altered (Pluggable DB)'],
          [3, 'GRANT CONNECT, RESOURCE, CREATE VIEW...', 'Grant succeeded (Ready to build 4 tables)']
        ]
      }
    ],
    quiz: [
      {
        q: 'You run INSERT INTO dept..., see "1 row created", and suddenly kill the terminal window without typing COMMIT or EXIT. What happens?',
        options: [
          'The row stays saved on Hard Disk forever',
          'Lost! Uncommitted DML sits only in RAM Instance and rolls back on abnormal exit',
          'Oracle auto-commits every INSERT immediately'
        ],
        answerIdx: 1,
        why: 'DML changes stay only inside temporary RAM Instance until COMMIT (or normal EXIT; / a DDL statement).'
      },
      {
        q: 'Which Oracle tool setting re-runs your exact previous SQL command with one keystroke?',
        options: ['Run semicolon ;', 'Forward slash / in SQL*Plus', 'DESC /'],
        answerIdx: 1,
        why: 'Typing / in SQL*Plus immediately re-executes the buffer’s previous command.'
      }
    ]
  },
  {
    id: '01',
    numLabel: 'Ch 01',
    seal: '構',
    shortTitle: '1NF–3NF & 4-Table Schema',
    fullTitle: '1. Normalization (1NF–3NF) & Our One 4-Table Schema',
    tagline: 'Eliminating duplicate groups, atomic cells & connecting DEPT → PROJECTS → EMP → PROJECT_BILLING',
    accent: '#4F775A',
    voiceSummary:
      'Chapter one explains database design using First, Second, and Third Normal Form, and introduces our four connected company tables: DEPT, PROJECTS, EMP, and PROJECT_BILLING, designed with intentional NULLs, ties, and empty parents so every concept works cleanly.',
    concepts: [
      {
        heading: '1NF → 2NF → 3NF in Plain English',
        items: [
          '**1NF (Single Value Per Box):** Never cram `"HR, IT"` into one column cell — one atomic value per column.',
          '**2NF (Full Key Dependency):** Starts from `1NF`, plus every non-key field must depend on the **entire** Primary Key *(why `bill_amount` belongs with `(projid, empid, bill_month)` in `PROJECT_BILLING`)*.',
          '**3NF (No Indirect Dependencies):** Starts from `2NF`, plus non-key columns can’t depend on another non-key column *(department city `loc` lives once in `DEPT`, NOT repeated on every `EMP` row)*.'
        ]
      },
      {
        heading: 'Why These Exact 4 Tables Are Special',
        items: [
          '**1. `DEPT` (4 rows):** Parent #1. Includes `40 OPERATIONS` with zero staff so `RIGHT JOIN` & `NOT EXISTS` produce real matches.',
          '**2. `PROJECTS` (4 rows):** Parent #2. Includes `103 Cloud Migration` (0 staff) and Table-Level date validation.',
          '**3. `EMP` (10 rows):** Child of `DEPT` & `PROJECTS` + Self-FK `mgr`. `109 KAVYA` has `NULL` dept/proj/mgr/bonus (`NOT IN` trap!), plus `45000` salary ties.',
          '**4. `PROJECT_BILLING` (8 rows):** Bridge child with Composite PK `(projid, empid, bill_month)`, `ON DELETE CASCADE`, and Jan–May 2026 revenue.'
        ]
      }
    ],
    magicWidget: { type: 'schemaMap' },
    labs: [
      {
        title: 'Inspect Schema Tables & Parent/Child Relationships',
        note: 'Quick check verifying all 4 tables exist cleanly inside our single schema.',
        sql: `SELECT table_name, num_rows
FROM user_tables
WHERE table_name IN ('DEPT', 'PROJECTS', 'EMP', 'PROJECT_BILLING')
ORDER BY table_name;`,
        resultTitle: 'Live Schema Snapshot',
        columns: ['TABLE_NAME', 'ROLE / SEED ROWS', 'KEY RELATION'],
        rows: [
          ['DEPT', '4 rows (10..40)', 'PK: deptno (Parent #1)'],
          ['EMP', '10 rows (100..109)', 'PK: empid | Self-FK mgr | FK deptno, projid'],
          ['PROJECTS', '4 rows (100..103)', 'PK: projid (Parent #2)'],
          ['PROJECT_BILLING', '8 rows (Jan–May 26)', 'Composite PK(projid, empid, bill_month)']
        ]
      }
    ],
    quiz: [
      {
        q: 'Why do we store department city LOC only inside DEPT instead of repeating LOC inside every EMP row?',
        options: ['1NF rule', '3NF (removes indirect transitive dependency)', 'Composite PK rule'],
        answerIdx: 1,
        why: '3NF avoids storing attributes (LOC) inside EMP that depend on a non-key/department attribute (DEPTNO) rather than EMPID.'
      }
    ]
  },
  {
    id: '02',
    numLabel: 'Ch 02',
    seal: '規',
    shortTitle: 'Datatypes & 6 Constraints',
    fullTitle: '2. Datatypes, Table Rules & All 6 Integrity Constraints',
    tagline: 'CHAR vs VARCHAR2, NUMBER(p,s), BLOB vs BFILE, Composite PK/FK, Delete Rules & NOVALIDATE',
    accent: '#C84B31',
    voiceSummary:
      'Chapter two covers all Oracle datatypes including fixed CHAR versus variable VARCHAR2, NUMBER precision and scale, external BFILE versus internal BLOB, plus all six integrity constraints: NOT NULL, UNIQUE, PRIMARY KEY, CHECK, FOREIGN KEY with its three delete rules, and DEFAULT.',
    concepts: [
      {
        heading: 'Oracle Datatypes & Table Naming Rules',
        items: [
          "**ASCII Text (256 chars):** `CHAR(size)` *(up to 2000, pads blanks — `'M'/'F'`)* · `VARCHAR2(size)` *(up to 4000, saves memory)* · `LONG` *(2 GB)* · `CLOB` *(4 GB)*.",
          '**Unicode (65,536 chars):** `NCHAR`, `NVARCHAR2`, `NCLOB` *(global languages)*.',
          '**Numbers:** `NUMBER(p)` *(integers, up to 38 digits)* · `NUMBER(p, s)` *(`p` = total digits, `s` = decimals; auto-rounds e.g. `5000.507` → `5000.51`)*.',
          '**Dates & Binary Media:** `DATE` *(date + time, `DD-MON-YY`)* · `TIMESTAMP` *(+ milliseconds)* · `BFILE` *(path on disk)* vs **`BLOB`** *(up to 4 GB inside DB)*.',
          '**Table Rules:** Start with a letter, max `128` chars, allows letters/digits/`_`/`$`/`#`, max `1,000` columns, unlimited rows.'
        ]
      },
      {
        heading: 'All 6 Integrity Constraints + FK Delete Rules',
        items: [
          '**1. `NOT NULL`:** Mandatory value; **column-level only** *(or `MODIFY col NOT NULL`)*.',
          '**2. `UNIQUE`:** No duplicates, **but allows multiple `NULL`s**. Combine `UNIQUE NOT NULL` for extra unique keys.',
          '**3. `PRIMARY KEY`:** `UNIQUE` + `NOT NULL` *(only 1 PK per table; can be multi-column **Composite PK**)*.',
          '**4. `CHECK(cond)`:** Custom rule (`sal >= 10000`, table-level `end_dt > start_dt`). Allows `NULL`.',
          '**5. `FOREIGN KEY`:** Links Child to Parent PK *(or **Composite FK**: `FOREIGN KEY(a,b) REFERENCES parent(a,b)`)*. Delete rules: `NO ACTION` (blocks), `SET NULL` (clears child FK), `CASCADE` (deletes child).',
          '**6. `DEFAULT`:** Auto-fills omitted columns on `INSERT`. Helpers: `NOVALIDATE` *(checks only new rows)*, `DROP PRIMARY KEY CASCADE`, check `USER_CONSTRAINTS`.'
        ]
      }
    ],
    comparisonTable: {
      title: 'UNIQUE vs PRIMARY KEY Constraint',
      headers: ['Rule', 'UNIQUE', 'PRIMARY KEY'],
      rows: [
        ['Duplicates allowed?', 'No', 'No'],
        ['NULL values allowed?', 'Yes (multiple NULLs allowed)', 'No (blocks NULL completely)'],
        ['Max per table', 'Multiple allowed (use UNIQUE NOT NULL for extras)', 'Strictly 1 per table (single or composite)']
      ]
    },
    magicWidget: { type: 'constraintsSim' },
    labs: [
      {
        title: 'Create All 4 Connected Tables (Parent → Child Order)',
        note: 'Covers Column-level & Table-level CHECK, Self-FK, ON DELETE SET NULL vs CASCADE, Composite PK, DEFAULT, and USER_CONSTRAINTS check.',
        sql: `CREATE TABLE dept (
  deptno NUMBER(2)     CONSTRAINT pk_dept PRIMARY KEY,
  dname  VARCHAR2(20)  NOT NULL UNIQUE,
  loc    VARCHAR2(20)  NOT NULL,
  budget NUMBER(10,2)  DEFAULT 500000 CHECK (budget >= 100000)
);

CREATE TABLE projects (
  projid   NUMBER(4)     CONSTRAINT pk_projects PRIMARY KEY,
  pname    VARCHAR2(30)  NOT NULL UNIQUE,
  client   VARCHAR2(25)  NOT NULL,
  start_dt DATE          DEFAULT SYSDATE NOT NULL,
  end_dt   DATE,
  proj_cap NUMBER(10,2)  DEFAULT 300000 CHECK (proj_cap > 0),
  CONSTRAINT chk_proj_dates CHECK (end_dt IS NULL OR end_dt > start_dt)
);

CREATE TABLE emp (
  empid    NUMBER(4)     CONSTRAINT pk_emp PRIMARY KEY,
  ename    VARCHAR2(25)  NOT NULL,
  gender   CHAR(1)       NOT NULL CHECK (gender IN ('M', 'F')),
  job      VARCHAR2(20)  NOT NULL,
  mgr      NUMBER(4)     REFERENCES emp(empid) ON DELETE SET NULL,
  sal      NUMBER(8,2)   CHECK (sal >= 10000),
  bonus    NUMBER(7,2),
  hiredate DATE          DEFAULT SYSDATE NOT NULL,
  deptno   NUMBER(2)     REFERENCES dept(deptno) ON DELETE SET NULL,
  projid   NUMBER(4)     REFERENCES projects(projid) ON DELETE SET NULL,
  emailid  VARCHAR2(45)  UNIQUE CHECK (emailid LIKE '%@%.%')
);

CREATE TABLE project_billing (
  projid       NUMBER(4)    REFERENCES projects(projid) ON DELETE CASCADE,
  empid        NUMBER(4)    REFERENCES emp(empid)      ON DELETE CASCADE,
  bill_month   DATE         NOT NULL,
  hours_worked NUMBER(4)    NOT NULL CHECK (hours_worked BETWEEN 1 AND 300),
  bill_amount  NUMBER(9,2)  NOT NULL CHECK (bill_amount > 0),
  status       VARCHAR2(12) DEFAULT 'BILLED' CHECK (status IN ('BILLED','PENDING','CANCELLED')),
  CONSTRAINT pk_proj_billing PRIMARY KEY (projid, empid, bill_month)
);

SELECT table_name, constraint_name, constraint_type, delete_rule
FROM user_constraints WHERE table_name IN ('DEPT','PROJECTS','EMP','PROJECT_BILLING');`,
        resultTitle: 'USER_CONSTRAINTS Verification (Selected Keys)',
        columns: ['TABLE_NAME', 'CONSTRAINT_NAME', 'TYPE', 'DELETE_RULE'],
        rows: [
          ['DEPT', 'PK_DEPT', 'P (Primary Key)', '—'],
          ['PROJECTS', 'CHK_PROJ_DATES', 'C (Check end>start)', '—'],
          ['EMP', 'FK_EMP_DEPT', 'R (Foreign Key)', 'SET NULL'],
          ['PROJECT_BILLING', 'PK_PROJ_BILLING', 'P (Composite PK 3 cols)', '—'],
          ['PROJECT_BILLING', 'FK_BILL_PROJ', 'R (Foreign Key)', 'CASCADE']
        ]
      }
    ],
    quiz: [
      {
        q: 'Which constraint CANNOT be declared at Table Level in CREATE TABLE?',
        options: ['CHECK', 'NOT NULL', 'PRIMARY KEY'],
        answerIdx: 1,
        why: 'NOT NULL can only be written inline on the column (or added later via ALTER TABLE ... MODIFY col NOT NULL).'
      },
      {
        q: 'An existing EMP row has sal = 24000 (ANANYA). You run ALTER TABLE emp ADD CHECK(sal >= 30000) NOVALIDATE. Result?',
        options: ['Fails with ORA-02293', 'Succeeds — skips old rows and checks only future INSERT/UPDATE', 'Deletes ANANYA'],
        answerIdx: 1,
        why: 'NOVALIDATE skips validation on pre-existing rows while still enforcing the rule on all future writes.'
      }
    ]
  },
  {
    id: '03',
    numLabel: 'Ch 03',
    seal: '入',
    shortTitle: 'Adding Rows (INSERT)',
    fullTitle: '3. Loading Data (INSERT, INSERT ALL, NULLs & COMMIT)',
    tagline: 'All 4 INSERT methods, Parent-before-Child load order, &var loop & saving RAM to Disk',
    accent: '#355070',
    voiceSummary:
      'Chapter three shows all four ways to insert rows: positional values, named columns to activate defaults or nulls, explicit null strings, and interactive ampersand prompts, plus INSERT ALL for batch loading and COMMIT to copy from temporary RAM into permanent storage.',
    concepts: [
      {
        heading: '4 Insert Ways + Parent-First Order',
        items: [
          '**1. Positional:** `INSERT INTO dept VALUES (10, \'HR\', \'HYD\', 400000);` *(exact column order)*.',
          '**2. Column List (`DEFAULT` / `NULL`):** Skip optional fields so Oracle fills `DEFAULT` (`budget = 500000`) or `NULL`.',
          '**3. Explicit `NULL` / `\'\'`:** Leaves nullable fields empty (`NULL` is **never** `0` or space!).',
          "**4. `&var` Loop (`SQL*Plus`):** `INSERT INTO dept VALUES (&dno, '&dname', ...);` — run **`/`** to load row #2 cleanly.",
          '**5. `INSERT ALL`:** Adds multiple rows in one server call ending with `SELECT 1 FROM DUAL;`.',
          '**Order Matters:** Always insert **Parents first** (`DEPT`, `PROJECTS`, Manager `100 KING` before staff) or Oracle rejects the child FK with `ORA-02291`!'
        ]
      }
    ],
    magicWidget: { type: 'insertFlow' },
    labs: [
      {
        title: 'Load All 4 Tables + Safe INSERT ALL Multi-Row Test',
        note: 'Notice managers 100, 101, 102 insert before subordinates 103..109; INSERT ALL is wrapped in SAVEPOINT so baseline rows stay clean.',
        sql: `-- Parents first:
INSERT INTO dept VALUES (10, 'HR', 'HYD', 400000);
INSERT INTO dept VALUES (20, 'IT', 'BLR', 850000);
INSERT INTO dept (deptno, dname, loc) VALUES (30, 'SALES', 'MUM'); -- DEFAULT 500000 budget
INSERT INTO dept VALUES (40, 'OPERATIONS', 'DEL', 300000);

INSERT INTO projects VALUES (100, 'HR Attrition BI', 'RetailCorp', TO_DATE('2025-01-10','YYYY-MM-DD'), TO_DATE('2026-06-30','YYYY-MM-DD'), 350000);
INSERT INTO projects (projid, pname, client) VALUES (103, 'Cloud Migration', 'HealthPlus'); -- DEFAULT start_dt & cap

-- Child EMP (109 KAVYA skips dept/proj/mgr -> NULL):
INSERT INTO emp VALUES (100, 'KING', 'M', 'PRESIDENT', NULL, 120000, NULL, TO_DATE('2020-02-29','YYYY-MM-DD'), 10, 100, 'king@corp.com');
INSERT INTO emp (empid, ename, gender, job, sal, hiredate, emailid)
  VALUES (109, 'KAVYA', 'F', 'CONSULTANT', 30000, TO_DATE('2026-01-11','YYYY-MM-DD'), 'kavya@corp.com');

-- Save RAM changes to Disk permanently:
COMMIT;

-- Multi-row INSERT ALL in 1 round-trip:
SAVEPOINT sp_insert_all;
INSERT ALL
  INTO dept (deptno, dname, loc, budget) VALUES (50, 'LEGAL', 'PUNE', 250000)
  INTO dept (deptno, dname, loc, budget) VALUES (60, 'R&D',   'BLR',  600000)
SELECT 1 FROM DUAL;
ROLLBACK TO sp_insert_all;`,
        resultTitle: 'Loaded Row Counts After Seed + Rollback of Demo',
        columns: ['TABLE', 'ROWS LOADED', 'SPECIAL DEFAULT / NULL ROW VERIFIED'],
        rows: [
          ['DEPT', 4, "30 SALES got DEFAULT budget 500000"],
          ['PROJECTS', 4, '103 Cloud Migration got SYSDATE & 300000 cap'],
          ['EMP', 10, '109 KAVYA has NULL deptno, projid, mgr, bonus'],
          ['PROJECT_BILLING', 8, 'Composite PK enforced across projid+empid+bill_month']
        ]
      }
    ],
    quiz: [
      {
        q: 'You try INSERT INTO emp VALUES (105, \'VIJAY\', ..., mgr=101, ...) BEFORE inserting 101 CHETAN. What happens?',
        options: ['Succeeds with NULL mgr', 'ORA-02291 Parent key not found (because Self-FK mgr checks empid 101)', 'Auto-inserts CHETAN'],
        answerIdx: 1,
        why: 'With a Self-FK (mgr REFERENCES emp(empid)), parent managers must exist before staff referencing them.'
      }
    ]
  },
  {
    id: '04',
    numLabel: 'Ch 04',
    seal: '選',
    shortTitle: 'Filter, Sort & FETCH',
    fullTitle: '4. Searching, Sorting & Top-N Slices (WHERE, ORDER BY, FETCH)',
    tagline: 'IN vs LIKE trap, BETWEEN, IS NULL, HRA/DA/TAX Aliases, NULLS LAST & OFFSET/FETCH',
    accent: '#4F775A',
    voiceSummary:
      'Chapter four focuses on reading and filtering data cleanly using IN, BETWEEN, LIKE wildcards percent and underscore, IS NULL checks, arithmetic column aliases, ORDER BY with NULLS LAST because Oracle sorts nulls highest, and FETCH FIRST with OFFSET pagination.',
    concepts: [
      {
        heading: 'Operators, Wildcard Trap & Sorting Rules',
        items: [
          '**Arithmetic & NULL:** `+ - * /` — remember any math with `NULL` returns `NULL` unless guarded with `NVL`.',
          '**Relational & Case Sensitivity:** `= > >= < <= <> (!=)` — strings are case-sensitive (`\'KING\' ≠ \'king\'`).',
          '**Special Operators:** `IN (v1, v2)` *(exact list — never put `%` wildcards inside `IN`!)* · `BETWEEN small AND big` *(inclusive)* · `LIKE` (`%` = 0+ chars, `_` = 1 exact char) · **`IS NULL` / `IS NOT NULL`** *(never `= NULL`)*.',
          '**Column Aliases & `DISTINCT`:** Rename formulas (`sal * 0.2 AS hra`); `DISTINCT` cuts duplicate rows.',
          '**`ORDER BY NULLS LAST`:** Oracle treats `NULL` as the *highest* value, so on `DESC` sorts NULLs jump to the top unless you write `ORDER BY bonus DESC NULLS LAST`!',
          '**Row Limiting (`12c+`):** `FETCH FIRST 3 ROWS ONLY`, `FETCH FIRST 50 PERCENT ROWS ONLY`, or `OFFSET 3 ROWS FETCH NEXT 1 ROW ONLY`.'
        ]
      }
    ],
    labs: [
      {
        title: 'Computed Salary Package (HRA/DA/TAX), LIKE Patterns & Top-N Slice',
        note: 'Try all filtering operators and Oracle 12c+ Top-N pagination on our 10 EMP rows.',
        sql: `-- 1. Salary package breakdown with Arithmetic Aliases + IN/BETWEEN/IS NOT NULL
SELECT empid, ename, job, sal,
       sal * 0.20 AS hra, sal * 0.30 AS da, sal * 0.10 AS tax,
       sal + (sal*0.20) + (sal*0.30) - (sal*0.10) AS net_package
FROM emp
WHERE job IN ('DATA ANA', 'DEVELOPER', 'MANAGER')
  AND sal BETWEEN 45000 AND 85000
  AND bonus IS NOT NULL;`,
        resultTitle: 'Query #1 Output (4 Matching Employees)',
        columns: ['EMPID', 'ENAME', 'SAL', 'HRA', 'DA', 'TAX', 'NET_PACKAGE'],
        rows: [
          [101, 'CHETAN', 75000, 15000, 22500, 7500, 105000],
          [102, 'PRIYA', 68000, 13600, 20400, 6800, 95200],
          [103, 'ROHIT', 55000, 11000, 16500, 5500, 77000],
          [105, 'VIJAY', 82000, 16400, 24600, 8200, 114800]
        ]
      },
      {
        title: 'LIKE Pattern (`_A%`), NULLS LAST & 4th Highest Row (OFFSET)',
        note: 'Shows 2nd character = A matches and pushes NULL bonuses below numeric ones.',
        sql: `SELECT empid, ename, deptno, bonus
FROM emp
WHERE ename LIKE '_A%'
ORDER BY bonus DESC NULLS LAST;

SELECT empid, ename, sal FROM emp
ORDER BY sal DESC OFFSET 3 ROWS FETCH NEXT 1 ROW ONLY;`,
        resultTitle: 'Query #2 & #3 Combined Insights',
        columns: ['EMPID', 'ENAME', 'BONUS / NOTE'],
        rows: [
          [106, 'SATISH', '2500 (2nd letter A, sorted first)'],
          [108, 'RAHUL', '1500 (2nd letter A)'],
          [109, 'KAVYA', 'NULL (pushed bottom by NULLS LAST)'],
          [102, 'PRIYA (OFFSET 3)', '68000 (4th highest salary row!)']
        ]
      }
    ],
    quiz: [
      {
        q: 'In Oracle, SELECT ename, bonus FROM emp ORDER BY bonus DESC puts KAVYA (bonus = NULL) where?',
        options: ['At the bottom automatically', 'At the very top! (unless you add NULLS LAST)', 'Excluded from results'],
        answerIdx: 1,
        why: 'Oracle treats NULL as the largest value in sorting, so DESC puts NULLs first unless you write NULLS LAST.'
      }
    ]
  },
  {
    id: '05',
    numLabel: 'Ch 05',
    seal: '変',
    shortTitle: 'DML vs DDL & Dictionary',
    fullTitle: '5. Modifying Data & Structure (DELETE vs TRUNCATE vs DROP)',
    tagline: 'UPDATE CASE, ALTER shrink rules, FLASHBACK Recycle Bin, PURGE & Data Dictionary Views',
    accent: '#C84B31',
    voiceSummary:
      'Chapter five compares DML DELETE against DDL TRUNCATE and DROP. Remember DELETE can be rolled back and accepts WHERE, TRUNCATE wipes all rows instantly and frees memory, while DROP removes the structure into the Recycle Bin where FLASHBACK can rescue it unless purged.',
    concepts: [
      {
        heading: 'UPDATE, ALTER, FLASHBACK & Dictionary Views',
        items: [
          '**`UPDATE ... CASE`:** Modify different rows conditionally in one statement *(always test risky updates after a `SAVEPOINT`!)*.',
          '**`ALTER TABLE` Golden Rule:** Use `ADD`, `DROP COLUMN`, `RENAME COLUMN`, `MODIFY`. **Column must be empty (`NULL`) to shrink a `NUMBER` precision/scale OR switch datatype!**',
          '**`FLASHBACK` & `PURGE` (`10g+`):** `DROP TABLE` moves tables to Recycle Bin (`SHOW RECYCLEBIN`). Recover with **`FLASHBACK TABLE emp TO BEFORE DROP;`**, or erase permanently via `PURGE TABLE` / `DROP TABLE ... PURGE;`.',
          '**Data Dictionary:** Query `USER_TABLES`, `ALL_USERS`, and `USER_CONSTRAINTS` to inspect metadata.'
        ]
      }
    ],
    comparisonTable: {
      title: 'DELETE vs TRUNCATE vs DROP',
      headers: ['Feature', 'DELETE (DML)', 'TRUNCATE (DDL)', 'DROP (DDL)'],
      rows: [
        ['What gets removed?', 'Selected rows (WHERE) or all rows', 'All rows only (WHERE forbidden)', 'Entire table structure + all rows'],
        ['Can ROLLBACK?', 'Yes (until COMMIT)', 'No (DDL auto-commits)', 'No (moves to Recycle Bin)'],
        ['Memory & Recovery', 'Keeps allocated blocks', 'Frees memory blocks', 'Recover via FLASHBACK TABLE ... TO BEFORE DROP']
      ]
    },
    labs: [
      {
        title: 'UPDATE with CASE, Safe ALTER Lifecycle & System Dictionary',
        note: 'Applies a temporary department raise, tests date-based DELETE inside SAVEPOINT, then verifies schema columns.',
        sql: `SAVEPOINT before_raise;
UPDATE emp
SET sal = CASE deptno
            WHEN 10 THEN sal + 2000
            WHEN 20 THEN sal + 5000
            ELSE sal + 1000
          END;
SELECT deptno, ename, sal FROM emp WHERE deptno IN (10, 20) ORDER BY empid;
ROLLBACK TO before_raise;

-- Safe DDL lifecycle on EMP
ALTER TABLE emp ADD (phone VARCHAR2(15));
ALTER TABLE emp RENAME COLUMN phone TO mobile;
ALTER TABLE emp DROP COLUMN mobile;

SELECT table_name FROM user_tables WHERE table_name IN ('DEPT','PROJECTS','EMP','PROJECT_BILLING');`,
        resultTitle: 'UPDATE CASE Preview (Inside SAVEPOINT before Rollback)',
        columns: ['DEPTNO', 'ENAME', 'OLD SAL', 'NEW SAL (+CASE)'],
        rows: [
          [10, 'KING', 120000, '122000 (+2000 HR)'],
          [20, 'CHETAN', 75000, '80000 (+5000 IT)'],
          [20, 'VIJAY', 82000, '87000 (+5000 IT)'],
          [10, 'ANANYA', 24000, '26000 (+2000 HR)']
        ]
      }
    ],
    quiz: [
      {
        q: 'You accidentally ran TRUNCATE TABLE emp; instead of DELETE. Can ROLLBACK restore the 10 employees?',
        options: ['Yes if COMMIT was not run yet', 'No — TRUNCATE is DDL, auto-commits immediately, and releases blocks', 'Yes using FLASHBACK TABLE'],
        answerIdx: 1,
        why: 'TRUNCATE is DDL (not DML): it auto-commits immediately and cannot be rolled back (and isn’t stored in Recycle Bin like DROP).'
      }
    ]
  },
  {
    id: '06',
    numLabel: 'Ch 06',
    seal: '関',
    shortTitle: 'Functions, Format & CASE',
    fullTitle: '6. Built-In Functions, Conversions & CASE (DUAL Scratchpad)',
    tagline: '13 String, 8 Numeric, 5 Date, TO_CHAR/TO_DATE/TO_NUMBER, NVL/COALESCE/NULLIF & Simple/Searched CASE',
    accent: '#B45309',
    voiceSummary:
      'Chapter six covers Oracle built-in functions using DUAL as a quick one-row scratchpad. Master string tools like SUBSTR, INSTR, LPAD, REPLACE, and TRANSLATE, numeric rounding functions, date math with ADD_MONTHS and LAST_DAY, conversions, NULLIF to stop divide by zero errors, and CASE logic.',
    concepts: [
      {
        heading: 'String (13), Numeric (8) & Date (5) Functions',
        items: [
          '**`DUAL`:** Built-in 1-row dummy table to test quick formulas (`SELECT 10*5, SYSDATE FROM DUAL;`).',
          '**String:** `UPPER`, `LOWER`, `INITCAP`, `LENGTH`, `SUBSTR(s, start, len)` *(neg counts from end)*, `INSTR`, `LPAD`/`RPAD`, `LTRIM`/`RTRIM`/`TRIM`, **`REPLACE`** *(word swap)* vs **`TRANSLATE`** *(char-for-char)*, and `||`.',
          '**Numeric:** `ABS`, `POWER`, `SQRT`, `MOD`, `ROUND(n, d)` *(`-2` hundreds)*, `TRUNC`, `CEIL` *(up)*, `FLOOR` *(down)*.',
          '**Date:** `SYSDATE +/- n`, `ADD_MONTHS`, `MONTHS_BETWEEN`, `LAST_DAY` *(`+1` = next month 1st)*, `NEXT_DAY(d, \'SUNDAY\')`.'
        ]
      },
      {
        heading: 'Conversions, NULL Helpers & Both CASE Forms',
        items: [
          "**Implicit vs Explicit:** `TO_CHAR` *(dates `YYYY, MON, Q, DY`; numbers `L` local / `C` ISO `'C99G999'`, change region with `NLS_TERRITORY = 'INDIA'`)*, `TO_DATE`, `TO_NUMBER` *(use explicit `'$9,999'` for US dollars across regions!)*.",
          "**NULL & Special:** `NVL(a,b)` *(matching datatypes!)* · `NVL2` · `COALESCE(a,b,c)` · **`NULLIF(a,b)`** *(returns `NULL` if equal — prevents `/ 0` crashes!)* · `ASCII('A') = 65` & `CHR(65) = 'A'`.",
          '**`CASE`:** **Simple `CASE col WHEN v1 ...`** (`=`) vs **Searched `CASE WHEN cond ...`** (`>=`, `BETWEEN`, `AND`).'
        ]
      }
    ],
    labs: [
      {
        title: 'String Masking, TRANSLATE Strip, Numeric & Date Functions',
        note: 'Applies LPAD salary masking, INSTR/SUBSTR username parsing, ROUND/MOD/CEIL, and ADD_MONTHS on EMP + DUAL.',
        sql: `SELECT empid, INITCAP(ename) AS clean_name,
       SUBSTR(emailid, 1, INSTR(emailid, '@') - 1) AS user_part,
       LPAD(SUBSTR(TO_CHAR(sal), -2), LENGTH(TO_CHAR(sal)), '*') AS masked_sal,
       ADD_MONTHS(hiredate, 12) AS one_yr_later,
       LAST_DAY(hiredate) + 1 AS next_month_1st
FROM emp WHERE empid IN (100, 103, 109);

SELECT POWER(3,2) AS pwr, MOD(10,3) AS rem, ROUND(386,-2) AS rnd100,
       TRUNC(38.67,1) AS trn, CEIL(3.1) AS cl, FLOOR(3.9) AS fl,
       REPLACE(TRANSLATE('@*he%$ll^#o!*', '@*%$^#!', '@@@@@@@'), '@', '') AS clean_txt
FROM DUAL;`,
        resultTitle: 'Function Sample Output (Selected Columns)',
        columns: ['EMPID', 'CLEAN_NAME', 'USER_PART', 'MASKED_SAL', '1_YR_LATER'],
        rows: [
          [100, 'King', 'king', '****00', '2021-02-28'],
          [103, 'Rohit', 'rohit', '***00', '2024-01-22'],
          [109, 'Kavya', 'kavya', '***00', '2027-01-11'],
          ['DUAL', 'pwr=9 | rem=1', 'rnd100=400 | trn=38.6', 'cl=4 | fl=3', "clean_txt='hello'"]
        ]
      },
      {
        title: 'Conversions (TO_DATE/TO_CHAR/TO_NUMBER), NULLIF & CASE',
        note: 'Demonstrates safe TO_NUMBER currency parsing, zero-safe NULLIF ratio, and Simple vs Searched CASE.',
        sql: `SELECT ename,
       COALESCE(TO_CHAR(bonus), 'NO BONUS') AS bonus_txt,
       NVL2(bonus, sal + bonus, sal) AS comp_nvl2,
       ROUND(sal / NULLIF(bonus, 0), 2) AS sal_bonus_ratio,
       CASE job WHEN 'PRESIDENT' THEN 'Exec' WHEN 'MANAGER' THEN 'Lead' ELSE 'Staff' END AS simple_role,
       CASE WHEN sal >= 80000 THEN 'High' WHEN sal >= 45000 THEN 'Mid' ELSE 'Entry' END AS searched_band
FROM emp WHERE empid IN (100, 101, 105, 108);

SELECT TO_DATE('02/22/23','MM/DD/YY') + 20 AS date_plus_20,
       ASCII('A') AS a_code, CHR(65) AS a_char,
       TO_NUMBER('$1,200','$9,999') + 800 AS usd_sum
FROM DUAL;`,
        resultTitle: 'EMP + DUAL Conversion & CASE Output',
        columns: ['ENAME', 'BONUS_TXT', 'COMP_NVL2', 'RATIO', 'SIMPLE_ROLE', 'BAND'],
        rows: [
          [100 + ' KING', 'NO BONUS', 120000, 'NULL', 'Exec', 'High'],
          ['101 CHETAN', '5000', 80000, '15', 'Lead', 'Mid'],
          ['105 VIJAY', '6000', 88000, '13.67', 'Staff', 'High'],
          ['108 RAHUL', '1500', 33500, '21.33', 'Staff', 'Entry']
        ]
      }
    ],
    quiz: [
      {
        q: 'Why is ROUND(sal / NULLIF(bonus, 0), 2) safer than ROUND(sal / bonus, 2)?',
        options: [
          'NULLIF rounds bonus automatically',
          'If bonus = 0, NULLIF(0,0) returns NULL instead of crashing with ORA-01476 Divisor is equal to zero',
          'NULLIF converts string to number'
        ],
        answerIdx: 1,
        why: 'Dividing by 0 crashes SQL; dividing by NULL simply evaluates safely to NULL.'
      }
    ]
  },
  {
    id: '07',
    numLabel: 'Ch 07',
    seal: '群',
    shortTitle: 'GROUP BY, HAVING & ROLLUP',
    fullTitle: '7. Grouping, Filtering Groups & Subtotals (GROUP BY, HAVING, ROLLUP, CUBE)',
    tagline: 'SQL Execution Order, COUNT(col) vs COUNT(*), WHERE vs HAVING & Hierarchical Subtotals',
    accent: '#355070',
    voiceSummary:
      'Chapter seven covers query execution order and group summaries. Always remember WHERE filters raw rows before grouping and can never hold aggregates like MAX or COUNT, whereas HAVING filters groups after GROUP BY. Use ROLLUP for step-by-step subtotals and CUBE for all combinations.',
    concepts: [
      {
        heading: 'Execution Order & 5 Aggregates',
        items: [
          '**Execution Order:** `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` *(why `WHERE` cannot see `MAX()` or `SELECT` aliases!)*.',
          '**`COUNT(col)` vs `COUNT(*)`:** `COUNT(bonus)` counts only **5** employees *(skips NULLs)*, whereas `COUNT(*)` counts all **10** rows!',
          '**`ROLLUP` vs `CUBE`:** `ROLLUP(deptno, job)` gives progressive subtotals + Grand Total. `CUBE(deptno, job)` gives *every* cross-combination + Grand Total. (In `SQL*Plus`, `BREAK ON dname SKIP 1` formats grouped reports.)'
        ]
      }
    ],
    comparisonTable: {
      title: 'WHERE Clause vs HAVING Clause',
      headers: ['Rule', 'WHERE', 'HAVING'],
      rows: [
        ['When does it run?', 'Before GROUP BY', 'After GROUP BY'],
        ['What does it filter?', 'Individual rows', 'Summary groups / buckets'],
        ['Can it hold MAX(), SUM(), COUNT()?', 'No! (ORA-00934 error)', 'Yes!']
      ]
    },
    magicWidget: { type: 'execPipeline' },
    labs: [
      {
        title: 'Department Headcount Summary, HAVING >= 2 & ROLLUP Totals',
        note: 'Notice COUNT(e.empid) returns 0 for Dept 40 OPERATIONS cleanly when LEFT JOIN is used.',
        sql: `-- 1. Dept headcount, non-null bonus count, & total salary with HAVING
SELECT d.dname, COUNT(e.empid) AS headcount, COUNT(e.bonus) AS bonus_cnt,
       NVL(SUM(e.sal), 0) AS dept_sal, ROUND(AVG(e.sal), 0) AS avg_sal
FROM dept d LEFT JOIN emp e ON d.deptno = e.deptno
GROUP BY d.dname
HAVING COUNT(e.empid) >= 2;

-- 2. ROLLUP subtotals per dept + Grand Total (try CUBE for job totals too!)
SELECT deptno, job, SUM(sal) AS total_sal
FROM emp WHERE deptno IS NOT NULL
GROUP BY ROLLUP(deptno, job);`,
        resultTitle: 'Query #1 Output (HAVING COUNT >= 2)',
        columns: ['DNAME', 'HEADCOUNT', 'BONUS_CNT', 'DEPT_SAL', 'AVG_SAL'],
        rows: [
          ['IT', 4, 3, 257000, 64250],
          ['SALES', 3, 3, 145000, 48333],
          ['HR', 2, 0, 144000, 72000]
        ]
      }
    ],
    quiz: [
      {
        q: 'In our 10-row EMP table (where 5 staff have NULL bonus), what does COUNT(bonus) vs COUNT(*) return?',
        options: ['Both return 10', 'COUNT(bonus) = 5, COUNT(*) = 10', 'Both return 5'],
        answerIdx: 1,
        why: 'COUNT(col) ignores NULL values (5 non-null bonuses), whereas COUNT(*) counts every row in the table (10).'
      }
    ]
  },
  {
    id: '08',
    numLabel: 'Ch 08',
    seal: '結',
    shortTitle: 'All Joins (Horizontal)',
    fullTitle: '8. Combining Columns Horizontally — All 5 Join Types',
    tagline: 'N-1 join rule, INNER 4-Table, LEFT/RIGHT/FULL OUTER, Non-Equi, Self Join (VIJAY > CHETAN) & Cross Join',
    accent: '#4F775A',
    voiceSummary:
      'Chapter eight covers joining multiple tables horizontally. Put join keys in ON and filters in WHERE, and remember joining N tables needs N minus one join conditions. Use LEFT, RIGHT, and FULL OUTER JOINs to keep unmatched rows like Kavya and empty Department forty Operations.',
    concepts: [
      {
        heading: 'All Join Types & Golden Rules',
        items: [
          '**Rule:** Connect tables in **`ON`**; filter rows in **`WHERE`**. To join **`N` tables**, write **`N - 1`** join conditions. Prefix with short table aliases (`e.ename, d.dname`).',
          '**`INNER JOIN`:** Only matching rows from both tables *(excludes `109 KAVYA` and `40 OPERATIONS`)*.',
          '**`LEFT` / `RIGHT` / `FULL OUTER JOIN`:** Keeps unmatched rows from Left (`KAVYA`), Right (`40 OPERATIONS`), or both. Add `WHERE right.pk IS NULL` to isolate unmatched rows only.',
          '**`NON-EQUI JOIN`:** Matches using ranges (`BETWEEN`, `<`, `>`) instead of `=`.',
          '**`SELF JOIN`:** Joins `EMP` to itself (`EMP e` vs `EMP m`) to match managers, higher pay (`e.sal > m.sal`), or earlier hire dates.',
          '**`CROSS JOIN`:** Cartesian product (`10 EMP × 4 DEPT = 40 pairs`).'
        ]
      }
    ],
    magicWidget: { type: 'joinMatch' },
    labs: [
      {
        title: '4-Way INNER Join + FULL OUTER + NON-EQUI + SELF Join',
        note: 'Self-join proves VIJAY (82,000) earns more than his manager CHETAN (75,000)!',
        sql: `-- 1. 4-Table INNER JOIN (N=4 tables -> 3 ON conditions)
SELECT e.ename, d.dname, p.pname, b.bill_amount
FROM project_billing b
JOIN emp e      ON b.empid  = e.empid
JOIN dept d     ON e.deptno = d.deptno
JOIN projects p ON b.projid = p.projid
WHERE b.status = 'BILLED';

-- 2. FULL OUTER JOIN (Unassigned KAVYA + Empty Dept 40 OPERATIONS)
SELECT e.ename, d.dname FROM emp e FULL OUTER JOIN dept d ON e.deptno = d.deptno;

-- 3. SELF JOIN: Who earns MORE than their own manager?
SELECT e.ename AS employee, e.sal, m.ename AS manager, m.sal AS mgr_sal
FROM emp e INNER JOIN emp m ON e.mgr = m.empid
WHERE e.sal > m.sal;`,
        resultTitle: 'Query #2 (Edge Rows) & Query #3 Output',
        columns: ['QUERY', 'EMP_NAME / PERSON', 'DETAIL / MANAGER'],
        rows: [
          ['4-Way INNER (sample)', 'ROHIT · IT · Voter Pulse ETL', 'Jan: 24,000 | Feb: 29,000'],
          ['FULL OUTER unmatched', 'KAVYA (Left only)', 'dept = NULL'],
          ['FULL OUTER unmatched', 'emp = NULL (Right only)', 'OPERATIONS (Dept 40)'],
          ['SELF JOIN (sal > mgr)', 'VIJAY (82,000)', 'Manager CHETAN (75,000)']
        ]
      }
    ],
    quiz: [
      {
        q: 'You write SELECT * FROM emp e LEFT JOIN dept d ON e.deptno = d.deptno WHERE d.loc = \'BLR\'. Does 109 KAVYA (deptno=NULL) still appear?',
        options: ['Yes because it is LEFT JOIN', 'No! WHERE d.loc = \'BLR\' removes NULL d.loc rows, turning it into an INNER JOIN', 'Shows error'],
        answerIdx: 1,
        why: 'Filters on the nullable right table inside WHERE discard unmatched NULL rows; keep right-table conditions inside ON if you want to preserve Left rows.'
      }
    ]
  },
  {
    id: '09',
    numLabel: 'Ch 09',
    seal: '和',
    shortTitle: 'Set Operators (Vertical)',
    fullTitle: '9. Combining Rows Vertically — Set Operators (UNION vs JOIN)',
    tagline: 'UNION, UNION ALL, INTERSECT & MINUS + Strict Column Count/Datatype Rules',
    accent: '#C84B31',
    voiceSummary:
      'Chapter nine explains combining query results vertically using set operators. Both SELECT statements must have identical column count and matching datatypes, with ORDER BY placed only at the bottom. Use UNION ALL when speed matters and duplicates are okay, INTERSECT for overlap, and MINUS to find missing records.',
    concepts: [
      {
        heading: 'Set Rules & All 4 Operators',
        items: [
          '**3 Rules:** Both queries must select the **same number of columns**, in **matching datatypes**, and **`ORDER BY`** goes only once at the very end *(headings come from the 1st query)*.',
          '**`UNION`:** Stacks rows, removes duplicates & sorts.',
          '**`UNION ALL`:** Keeps duplicates, **faster** *(no sorting cost)*.',
          '**`INTERSECT`:** Only rows appearing in **both** query outputs.',
          '**`MINUS`:** Rows in 1st query that are **missing** in 2nd query *(great for spotting unbilled Project `103`!)*.',
        ]
      }
    ],
    comparisonTable: {
      title: 'JOIN vs UNION / Set Operators',
      headers: ['Feature', 'JOIN', 'UNION / Set Operators'],
      rows: [
        ['Merge direction', 'Horizontally (adds columns side-by-side)', 'Vertically (stacks rows top-to-bottom)'],
        ['Requirement', 'Links tables via related key condition (ON)', 'Same column count & matching datatypes']
      ]
    },
    labs: [
      {
        title: 'UNION Jobs, INTERSECT Active Managers & MINUS Unbilled Projects',
        note: 'MINUS cleanly surfaces Project 103 (Cloud Migration) which has no PROJECT_BILLING records.',
        sql: `-- 1. Unique job titles across Dept 20 (IT) & Dept 30 (SALES)
SELECT job FROM emp WHERE deptno = 20
UNION
SELECT job FROM emp WHERE deptno = 30;

-- 2. INTERSECT: Employees who manage staff AND also billed a project
SELECT mgr FROM emp WHERE mgr IS NOT NULL
INTERSECT
SELECT empid FROM project_billing;

-- 3. MINUS: Projects with ZERO project_billing entries
SELECT projid FROM projects
MINUS
SELECT projid FROM project_billing;`,
        resultTitle: 'Real Output Across Set Queries #1, #2 & #3',
        columns: ['SET QUERY', 'RETURNED RESULT ROWS', 'MEANING'],
        rows: [
          ['Query #1 (UNION Jobs)', 'DATA ANA, DEVELOPER, MANAGER, SALESMAN', 'Sorted & deduplicated'],
          ['Query #2 (INTERSECT)', '101 (CHETAN)', 'Only manager with direct billing row'],
          ['Query #3 (MINUS)', '103', 'Project 103 Cloud Migration has 0 billing rows']
        ]
      }
    ],
    quiz: [
      {
        q: 'Which is faster when you already know two tables (like EMP_US and EMP_IND) have no duplicate rows?',
        options: ['UNION', 'UNION ALL', 'INTERSECT'],
        answerIdx: 1,
        why: 'UNION ALL skips the expensive duplicate-removal sort step that UNION performs automatically.'
      }
    ]
  },
  {
    id: '10',
    numLabel: 'Ch 10',
    seal: '副',
    shortTitle: 'Subqueries & ROWID/ROWNUM',
    fullTitle: '10. Subqueries, NOT EXISTS, Inline Views, Scalar & ROWID / ROWNUM',
    tagline: '> ANY vs > ALL, Correlated Nth Max, NOT IN NULL Trap, Inline View Slice & ROWID Dedup',
    accent: '#355070',
    voiceSummary:
      'Chapter ten is huge for SQL interviews. Learn the critical NOT IN trap where one NULL row like Kavya causes zero results unless you use NOT EXISTS. Also learn correlated Nth max salary, wrapping ROWNUM or DENSE_RANK inside an Inline View, scalar subqueries, and deleting duplicates with ROWID.',
    concepts: [
      {
        heading: 'Subqueries & The NOT IN Null Trap',
        items: [
          '**Single-Row (`=`, `>`, `<`):** Inner query returns 1 value (e.g., 2nd highest salary).',
          '**Multi-Row (`IN`, `ANY`, `ALL`):** **`> ANY`** = above *smallest*; **`> ALL`** = above *largest*.',
          '**Correlated:** Inner query refers to outer row alias (`e.deptno`) and runs once per outer row *(above dept avg & Nth max salary `(N-1) = COUNT(DISTINCT ...)` )*.',
          '**CRITICAL `NOT IN` Trap:** If the subquery returns **even one `NULL`** *(like `109 KAVYA`)*, **`NOT IN` evaluates to UNKNOWN and returns 0 rows!** Always use **`NOT EXISTS`**!'
        ]
      },
      {
        heading: 'Inline Views, Scalar Subqueries, ROWID & ROWNUM',
        items: [
          '**Inline View (`FROM (...)`):** Fixes `WHERE rnk <= 3` or `WHERE ROWNUM = 5` *(remember `WHERE` runs before `SELECT` aliases, and `ROWNUM = 5` never matches without an inline alias `rn`)*.',
          '**Scalar Subquery (`SELECT (...)`):** Embeds a 1-value total *(like company payroll)* inside each row to compute `% share`.',
          '**`ROWID` vs `ROWNUM`:** **`ROWID`** = permanent disk address *(deletes duplicates via `MIN(ROWID)`)*. **`ROWNUM`** = dynamic query counter `1, 2, 3...` *(changes when rows or ORDER BY change)*.'
        ]
      }
    ],
    labs: [
      {
        title: 'NOT IN Trap vs Safe NOT EXISTS + Correlated 3rd Max Salary',
        note: 'Proves Dept 40 OPERATIONS is missed by NOT IN (due to KAVYA’s NULL deptno) but caught cleanly by NOT EXISTS!',
        sql: `-- Compare NOT IN (returns 0 rows!) vs NOT EXISTS (finds 40 OPERATIONS):
SELECT d.deptno, d.dname FROM dept d WHERE d.deptno NOT IN (SELECT e.deptno FROM emp e);
SELECT d.deptno, d.dname FROM dept d WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.deptno = d.deptno);

-- Correlated: Employees earning above their own dept average + 3rd highest salary:
SELECT e.ename, e.deptno, e.sal FROM emp e
WHERE e.sal > (SELECT AVG(sal) FROM emp WHERE deptno = e.deptno);

SELECT DISTINCT a.sal AS third_highest_sal
FROM emp a WHERE (3 - 1) = (SELECT COUNT(DISTINCT b.sal) FROM emp b WHERE a.sal < b.sal);`,
        resultTitle: 'Verified Output on Our 10 EMP & 4 DEPT Rows',
        columns: ['QUERY', 'RETURNED ROWS', 'WHY'],
        rows: [
          ['NOT IN (SELECT deptno...)', '0 rows selected!', 'Trapped by 109 KAVYA having deptno = NULL'],
          ['NOT EXISTS (...)', '40 | OPERATIONS', 'Safe against NULLs cleanly'],
          ['> Dept AVG (Correlated)', 'KING (120k), CHETAN (75k), VIJAY (82k), PRIYA (68k)', 'Only staff beating their dept average'],
          ['3rd Highest Salary', '75000 (CHETAN)', '2 distinct salaries (120k, 82k) are higher']
        ]
      },
      {
        title: 'ROWID Dedup, Inline View (Rows 3–5 / Even Rows) & Scalar % Share',
        note: 'Wraps ROWNUM pagination & computes exact payroll % share against total 576,000.',
        sql: `-- 1. Inline View Row Slicing (Rows 3 to 5 by salary) & Even Rows
SELECT * FROM (
  SELECT ROWNUM AS rn, t.* FROM (SELECT empid, ename, sal FROM emp ORDER BY sal DESC) t
) WHERE rn BETWEEN 3 AND 5;

-- 2. Scalar Subquery (% of 576,000 total company payroll by dept)
SELECT NVL(TO_CHAR(deptno), 'UNASSIGNED') AS deptno, SUM(sal) AS dept_sal,
       (SELECT SUM(sal) FROM emp) AS total_sal,
       ROUND(SUM(sal) * 100 / (SELECT SUM(sal) FROM emp), 1) AS pct_share
FROM emp GROUP BY deptno ORDER BY dept_sal DESC;`,
        resultTitle: 'Scalar Payroll % Share Output (Total = 576,000)',
        columns: ['DEPTNO', 'DEPT_SAL', 'TOTAL_SAL', 'PCT_SHARE'],
        rows: [
          ['20 (IT)', 257000, 576000, '44.6%'],
          ['30 (SALES)', 145000, 576000, '25.2%'],
          ['10 (HR)', 144000, 576000, '25.0%'],
          ['UNASSIGNED (KAVYA)', 30000, 576000, '5.2%']
        ]
      }
    ],
    quiz: [
      {
        q: 'Why does SELECT empid, ename FROM emp WHERE ROWNUM = 5 always return 0 rows?',
        options: [
          'EMP only has 4 rows',
          'Row #1 gets ROWNUM=1, fails "=5", is discarded, so next row also becomes #1 forever — wrap in Inline View first!',
          'ROWNUM only works with ORDER BY'
        ],
        answerIdx: 1,
        why: 'Oracle assigns ROWNUM incrementally as rows pass WHERE; without a prior Inline View (SELECT ROWNUM rn...), = 5 can never pass row 1.'
      }
    ]
  },
  {
    id: '11',
    numLabel: 'Ch 11',
    seal: '位',
    shortTitle: 'Ranks, CTE, LAG & MERGE',
    fullTitle: '11. Window Ranks, CTE (WITH), LAG/LEAD, Running SUM & MERGE',
    tagline: 'RANK vs DENSE_RANK on 45,000 Ties, PARTITION BY Dept, MoM Revenue Growth & Upsert MERGE',
    accent: '#4F775A',
    voiceSummary:
      'Chapter eleven unlocks modern analytical SQL used heavily in analytics interviews. See how RANK skips numbers after ties while DENSE_RANK never leaves gaps, build clean step-by-step queries with WITH CTEs, compute Month-over-Month revenue growth using LAG and Running SUM, and perform single-query upserts with MERGE.',
    concepts: [
      {
        heading: 'Window Functions, CTE & Upsert MERGE',
        items: [
          '**`PARTITION BY`:** Splits ranking inside each department (`PARTITION BY deptno ORDER BY sal DESC`) without collapsing rows.',
          '**`WITH` (CTE):** Names an intermediate subquery block cleanly at the top — replaces messy nested inline views.',
          '**`LAG` / `LEAD` & Running `SUM`:** Peek at previous/next months (`MoM %`) and build cumulative totals (`SUM(rev) OVER (ORDER BY bill_month)`).',
          '**`MERGE` (Upsert):** Updates matched rows AND inserts missing ones in **1 atomic SQL statement**.'
        ]
      }
    ],
    comparisonTable: {
      title: 'RANK vs DENSE_RANK vs ROW_NUMBER (Emp Salaries with 45k Tie)',
      headers: ['Salary (Desc)', 'RANK()', 'DENSE_RANK()', 'ROW_NUMBER()'],
      rows: [
        ['55,000 (ROHIT)', '1', '1', '1'],
        ['45,000 (MEENA & SATISH — Tie!)', '2, 2', '2, 2', '2, 3'],
        ['32,000 (RAHUL — Next row)', '4 (Skips 3!)', '3 (No gap!)', '4 (Unique ID)']
      ]
    },
    magicWidget: { type: 'rankCompare' },
    labs: [
      {
        title: 'CTE + LAG/LEAD Monthly Revenue Growth & MERGE Upsert',
        note: 'Exact Jan–May 2026 BILLED revenue computed from PROJECT_BILLING.',
        sql: `WITH monthly_rev AS (
  SELECT bill_month, SUM(bill_amount) AS rev
  FROM project_billing WHERE status = 'BILLED' GROUP BY bill_month
)
SELECT TO_CHAR(bill_month, 'YYYY-MM') AS ym, rev,
       LAG(rev) OVER (ORDER BY bill_month) AS prev_rev,
       ROUND((rev - LAG(rev) OVER (ORDER BY bill_month)) * 100
             / NULLIF(LAG(rev) OVER (ORDER BY bill_month), 0), 1) AS mom_pct,
       SUM(rev) OVER (ORDER BY bill_month) AS running_total
FROM monthly_rev ORDER BY bill_month;

SAVEPOINT before_merge;
MERGE INTO project_billing b
USING (SELECT 102 AS projid, 106 AS empid, TO_DATE('2026-03-01','YYYY-MM-DD') AS bill_month,
              165 AS hrs, 38000 AS amt FROM DUAL) src
ON (b.projid = src.projid AND b.empid = src.empid AND b.bill_month = src.bill_month)
WHEN MATCHED     THEN UPDATE SET b.hours_worked = src.hrs, b.bill_amount = src.amt
WHEN NOT MATCHED THEN INSERT (projid, empid, bill_month, hours_worked, bill_amount, status)
                      VALUES (src.projid, src.empid, src.bill_month, src.hrs, src.amt, 'BILLED');
ROLLBACK TO before_merge;`,
        resultTitle: 'Monthly Billed Revenue, MoM % & Running Total (2026)',
        columns: ['YM', 'REV (BILLED)', 'PREV_REV (LAG)', 'MOM_PCT', 'RUNNING_TOTAL'],
        rows: [
          ['2026-01', 42000, 'NULL', 'NULL', 42000],
          ['2026-02', 29000, 42000, '-31.0%', 71000],
          ['2026-03', 35000, 29000, '+20.7%', 106000],
          ['2026-04', 26000, 35000, '-25.7%', 132000],
          ['2026-05', 44000, 26000, '+69.2%', 176000]
        ]
      }
    ],
    quiz: [
      {
        q: 'If MEENA and SATISH tie for 2nd highest salary (45,000), which function gives RAHUL (32,000) rank #3 with NO skipped number?',
        options: ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()'],
        answerIdx: 1,
        why: 'DENSE_RANK() never leaves gaps after ties (1, 2, 2, 3), unlike RANK() which jumps to 4.'
      }
    ]
  },
  {
    id: '12',
    numLabel: 'Ch 12',
    seal: '鍵',
    shortTitle: 'Transactions, DCL & Objects',
    fullTitle: '12. Transactions (ACID), Security (DCL), Views, Synonyms, Sequences & Indexes',
    tagline: 'Atomicity, SAVEPOINT, GRANT/REVOKE, Row-Level Views, Synonym vs Alias, Sequence & B-Tree EXPLAIN PLAN',
    accent: '#C84B31',
    voiceSummary:
      'Chapter twelve completes the SQL curriculum with ACID transactions, COMMIT, ROLLBACK, and SAVEPOINT, DCL security using GRANT and REVOKE, Simple versus Complex Views, permanent Synonyms versus temporary Aliases, Sequences with NEXTVAL, and B-Tree Indexes checked with EXPLAIN PLAN.',
    concepts: [
      {
        heading: 'ACID Transactions & DCL Security',
        items: [
          '**`ACID`:** **A**tomicity *(all-or-nothing transfer)* · **C**onsistency *(constraints intact)* · **I**solation *(hidden until commit)* · **D**urability *(permanent after `COMMIT`)*.',
          '**Boundaries:** Starts implicitly on DML; ends on `COMMIT` *(successful)*, `ROLLBACK` *(aborted)*, `SAVEPOINT` partial undo, or any **DDL** *(auto-commits)*.',
          '**`GRANT` / `REVOKE`:** Other users access `schema.table` (`SELECT * FROM c##batch10.emp;`) and see updates only after `COMMIT`.'
        ]
      },
      {
        heading: 'DB Objects (Views, Synonyms, Sequences & B-Tree Indexes)',
        items: [
          '**View (Virtual Table):** Stores **only the query** *(0 data, 0 storage)* for **security** & **simplicity**.',
          '**Sequence:** Generates PK IDs (`seq_emp_id.NEXTVAL` / `.CURRVAL`, stops at `MAXVALUE`). Drop unused objects with `DROP VIEW / SYNONYM / SEQUENCE / INDEX`.'
        ]
      }
    ],
    comparisonTable: {
      title: 'Views, Synonyms & Index Scans Comparison',
      headers: ['Topic', 'Option A', 'Option B'],
      rows: [
        ['Simple vs Complex View', 'Simple: 1 table, updatable on listed cols, Row-Level Security (WHERE deptno=20)', 'Complex: Joins/GROUP BY/DISTINCT/Aggregates/Set Ops/Subqueries — read-only!'],
        ['Synonym vs Alias', 'Synonym (CREATE SYNONYM e FOR emp): Permanent, stored in DB across queries', 'Alias: Temporary nickname valid in 1 query only'],
        ['Index Scan vs Table Scan', 'Index Scan: Uses sorted B-Tree on indexed WHERE/JOIN cols (=, >=, <=)', 'Table Scan: Reads entire table (or when wrapping col in UPPER(ename)!)']
      ]
    },
    magicWidget: { type: 'acidBtree' },
    labs: [
      {
        title: 'Live FK Delete Rules + Sequence, Views, Synonym & B-Tree Index Plan',
        note: 'Tests ON DELETE SET NULL vs CASCADE safely inside SAVEPOINT, builds all DB objects, and checks Index Scan plan.',
        sql: `-- 1. Test ON DELETE SET NULL (EMP) vs ON DELETE CASCADE (PROJECT_BILLING)
SAVEPOINT before_del_test;
DELETE FROM projects WHERE projid = 100;
SELECT empid, ename, projid FROM emp WHERE empid IN (100, 104, 107); -- projid -> NULL!
SELECT * FROM project_billing WHERE projid = 100;                   -- rows deleted!
ROLLBACK TO before_del_test;

-- 2. Create Sequence, Synonym, Views & B-Tree Index
CREATE SEQUENCE seq_emp_id START WITH 111 INCREMENT BY 1 MAXVALUE 9999;
CREATE SYNONYM e FOR emp;
CREATE VIEW v_it_emp AS SELECT empid, ename, job, sal FROM e WHERE deptno = 20;
CREATE VIEW v_dept_summary AS
  SELECT d.dname, COUNT(e.empid) AS cnt, NVL(SUM(e.sal), 0) AS totsal
  FROM dept d LEFT JOIN e ON d.deptno = e.deptno GROUP BY d.dname;

CREATE INDEX idx_emp_dept_sal ON emp (deptno, sal);
EXPLAIN PLAN FOR SELECT * FROM emp WHERE deptno = 20 AND sal >= 50000;
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);`,
        resultTitle: 'Observed Execution & Delete Rule Behavior',
        columns: ['ACTION / QUERY', 'OBSERVED BEHAVIOR', 'RESTORED BY'],
        rows: [
          ['DELETE projects 100 → EMP', 'KING (100), MEENA (104), ANANYA (107) stay with projid = NULL', 'ROLLBACK TO before_del_test'],
          ['DELETE projects 100 → BILLING', '2 billing rows (projid=100) auto-deleted by CASCADE', 'ROLLBACK TO before_del_test'],
          ['CREATE VIEW v_it_emp', 'Row-Level Security view exposes only Dept 20 IT rows', 'DROP VIEW v_it_emp'],
          ['EXPLAIN PLAN (idx_emp_dept_sal)', 'INDEX RANGE SCAN on IDX_EMP_DEPT_SAL instead of Full Table Scan', 'DROP INDEX idx_emp_dept_sal']
        ]
      }
    ],
    quiz: [
      {
        q: 'You created CREATE INDEX idx_emp_dept_sal ON emp(deptno, sal). Why does WHERE UPPER(ename) = \'KING\' still trigger a Full Table Scan?',
        options: [
          'Indexes only work on numbers',
          'ename isn’t in the index — AND wrapping any indexed column inside UPPER() skips standard B-Tree indexes!',
          'KING is row #1'
        ],
        answerIdx: 1,
        why: 'Normal B-Tree indexes store raw column values; functions like UPPER(col) in WHERE bypass normal indexes unless you build a Function-Based Index.'
      }
    ]
  }
];
