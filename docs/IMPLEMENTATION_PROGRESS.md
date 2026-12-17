# Implementation progress

## Current state — 2026-12-17

Read [AGENTS.md](../AGENTS.md) and [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md). The original is authoritative. This tracker summarizes section 69 and does not change scope.

V6 working locally. Catalogue and inventory foundation verified. Remaining tasks below.

| Milestone | Status | Remaining work |
| --- | --- | --- |
| 1 Foundation | Complete | Continue adding tests and design components with each feature |
| 2 Security | In progress | Staff provisioning and privilege management, concurrent change tests and recovery hardening |
| 3 Catalogue and inventory | In progress | Upload replacement, advanced attributes, optional pricing and lot details |
| 4 Public website | In progress | Dedicated application and business pages, CMS and verified business data |
| 5 Customer workflows | In progress | Shortlists, comparisons, inquiries, sourcing, account history and WhatsApp |
| 6 Administration | Pending | CRM, suppliers, sourcing, quotations, PDFs, catalogues, QR and content |
| 7 Refinement | Pending | Languages, analytics, SEO, responsive UI, accessibility and performance |
| 8 Verification | Pending | Full suites, scans, responsive review, documentation, audit and handover |

## Exact next steps

1. Implement the customer shortlist, comparison, inquiry submission, staff inbox and ownership tests.
2. Test sourcing uploads, quotations, supplier records and content editing as they are built.
3. Complete remaining section 69 milestones and the final audit.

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


### 2026-12-17 — Access policy schema

- Confirmed the prior personal push at 5b2c215 and verified the original requirements hash. Local listeners were active on 3000, 8080 and 55432.
- Added V3 role grants, role separation, security event triggers and serialized last-owner protection. Access changes revoke sessions by indexed principal. Migration validation pending.


### 2026-12-17 — Verified session limits and security activity

- Added configurable staff session cap (default two), MFA-gated permissions, V4 event index and a bounded read-only feed. Ten Maven checks passed using the isolated database. Tested role removal, single-session configuration, administrator protection and mixed-role denial.
- Added /admin/security and expanded browser coverage for sales denial and verified super-admin access. Updated frontend build and repeat checks pending.


### 2026-12-17 — Security activity verified locally

- npm lint, build and typecheck passed. Maven package passed 11 checks with zero skips including Edge sign-in for super administrator and sales manager. Verified permitted feed rendering and denied staff access. Separate npm test passed all 9 private access checks.
- Restarted project services. Flyway upgraded the local database from V2 to V4, invalidating previous authenticated sessions. Anonymous access through Next returned 401. Java runs from .local/showroom-v4.jar. Original requirements SHA-256 unchanged.
- Updated API, database, security and testing references. Concurrent administrator removals have not been stress-tested. An in-flight request may complete during revocation.


### 2026-12-17 — Personal repository synchronization

- Owner authorized routine milestone pushes to the personal repository and temporary licensed internet stone photographs. Pushed ffb86f1 to personal main and verified the exact remote hash. Set persistent project instructions. Original requirements remain unchanged.
- Selected Pexels interiors and natural stone references and Poly Haven textures. Keep private assets off the Next static path.


### 2026-12-17 — Account links and temporary imagery

- Added V5 account link digests, token expiry, invite-only customer creation, password recovery, private local test mailbox and escalating throttling. Added /access and /admin/invitations. Added tests for link reuse, role restrictions and revocation. Full checks running.
- Downloaded and visually inspected 13 Pexels and Poly Haven photos and textures. See docs/REFERENCE_IMAGES.md for attribution. No customer mail or live business data used.


### 2026-12-17 — Access fix and catalogue implementation

- Password reset initially failed because a trigger ran with runtime privileges. V6 gives the guarded trigger a fixed search path and owner execution while keeping the lock table private. Browser checks timed out under memory pressure. Limited JVM heap, extended browser waits and reran. Maven package passed all 11 tests including invitations, password reset, and staff browser verification with the access build.
- Added normalized categories, product attributes, permission-protected editing, versioned inventory lots and movement journal, public listing and reference image handlers. Added explicit demo seed command. Started new API tests and dynamic showroom pages.


### 2026-12-17 — Catalogue, stock and showroom integration

- Built the published showroom, collections, URL filters, detail pages, applications links, business story, stock register, category and product editors, and browser-only calculators. Photos use a protected image route. Reference keys can be changed from the editor. Direct customer uploads are not yet supported.
- Strict typing exposed URL construction and calculator value types. Next tried to prerender the calculator before authentication. Fixed these and required dynamic rendering. The browser transitioned while multiple headings existed. Updated the test to check visible main headings and wait for navigation.
- Production frontend build, typecheck and lint passed. Maven package with staff browser checks passed 11/11. API scenarios include draft filtering, publication, reservations, excess sales denial and version conflicts. Local start and sample seed underway.


### 2026-12-17 — V6 local acceptance

- Flyway upgraded the development cluster. scripts/seed.ps1 inserted 3 categories, 10 demo materials and 70 attribute rows. No inventory quantities or reviews were fabricated. Edge entry tests passed 9/9. Anonymous photo request returned 401. Local private application running on 3000 and 8080.
