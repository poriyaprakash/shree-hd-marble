# Shree H.D. Marble

Local digital showroom for a family-owned natural stone supplier in Surat. The application includes private sign-in, staff verification, catalogue browsing, inventory, shortlists, comparison, customer inquiries and a sales inbox. See [progress](docs/IMPLEMENTATION_PROGRESS.md) for remaining features and [requirements](docs/PROJECT_REQUIREMENTS.md) for the authoritative scope.

## Windows development

Use Java 21, Windows PowerShell, PostgreSQL 19 binaries, Node 24 and npm 11. The backend uses Spring Boot 4.2.0 with Maven Wrapper 3.9.12. The frontend uses Next.js 16.5.3, React 19, strict TypeScript and Tailwind 4. First builds need dependency downloads.

Use the installed PostgreSQL 19 service at 127.0.0.1 on port 5432. Check that 8080 and 3000 are free. Start from the repository root. For a **new installation only**, run `.\scripts\prepare-postgres.ps1` and enter the postgres password at the hidden prompt. The script creates the project roles, shree_hd_marble and shree_hd_marble_test. It refuses collisions. Override -PgBin if PostgreSQL is outside D:\PostgreSQL\19\bin. Preserve .local/database.json and .local/mfa-key when using an existing database. Spring uses project credentials only.

```powershell
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21.0.10'
.\scripts\database.ps1 status
.\scripts\database.ps1 env
.\backend\mvnw.cmd -f backend/pom.xml package
& "$env:JAVA_HOME\bin\java.exe" -jar backend/target/showroom-0.1.0.jar
```

The first successful startup applies Flyway migrations. For rebuilds stop the Java process first to avoid Windows JAR locks. The env action sets process-local DB_PORT, DB_PASSWORD, MIGRATION_PASSWORD, MFA_KEY and SPRING_PROFILES_ACTIVE. See [.env.example](.env.example) for names. Never expose these variables to the frontend. Use a separate PowerShell terminal for Next.js.

```powershell
Set-Location frontend
npm.cmd ci
npm.cmd run dev
```

Visit [the private showroom](http://localhost:3000). For a production-mode local build use npm.cmd run build then npm.cmd start. If overriding BACKEND_PORT set it in both terminals. PORT controls Next. Keep WEBSITE_MODE private. Do not run both frontend commands at once.

## Create the first local administrator

After migrations, use a private interactive terminal at the project root. Never record the console or send credentials in chat.

```powershell
.\scripts\database.ps1 env
& 'C:\Program Files\Java\jdk-21.0.10\bin\java.exe' -jar backend/target/showroom-0.1.0.jar provision-admin
```

Enter the administrator email and a unique passphrase of 16–256 characters. Add the one-time setup key in an authenticator, verify the current six-digit code and save the eight recovery codes privately. Wait for a new code to sign in at /. Repeated provisioning is blocked once a SUPER_ADMIN exists. No default credentials or web bootstrap route exist. Verified super administrators can review the most recent security events at /admin/security. Use /admin/invitations to invite customers. Local messages appear under .local/mail in files protected by the Windows account. No outbound email is sent. Open the link in the browser on this machine. Invitations expire after 24 hours and resets after 20 minutes. Set FRONTEND_PORT in the API terminal if the frontend uses another port. Treat mailbox files as credentials and remove them after use.

## Sample showroom

After the first schema upgrade run `.\scripts\seed.ps1` from the project root. This explicitly inserts three sample categories and ten labelled example materials in the development database. The script supplies no actual stock or customer accounts. Skip it on a real business database. Images are listed in [reference sources](docs/REFERENCE_IMAGES.md).

After login open Account for materials and inventory. Create a category before the first material, publish both, and use the material slug when receiving a lot. Stock changes require a reason. Use the collections page to filter published items, or open /calculators for estimates. The default remains PRIVATE.

## Checks and troubleshooting

Follow [testing](docs/TESTING.md). If the page is unavailable, check that Spring is running on the configured port. If a database connection fails, run .\scripts\database.ps1 status, check the installed PostgreSQL service and load env in the current backend terminal. Do not regenerate an existing MFA key. Stop application servers with Ctrl+C in their foreground terminals. Leave the shared PostgreSQL service running. Use [database notes](docs/DATABASE.md) for backup and recovery.

Read [architecture](docs/ARCHITECTURE.md), [API](docs/API.md), [security](docs/SECURITY.md) and [design](docs/DESIGN_SYSTEM.md) before extending the application.
