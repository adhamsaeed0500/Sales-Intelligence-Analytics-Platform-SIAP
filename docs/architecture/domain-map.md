# SIAP Domain Map

Sales Intelligence & Analytics Platform

---

# Vision

SIAP helps organizations transform raw sales data from Excel and CSV files into actionable insights, KPI tracking, interactive dashboards, and downloadable reports while maintaining strict tenant isolation.

---

# Domain Classification

The system is divided into three major domain categories:

1. Core Domains
2. Supporting Domains
3. Generic Domains

---

# Core Domains

Core domains provide the primary business value of the platform.

---

## Analytics Context

Responsibilities

- Analytics calculations
- KPI calculation
- Trend detection
- Metrics aggregation
- Dashboard insights

Owns

- KPI
- Metric
- Dashboard Snapshot
- Analytics Result

Depends On

- Sales Data Context
- Tenant Context

---

## Reporting Context

Responsibilities

- Report generation
- Exporting reports
- Scheduled reports
- Report templates

Owns

- Report
- Report Template
- Report Execution

Depends On

- Analytics Context
- Sales Data Context

---

# Supporting Domains

Supporting domains enable core business workflows.

---

## Sales Data Context

Responsibilities

- Store sales records
- Manage datasets
- Query sales information

Owns

- Sales Record
- Dataset
- Mapping Configuration

Depends On

- Tenant Context

Used By

- Analytics Context
- Reporting Context

---

## Import Context

Responsibilities

- CSV import
- Excel import
- Import tracking
- Import jobs

Owns

- Import Job
- Import File
- Import Result

Depends On

- Data Quality Context
- Sales Data Context

---

## Data Quality Context

Responsibilities

- Data validation
- Duplicate detection
- Missing values detection
- Quality scoring

Owns

- Validation Rule
- Validation Result
- Duplicate Record
- Quality Score

Used By

- Import Context

---

# Generic Domains

Generic domains provide platform capabilities.

---

## Identity & Access Context

Responsibilities

- Authentication
- Authorization
- User management
- Roles
- Permissions

Owns

- User
- Role
- Permission

---

## Tenant Context

Responsibilities

- Organization management
- Tenant onboarding
- Tenant settings
- Tenant isolation

Owns

- Tenant
- Tenant Setting

Rules

Every business resource belongs to exactly one tenant.

---

## Notification Context

Responsibilities

- User notifications
- Email notifications
- Alert notifications

Owns

- Notification
- Notification Preference

---

## Audit Context

Responsibilities

- Activity tracking
- Audit logging
- Security events

Owns

- Audit Log
- Audit Event

---

# Core Business Flow

```mermaid
flowchart TD

    Tenant[Tenant Context]

    Identity[Identity & Access]

    Import[Import Context]

    Quality[Data Quality Context]

    Sales[Sales Data Context]

    Analytics[Analytics Context]

    Reports[Reporting Context]

    Notifications[Notification Context]

    Audit[Audit Context]

    Tenant --> Identity
    Tenant --> Import
    Tenant --> Sales
    Tenant --> Analytics
    Tenant --> Reports
    Tenant --> Notifications
    Tenant --> Audit

    Import --> Quality
    Import --> Sales

    Sales --> Analytics

    Sales --> Reports

    Analytics --> Reports
```
