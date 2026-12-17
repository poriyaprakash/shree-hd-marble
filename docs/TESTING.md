# Testing

Run from the repository root with Java 21, the local development cluster running, and no process holding backend/target/showroom-0.1.0.jar open.

```powershell
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21.0.10'
.\scripts\test-database.ps1
# For the optional staff browser journey, first build frontend and install Edge
$env:SHOWROOM_BROWSER_TEST = 'enabled'
.\backend\mvnw.cmd -f backend/pom.xml package
```

The script checks the separate shree_hd_marble_test database on the installed PostgreSQL service at 127.0.0.1 port 5432 and opts the current terminal into integration tests. Without it, only unit tests run. The dedicated database is used because the Docker daemon was unavailable. Test credentials and synthetic records are generated per run. They never provision the development site.

IdentityTest checks password policy, Argon2id behavior and an RFC 6238 vector. SessionIntegrationTest uses real HTTP requests against Spring on a random port for login, denial before MFA, CSRF, session rotation, logout, replay and throttling. PublicModeTest checks anonymous home access and protected identity and admin endpoints.

In the frontend directory, with the local private application running and npm dependencies installed, run the following commands. Build before starting the Next production server.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

In a second terminal run npm.cmd test from frontend. Playwright uses headless Edge by default. Set BROWSER_CHANNEL and SHOWROOM_URL to override. It checks seven widths, validation, browser errors, a generic login error and proxy restrictions. Screenshots are ignored. Follow [progress](IMPLEMENTATION_PROGRESS.md) for actual results, skipped checks and open issues. The optional staff browser test starts temporary servers, creates a generated staff account only in the test database and passes ephemeral inputs over a pipe. It checks private data denial pending MFA, recovery-code consumption, the introduction and logout for both sales staff and super administrators. Super administrators also open the security activity page. Sales staff must be denied by the API. Separate tests cover session eviction, revocation on role removal, inventory scope, and final-administrator safeguards using a transaction that rolls back. Full business flows, vulnerability scanning and manual accessibility review remain outstanding.
