# Context Catalog

---

# Identity & Access Context

Type

Generic Domain

Purpose

Manage authentication, authorization, and user access.

Modules

- Auth
- Users
- Roles
- Permissions

Owns

- User
- Role
- Permission

Dependencies

- Tenant Context

Consumers

- All Contexts

---

# Tenant Context

Type

Generic Domain

Purpose

Manage organizations and tenant isolation.

Modules

- Tenants

Owns

- Tenant
- Tenant Settings

Dependencies

None

Consumers

- Analytics
- Sales Data
- Reports
- Audit
- Notifications

---

# Sales Data Context

Type

Supporting Domain

Purpose

Manage imported sales records.

Modules

- Sales Data

Owns

- Sales Record
- Dataset

Dependencies

- Tenant Context

Consumers

- Analytics
- Reporting

---

# Import Context

Type

Supporting Domain

Purpose

Import CSV and Excel files.

Modules

- Imports

Owns

- Import Job
- Import File

Dependencies

- Data Quality
- Sales Data

Consumers

- Users

---

# Data Quality Context

Type

Supporting Domain

Purpose

Validate imported data.

Modules

- Data Quality

Owns

- Validation Result
- Quality Score

Dependencies

None

Consumers

- Import Context

---

# Analytics Context

Type

Core Domain

Purpose

Generate business insights and KPIs.

Modules

- Analytics
- Dashboards
- KPIs

Owns

- KPI
- Metric
- Analytics Snapshot

Dependencies

- Sales Data

Consumers

- Reporting

---

# Reporting Context

Type

Core Domain

Purpose

Generate exportable reports.

Modules

- Reports

Owns

- Report
- Report Template

Dependencies

- Analytics
- Sales Data

Consumers

- End Users

---

# Notification Context

Type

Generic Domain

Purpose

Deliver notifications.

Modules

- Notifications

Owns

- Notification

Dependencies

None

Consumers

- All Contexts

---

# Audit Context

Type

Generic Domain

Purpose

Track critical activities.

Modules

- Audit

Owns

- Audit Log

Dependencies

None

Consumers

- All Contexts
