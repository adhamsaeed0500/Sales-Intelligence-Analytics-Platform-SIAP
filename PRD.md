# Product Requirements Document (PRD)

## Sales Intelligence & Analytics Platform (SIAP)

| Field         | Details                                                    |
| ------------- | ---------------------------------------------------------- |
| Document type | Product Requirements Document                              |
| Version       | 1.0                                                        |
| Status        | Requirements baseline — implementation planned             |
| Product       | Sales Intelligence & Analytics Platform (SIAP)             |
| Audience      | Product, engineering, analytics, and business stakeholders |

> **Implementation status:** This document describes the intended product; it
> does not claim that the listed features have been implemented. The repository
> currently contains a React/Vite frontend starter and code-quality tooling.
> Update feature and milestone status only after implementation and verification.

## 1. Product Summary

SIAP is a **multi-tenant** web platform that helps small and medium-sized
businesses import sales data from CSV and Excel files or enter it manually,
validate it, assess its quality, and turn it into analytics, KPI tracking,
interactive dashboards, and reports. Each customer organization (tenant) must
be able to use the shared platform while its users, sales data, imports,
dashboards, KPIs, reports, notifications, and audit records remain isolated
from those of every other tenant.

The product aims to reduce manual reporting and help sales teams make decisions
using clearer, more reliable data.

## 2. Vision and Problem

### Vision

Enable sales teams to turn fragmented data into actionable analytics,
interactive dashboards, goal tracking, automated reports, and clear visibility
into data quality.

### Problem

Many small and medium-sized businesses rely on Excel and CSV files, which
creates challenges such as:

- Missing, inconsistent, or duplicated data.
- Time-consuming manual reporting.
- Difficulty finding trends and comparing performance.
- No consistent way to track KPIs and targets.
- Slow processing of large files and poor visibility into import failures.
- Risk of exposing one customer's data to another when multiple organizations
  share the same application.

## 3. Product Goals and Success Metrics

### Product Goals

1. Let authorized users import and validate sales data securely.
2. Surface data-quality issues before users rely on analytics.
3. Provide understandable metrics and filters for monitoring sales performance.
4. Generate downloadable reports and run heavy work asynchronously.
5. Enforce role-based permissions and record important operations.
6. Support multiple customer organizations on one platform with strict tenant
   isolation.

### Proposed Success Metrics

Establish baselines and numeric targets after testing with representative
users:

- Successful import rate for supported file formats.
- Time from upload to completed import.
- Accepted-record rate and duplicate/rejected-record rate.
- Dashboard response time in a documented test environment.
- Number of reports successfully generated and downloaded.
- Adoption and return usage by analysts and sales managers.
- Tenant onboarding completion and active-tenant adoption.
- Successful tenant-isolation tests, including attempts to read or modify
  another tenant's resources.

## 4. Users, Roles, and Tenant Model

### Tenant Model

- A **tenant** represents a customer organization or workspace. Its business
  data and tenant-managed resources are logically isolated from all other
  tenants.
- The **Tenant Admin** (`Admin` role) manages users and roles within that
  tenant. Tenant administration does not grant access to other tenants.
- A **Platform Operator** is a separate platform-level role for operating the
  service. Platform-level privileges must not implicitly provide routine
  access to customer business data; any exceptional support access must be
  authorized and audited.
- **Initial assumption:** each user account belongs to one tenant. Supporting
  one user in multiple tenants requires an explicit membership and tenant
  switching design and remains an open decision.

### Tenant Roles

| Role                       | Needs and responsibilities                                                          |
| -------------------------- | ----------------------------------------------------------------------------------- |
| **Tenant Admin** (`Admin`) | Manage users and roles within the tenant and access tenant administration features. |
| **Analyst**                | Import data, review data quality, prepare analytics, and create reports.            |
| **Sales Manager**          | Monitor KPIs and targets and review sales performance.                              |
| **Viewer**                 | View only the data, dashboards, and reports authorized for the tenant.              |
| **Platform Operator**      | Operate the service across tenants without routine access to tenant business data.  |

### Initial Permission Matrix

This is a baseline to refine and convert into authorization tests. All tenant
roles are scoped to their own tenant.

| Action                               | Tenant Admin |      Analyst       |   Sales Manager    |    Viewer     |
| ------------------------------------ | :----------: | :----------------: | :----------------: | :-----------: |
| Manage users and roles in the tenant |     Yes      |         No         |         No         |      No       |
| Import data and retry imports        |     Yes      |        Yes         |         No         |      No       |
| Review data quality and analytics    |     Yes      |        Yes         |        View        |     View      |
| Create, edit, or delete dashboards   |     Yes      |        Yes         | Per product policy |      No       |
| Create and manage reports            |     Yes      |        Yes         |   View/download    | View/download |
| Create and track targets             |     Yes      | Per product policy |        Yes         |     View      |
| View tenant audit records            |     Yes      |         No         |         No         |      No       |

The server must reject unauthorized operations; hiding controls in the user
interface is not sufficient. A user must not gain access to another tenant's
resources by changing a URL, request parameter, or resource identifier.

## 5. Product Scope

### In Scope

- Authentication, tenant membership, and role-based access control (RBAC).
- Tenant provisioning and tenant-scoped user and resource management.
- CSV, XLSX, and manual data entry.
- Schema, type, and business-rule validation.
- Data-quality reports.
- Sales analytics, dashboards, and KPI tracking.
- Downloadable and scheduled reports.
- In-app notifications and audit logs.
- Background queues and workers for long-running tasks.
- Development containers for core services.

### Out of Scope for the First Release

- Email notifications (future consideration).
- Direct integrations with CRM or e-commerce platforms.
- Advanced forecasting or machine-learning recommendations.
- Additional data sources until their scope is approved.
- Cross-tenant analytics or sharing of customer business data.

## 6. Functional Requirements

Priorities: **P0** is required for the initial release, **P1** is important
after the foundations, and **P2** is a later enhancement. These priorities are
proposed and may change after the delivery plan is approved.

### 6.1 Authentication and Authorization — P0

- **AUTH-01:** Users can register, log in, and log out according to the
  approved account-creation policy.
- **AUTH-02:** The system issues JWTs and supports session renewal using a
  refresh token.
- **AUTH-03:** Passwords are stored using an appropriate password-hashing
  algorithm such as bcrypt; plaintext passwords are never stored.
- **AUTH-04:** The system enforces Tenant Admin, Analyst, Sales Manager, and
  Viewer permissions on both server endpoints and user-interface actions.
- **AUTH-05:** The authenticated user's tenant membership and role determine
  the tenant context for each protected operation.
- **Acceptance criterion:** An unauthorized user cannot perform a protected
  operation by calling the API directly.

### 6.2 Tenant Management and Isolation — P0

- **TEN-01:** The system represents each customer organization as a tenant and
  supports tenant provisioning and tenant status management.
- **TEN-02:** Tenant Admins can manage users and role assignments only within
  their own tenant.
- **TEN-03:** Tenant context is verified against the authenticated user's
  membership. A tenant identifier supplied by a client is never sufficient
  authorization on its own.
- **TEN-04:** Every tenant-owned resource and operation is scoped to the
  authorized tenant, including imports, sales records, quality reports,
  dashboards, widgets, KPIs, generated and scheduled reports, notifications,
  and audit records.
- **TEN-05:** Tenant scoping is applied consistently to API reads and writes,
  background jobs, exports/downloads, and cached analytics.
- **TEN-06:** Duplicate detection, uniqueness rules, analytics, and report
  queries operate within the tenant boundary unless an explicitly approved
  platform-level use case says otherwise.
- **TEN-07:** Platform-level administration is separate from tenant roles.
  Exceptional support access to tenant data must follow an approved and
  auditable process.
- **Acceptance criterion:** Automated tests prove that users in Tenant A
  cannot read, change, delete, export, or infer the business data and
  tenant-owned resources of Tenant B, including by guessing identifiers or
  manipulating request parameters.
- **Decision required:** Confirm whether a user may belong to multiple tenants
  in the first release and choose the tenant data-isolation strategy.

### 6.3 Data Import Pipeline — P0

- **IMP-01:** The system supports CSV, Excel files in XLSX format, and manual
  entry.
- **IMP-02:** The system displays import history and the status of each import
  within the user's tenant.
- **IMP-03:** After initial file validation, the system creates an import job
  and processes it using a background worker.
- **IMP-04:** The system displays progress, status, and error logs to
  authorized users in the same tenant.
- **IMP-05:** Users can retry failed imports. Retries preserve the failure
  reason and do not create duplicate records or cross tenant boundaries.
- **Acceptance criterion:** An authorized user can identify whether an import
  is queued, processing, complete, or failed and review its result summary.

### 6.4 Data Validation and Data Quality — P0

- **VAL-01:** The system checks for the required columns: `order_id`,
  `product_name`, `quantity`, `unit_price`, and `sale_date`.
- **VAL-02:** The system validates appropriate data types, including numbers,
  dates, and strings.
- **VAL-03:** The system rejects or flags records with non-positive
  quantities or unit prices and invalid dates, according to a documented
  error policy.
- **DQ-01:** The system detects missing values, including customer, revenue,
  and product fields when those fields are present in the source schema.
- **DQ-02:** The system detects potential duplicate orders or transactions
  within the tenant. It does not automatically delete records without an
  approved matching rule.
- **DQ-03:** The system detects negative revenue or quantity, invalid dates,
  and a mismatch between total price and `quantity × unit_price` when a total
  amount is provided.
- **DQ-04:** The system creates a tenant-scoped report containing total,
  valid, and invalid records; warnings; duplicate records; and a data-quality
  score.
- **DQ-05:** The system shows issue details so users can understand why a
  record was flagged or rejected.
- **Acceptance criterion:** Users can review validation results, errors, and
  warnings before approving data for analytics.
- **Decision required:** Define the data-quality score formula and weights,
  duplicate-matching rules, and whether partial imports or whole-file
  rejection are allowed.

### 6.5 Analytics Engine — P0

- **AN-01:** Calculate total, monthly, and yearly revenue and revenue growth.
- **AN-02:** Calculate total orders, average order value, and order trends.
- **AN-03:** Show top- and low-performing products and revenue by product.
- **AN-04:** Show top customers and customer lifetime value when the required
  customer data is available.
- **AN-05:** Show revenue by category and the best-performing category when
  category data is available.
- **AN-06:** Show the data period, currency, and applied filters in analytics
  results.
- **AN-07:** All customer-facing analytics are scoped to the active tenant;
  results must not combine data across tenants.
- **Acceptance criterion:** Metrics match an approved reference dataset and
  clearly handle missing optional fields.

### 6.6 Dashboard Builder — P1

- **DB-01:** Authorized users can create, save, edit, and delete dashboards
  within their tenant.
- **DB-02:** The system saves widget order and layout and supports cloning a
  dashboard within the tenant.
- **DB-03:** Widget types include KPI widgets, line, bar, and pie charts, and
  tables for top products and customers. KPI widgets include revenue, orders,
  customers, and profit when the required cost data is available.
- **Acceptance criterion:** A saved dashboard reopens with the same widgets
  and layout, and users cannot access dashboards belonging to another tenant.

### 6.7 KPI Tracking — P1

- **KPI-01:** The system supports monthly, quarterly, and annual revenue
  targets, as well as new-customer targets.
- **KPI-02:** The system displays the current value, target value, achievement
  percentage, and trend.
- **KPI-03:** The system assigns an understandable status: On Track, Behind
  Target, or Exceeded.
- **Acceptance criterion:** A manager can identify the target period, target
  value, current value, and reason for its status.
- **Decision required:** Define progress calculations, update frequency, and
  status thresholds.

### 6.8 Reports and Scheduled Reports — P1

- **REP-01:** The system supports sales, revenue, product performance,
  customer analysis, KPI, and data-quality reports.
- **REP-02:** Reports can be exported as CSV or Excel files.
- **REP-03:** Report generation runs in the background. The system shows job
  status and a download link when the report is ready.
- **REP-04:** Users can schedule reports daily, weekly, or monthly.
- **REP-05:** Generated files, scheduled jobs, and downloads are scoped to
  the owning tenant and authorized users.
- **Acceptance criterion:** Users receive a clear success or failure result,
  and only authorized users in the same tenant can download a report.
- **Decisions required:** Define the time zone, run time, and file-retention
  period.

### 6.9 Notifications and Audit Logs — P1

- **NOT-01:** The system displays in-app notifications for completed or failed
  imports, generated reports, reached KPIs, and data-quality warnings.
- **NOT-02:** Notifications are visible only to their intended users within
  the correct tenant.
- **AUD-01:** The system records logins, file uploads, report generation,
  dashboard updates, and KPI creation.
- **AUD-02:** Each audit record includes the user, action, timestamp, and
  affected resource, and is scoped to the tenant.
- **Acceptance criterion:** A Tenant Admin can trace who performed an
  authorized action, when it occurred, and which tenant resource it affected.

## 7. Core Workflows

### Import a Sales File

1. An Analyst uploads a CSV/XLSX file or enters data manually within their
   tenant.
2. The system validates the file format, columns, data types, and business
   rules.
3. The system displays a validation summary, errors, and warnings for review.
4. After confirmation, the system queues a tenant-scoped processing job and
   displays its status and progress.
5. A worker saves accepted records, the quality result, and the import log
   under the correct tenant.
6. The user receives a completion or failure notification. Accepted data
   becomes available only to authorized users in that tenant.

### Generate a Report

1. A user selects a report type, date range, and filters within their tenant.
2. The system checks authorization and queues a tenant-scoped generation job.
3. A worker creates and stores the file according to the retention policy.
4. The report appears as complete with an authorized download option, or as
   failed with an actionable message.

## 8. Non-Functional Requirements

### Performance

- Target dashboard API response time: under two seconds in a documented test
  environment.
- Support importing and analyzing at least 100,000 sales records.
- Generate heavy reports asynchronously so they do not block user requests.
- Define the measurement environment, dataset size, and eligible request
  percentile before claiming the performance target is met.
- Measure performance across representative tenant sizes and ensure one
  tenant's workload does not unexpectedly starve other tenants.

### Scalability and Reliability

- Support multiple background workers and horizontal worker scaling.
- Configure concurrency and retry limits for each job type according to
  available resources.
- Use Redis for caching and queues according to approved boundaries and
  policies.
- Apply retry backoff, limit retry attempts, and expose stalled or failed
  jobs.
- Make jobs safe to retry without duplicating their effects (idempotency).
- Include tenant identity in job context and enforce tenant scope throughout
  job execution, retries, and generated outputs.

### Security, Privacy, and Tenant Isolation

- Use JWT authentication and password hashing; never store plaintext
  passwords.
- Enforce RBAC and authorization on every protected server endpoint.
- Resolve tenant context from authenticated membership; do not trust a
  client-provided tenant identifier by itself.
- Apply tenant isolation consistently to database access, imports, analytics,
  cache keys, queues, exports, report downloads, notifications, and audit
  logs.
- Ensure tenant identifiers are included in cache namespaces/keys so cached
  data cannot leak across tenants.
- Validate file type, size, and contents before processing; do not trust the
  supplied filename.
- Never log passwords, tokens, or sensitive customer data.
- Protect imported data and generated files from unauthorized access.
- Define retention, deletion, and backup policies, including tenant data.
- Run automated cross-tenant authorization and isolation tests.

### Usability and Accessibility

- Show clear loading, success, failure, and warning states.
- Support the required languages and text direction once language scope is
  approved.
- Make tables and metrics understandable without relying on color alone.

## 9. Data Model (Initial Proposal)

The following entities are proposed based on product scope:

| Entity                                 | Purpose                                                       |
| -------------------------------------- | ------------------------------------------------------------- |
| `tenants`                              | Customer organizations/workspaces and their lifecycle status. |
| `users`, `roles`, `tenant_memberships` | Accounts, tenant-scoped roles, and user-to-tenant membership. |
| `imports`, `import_logs`               | Tenant-owned import jobs, status, and errors.                 |
| `sales_records`                        | Accepted, normalized sales records.                           |
| `quality_reports`                      | Tenant-scoped data-quality results and summaries.             |
| `dashboards`, `dashboard_widgets`      | Tenant-owned dashboards and widget layouts.                   |
| `kpis`                                 | Tenant-owned targets, values, periods, and progress status.   |
| `reports`, `scheduled_reports`         | Tenant-owned generated reports and schedules.                 |
| `notifications`                        | In-app notifications for tenant users.                        |
| `audit_logs`                           | Tenant-scoped operational and administrative activity.        |

Every tenant-owned entity must have an enforceable tenant association. Queries,
relationships, uniqueness constraints, and authorization checks must preserve
the tenant boundary. A detailed schema, relationships, indexes, and retention
policy must be approved before implementation. Optional fields such as
customer, category, and currency need clear definitions and mapping rules for
varying source files.

**Architecture decision required:** Select the tenant isolation strategy
(for example, a shared database with tenant-scoped rows, separate schemas, or
separate databases) based on security, operational complexity, and expected
scale. The implementation must provide equivalent isolation guarantees
regardless of the selected strategy.

## 10. Target Technical Architecture

The following architecture is **proposed by this product specification and
does not imply that these components are implemented**:

- `nestjs-api`: application APIs, business logic, and authentication.
- `postgres`: relational database.
- `redis`: caching and queue infrastructure.
- `worker`: background import, analytics, and scheduled-report processing.
- `pgadmin`: database administration tool for development when needed.
- `BullMQ`: background queues for imports, aggregations, file generation, and
  scheduled jobs.
- `Docker`: reproducible development environment for services.

Target job types include CSV/XLSX imports, heavy aggregations, CSV/Excel
generation, and scheduled reports. Monitoring should expose job status, errors,
retry counts, and execution duration. Every tenant-owned job and generated
artifact must retain and enforce its tenant context.

## 11. Roadmap

| Phase                                | Scope                                                                                            | Proposed exit criteria                                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| **1. Project foundation**            | Application setup, Docker, authentication, RBAC, tenant provisioning, and isolation foundations. | Development environment runs; login and access-control tests pass; cross-tenant access tests prove isolation. |
| **2. Import pipeline**               | CSV/XLSX, BullMQ, workers, and import history.                                                   | A sample import can be tracked and a failed job retried safely within its tenant.                             |
| **3. Validation and quality**        | Schema/type/business validation and quality reports.                                             | A reference dataset produces expected errors, warnings, and quality results without cross-tenant data access. |
| **4. Analytics**                     | Revenue, order, product, customer, and category metrics; Redis.                                  | Results match expected data and documented performance tests pass for tenant-scoped queries.                  |
| **5. Dashboards and KPIs**           | Dashboard builder and target tracking.                                                           | A dashboard and target can be saved, reopened, and accessed only by authorized users in the tenant.           |
| **6. Reporting**                     | Report center, export formats, and scheduled reports.                                            | CSV and Excel reports can be generated, downloaded, and scheduled with tenant isolation enforced.             |
| **7. Operations and administration** | Notifications, audit logs, and job monitoring.                                                   | Tenant-scoped actions and failed jobs can be traced; notifications reach the intended tenant users.           |

## 12. Risks and Open Decisions

| Topic                  | Decision required                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| Tenant membership      | Can an account belong to multiple tenants in the first release? How does tenant switching work?     |
| Tenant isolation       | Select and document the database/storage isolation strategy and verify its guarantees.              |
| Tenant lifecycle       | Define tenant provisioning, suspension, deletion, and data export/retention.                        |
| Tenant administration  | Define the boundary between platform operators and tenant administrators, including support access. |
| Data quality           | Approve score weights, duplicate rules, and partial-record handling.                                |
| Varying customer files | Define mappings for optional columns, currencies, and date formats.                                 |
| Performance            | Document the test environment, P95 target, tenant-size distribution, and dataset.                   |
| Scheduling             | Choose the time zone and define behavior when a worker is unavailable.                              |
| Files                  | Set file/row limits, storage policy, retention period, and secure download approach.                |
| Permissions            | Approve final role matrix and dashboard/report ownership rules.                                     |
| Notifications          | Define KPI alert thresholds and controls to prevent duplicate/noisy alerts.                         |
| Resource fairness      | Decide whether tenants need usage quotas or per-tenant worker limits.                               |
