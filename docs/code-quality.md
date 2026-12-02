# Code Quality and Git Hooks

This project uses ESLint, Prettier, Husky, `lint-staged`, and Commitlint to catch
common issues, keep formatting consistent, and standardize commit messages.
These tools are configured in two places: the Git hooks and Commitlint are at
the repository root, while the JavaScript/React linting and formatting tools
are in `frontend`.

## What each tool does

- **ESLint** checks JavaScript and JSX for potential bugs and project rule
  violations. The frontend uses ESLint's flat configuration with the
  recommended JavaScript rules and React Hooks and React Refresh rules. Some
  rules report warnings (such as unused variables and `console` usage); issues
  such as `debugger` statements and loose equality are errors.
- **Prettier** formats code consistently. The frontend's `.prettierrc` sets
  options such as two-space indentation, semicolons, double quotes, a
  100-character print width, and LF line endings. `.prettierignore` excludes
  generated output, dependencies, and lockfiles.
- **Husky** installs and runs the repository's Git hooks. The root
  `prepare` script sets up Husky after the root dependencies are installed.
- **lint-staged** runs checks only on files staged for commit, avoiding a full
  project-wide lint or format pass for every commit. The current configuration
  applies ESLint with `--fix` and then Prettier to staged `.js` and `.jsx`
  files in `frontend`.
- **Commitlint** checks commit messages against the Conventional Commits
  format, using `@commitlint/config-conventional`.

## Checks run when committing

1. The root `.husky/pre-commit` hook changes to `frontend` and runs
   `lint-staged`. If a staged JavaScript or JSX file fails a check, Git stops
   the commit. ESLint fixes and formatting changes are applied to the staged
   files; review the resulting changes before committing again.
2. The root `.husky/commit-msg` hook validates the commit message with
   Commitlint. An invalid message stops the commit.

These hooks are local safeguards. They do not run the frontend build or a test
suite, and they do not replace CI checks.

## Install dependencies

Install the root dependencies to set up Husky and Commitlint, then install the
frontend dependencies for ESLint, Prettier, and `lint-staged`:

```sh
npm install
cd frontend
npm install
```

Git hooks run when committing through Git after setup. If they do not run,
confirm that the root dependencies are installed and that Git is using this
repository's hooks.

## Run frontend checks manually

Run these commands from the `frontend` directory:

```sh
npm run lint          # Check the frontend with ESLint
npm run lint:fix      # Apply ESLint fixes where possible
npm run format:check  # Check formatting without changing files
npm run format        # Format frontend files with Prettier
npm run build         # Build the frontend
```

`lint:fix` and `format` can modify files. Review their changes before staging
and committing.

## Commit message format

Use the Conventional Commits structure:

```text
<type>[optional scope]: <short description>
```

Common types include `feat` for a feature, `fix` for a bug fix, `docs` for
documentation, `refactor` for code changes that do not alter behavior, and
`test` for tests. For example:

```text
feat(dashboard): add monthly revenue chart
fix: handle empty sales data
docs: explain frontend quality checks
```

Breaking changes can be indicated with `!` after the type or scope, or with a
`BREAKING CHANGE:` footer. Commitlint enforces the conventional format and
rules; Git hooks provide the actual enforcement when a commit is created.

## Keeping the workflow dependable

- Run the frontend lint and build commands locally before opening a pull
  request.
- Configure CI to install dependencies and run lint, build, and any project
  tests. Local hooks can be skipped or may not run in CI.
- Keep formatting and lint fixes in the same commit as the code they address,
  and review automated changes rather than assuming they are behavior-neutral.
- When adding file types or checks, update the frontend `lint-staged`
  configuration and CI workflow deliberately. The current staged-file rules
  cover only `.js` and `.jsx` files; they do not run tests.
