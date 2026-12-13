# API Design Principles

## API-First Design

SIAP follows an API-First design approach.

Features are designed from the consumer's perspective before implementation begins. The API contract acts as the primary source of truth and drives the application design process.

This approach ensures that business requirements, frontend expectations, backend implementation, validation rules, and documentation remain aligned throughout the development lifecycle.

Rather than designing database tables first and exposing them through APIs, SIAP defines use cases, request contracts, response contracts, and authorization requirements before designing application logic and persistence models.

---

## Design Flow

Every feature follows the workflow below:

```text
Business Requirement
        ↓
Use Case Definition
        ↓
API Contract Design
        ↓
Request / Response Modeling
        ↓
Authorization Rules
        ↓
DTO Design
        ↓
Application Logic
        ↓
Domain Models
        ↓
Database Persistence
```

---

## Design Principles

### Consumer-Driven Contracts

API endpoints are designed based on how frontend clients and external consumers interact with the system rather than how data is stored internally.

### Stable API Boundaries

Database schemas and internal implementation details may evolve, but API contracts should remain predictable and backward compatible whenever possible.

### Explicit Request and Response Models

Every endpoint should define:

- Request payload
- Response payload
- Validation rules
- Authorization requirements
- Error responses

before implementation begins.

### Documentation as a Byproduct

Swagger documentation should be generated from clearly defined contracts rather than documented after implementation.

---

## Benefits

- Clear communication between frontend and backend development.
- Faster parallel development across teams.
- More stable API contracts.
- Better API consistency.
- Reduced implementation rework.
- Simplified testing and validation.
- Higher quality Swagger documentation.
- Reduced coupling between database schema and API design.

---

## Example

### Use Case

Register Tenant Owner

### API Contract

```http
POST /auth/register
```

### Request

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "companyName": "Acme Corp",
  "email": "john@acme.com",
  "password": "password123"
}
```

### Response

```json
{
  "message": "Registration Successful. Please check your email to verify your account"
}
```

### Implementation

Only after the contract is finalized should implementation begin for:

- DTOs
- Validation Rules
- Authorization Rules
- Services
- Domain Models
- Database Entities

---

## Anti-Pattern

Avoid database-first development:

```text
Database Tables
      ↓
Entities
      ↓
Controllers
      ↓
API Design
```

This often results in APIs that expose implementation details instead of serving business use cases.

---

## Architecture Alignment

The API-First approach supports SIAP's:

- Modular Monolith Architecture
- Domain-Oriented Design
- Multi-Tenant Architecture
- Role-Based Access Control (RBAC)
- OpenAPI/Swagger Documentation Strategy
