# Implementation progress

## Current state — 2026-12-17

Read [AGENTS.md](../AGENTS.md) and [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md). The original is authoritative. This tracker summarizes section 69 and does not change scope.

Milestone 1 complete. Milestone 2 in progress. This repository uses the personal GitHub account poriyaprakash only.

| Milestone | Status | Remaining work |
| --- | --- | --- |
| 1 Foundation | Complete | Continue adding tests and design components with each feature |
| 2 Security | In progress | Fine-grained permissions, session revocation, password recovery, invitation workflow |
| 3 Catalogue and inventory | Pending | Products, media, lots, movements, management and search |
| 4 Public website | Pending | Showroom, collections, detail, application and business pages |
| 5 Customer workflows | Pending | Accounts, shortlists, comparisons, inquiries, sourcing, calculators and WhatsApp |
| 6 Administration | Pending | CRM, suppliers, sourcing, quotations, PDFs, catalogues, QR and content |
| 7 Refinement | Pending | Languages, analytics, SEO, responsive UI, accessibility and performance |
| 8 Verification | Pending | Full suites, scans, responsive review, documentation, audit and handover |

## Exact next steps

1. Check git status, git remote -v and personal authentication. Use git ls-remote origin before the first push and preserve any remote history. Do not use office credentials.
2. Check the local listeners on 3000, 8080 and 55432. Follow README.md if restart is needed.
3. Finish milestone 2 with normalized permission grants, session revocation, privileged session limits, final administrator protection and denial tests. Add invitations, verified email, recovery, progressive throttling and isolated bootstrap verification.
4. Continue section 69 in order.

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

### 2026-12-17 — Local database and build setup

- Added backend/pom.xml, Maven Wrapper 3.9.12, frontend/package.json and scripts/database.ps1. PowerShell split the original Maven version argument. Quoting it fixed wrapper generation.
- Ran scripts/database.ps1 start. Initialized PostgreSQL 19 under .local with random credentials and separate roles. pg_isready confirmed 127.0.0.1 port 55432. Existing server unchanged. npm and Maven dependency resolution in progress.

### 2026-12-17 — JDBC and identity foundation

- Runtime SQL check returned false for schema CREATE and other database CONNECT. Maven test-compile resolved dependencies. npm install reported zero advisories. Replaced ESLint 9 and incompatible config peers with ESLint 10 and the standalone Next plugin.
- Added Java entry point, loopback configuration, local-only HTTP cookie override, isolated MFA key setup and V1 Flyway schema. Runtime has session DML, constrained updates and insert-only security events. Migration execution pending.

### 2026-12-17 — Spring authentication implementation

- Added Argon2id credentials, Spring form login, CSRF, route allowlist, absolute lifetime, local Bucket4j throttles, security events, staged MFA, encrypted TOTP and hashed recovery-code consumption. Java 21 Maven Wrapper test-compile succeeded. Runtime validation pending.
- Staff receive only MFA_PENDING until a second factor succeeds. Customers and verified staff receive SHOWROOM. Disabled and mixed customer/staff records fail closed.

### 2026-12-17 — First running backend and Next proxy

- Added offline interactive TOTP enrollment and one-time administrator setup, published home copy and allowlisted Next.js route handler. Chose an explicit forwarder over a blanket rewrite to bound methods, headers and cookies.
- Maven Wrapper package passed all three unit tests. Flyway applied V1 and V2 on PostgreSQL 19. Spring launched on 127.0.0.1:8080. Direct anonymous home, identity and admin checks returned 401. CSRF GET returned 200. No accounts provisioned.

### 2026-12-17 — Access tests and responsive entry point

- Added a dedicated test database initializer. First security suite exposed malformed login rejection before CSRF. Moved guard behind CsrfFilter and verified all seven Java tests, including both modes, login rotation, staff MFA isolation, replay, throttle and logout. Packaging initially hit a Windows lock on the running JAR. Stopped the local process for repackaging.
- Built the responsive sign-in, verification, sign-out and published introduction screens with local fonts and original vector artwork. Fixed initial lint findings for retry navigation and exception handling. Frontend verification underway.

### 2026-12-17 — Milestone 1 complete

- Maven package passed 7/7. Repackaged with the server stopped and launched from .local/showroom.jar. Next lint, TypeScript and production build passed. First Playwright run found a missing browser icon. Added the SVG and reran. All 9 checks passed on Edge including 320, 375, 390, 768, 1024, 1440 and 1920 pixels. Reviewed 390 and 1440 screenshots.
- Added setup, API, design, testing and security documentation. At that point Git Credential Manager listed only the office account. No remote read or push succeeded. Database credentials and build paths confirmed ignored.

### 2026-12-17 — Staff browser verification

- Added optional Playwright journey from a Spring integration test. It uses a temporary Next port, test-only credentials via a pipe, and shree_hd_marble_test. npm lint and Maven package passed with 8 tests and none skipped. Confirmed blocked home before verification, consumed one recovery code, loaded published content and signed out. Surefire warned about child process output. Isolated the child output and started a repeat run.
- Original SHA-256 and Git object IDs still match. No real development users created. Interactive administrator provisioning requires private enrollment by the owner and was not exercised on the development site.
- Rerun passed lint and Maven package with all 8 tests, zero skips and no repeated channel warning. Frontend returned HTTP 200 and anonymous direct home API returned HTTP 401. The running backend is a copy in .local to avoid a Windows build lock. The original GitHub remote remains configured and unverified.


### 2026-12-17 — Personal Git identity

- Configured repository-local Git author and committer as poriyaprakash with the GitHub no-reply address. Pinned origin to https://poriyaprakash@github.com/poriyaprakash/shree-hd-marble.git and set the repository-local GitHub credential username. Global author and GitHub CLI defaults unchanged.
- With explicit approval, rewrote the three unpublished commits as 668e119, 672e66a and 755454f. Verified each original tree ID and confirmed a zero diff between old and new tips. Added a personal-only GitHub instruction to AGENTS.md. Personal credential login requested. Verify remote access before pushing.
