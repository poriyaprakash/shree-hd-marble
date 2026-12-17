# Security baseline

Threats include stolen sessions, login guessing, cross-origin writes, access before MFA, SQL injection, unauthorized published content and loss of local secrets. [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) level 2 is a verification target. See [password storage guidance](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html). No formal assessment has been performed.

- Spring uses Argon2id (64 MiB, three iterations, parallelism one). The explicit administrator CLI enrolls TOTP before insertion. AES-GCM uses a random nonce and account-bound additional data. Random 128-bit recovery codes are stored as SHA-256 digests. TOTP acceptance advances a database counter to reject reuse.
- Sessions use Spring Session JDBC, HttpOnly, SameSite=Lax, cookie-only tracking and Secure outside local. The defaults are 30 minutes idle and eight hours absolute. Spring CSRF remains on. No permissive CORS. Next adds a per-request script nonce and frame restrictions. Render text through React escaping. JDBC parameters bind data.
- Anonymous visitors see login and CSRF. Public mode also allows published home copy. Staff with MFA_PENDING can verify, inspect their own state or leave. Verified staff and customers can read the private introduction. Unlisted backend paths are denied. Future role grants and ownership checks must be enforced at service and route levels.
- Single-instance login and MFA use temporary token buckets. All proxy traffic shares one backend address so the address limit is aggregate. Never trust arbitrary X-Forwarded-For. Security events record outcomes without passwords, codes or cookie values.
- Keep .local private, outside source control, and back up the MFA key separately. Do not start the application using cluster administrator credentials. Never expose the local profile to external networks.

## Verified staff privileges

MFA completion resolves grants from role_permissions. Only SUPER_ADMIN gets audit:read, users:manage, roles:manage and settings:manage. ADMIN receives operational grants. Inventory staff have product read and inventory operations. Sales staff have product read, customer, inquiry, quotation drafting and sending, and catalogue operations. Content staff have product read, media, content and review operations. Customers have no staff permissions. These grants do not expose unimplemented routes.

Spring checks audit:read at the route and method levels. The activity page omits identifiers, IPs and account names. Set SHOWROOM_STAFF_SESSION_LIMIT to cap concurrent verified sessions per staff member (default 2, minimum 1). Older verified sessions are removed at successful MFA. Authentication changes invalidate persisted sessions. Requests already in progress may finish. The access guard serializes membership and account checks to prevent removing the last enabled MFA-equipped administrator.

Remaining work includes progressive throttling, account recovery, administrative privilege management, secure uploads, log retention, stronger weak-password screening, HTTPS enforcement, dependency scanning and all production controls. See [tests](TESTING.md) for the verified subset. Do not deploy.
