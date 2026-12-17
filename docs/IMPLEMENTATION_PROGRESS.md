# Implementation progress

## Current state — 2026-12-17

Read [AGENTS.md](../AGENTS.md) and [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md). The original is authoritative. This tracker summarizes section 69 and does not change scope.

Foundation in progress. Architecture and database design recorded.

| Milestone | Status | Remaining work |
| --- | --- | --- |
| 1 Foundation | In progress | Dependency selection, architecture and database docs, scaffolding, config, migrations, errors, test harness, design system |
| 2 Security | Pending | Sessions, CSRF, permissions, provisioning, MFA, private mode |
| 3 Catalogue and inventory | Pending | Products, media, lots, movements, management and search |
| 4 Public website | Pending | Showroom, collections, detail, application and business pages |
| 5 Customer workflows | Pending | Accounts, shortlists, comparisons, inquiries, sourcing, calculators and WhatsApp |
| 6 Administration | Pending | CRM, suppliers, sourcing, quotations, PDFs, catalogues, QR and content |
| 7 Refinement | Pending | Languages, analytics, SEO, responsive UI, accessibility and performance |
| 8 Verification | Pending | Full suites, scans, responsive review, documentation, audit and handover |

## Exact next steps

1. Scaffold application modules and resolve dependencies.
2. Initialize isolated PostgreSQL, apply migrations and verify access controls.
3. Implement and test private sign-in and design system.

## Change log

### 2026-12-17 — Requirements preservation and local preflight

- Workspace initially empty per Get-ChildItem -Force. Copied the original attachment unchanged before implementation. Created root instructions and this tracker to keep decisions separate from the original.
- Get-FileHash SHA-256 matched for source and copy, 113333 bytes. Baseline `F77442292A77BC64F54893DBB551439251AF22052EF2C1F4AC51C16B8FB9A6C1`.
- Selected the required local modular monolith and same-origin routing to keep authorization in Spring and browser requests on one origin. No deployment or database changes.
- node -v returned v24.11.0, npm.cmd -v returned 11.6.1 and mvn.cmd -v reported Maven 3.9.6 with Java 24.0.2. JDK 21.0.10 is installed.
- netstat -ano showed no listeners on 3000 or 8080. PostgreSQL occupies 5432. Its tools are outside PATH under D:\PostgreSQL\19\bin. psql.exe --version reported 19.0 and pg_isready.exe -h localhost -p 5432 reported accepting connections. This checks readiness only.
- Application tests, security checks and builds have not run because scaffolding is pending.

### 2026-12-17 — Repository and architecture

- Verified original SHA-256 and Git main with no commits. Added origin https://github.com/poriyaprakash/shree-hd-marble.git. git ls-remote reports repository not found under current credentials. No push. Protected original bytes with .gitattributes.
- Confirmed Java 21 with process-local JAVA_HOME. Existing PostgreSQL refused passwordless access. Choose a project-only cluster on free port 55432. Docker engine unavailable. Wrote architecture and database plan. Selected Spring Boot 4.2.0, Next 16.5.3 and React 19 from available versions.
