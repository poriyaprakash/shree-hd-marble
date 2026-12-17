# Shree H.D. Marble

## Start every session here

Read [the authoritative original requirements](docs/PROJECT_REQUIREMENTS.md) and [the development log](docs/IMPLEMENTATION_PROGRESS.md) before editing. Reconcile the log with the working tree. Preserve existing work. This guide summarizes recurring obligations. All details in the original still apply.

Never edit, reformat, truncate, replace or delete the original without explicit user approval. Exclude it from automatic formatting. If its checksum differs from the recorded baseline, investigate before proceeding. Record approved changes and their rationale in the log.

Follow section 69 in milestone order. After every significant change and every milestone, append a dated entry to the log and refresh the current status and exact next steps. Include completed and ongoing work, remaining scope, decisions and reasons, known issues, blockers, commands run, outcomes and skipped checks. Leave enough detail to resume without chat history. Keep secrets out of all records.

## GitHub account boundary

Use only the personal GitHub account poriyaprakash for this project and only the repository poriyaprakash/shree-hd-marble. Verify the author identity and fetch and push URLs before committing or syncing. Keep account settings repository-local. Never switch the global GitHub CLI account or change office credentials. If personal authentication fails, stop remote operations and report the issue. Do not fall back to another account.

The owner authorizes routine pushes of tested implementation milestones to personal origin/main. Verify the exact remote and account, use ordinary fast-forward pushes only and check the resulting hash. Use licensed internet reference photos temporarily, label them as examples, record their sources and keep them replaceable. Never imply these are actual stock or completed projects.

## Architecture and scope

- Build the local Surat showroom and business workflows. Exclude the independent directory, marketplace, live AI and cloud deployment. Label development fixtures and keep unverified business details configurable.
- Use frontend/ for Next.js App Router, strict TypeScript, React and Tailwind. Prefer server components, reusable design tokens and accessible responsive controls. Follow sections 5–9 and 61. Use TanStack Query for interactive server state and React Hook Form with Zod for forms.
- Use backend/ for a Java 21 Spring Boot modular monolith with Maven Wrapper. Organize by feature. Keep controllers thin, inject via constructors, validate DTOs and keep JPA entities internal. Make business rules and transaction boundaries explicit.
- Route same-origin /api/v1 through Next.js to Spring. Check configurable ports 3000, 8080 and 5432 before startup. Use local PostgreSQL shree_hd_marble, versioned Flyway migrations, Hibernate validation, constraints, indexes and optimistic locking. Separate migration and runtime privileges. Never change unrelated databases or machine settings.
- Follow section 70. Use meaningful names, cohesive services, strong types, centralized configuration and consistent safe errors. Run ESLint and Prettier on frontend code. Keep dependencies minimal.

## Security invariants

Apply sections 33–54 to every feature. Default to private mode with indexing and open signup disabled. Protect pages, direct API requests and media. Enforce deny-by-default Spring Security, permissions and record ownership on the server. Keep private prices, costs, stock and personal data out of unauthorized responses and logs.

Use Spring Session JDBC, HttpOnly cookies, session rotation and invalidation, CSRF protection and restrictive origin rules. Use adaptive password hashing, secure administrator bootstrap and administrative MFA. Never ship default credentials. Validate inputs server-side, bind SQL parameters, encode output, apply headers and rate limits, and audit sensitive operations. Validate uploads and store them outside public paths. Exclude secrets, uploads, backups, generated files and dependencies from commits.

## Verification and documentation

Add tests with each change. Follow sections 64–67 for JUnit, Mockito, Spring Security Test, PostgreSQL Testcontainers integration, frontend and browser tests. Maintain dedicated security regression tests covering anonymous, cross-account and insufficient-permission requests, CSRF, CORS, injection, uploads and data leakage. Verify both access modes, responsive layouts, keyboard access, translations and failure states. Run relevant tests, lint, type checks and builds. Trace major flows through PostgreSQL and back. Apply sections 71–73 before final handover. Report actual evidence and limitations.

Maintain the section 68 documents as their areas develop. README.md covers setup. Under docs/, use ARCHITECTURE.md and DATABASE.md for boundaries and persistence, API.md and SECURITY.md for contracts and controls, DESIGN_SYSTEM.md for UI, AI_INTEGRATION.md for future extensions, TESTING.md for reproducible checks and PRODUCTION_READINESS.md for outstanding deployment prerequisites.
