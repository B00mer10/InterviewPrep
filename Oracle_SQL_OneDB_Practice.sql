-- ============================================================================
-- ORACLE SQL ONE-SCHEMA 4-TABLE MASTER LAB (Theory First -> Create -> Insert -> All SQL)
-- Schema Tables (4 Total): DEPT, PROJECTS, EMP, PROJECT_BILLING
-- Tested syntax standard: Oracle 12c / 19c / 21c / 23ai (SQL*Plus, SQL Developer, LiveSQL)
-- ============================================================================

-- ============================================================================
-- PART 1: THEORY FIRST — SCHEMA, DATATYPES & ALL 6 INTEGRITY CONSTRAINTS
-- ============================================================================
/*
1. SCHEMA & USER (Admin creates once if needed):
   CREATE USER c##batch10 IDENTIFIED BY oracle DEFAULT TABLESPACE users QUOTA UNLIMITED ON users;
   GRANT CONNECT, RESOURCE, CREATE VIEW, CREATE SYNONYM TO c##batch10;
   ALTER SESSION SET CONTAINER = xepdb1; -- Only if on Oracle CDB/PDB

2. WHY EACH DATATYPE WAS CHOSEN IN OUR 4 TABLES:
   - CHAR(1)        -> Fixed length ('M'/'F'); never wastes variable space on 1-char codes.
   - VARCHAR2(n)    -> Variable length strings (names, emails); releases unused bytes.
   - NUMBER(p)      -> Whole numbers / IDs (e.g., NUMBER(4) allows up to 9999).
   - NUMBER(p, s)   -> Precision & scale decimals (NUMBER(8,2) = max 8 total digits, 2 after decimal).
   - DATE           -> Date + time (we use TO_DATE('YYYY-MM-DD') so inserts work regardless of NLS format).

3. ALL 6 INTEGRITY CONSTRAINTS (Column-Level vs Table-Level):
   [1] NOT NULL     -> Rejects NULLs (mandatory field). MUST be declared at COLUMN level.
   [2] UNIQUE       -> Rejects duplicate non-null values, BUT allows multiple NULLs.
   [3] PRIMARY KEY  -> UNIQUE + NOT NULL combined. Only ONE PK per table (single OR composite).
   [4] CHECK(cond)  -> Enforces custom row rule; allows NULLs unless NOT NULL is also set.
                       Table-level CHECK is used when comparing two columns (end_dt > start_dt).
   [5] FOREIGN KEY  -> Links Child row to Parent Primary Key (Parent MUST be created & loaded first!).
                       Delete Rules on FK:
                       - ON DELETE NO ACTION (default): Blocks deleting Parent if Child rows exist.
                       - ON DELETE CASCADE: Deletes Child rows automatically when Parent is deleted.
                       - ON DELETE SET NULL: Keeps Child rows, sets Child's FK column to NULL.
   [6] DEFAULT val  -> Supplies automatic value if INSERT omits that column.

4. CREATION & INSERT ORDER (Always Parent -> Child!):
   Step 1: DEPT             (Parent #1 — no dependencies)
   Step 2: PROJECTS         (Parent #2 — no dependencies, uses Table-Level CHECK)
   Step 3: EMP              (Child of DEPT & PROJECTS + Self-FK mgr -> empid; uses ON DELETE SET NULL)
   Step 4: PROJECT_BILLING  (Child of PROJECTS & EMP; uses Composite PK + ON DELETE CASCADE)
*/

-- Clean Reset (Safe re-run block — drops our 4 tables + lab objects if re-running)
BEGIN
  FOR t IN (
    SELECT table_name FROM user_tables
    WHERE table_name IN ('PROJECT_BILLING','EMP','PROJECTS','DEPT')
  ) LOOP
    EXECUTE IMMEDIATE 'DROP TABLE ' || t.table_name || ' CASCADE CONSTRAINTS PURGE';
  END LOOP;
  FOR s IN (SELECT sequence_name FROM user_sequences WHERE sequence_name IN ('SEQ_EMP_ID')) LOOP
    EXECUTE IMMEDIATE 'DROP SEQUENCE ' || s.sequence_name;
  END LOOP;
  FOR v IN (SELECT view_name FROM user_views WHERE view_name IN ('V_IT_EMP','V_DEPT_SUMMARY')) LOOP
    EXECUTE IMMEDIATE 'DROP VIEW ' || v.view_name;
  END LOOP;
  FOR syn IN (SELECT synonym_name FROM user_synonyms WHERE synonym_name IN ('E')) LOOP
    EXECUTE IMMEDIATE 'DROP SYNONYM ' || syn.synonym_name;
  END LOOP;
END;
/

-- ============================================================================
-- PART 2: CREATE THE 4 TABLES (Covering All Constraints & Foreign Keys)
-- ============================================================================

-- TABLE 1: DEPT (Column-level PK, NOT NULL, UNIQUE, DEFAULT, CHECK)
CREATE TABLE dept (
  deptno NUMBER(2)     CONSTRAINT pk_dept PRIMARY KEY,
  dname  VARCHAR2(20)  NOT NULL UNIQUE,
  loc    VARCHAR2(20)  NOT NULL,
  budget NUMBER(10,2)  DEFAULT 500000 CONSTRAINT chk_dept_budget CHECK (budget >= 100000)
);

-- TABLE 2: PROJECTS (Multi-column Table-level CHECK + DEFAULT SYSDATE)
CREATE TABLE projects (
  projid   NUMBER(4)     CONSTRAINT pk_projects PRIMARY KEY,
  pname    VARCHAR2(30)  NOT NULL UNIQUE,
  client   VARCHAR2(25)  NOT NULL,
  start_dt DATE          DEFAULT SYSDATE NOT NULL,
  end_dt   DATE,
  proj_cap NUMBER(10,2)  DEFAULT 300000 CHECK (proj_cap > 0),
  CONSTRAINT chk_proj_dates CHECK (end_dt IS NULL OR end_dt > start_dt)
);

-- TABLE 3: EMP (PK, NOT NULL, CHAR + CHECK, FK to DEPT/PROJECTS/Self-MGR with ON DELETE SET NULL, UNIQUE + LIKE CHECK)
CREATE TABLE emp (
  empid    NUMBER(4)     CONSTRAINT pk_emp PRIMARY KEY,
  ename    VARCHAR2(25)  NOT NULL,
  gender   CHAR(1)       NOT NULL CONSTRAINT chk_emp_gender CHECK (gender IN ('M', 'F')),
  job      VARCHAR2(20)  NOT NULL,
  mgr      NUMBER(4)     CONSTRAINT fk_emp_mgr REFERENCES emp(empid) ON DELETE SET NULL,
  sal      NUMBER(8,2)   CONSTRAINT chk_emp_sal CHECK (sal >= 10000),
  bonus    NUMBER(7,2),  -- Nullable intentionally (for IS NULL, NVL, COALESCE, COUNT tests)
  hiredate DATE          DEFAULT SYSDATE NOT NULL,
  deptno   NUMBER(2)     CONSTRAINT fk_emp_dept REFERENCES dept(deptno) ON DELETE SET NULL,
  projid   NUMBER(4)     CONSTRAINT fk_emp_proj REFERENCES projects(projid) ON DELETE SET NULL,
  emailid  VARCHAR2(45)  UNIQUE CONSTRAINT chk_emp_email CHECK (emailid LIKE '%@%.%')
);

-- TABLE 4: PROJECT_BILLING (Composite Primary Key + 2 Foreign Keys with ON DELETE CASCADE)
CREATE TABLE project_billing (
  projid       NUMBER(4)    CONSTRAINT fk_bill_proj REFERENCES projects(projid) ON DELETE CASCADE,
  empid        NUMBER(4)    CONSTRAINT fk_bill_emp  REFERENCES emp(empid)      ON DELETE CASCADE,
  bill_month   DATE         NOT NULL,
  hours_worked NUMBER(4)    NOT NULL CHECK (hours_worked BETWEEN 1 AND 300),
  bill_amount  NUMBER(9,2)  NOT NULL CHECK (bill_amount > 0),
  status       VARCHAR2(12) DEFAULT 'BILLED' CHECK (status IN ('BILLED','PENDING','CANCELLED')),
  CONSTRAINT pk_proj_billing PRIMARY KEY (projid, empid, bill_month) -- Composite Primary Key!
);

-- Inspect created structures & constraint metadata
DESC dept;
DESC projects;
DESC emp;
DESC project_billing;

SELECT table_name, constraint_name, constraint_type, delete_rule
FROM user_constraints
WHERE table_name IN ('DEPT','PROJECTS','EMP','PROJECT_BILLING')
ORDER BY table_name, constraint_type;

-- ============================================================================
-- PART 3: INSERT QUERIES (All Insert Methods + Error Demos)
-- ============================================================================
/*
INSERT WAYS:
  1. Positional (all columns): INSERT INTO tab VALUES (v1, v2, ...);
  2. Specific columns (skips optional cols -> fills DEFAULT or NULL): INSERT INTO tab(c1, c2) VALUES (v1, v2);
  3. Explicit NULL / '' string: fills NULL cleanly on nullable columns.
  4. SQL*Plus Substitution (&): INSERT INTO dept VALUES (&dno, '&dname', '&loc', &budget);
  5. Remember: DML inserts live in RAM (Instance) until COMMIT; saves them permanently to Disk (DB).
*/

-- 1. Load DEPT (Dept 40 intentionally has zero employees for Outer Join & NOT EXISTS tests)
INSERT INTO dept VALUES (10, 'HR',         'HYD', 400000);
INSERT INTO dept VALUES (20, 'IT',         'BLR', 850000);
INSERT INTO dept (deptno, dname, loc) VALUES (30, 'SALES', 'MUM'); -- Uses DEFAULT budget = 500000
INSERT INTO dept VALUES (40, 'OPERATIONS', 'DEL', 300000);

-- 2. Load PROJECTS (Project 103 intentionally has zero employees assigned)
INSERT INTO projects VALUES (100, 'HR Attrition BI',   'RetailCorp', TO_DATE('2025-01-10','YYYY-MM-DD'), TO_DATE('2026-06-30','YYYY-MM-DD'), 350000);
INSERT INTO projects VALUES (101, 'Voter Pulse ETL',   'CivicGroup', TO_DATE('2025-05-01','YYYY-MM-DD'), TO_DATE('2026-12-31','YYYY-MM-DD'), 500000);
INSERT INTO projects VALUES (102, 'Sales Forecast ML', 'FinBank',    TO_DATE('2026-01-01','YYYY-MM-DD'), NULL,                               750000);
INSERT INTO projects (projid, pname, client) VALUES (103, 'Cloud Migration', 'HealthPlus'); -- Uses DEFAULT start_dt & proj_cap

-- 3. Load EMP (Parent managers MUST be inserted before subordinates because mgr FK references emp(empid)!)
INSERT INTO emp VALUES (100, 'KING',   'M', 'PRESIDENT',  NULL, 120000, NULL,  TO_DATE('2020-02-29','YYYY-MM-DD'), 10, 100, 'king@corp.com');
INSERT INTO emp VALUES (101, 'CHETAN', 'M', 'MANAGER',    100,   75000, 5000,  TO_DATE('2021-06-15','YYYY-MM-DD'), 20, 101, 'chetan@corp.com');
INSERT INTO emp VALUES (102, 'PRIYA',  'F', 'MANAGER',    100,   68000, 4000,  TO_DATE('2022-04-10','YYYY-MM-DD'), 30, 102, 'priya@corp.com');
INSERT INTO emp VALUES (103, 'ROHIT',  'M', 'DATA ANA',   101,   55000, 3000,  TO_DATE('2023-01-22','YYYY-MM-DD'), 20, 101, 'rohit@corp.com');
INSERT INTO emp VALUES (104, 'MEENA',  'F', 'DATA ANA',   101,   45000, NULL,  TO_DATE('2024-03-17','YYYY-MM-DD'), 20, 100, 'meena@corp.com');
INSERT INTO emp VALUES (105, 'VIJAY',  'M', 'DEVELOPER',  101,   82000, 6000,  TO_DATE('2022-11-05','YYYY-MM-DD'), 20, 102, 'vijay@corp.com'); -- Earns > Manager CHETAN!
INSERT INTO emp VALUES (106, 'SATISH', 'M', 'SALESMAN',   102,   45000, 2500,  TO_DATE('2024-07-08','YYYY-MM-DD'), 30, 102, 'satish@corp.com'); -- Tied sal 45000!
INSERT INTO emp VALUES (107, 'ANANYA', 'F', 'CLERK',      100,   24000, NULL,  TO_DATE('2025-05-12','YYYY-MM-DD'), 10, 100, 'ananya@corp.com');
INSERT INTO emp VALUES (108, 'RAHUL',  'M', 'SALESMAN',   102,   32000, 1500,  TO_DATE('2025-09-20','YYYY-MM-DD'), 30, NULL,'rahul@corp.com');
INSERT INTO emp (empid, ename, gender, job, sal, hiredate, emailid)
  VALUES (109, 'KAVYA', 'F', 'CONSULTANT', 30000, TO_DATE('2026-01-11','YYYY-MM-DD'), 'kavya@corp.com'); -- NULL deptno, projid, mgr, bonus!

-- 4. Load PROJECT_BILLING (Validates Composite PK (projid, empid, bill_month) + Monthly amounts Jan-May 2026)
INSERT INTO project_billing VALUES (100, 104, TO_DATE('2026-01-01','YYYY-MM-DD'), 120, 18000, 'BILLED');
INSERT INTO project_billing VALUES (101, 103, TO_DATE('2026-01-01','YYYY-MM-DD'), 140, 24000, 'BILLED');
INSERT INTO project_billing VALUES (101, 103, TO_DATE('2026-02-01','YYYY-MM-DD'), 155, 29000, 'BILLED');
INSERT INTO project_billing VALUES (102, 105, TO_DATE('2026-02-01','YYYY-MM-DD'),  90, 11000, 'CANCELLED');
INSERT INTO project_billing VALUES (102, 106, TO_DATE('2026-03-01','YYYY-MM-DD'), 160, 35000, 'BILLED');
INSERT INTO project_billing VALUES (100, 107, TO_DATE('2026-04-01','YYYY-MM-DD'), 110, 26000, 'BILLED');
INSERT INTO project_billing VALUES (102, 105, TO_DATE('2026-04-01','YYYY-MM-DD'), 100, 15000, 'PENDING');
INSERT INTO project_billing VALUES (101, 101, TO_DATE('2026-05-01','YYYY-MM-DD'), 175, 44000, 'BILLED');

COMMIT;

-- ----------------------------------------------------------------------------
-- CONSTRAINT VERIFICATION LAB (Uncomment one line at a time to see Oracle block bad data!)
-- ----------------------------------------------------------------------------
-- INSERT INTO dept VALUES (10, 'DUP', 'HYD', 200000);           -- FAILS PK: ORA-00001 duplicate deptno=10
-- INSERT INTO emp VALUES (NULL,'X','M','CLERK',100,20000,NULL,SYSDATE,10,100,'x@corp.com'); -- FAILS PK NOT NULL
-- INSERT INTO emp VALUES (110,'X','Z','CLERK',100,20000,NULL,SYSDATE,10,100,'z@corp.com');  -- FAILS CHECK gender IN ('M','F')
-- INSERT INTO emp VALUES (110,'X','M','CLERK',100,5000,NULL,SYSDATE,10,100,'s@corp.com');   -- FAILS CHECK sal >= 10000
-- INSERT INTO emp VALUES (110,'X','M','CLERK',100,20000,NULL,SYSDATE,99,100,'f@corp.com');  -- FAILS FK deptno=99 not in DEPT
-- INSERT INTO projects VALUES (104,'BadDates','Client',TO_DATE('2026-05-01','YYYY-MM-DD'),TO_DATE('2026-01-01','YYYY-MM-DD'),100000); -- FAILS Table CHECK end_dt > start_dt
-- INSERT INTO project_billing VALUES (100, 104, TO_DATE('2026-01-01','YYYY-MM-DD'), 50, 5000, 'BILLED'); -- FAILS Composite PK (already exists!)

-- ============================================================================
-- PART 4: ALL SQL CONCEPTS APPLIED ON THIS SAME 4-TABLE SCHEMA
-- ============================================================================

-- 4.1 CLAUSES: WHERE, IN, BETWEEN, LIKE, IS NULL, ORDER BY (NULLS LAST), DISTINCT, FETCH
SELECT empid, ename, job, sal, deptno
FROM emp
WHERE job IN ('DATA ANA', 'SALESMAN')
  AND sal BETWEEN 30000 AND 60000
  AND bonus IS NOT NULL;

SELECT ename FROM emp WHERE ename LIKE '_A%';      -- 2nd char is A
SELECT ename FROM emp WHERE ename LIKE '_____';    -- Exactly 5 chars
SELECT ename FROM emp WHERE ename LIKE '%A__';     -- 3rd char from end is A

SELECT empid, ename, deptno, sal, bonus
FROM emp
ORDER BY deptno ASC NULLS LAST, sal DESC, bonus DESC NULLS LAST;

SELECT DISTINCT sal FROM emp ORDER BY sal DESC FETCH FIRST 3 ROWS ONLY;
SELECT * FROM emp FETCH FIRST 50 PERCENT ROWS ONLY;
SELECT empid, ename, sal FROM emp ORDER BY sal DESC OFFSET 3 ROWS FETCH NEXT 1 ROW ONLY;

-- 4.2 BUILT-IN FUNCTIONS: String, Numeric, Date, Conversion, ASCII/CHR, NVL/COALESCE/NULLIF, CASE
SELECT empid,
       UPPER(ename) AS up_name,
       LOWER(ename) AS lo_name,
       INITCAP(ename) AS clean_name,
       LENGTH(ename) AS len,
       SUBSTR(emailid, 1, INSTR(emailid, '@') - 1) AS email_user,
       LPAD(SUBSTR(TO_CHAR(sal), -2), LENGTH(TO_CHAR(sal)), '*') AS masked_sal,
       RPAD(ename, 8, '.') AS padded_r,
       TRIM('  hello  ') AS trimmed_txt,
       REPLACE('@@he@@ll@@o@@', '@', '') AS clean_rep,
       REPLACE(TRANSLATE('@*he%$ll^#o!*', '@*%$^#!', '@@@@@@@'), '@', '') AS clean_tr
FROM emp;

SELECT ABS(-10) AS abs_v, POWER(3,2) AS pwr, SQRT(16) AS sq,
       ROUND(sal, -3) AS rnd_k, TRUNC(38.6789, 2) AS tr_v, CEIL(3.1) AS cl, FLOOR(3.9) AS fl,
       ASCII('A') AS asc_a, CHR(65) AS chr_65
FROM emp WHERE empid = 100;

SELECT ename,
       hiredate,
       ADD_MONTHS(hiredate, 12) AS one_yr_later,
       NEXT_DAY(hiredate, 'SUNDAY') AS next_sun,
       FLOOR(MONTHS_BETWEEN(SYSDATE, hiredate) / 12) AS exp_years,
       MOD(FLOOR(MONTHS_BETWEEN(SYSDATE, hiredate)), 12) AS exp_months,
       TO_CHAR(hiredate, 'YYYY-"Q"Q DY') AS yr_qtr,
       TO_CHAR(sal, 'L999G999') AS fmt_sal,
       TO_NUMBER('$1,000', '$9,999') + 5000 AS parsed_num,
       LAST_DAY(hiredate) + 1 AS next_month_1st
FROM emp;

-- Leap-year or Sunday hires
SELECT ename, hiredate, TO_CHAR(hiredate, 'DY') AS day_abbr
FROM emp
WHERE (MOD(TO_CHAR(hiredate,'YYYY'), 4) = 0 AND MOD(TO_CHAR(hiredate,'YYYY'), 100) <> 0)
   OR MOD(TO_CHAR(hiredate,'YYYY'), 400) = 0
   OR TRIM(TO_CHAR(hiredate, 'DY')) = 'SUN';

-- NULL safety: NVL, COALESCE, NULLIF (prevents division by zero)
SELECT ename,
       sal,
       bonus,
       sal + NVL(bonus, 0) AS total_pay,
       COALESCE(TO_CHAR(bonus), 'NO BONUS') AS bonus_txt,
       ROUND(sal / NULLIF(bonus, 0), 2) AS sal_bonus_ratio
FROM emp;

-- Simple & Searched CASE
SELECT ename,
       job,
       sal,
       CASE job
         WHEN 'PRESIDENT' THEN 'Executive'
         WHEN 'MANAGER'   THEN 'Leadership'
         ELSE 'Individual Contributor'
       END AS job_tier,
       CASE
         WHEN sal >= 70000 THEN 'High'
         WHEN sal >= 40000 THEN 'Mid'
         ELSE 'Entry'
       END AS sal_band
FROM emp;

-- 4.3 GROUP BY, HAVING, ROLLUP & CUBE
SELECT d.dname,
       COUNT(e.empid) AS headcount,
       SUM(e.sal + NVL(e.bonus, 0)) AS total_payout,
       ROUND(AVG(e.sal), 0) AS avg_sal
FROM dept d
LEFT JOIN emp e ON d.deptno = e.deptno
GROUP BY d.dname
HAVING COUNT(e.empid) >= 2;

SELECT NVL(d.dname, 'ALL DEPTS') AS dname,
       NVL(e.job, 'SUBTOTAL')    AS job,
       SUM(e.sal)                AS totsal
FROM emp e
JOIN dept d ON e.deptno = d.deptno
GROUP BY ROLLUP(d.dname, e.job);

SELECT NVL(d.dname, 'ALL DEPTS') AS dname,
       NVL(e.job, 'ALL JOBS')    AS job,
       SUM(e.sal)                AS totsal
FROM emp e
JOIN dept d ON e.deptno = d.deptno
GROUP BY CUBE(d.dname, e.job);

-- 4.4 ALL JOINS ON OUR 4 TABLES
-- Inner Join across ALL 4 tables
SELECT d.dname, e.ename, p.pname, pb.bill_month, pb.bill_amount, pb.status
FROM project_billing pb
INNER JOIN emp e      ON pb.empid  = e.empid
INNER JOIN dept d     ON e.deptno  = d.deptno
INNER JOIN projects p ON pb.projid = p.projid
ORDER BY pb.bill_month;

-- Left Outer + Unmatched Only (Finds KAVYA with no dept)
SELECT e.ename, d.dname FROM emp e LEFT OUTER JOIN dept d ON e.deptno = d.deptno;
SELECT e.ename AS no_dept_emp FROM emp e LEFT JOIN dept d ON e.deptno = d.deptno WHERE d.deptno IS NULL;

-- Right Outer (Shows 40 OPERATIONS) & Full Outer (Shows KAVYA + OPERATIONS)
SELECT e.ename, d.dname FROM emp e RIGHT OUTER JOIN dept d ON e.deptno = d.deptno;
SELECT e.ename, d.dname FROM emp e FULL OUTER JOIN dept d ON e.deptno = d.deptno;

-- Non-Equi Join (Compare employee annual pay to 1x-2x of project budget without direct FK join!)
SELECT e.ename, (e.sal * 12) AS annual_sal, p.pname, p.proj_cap
FROM emp e
JOIN projects p ON (e.sal * 12) BETWEEN p.proj_cap AND (p.proj_cap * 2);

-- Self Join (Employee + Manager, plus who earns more than their own manager)
SELECT e.ename AS employee, e.sal AS emp_sal, m.ename AS manager, m.sal AS mgr_sal
FROM emp e
JOIN emp m ON e.mgr = m.empid;

SELECT e.ename AS employee, e.sal, m.ename AS manager, m.sal AS mgr_sal
FROM emp e
JOIN emp m ON e.mgr = m.empid
WHERE e.sal > m.sal;

-- Cross Join (Cartesian Product: every employee paired with every dept)
SELECT e.ename, d.dname FROM emp e CROSS JOIN dept d;

-- 4.5 SET OPERATORS
SELECT job FROM emp WHERE deptno = 10
UNION
SELECT job FROM emp WHERE deptno = 20;

SELECT job FROM emp WHERE deptno = 10
UNION ALL
SELECT job FROM emp WHERE deptno = 20;

SELECT job FROM emp WHERE deptno = 20
INTERSECT
SELECT job FROM emp WHERE deptno = 30;

SELECT projid FROM projects
MINUS
SELECT projid FROM emp WHERE projid IS NOT NULL; -- Project 103 has 0 assigned staff

-- 4.6 SUBQUERIES, NOT EXISTS vs NOT IN TRAP, INLINE VIEWS, SCALAR & ROWID
SELECT ename, sal FROM emp WHERE sal = (SELECT MAX(sal) FROM emp);
SELECT MAX(sal) AS second_max_sal FROM emp WHERE sal < (SELECT MAX(sal) FROM emp);

-- Multi-row ANY vs ALL: earns more than lowest vs everyone in Dept 30 SALES
SELECT ename, sal FROM emp WHERE sal > ANY (SELECT sal FROM emp WHERE deptno = 30);
SELECT ename, sal FROM emp WHERE sal > ALL (SELECT sal FROM emp WHERE deptno = 30);

-- Correlated: earns above own department avg + Nth highest sal (N = 3)
SELECT e.ename, e.sal, e.deptno
FROM emp e
WHERE e.sal > (SELECT AVG(sal) FROM emp WHERE deptno = e.deptno);

SELECT DISTINCT a.sal AS third_highest_sal
FROM emp a
WHERE (3 - 1) = (SELECT COUNT(DISTINCT b.sal) FROM emp b WHERE a.sal < b.sal);

-- INTERVIEW TRAP: NOT IN fails (0 rows) if subquery contains NULL (KAVYA has deptno=NULL); NOT EXISTS succeeds!
SELECT d.deptno, d.dname FROM dept d WHERE d.deptno NOT IN (SELECT e.deptno FROM emp e); -- Returns 0 rows because KAVYA has NULL deptno!
SELECT d.deptno, d.dname FROM dept d WHERE NOT EXISTS (SELECT 1 FROM emp e WHERE e.deptno = d.deptno);

-- Inline Views (Top-3 Rank filter + ROWNUM = 5 pagination) & Scalar Subquery
SELECT * FROM (
  SELECT ename, sal, DENSE_RANK() OVER (ORDER BY sal DESC) AS rnk FROM emp
) WHERE rnk <= 3;

SELECT * FROM (SELECT ROWNUM AS rno, empid, ename, sal FROM emp) WHERE rno = 5;

SELECT NVL(TO_CHAR(deptno), 'UNASSIGNED') AS deptno,
       SUM(sal) AS dept_sal,
       (SELECT SUM(sal) FROM emp) AS total_sal,
       ROUND((SUM(sal) / (SELECT SUM(sal) FROM emp)) * 100, 1) AS pct_share
FROM emp
GROUP BY deptno;

-- ROWID Deduplication Pattern (Using SAVEPOINT so seed rows stay clean)
SAVEPOINT before_rowid_demo;
INSERT INTO emp VALUES (998, 'DUPTEST', 'M', 'CLERK', 100, 20000, NULL, SYSDATE, 10, NULL, 'dup1@corp.com');
INSERT INTO emp VALUES (999, 'DUPTEST', 'M', 'CLERK', 100, 20000, NULL, SYSDATE, 10, NULL, 'dup2@corp.com');
DELETE FROM emp a
WHERE ROWID <> (SELECT MIN(ROWID) FROM emp b WHERE b.ename = a.ename AND b.sal = a.sal);
ROLLBACK TO before_rowid_demo;

-- 4.7 ANALYTICS, CTEs, MERGE, DELETE RULES, TRANSACTIONS & DB OBJECTS

-- Window Ranks per Department
SELECT deptno, ename, sal,
       RANK()       OVER (PARTITION BY deptno ORDER BY sal DESC) AS rnk_gap,
       DENSE_RANK() OVER (PARTITION BY deptno ORDER BY sal DESC) AS dense_rnk,
       ROW_NUMBER() OVER (PARTITION BY deptno ORDER BY sal DESC, empid ASC) AS rno
FROM emp
WHERE deptno IS NOT NULL;

-- CTE (WITH) + LAG + Running Total: Monthly Billed Revenue Growth
WITH monthly_bill AS (
  SELECT bill_month, SUM(bill_amount) AS rev
  FROM project_billing
  WHERE status = 'BILLED'
  GROUP BY bill_month
)
SELECT TO_CHAR(bill_month, 'YYYY-MM') AS ym,
       rev,
       SUM(rev) OVER (ORDER BY bill_month) AS running_total,
       LAG(rev) OVER (ORDER BY bill_month) AS prev_month_rev,
       ROUND(((rev - LAG(rev) OVER (ORDER BY bill_month)) /
              NULLIF(LAG(rev) OVER (ORDER BY bill_month), 0)) * 100, 1) AS mom_pct
FROM monthly_bill
ORDER BY bill_month;

-- MERGE (UPSERT) using an inline source query directly on EMP
SAVEPOINT before_merge_demo;
MERGE INTO emp target
USING (
  SELECT 104 AS empid, 'MEENA' AS ename, 'F' AS gender, 'SR DATA ANA' AS job, 52000 AS sal, 20 AS deptno, 'meena@corp.com' AS emailid FROM DUAL
  UNION ALL
  SELECT 110, 'ARJUN', 'M', 'DATA ANA', 48000, 20, 'arjun@corp.com' FROM DUAL
) src
ON (target.empid = src.empid)
WHEN MATCHED THEN
  UPDATE SET target.job = src.job, target.sal = src.sal
WHEN NOT MATCHED THEN
  INSERT (empid, ename, gender, job, sal, deptno, emailid)
  VALUES (src.empid, src.ename, src.gender, src.job, src.sal, src.deptno, src.emailid);
SELECT empid, ename, job, sal FROM emp WHERE empid IN (104, 110);
ROLLBACK TO before_merge_demo;

-- Foreign Key Delete Rules Demo (ON DELETE SET NULL on EMP vs ON DELETE CASCADE on PROJECT_BILLING)
SAVEPOINT before_del_demo;
DELETE FROM projects WHERE projid = 100;
SELECT empid, ename, projid FROM emp WHERE empid IN (100, 104, 107); -- Set to NULL cleanly!
SELECT * FROM project_billing WHERE projid = 100;                   -- Cascaded & deleted!
ROLLBACK TO before_del_demo;

-- DB Objects: Sequence, Synonym, Simple & Complex View, B-Tree Index & EXPLAIN PLAN
CREATE SEQUENCE seq_emp_id START WITH 111 INCREMENT BY 1 MAXVALUE 9999;
CREATE SYNONYM e FOR emp;

CREATE VIEW v_it_emp AS SELECT empid, ename, job, sal FROM e WHERE deptno = 20;
CREATE VIEW v_dept_summary AS
  SELECT d.dname, COUNT(e.empid) AS cnt, NVL(SUM(e.sal), 0) AS totsal
  FROM dept d LEFT JOIN e ON d.deptno = e.deptno GROUP BY d.dname;

CREATE INDEX idx_emp_dept_sal ON emp (deptno, sal);

SELECT * FROM v_it_emp;
SELECT * FROM v_dept_summary;

-- Scalar Subquery & Data Dictionary Checks
SELECT (SELECT COUNT(*) FROM emp) AS emp_cnt, (SELECT COUNT(*) FROM dept) AS dept_cnt FROM DUAL;
SELECT table_name FROM user_tables;

-- DCL Security & Row-Level View reference (run as admin / when granting to another schema user):
-- GRANT SELECT, UPDATE ON emp TO c##user2;
-- GRANT SELECT ON v_it_emp TO c##user2; -- Row-level access: only sees Dept 20 IT rows!
-- REVOKE ALL ON emp FROM c##user2;

EXPLAIN PLAN FOR SELECT * FROM emp WHERE deptno = 20 AND sal >= 50000;
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);

-- 4.8 DDL PRACTICE (ALTER, NOVALIDATE, FLASHBACK & CLEAN SEQUENCE USE)
-- Add & verify a new column on EMP cleanly, then drop it back so schema stays tidy
ALTER TABLE emp ADD (phone VARCHAR2(15));
ALTER TABLE emp MODIFY (phone VARCHAR2(20));
ALTER TABLE emp RENAME COLUMN phone TO mobile;
ALTER TABLE emp DROP (mobile);

-- Use Sequence NEXTVAL + SAVEPOINT test
SAVEPOINT before_seq_demo;
INSERT INTO emp (empid, ename, gender, job, sal, deptno, emailid)
  VALUES (seq_emp_id.NEXTVAL, 'POOJA', 'F', 'DATA ANA', 49000, 20, 'pooja@corp.com');
ROLLBACK TO before_seq_demo;

-- NOVALIDATE + FLASHBACK reference (uncomment to practice manually):
-- ALTER TABLE emp ADD CONSTRAINT chk_hi_sal CHECK (sal >= 50000) NOVALIDATE;
-- ALTER TABLE emp DROP CONSTRAINT chk_hi_sal;
-- ALTER TABLE dept DROP PRIMARY KEY CASCADE; -- Drops PK + child FK fk_emp_dept together
-- Example if a 5th table INVOICE existed: ALTER TABLE invoice ADD CONSTRAINT fk_inv_bill FOREIGN KEY (projid, empid, bill_month) REFERENCES project_billing(projid, empid, bill_month); -- Composite FK example
-- RENAME project_billing TO proj_billing_old; -- Object rename
-- DROP TABLE project_billing;
-- SHOW RECYCLEBIN;
-- FLASHBACK TABLE project_billing TO BEFORE DROP;
-- PURGE TABLE project_billing; -- Permanently deletes from Recyclebin (or DROP TABLE ... PURGE)

-- ============================================================================
-- PART 4.9: EXTRA BATCH PATTERNS (INSERT ALL, UPDATE CASE, ROLLUP/CUBE, LEAD, NVL2, ROWID/ROWNUM)
-- ============================================================================

-- 1. INSERT ALL (insert multiple rows in one round-trip, tested safely inside SAVEPOINT)
SAVEPOINT before_insert_all;
INSERT ALL
  INTO dept (deptno, dname, loc, budget) VALUES (50, 'LEGAL', 'PUNE', 250000)
  INTO dept (deptno, dname, loc, budget) VALUES (60, 'R&D',   'BLR',  600000)
SELECT 1 FROM DUAL;
SELECT * FROM dept ORDER BY deptno;
ROLLBACK TO before_insert_all;

-- 2. UPDATE with CASE (department-wise hike) + DELETE with date arithmetic
SAVEPOINT before_upd_del;
UPDATE emp
SET sal = CASE deptno
            WHEN 10 THEN sal + 2000
            WHEN 20 THEN sal + 5000
            ELSE sal + 1000
          END;
SELECT empid, ename, deptno, sal FROM emp ORDER BY empid;
DELETE FROM emp WHERE TRUNC(SYSDATE - hiredate) > 2000;
ROLLBACK TO before_upd_del;

-- 3. Date Arithmetic with TO_DATE, NVL2, and SUBSTR/INSTR email domain extraction
SELECT empid, ename,
       NVL2(bonus, sal + bonus, sal) AS comp_with_nvl2,
       SUBSTR(emailid, INSTR(emailid, '@') + 1) AS domain_name,
       TO_DATE('02/22/23', 'MM/DD/YY') + 20 AS date_plus_20
FROM emp;

-- 4. GROUP BY ROLLUP & CUBE (Subtotals + Grand Total across Dept & Job)
SELECT deptno, job, SUM(sal) AS total_sal
FROM emp
WHERE deptno IS NOT NULL
GROUP BY ROLLUP(deptno, job);

SELECT deptno, job, SUM(sal) AS total_sal
FROM emp
WHERE deptno IS NOT NULL
GROUP BY CUBE(deptno, job);

-- 5. LEAD + LAG + Running SUM Window Functions
SELECT empid, ename, deptno, sal,
       LAG(sal)  OVER (PARTITION BY deptno ORDER BY sal) AS prev_dept_sal,
       LEAD(sal) OVER (PARTITION BY deptno ORDER BY sal) AS next_dept_sal,
       SUM(sal)  OVER (PARTITION BY deptno ORDER BY empid) AS running_dept_sal
FROM emp;

-- 6. ROWID & ROWNUM (Slice rows 3 to 5 + fetch even-numbered rows using Inline View)
SELECT ROWID, empid, ename FROM emp WHERE ROWNUM <= 5;

SELECT * FROM (
  SELECT ROWNUM AS rn, t.* FROM (SELECT empid, ename, sal FROM emp ORDER BY sal DESC) t
) WHERE rn BETWEEN 3 AND 5;

SELECT * FROM (
  SELECT ROWNUM AS rn, empid, ename, sal FROM emp
) WHERE MOD(rn, 2) = 0;

-- 7. HRA / DA / TAX Computed Salary Breakdown & Employees Senior to Own Manager
SELECT empid, ename, sal,
       sal * 0.20 AS hra, sal * 0.30 AS da, sal * 0.10 AS tax,
       sal + (sal * 0.20) + (sal * 0.30) - (sal * 0.10) AS net_package
FROM emp;

SELECT e.ename AS employee, e.hiredate AS emp_joined, m.ename AS manager, m.hiredate AS mgr_joined
FROM emp e INNER JOIN emp m ON e.mgr = m.empid
WHERE e.hiredate < m.hiredate;

-- 8. Data Dictionary & Object Cleanup Reference
SELECT username FROM all_users WHERE ROWNUM <= 10;
-- Cleanup syntax: DROP VIEW v_it_emp; DROP SYNONYM e; DROP SEQUENCE seq_emp_id;

