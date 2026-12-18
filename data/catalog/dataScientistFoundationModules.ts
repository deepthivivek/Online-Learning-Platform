import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const dataScientistFoundationModules: CourseModule[] = [
      {
        id: 'ds-mod-1',
        title: 'Module 1: Python, NumPy & Pandas Data Wrangling',
        description:
          'Clean messy datasets, vectorize numerical arrays, aggregate DataFrames, and uncover trends visually.',
        lessons: [
          {
            id: 'ds-python-basics',
            title: 'Python Foundations for Data Workflows',
            durationSec: 14400,
            videoUrl: VIDEOS.PYTHON_FULL,
            summary:
              'Master Python syntax, data collections, functions, file parsing, and clean scripting habits tailored for analytical workflows.',
            objectives: [
              'Write clean Python functions and list/dict comprehensions for transforming tabular records.',
              'Handle missing keys, string cleaning, and CSV/JSON ingestion cleanly.',
              'Manage reproducible Jupyter and virtual environments.',
            ],
            keyTakeaways: [
              'List and dictionary comprehensions express clean row transformations concisely.',
              'Keep raw source datasets immutable and output transformed tables to new paths.',
              'Pin library versions in `requirements.txt` so analyses reproduce months later.',
              'Validate row counts and null rates right after loading external datasets.',
            ],
            conceptNotes: [
              {
                heading: 'Defensive Dataset Loader',
                body: 'Always inspect shape, dtypes, and missing counts immediately on ingest.',
                codeSnippet: `import pandas as pd

df = pd.read_csv('customer_churn.csv')
print(df.shape)
print(df.isna().sum())`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Set up Python notebooks and virtual environments cleanly for reproducible science.',
                'Master strings, numerical types, booleans, lists, dictionaries, and sets.',
                'Iterate cleanly and apply dictionary comprehensions for record normalization.',
                'Write modular helper functions with descriptive docstrings and type annotations.',
                'Parse CSV and JSON exports safely while trapping malformed rows.',
                'Inspect summary statistics and catch type mismatches early.',
                'Organize exploratory notebooks separately from reusable transformation modules.',
                'Verify data sanity checks before passing tables into modeling pipelines.',
              ],
              14400
            ),
          },
          {
            id: 'ds-numpy-pandas',
            title: 'Data Analysis with NumPy, Pandas & Visualization',
            durationSec: 7200,
            videoUrl: VIDEOS.DATA_ANALYSIS_PY,
            summary:
              'Hands-on data analysis covering NumPy broadcasting, Pandas filtering, groupby aggregations, missing-value imputation, and Matplotlib/Seaborn charts.',
            objectives: [
              'Replace slow Python row loops with vectorized NumPy and Pandas operations.',
              'Aggregate cohort retention and revenue metrics using `groupby`, `pivot_table`, and `merge`.',
              'Spot skewed distributions and outliers using histograms, box plots, and scatter matrices.',
            ],
            keyTakeaways: [
              'Vectorized NumPy operations execute in compiled C loops orders of magnitude faster than `iterrows()`.',
              'Use `.loc[]` and `.iloc[]` explicitly to avoid Pandas `SettingWithCopyWarning`.',
              'Always split train/test sets BEFORE computing imputation medians or scalers.',
              'Visualize raw distributions before blindly trusting single summary averages.',
            ],
            conceptNotes: [
              {
                heading: 'Vectorized Groupby & Clean Chaining',
                body: 'Chain `.assign()` and `.groupby()` to create readable, bug-free Pandas pipelines.',
                codeSnippet: `summary = (
    df.dropna(subset=['revenue'])
      .assign(margin=lambda d: (d['revenue'] - d['cost']) / d['revenue'])
      .groupby('region', as_index=False)['margin']
      .agg(['mean', 'count'])
)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare Python lists with contiguous typed NumPy ndarrays and broadcasting.',
                'Load DataFrames and slice rows and columns cleanly using loc and iloc.',
                'Handle missing values, duplicate IDs, and timestamp parsing accurately.',
                'Compute cohort metrics with groupby aggregations, merges, and pivot tables.',
                'Create clean histograms, bar charts, and correlation heatmaps with Seaborn.',
                'Detect heavy-tailed distributions and extreme outlier data-entry errors.',
                'Avoid SettingWithCopyWarning using clean method chaining and explicit copies.',
                'Export cleaned analytical features ready for statistical modeling.',
              ],
              7200
            ),
          },
          {
            id: 'ds-python-datasci',
            title: 'Full Python Data Science & Exploratory Pipeline',
            durationSec: 21600,
            videoUrl: VIDEOS.PYTHON_DS_12H,
            summary:
              'Complete end-to-end Python Data Science bootcamp connecting NumPy, Pandas, Matplotlib, feature engineering, and baseline modeling.',
            objectives: [
              'Design a repeatable Exploratory Data Analysis (EDA) checklist on real datasets.',
              'Engineer numerical, date-based, and categorical features without target leakage.',
              'Build baseline benchmarks before tuning complex machine learning models.',
            ],
            keyTakeaways: [
              'Target leakage occurs when features include post-outcome information unavailable at prediction time.',
              'Always compare sophisticated models against a simple majority-class or mean baseline.',
              'One-hot encode nominal categories and scale numeric features inside cross-validation folds.',
              'Document data assumptions and known biases alongside every notebook.',
            ],
            conceptNotes: [
              {
                heading: 'Leakage-Free Scikit-Learn Pipeline',
                body: 'Encapsulate imputation, scaling, and encoding inside `ColumnTransformer` + `Pipeline` so validation folds stay clean.',
                codeSnippet: `from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipe = Pipeline([
    ('impute', SimpleImputer(strategy='median')),
    ('scale', StandardScaler()),
    ('clf', LogisticRegression()),
])`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Walk through a full Data Science lifecycle from business question to deployment.',
                'Profile raw columns, cardinality, missingness patterns, and unit inconsistencies.',
                'Generate domain-informed features from timestamps, ratios, and grouped statistics.',
                'Spot and eliminate target leakage before training predictive models.',
                'Partition data cleanly using stratified and time-aware train/validation splits.',
                'Assemble scikit-learn Pipelines so preprocessing fits strictly on training folds.',
                'Benchmark linear baselines against tree ensembles using consistent metrics.',
                'Communicate insights clearly with annotated charts and decision takeaways.',
              ],
              21600
            ),
          },
        ],
      },
      {
        id: 'ds-mod-2',
        title: 'Module 2: SQL & Relational Data Extraction',
        description:
          'Extract, join, and aggregate warehouse datasets directly in SQL and PostgreSQL before pulling data into Python.',
        lessons: [
          {
            id: 'ds-sql-analytics',
            title: 'Analytical SQL — Joins, Aggregations & Interview Patterns',
            durationSec: 14400,
            videoUrl: VIDEOS.SQL_FULL,
            summary:
              'Master analytical SQL querying across multi-table event logs, cohort funnels, joins, subqueries, and clean reporting.',
            objectives: [
              'Write multi-table joins and CTE pipelines to extract clean analytical datasets.',
              'Compute funnel conversion rates, retention cohorts, and rolling averages in SQL.',
              'Prevent accidental row multiplication during 1-to-many joins.',
            ],
            keyTakeaways: [
              'Pre-aggregate 1-to-many child tables inside a CTE before joining to avoid double-counting revenue.',
              'Push filtering and aggregation down into the database engine before loading into Pandas.',
              'CTEs (`WITH step AS (...)`) break complex analytical queries into readable stages.',
              'Always double-check join cardinality (`COUNT(*)` before and after joining).',
            ],
            conceptNotes: [
              {
                heading: 'CTE Cohort Conversion Query',
                body: 'Use readable CTEs to compute signups and 7-day activations without duplicating subqueries.',
                codeSnippet: `WITH signups AS (
  SELECT user_id, DATE_TRUNC('week', created_at) AS cohort_week
  FROM users
)
SELECT cohort_week, COUNT(*) AS total_users
FROM signups
GROUP BY cohort_week
ORDER BY cohort_week;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Filter and inspect event-log tables directly in SQL before exporting CSV files.',
                'Group events by user, day, and product category using DATE_TRUNC and COUNT DISTINCT.',
                'Prevent fan-out row duplication when joining orders to order line items.',
                'Structure multi-stage funnel metrics cleanly using Common Table Expressions.',
                'Apply CASE WHEN expressions to build cohort segments and conversion flags.',
                'Handle missing activity days with LEFT JOINs against a calendar series.',
                'Verify totals against source-of-truth financial tables.',
                'Solve practical Data Science SQL interview tasks step by step.',
              ],
              14400
            ),
          },
          {
            id: 'ds-postgres-warehousing',
            title: 'PostgreSQL Queries & Dataset Preparation',
            durationSec: 7200,
            videoUrl: VIDEOS.POSTGRES_FULL,
            summary:
              'Use PostgreSQL constraints, views, types, and query performance techniques to prepare reliable feature tables.',
            objectives: [
              'Create clean SQL views and materialized tables for recurring analytical dashboards.',
              'Handle JSONB payloads, timestamps with time zones (`TIMESTAMPTZ`), and constraints.',
              'Connect PostgreSQL directly to Python analysis scripts cleanly.',
            ],
            keyTakeaways: [
              'Store timestamps as `TIMESTAMPTZ` in UTC and localize only at presentation time.',
              'Use `NUMERIC` (not floating-point `FLOAT`) for exact currency calculations.',
              'Materialized views cache heavy analytical aggregations for fast BI consumption.',
              'Document column units and grain clearly in every analytical table.',
            ],
            conceptNotes: [
              {
                heading: 'Exact Types & Materialized Feature View',
                body: 'Use `TIMESTAMPTZ` and `NUMERIC` for time-series and revenue columns.',
                codeSnippet: `CREATE MATERIALIZED VIEW weekly_revenue AS
SELECT DATE_TRUNC('week', paid_at AT TIME ZONE 'UTC') AS week_utc,
       SUM(amount_cents)::NUMERIC / 100 AS total_usd
FROM invoices
GROUP BY 1;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Choose accurate PostgreSQL column types: NUMERIC, TIMESTAMPTZ, TEXT, and JSONB.',
                'Create reusable SQL views to standardize metric definitions across teams.',
                'Query semi-structured JSONB telemetry alongside structured user columns.',
                'Export reproducible feature snapshots directly into Python Pandas.',
                'Enforce NOT NULL and foreign key checks on curated analytical tables.',
                'Accelerate slow dashboard aggregations with targeted indexes.',
                'Refresh materialized views cleanly on scheduled pipelines.',
                'Connect SQL warehouses securely using environment credentials.',
              ],
              7200
            ),
          },
        ],
      },
];
