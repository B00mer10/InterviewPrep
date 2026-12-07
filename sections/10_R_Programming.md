# Section 10: R Programming (366–390)

**Total:** 25 questions · **Format:** Easy spoken answer (keeping essential technical terms like *vectorized, Tidyverse, dplyr, ggplot2, factor, NA vs NULL*) + simple example + clean R code snippet.

---

## Tier 1 — Data Manipulation, Cleaning, EDA & Visualization (High Relevance)

### A. Tidyverse, Data Cleaning & EDA

- [x] **380.** What is the dplyr package?
  - **Spoken Answer:** `dplyr` (part of the **Tidyverse**) is R's most popular package for fast, readable **data manipulation**—built around clear verbs like `filter()`, `select()`, `mutate()`, `arrange()`, `group_by()`, and `summarise()` chained with pipes (`%>%` or `|>`).
  - **Easy Example:** Filtering active employees and calculating average salary per department in four clean piped lines.
  - **R Snippet:**
    ```r
    library(dplyr)
    df %>% filter(status == "Active") %>% group_by(dept) %>% summarise(avg_sal = mean(salary))
    ```

- [x] **382.** What is the tidyr package?
  - **Spoken Answer:** `tidyr` is a Tidyverse package built to **reshape messy tables into "tidy data"** (every column is a variable, every row is an observation)—most famously using `pivot_longer()`, `pivot_wider()`, `separate()`, and `drop_na()`.
  - **Easy Example:** Turning 12 wide monthly sales columns (`Jan..Dec`) into two clean columns (`month`, `sales`) using `pivot_longer()`.
  - **R Snippet:**
    ```r
    library(tidyr)
    long_df <- df %>% pivot_longer(cols = Jan:Dec, names_to = "month", values_to = "sales")
    ```

- [x] **381.** What is the ggplot2 package?
  - **Spoken Answer:** `ggplot2` is R's premier visualization library built on the **Grammar of Graphics**—where you build charts layer by layer: `ggplot(data, aes(...)) + geom_*() + labs()`.
  - **Easy Example:** Plotting a clean scatter plot of ad spend vs sales with a trend line in two lines.
  - **R Snippet:**
    ```r
    library(ggplot2)
    ggplot(df, aes(x = ad_spend, y = sales)) + geom_point() + geom_smooth(method = "lm")
    ```

- [x] **383.** What is the read.csv() function?
  - **Spoken Answer:** `read.csv()` is base R's built-in function for importing a CSV file from disk or a URL into an R **data frame** (while `readr::read_csv()` is the faster Tidyverse version).
  - **Easy Example:** Loading `employees.csv` into an object named `df`.
  - **R Snippet:**
    ```r
    df <- read.csv("employees.csv", stringsAsFactors = FALSE)
    ```

- [x] **384.** How do you handle missing values in R?
  - **Spoken Answer:** In R, missing values are stored as **`NA`**. First I count them with `colSums(is.na(df))`, investigate why they're missing, and then either drop rows (`na.omit()` / `tidyr::drop_na()`), ignore them in functions via **`na.rm = TRUE`**, or impute them with the median/mean.
  - **Easy Example:** Passing `na.rm = TRUE` into `mean()` (otherwise `mean()` returns `NA` if even one cell is missing!) or filling missing salaries with the median.
  - **R Snippet:**
    ```r
    colSums(is.na(df))
    df$salary[is.na(df$salary)] <- median(df$salary, na.rm = TRUE)
    ```

- [x] **385.** What is the difference between NA and NULL?
  - **Spoken Answer:** `NA` (*Not Available*) is a **missing value placeholder inside a vector or column** (it takes up 1 slot and keeps vector length unchanged), whereas `NULL` represents **complete emptiness / absence of an object** (length `0`, and dropping a column with `df$col <- NULL` removes it completely).
  - **Easy Example:** `c(10, NA, 30)` has length `3` (one score is missing); `c(10, NULL, 30)` has length `2` (`NULL` vanishes).
  - **R Snippet:**
    ```r
    length(c(10, NA, 30))    # Returns 3
    length(c(10, NULL, 30))  # Returns 2
    ```

- [x] **389.** How do you perform EDA using R?
  - **Spoken Answer:** I check structure and dimensions with `str(df)`, `glimpse(df)`, and `dim(df)`, compute summary stats (`summary(df)`), count missing values (`colSums(is.na(df))`), and plot distributions and box plots with `ggplot2` to spot skew, outliers, and relationships.
  - **Easy Example:** Running `summary(df)` + `ggplot2` histograms before cleaning or modeling a new dataset.
  - **R Snippet:**
    ```r
    str(df)
    summary(df)
    colSums(is.na(df))
    ```

- [x] **386.** What is data visualization in R?
  - **Spoken Answer:** Data visualization in R turns raw tables into statistical plots—using either quick base R plots (`plot()`, `hist()`, `boxplot()`) for fast checks or **`ggplot2`** for polished, publication-ready charts.
  - **Easy Example:** Creating a multi-department salary box plot in `ggplot2` to compare spread and outliers across teams.

- [x] **387.** What is a histogram in R?
  - **Spoken Answer:** A histogram groups a continuous numeric variable into **bins** to show its distribution shape—created quickly in base R with `hist()` or in `ggplot2` with `geom_histogram()`.
  - **Easy Example:** Checking whether employee salaries are normally distributed or right-skewed.
  - **R Snippet:**
    ```r
    hist(df$salary, breaks = 15, main = "Salary Distribution", xlab = "Salary")
    ```

- [x] **388.** What is regression analysis in R?
  - **Spoken Answer:** Regression analysis models how one or more input variables predict a numeric outcome—built in R using the **`lm()`** (*linear model*) function and inspected with `summary()` for coefficients, R-squared, and p-values.
  - **Easy Example:** Modeling how `ad_spend` and `tenure` predict `sales`.
  - **R Snippet:**
    ```r
    model <- lm(sales ~ ad_spend + discount, data = df)
    summary(model)
    ```

- [x] **390.** Explain a real-world Data Analytics project using R.
  - **Spoken Answer:** In a customer or HR analytics project in RStudio, I load CSVs with `read_csv()`, check missingness with `colSums(is.na(df))`, join lookup tables via **`dplyr::left_join()`**, create clean segments using **`case_when()`**, verify statistical differences (`t.test()` / `lm()`), and export reproducible `ggplot2` visuals or an R Markdown report.
  - **Easy Example:** Joining employee rows with department targets, bucketing salary tiers cleanly with `case_when()`, and computing attrition % per band in one reproducible pipeline.
  - **R Snippet:**
    ```r
    report <- employees %>%
      left_join(targets, by = "dept") %>%
      mutate(band = case_when(salary >= 80000 ~ "High", TRUE ~ "Standard")) %>%
      group_by(band) %>%
      summarise(exit_rate = mean(exited, na.rm = TRUE))
    ```

---

## Tier 2 — Data Structures & Core Operations

### B. Vectors, Data Frames, Lists & Factors

- [x] **369.** What are the basic data types in R?
  - **Spoken Answer:** R's five core atomic data types are **numeric** (decimals like `9.46`), **integer** (`5L`), **character** (`"Sales"`), **logical** (`TRUE`/`FALSE`), and **complex** (rarely used in analytics, plus `raw`).
  - **Easy Example:** Checking a column's type with `class(df$salary)` or `typeof(x)`.

- [x] **370.** What are vectors in R?
  - **Spoken Answer:** A **vector** is R's most basic 1-dimensional data structure—created with `c()`—and it holds elements of **only one single data type** (if you mix numbers and text, R coerces them to character!). Note that R indexing starts at **`1`**, not `0`.
  - **Easy Example:** Storing five employee ages in one numeric vector `c(24, 29, 31, 27, 35)`.
  - **R Snippet:**
    ```r
    ages <- c(24, 29, 31, 27, 35)
    ages[1]  # Returns 24 (R is 1-indexed!)
    ```

- [x] **371.** What are matrices in R?
  - **Spoken Answer:** A **matrix** is a **2-dimensional grid (rows and columns)** where every single cell must share the **same single data type** (usually all numbers)—useful for correlation grids and linear math, whereas **data frames** are better for mixed-type tabular CSVs.
  - **Easy Example:** Computing a numeric correlation matrix (`cor()`) across numeric KPIs before plotting a heatmap, or storing a 2×2 confusion matrix.
  - **R Snippet:**
    ```r
    corr_mat <- cor(df[, c("salary", "tenure", "rating")], use = "complete.obs")
    ```

- [x] **372.** What are arrays in R?
  - **Spoken Answer:** An **array** generalizes a matrix into **3 or more dimensions** of one data type (rows × columns × layers). In everyday analytics workflows, analysts usually flatten 3D data into a **long Tidyverse `data.frame`/`tibble`** instead so `dplyr` and `ggplot2` work cleanly.
  - **Easy Example:** Holding multi-year confusion matrices (`2 × 2 × 3 years`), whereas `Product, Region, Year, Sales` in a tidy data frame is far easier to summarize.
  - **R Snippet:**
    ```r
    a <- array(1:24, dim = c(3, 4, 2))  # Prefer tidy data.frame for dplyr/ggplot2
    ```

- [x] **373.** What are lists in R?
  - **Spoken Answer:** A **list** is an ordered, flexible container created with `list()` that can hold **mixed data types and structures together**—numbers, text, vectors, matrices, or even whole data frames inside one object.
  - **Easy Example:** Storing an employee profile containing a name (string), salary (number), and skill vector together—or how `lm()` returns coefficients, residuals, and stats in one list.
  - **R Snippet:**
    ```r
    emp <- list(name = "Girish", cgpa = 9.46, tools = c("SQL", "Power BI", "R"))
    ```

- [x] **376.** What is the difference between a vector and a list?
  - **Spoken Answer:** An **atomic vector** (`c()`) requires **all elements to be the same data type** (homogeneous), whereas a **list** (`list()`) can store **mixed data types and nested objects** (heterogeneous) inside the same container.
  - **Easy Example:** `c(1, "a")` converts `1` into `"1"` so both become strings; `list(1, "a")` keeps `1` as numeric and `"a"` as character.

- [x] **374.** What are data frames in R?
  - **Spoken Answer:** A **data frame** is R's standard **2D tabular structure** (like an Excel sheet or SQL table)—technically a special list of equal-length vectors where **each column can have a different data type** (text, numbers, factors, dates).
  - **Easy Example:** Holding employee names, departments, and salaries side by side in one table.
  - **R Snippet:**
    ```r
    df <- data.frame(dept = c("HR", "Sales"), exits = c(5, 16))
    ```

- [x] **375.** What are factors in R?
  - **Spoken Answer:** A **factor** is R's special data structure for **categorical variables** with fixed discrete values (**levels**)—useful for statistical models (`lm()`) and controlling exact bar order in `ggplot2` charts.
  - **Easy Example:** Ordering performance ratings cleanly as `"Poor" < "Meets" < "Outstanding"` instead of alphabetical order.
  - **R Snippet:**
    ```r
    rating <- factor(c("Poor", "Outstanding", "Meets"),
                     levels = c("Poor", "Meets", "Outstanding"), ordered = TRUE)
    ```

---

## Tier 3 — R Basics, Functions & Control Flow

### C. Overview & Programming Basics

- [x] **366.** What is R programming?
  - **Spoken Answer:** **R** is an open-source programming language and environment built specifically for **statistical computing, data analysis, and data visualization**.
  - **Easy Example:** Running statistical tests, linear regressions, and clean `ggplot2` visualizations on survey or experimental data.

- [x] **367.** Why is R used in Data Analytics?
  - **Spoken Answer:** Because R has **built-in statistical hypothesis tests (`t.test()`, `chisq.test()`)**, readable data wrangling via the **Tidyverse** (`dplyr`, `tidyr`), top-tier plotting with **`ggplot2`**, and reproducible **R Markdown** reports (widely taught in Google's Data Analytics Certificate).
  - **Easy Example:** Testing whether average spend differs significantly between Control and Promo groups or checking if attrition rate depends on department in two lines.
  - **R Snippet:**
    ```r
    t.test(spend ~ group, data = ab_df)              # Numeric A/B test
    chisq.test(table(df$dept, df$exited))            # Category independence test
    ```

- [x] **368.** What is RStudio?
  - **Spoken Answer:** **RStudio** (now by Posit) is the most popular **IDE (Integrated Development Environment)** for R—giving you four clean panes for writing scripts, running console commands, inspecting data frames/variables, and previewing plots in one window.
  - **Easy Example:** Viewing your imported `df` spreadsheet right inside RStudio's Environment tab while writing `dplyr` code in the script pane.

- [x] **377.** What are functions in R?
  - **Spoken Answer:** A function in R is a reusable block of code created with `function(...)` that takes arguments, runs calculations, and returns the last evaluated expression (or explicit `return()`).
  - **Easy Example:** Writing a custom helper function to calculate `attrition_rate(exits, total)`.
  - **R Snippet:**
    ```r
    exit_rate <- function(exits, total) {
      return(round((exits / total) * 100, 1))
    }
    ```

- [x] **378.** What are loops in R?
  - **Spoken Answer:** R supports `for`, `while`, and `repeat` loops to repeat tasks automatically—though in R it is much faster to use **vectorized operations** or `apply()` functions whenever possible instead of slow explicit loops.
  - **Easy Example:** Looping over a list of 5 department names to export 5 separate CSVs.
  - **R Snippet:**
    ```r
    for (d in c("HR", "Sales", "IT")) {
      print(d)
    }
    ```

- [x] **379.** What is the apply() function?
  - **Spoken Answer:** `apply()` (along with `lapply()`, which returns a list, and `sapply()`, which simplifies to a vector) runs a function automatically **across every row or column of a matrix/data frame or every item in a list**—cleaner and faster than writing a manual `for` loop.
  - **Easy Example:** Computing the mean of every numeric column in a matrix (`MARGIN = 2` for columns, `1` for rows) in one line.
  - **R Snippet:**
    ```r
    apply(matrix(1:9, nrow = 3), 2, mean)  # Column means
    ```
