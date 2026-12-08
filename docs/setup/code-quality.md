# Code Quality & Git Workflow

This repository uses ESLint, Prettier, Husky, lint-staged, and Commitlint to enforce code quality, maintain formatting consistency, and standardize commit messages across the entire project.

The project follows a monorepo structure containing both frontend and backend applications.

---

# Quality Tooling Overview

## ESLint

ESLint analyzes source code and reports potential bugs, anti-patterns, and violations of project-specific coding rules.

Frontend and Backend maintain independent ESLint configurations because they target different runtimes and technologies.

### Frontend

Technology:

- React
- JavaScript

Configuration:

```txt
frontend/eslint.config.js
```

Responsibilities:

- React Hooks rules
- React Refresh rules
- JavaScript best practices
- Code consistency

---

### Backend

Technology:

- NestJS
- TypeScript

Configuration:

```txt
backend/eslint.config.js
```

Responsibilities:

- TypeScript linting
- NestJS code quality rules
- Backend consistency

Ignored Directories:

```txt
dist/
node_modules/
```

---

## Prettier

Prettier formats code automatically to ensure a consistent code style across the entire repository.

Configuration:

```txt
.prettierrc
.prettierignore
```

Responsibilities:

- Indentation
- Quotes
- Semicolons
- Line wrapping
- Consistent formatting

Ignored paths include:

```txt
node_modules/
frontend/dist/
backend/dist/
coverage/
```

---

## Husky

Husky manages Git hooks.

Configuration:

```txt
.husky/
```

Responsibilities:

- Execute checks before commits
- Validate commit messages

Hooks:

```txt
pre-commit
commit-msg
```

---

## lint-staged

lint-staged runs checks only on files that are staged for commit.

Configuration:

```txt
package.json
```

Benefits:

- Faster commits
- Avoids full-project linting
- Applies automatic fixes before commit

---

## Commitlint

Commitlint validates commit messages using the Conventional Commits specification.

Configuration:

```txt
commitlint.config.js
```

Examples:

Valid:

```txt
feat: add authentication module

fix: handle null user

docs: update architecture documentation

chore: configure database module
```

Invalid:

```txt
update

hello

last changes

test commit
```

---

# Commit Workflow

When Git creates a commit:

```txt
Git Commit
    │
    ▼

Husky pre-commit
    │
    ▼

lint-staged
    │
    ├── Frontend ESLint
    ├── Frontend Prettier
    ├── Backend ESLint
    └── Backend Prettier

    ▼

Husky commit-msg
    │
    ▼

Commitlint
    │
    ▼

Commit Created
```

---

# Current lint-staged Rules

Frontend:

```txt
frontend/src/**/*.{js,jsx}
```

Actions:

```txt
npm --prefix frontend run lint:fix
npm --prefix frontend run format
```

---

Backend:

```txt
backend/src/**/*.ts
```

Actions:

```txt
npm --prefix backend run lint:fix
npm --prefix backend run format
```

---

# Installation

Install root dependencies:

```bash
npm install
```

Install frontend dependencies:

```bash
cd frontend

npm install
```

Install backend dependencies:

```bash
cd backend

npm install
```

---

# Manual Commands

## Frontend

```bash
npm --prefix frontend run lint

npm --prefix frontend run lint:fix

npm --prefix frontend run format

npm --prefix frontend run build
```

---

## Backend

```bash
npm --prefix backend run lint

npm --prefix backend run lint:fix

npm --prefix backend run format

npm --prefix backend run build
```

---

# Conventional Commit Format

Structure:

```txt
type(scope): description
```

or

```txt
type: description
```

Examples:

```txt
feat: add authentication module

feat(users): create user service

fix(auth): handle invalid token

refactor(reports): simplify report generation

docs: update domain map

test: add auth service tests

chore: configure TypeORM
```

---

# Best Practices

✅ Run lint before opening a Pull Request

✅ Run build before pushing major changes

✅ Keep formatting changes inside the same commit

✅ Use small and focused commits

✅ Follow Conventional Commits

✅ Review auto-fixed changes before committing

---

# Repository Quality Gates

The repository currently enforces:

✅ ESLint

✅ Prettier

✅ Husky

✅ lint-staged

✅ Commitlint

Additional CI/CD validation will be introduced later through GitHub Actions.
