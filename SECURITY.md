# Security Policy

## Overview

ToonHub is a client-side React application (Vite). It has no backend, no database and no user accounts, which keeps the attack surface small. This document lists the security measures in place and how to report a vulnerability.

## Security Measures

### 1. Secrets

- **Gitleaks** blocks commits containing secrets (pre-commit hook) and scans the commits of every pull request in CI.
- `eslint-plugin-no-secrets` flags high-entropy strings in the source.

### 2. Dependencies

- `pnpm audit` runs in CI on every pull request and every week.
- **Dependabot** opens pull requests for vulnerable and outdated dependencies, including GitHub Actions.
- `only-allow` enforces pnpm, and the lockfile is installed with `--frozen-lockfile` in CI.
- pnpm blocks dependency install scripts unless allowed by name (`allowBuilds`).
- `engines` and `devEngines` require a patched Node.js version, and `engineStrict` makes the install fail instead of warn when the Node version does not satisfy the `engines` of the project or its dependencies.

### 3. Static and dynamic analysis

- **ESLint** with `eslint-plugin-security` runs with zero tolerated warnings.
- **Semgrep** (SAST) scans the code in CI with the security-audit, OWASP Top Ten, TypeScript and React rulesets.
- **OWASP ZAP** (DAST) runs a baseline scan against the built application in CI.
- **dependency-cruiser** enforces module boundaries.

### 4. Local check

Run everything at once before opening a pull request:

```bash
pnpm run security:check
```

This runs the dependency audit, the Gitleaks scan, formatting, lint, dependency rules and type checking. Gitleaks must be installed (`brew install gitleaks`).

## Reporting a Vulnerability

Please do not open a public issue for a security problem. Use GitHub's private vulnerability reporting (Security tab, "Report a vulnerability") on this repository, and include:

- a description of the issue and its impact,
- steps to reproduce,
- the affected version or commit.

You will get an acknowledgement as soon as possible, and a fix or mitigation plan once the report is confirmed.
