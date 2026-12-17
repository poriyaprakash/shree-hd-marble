# Local architecture

The implementation plan follows [section 69](PROJECT_REQUIREMENTS.md). See [progress](IMPLEMENTATION_PROGRESS.md) for which boundaries are implemented.

Browser → Next.js App Router (localhost:3000) → Spring MVC (loopback:8080) → PostgreSQL shree_hd_marble. Only Spring has database credentials. A Next route handler forwards allowlisted /api/v1 paths and methods to the configured server. Server components use uncached requests to the same fixed backend and forward only the session cookie. Never cache private content or serve it through an unprotected image optimizer.

Use one Java 21 Spring Boot application so inventory transactions, access control and auditing have one authority. Identity owns credentials, permissions and JDBC sessions. Catalogue owns material descriptions, inventory owns stock movements, sales owns inquiries and quotations, and publishing owns approved content. Future media storage will expose authorized IDs via Spring, keeping local files outside the web root. No external AI calls.

Spring checks access even on direct requests. A GET obtains a masked CSRF token and an opaque HttpOnly SameSite cookie. The browser sends the token in a header for mutations. Spring rotates the session at login. Refresh CSRF after authentication. Use POST logout to invalidate the session. Staff require a second factor before business access. Default to private browsing. Expose only explicitly published projections in public mode. Reject all unlisted routes.

Design references include the [Spring Boot requirements](https://docs.spring.io/spring-boot/system-requirements.html), [Spring Security CSRF guide](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html), [Next.js data security](https://nextjs.org/docs/app/guides/data-security) and [authentication](https://nextjs.org/docs/app/guides/authentication).
