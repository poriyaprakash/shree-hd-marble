# Local database design

Use the installed PostgreSQL binaries. The machine's existing 5432 server requires credentials. For isolated development create a separate SCRAM cluster bound to 127.0.0.1 on port 55432 under ignored .local/. Database name is shree_hd_marble. Keep cluster administration, Flyway ownership and runtime roles separate. No superuser in Spring. Restrict public database and schema access. Grant runtime DML only as migrations require. Use versioned Flyway SQL in backend/src/main/resources/db/migration. Never edit applied scripts. Hibernate validates the result.

## Schema through Flyway V4

```mermaid
erDiagram
  users ||--o{ user_roles : holds
  roles ||--o{ user_roles : assigns
  users |o--o{ security_events : generates
  users ||--o{ recovery_codes : owns
  roles ||--o{ role_permissions : grants
  permissions ||--o{ role_permissions : defines
  spring_session ||--o{ spring_session_attributes : stores
```

Use UUID keys for accounts, normalized unique login indexes, timestamptz for instants, version counters for concurrent business edits and numeric values for quantities and INR. Spring Session uses its own primary and opaque IDs, expiry and principal indexes and cascading attributes. Retain append-only security records independently of session deletion.

The standalone showroom_content table stores published copy by slug. The application can read it. Only marble_owner runs migrations and offline provisioning. The runtime role marble_app can read users and roles, advance replay counters and versions, append security events, read only event IDs, codes and timestamps, and manage recovery records and sessions. It cannot alter the schema. Development and test databases share project roles in the local cluster. Only load synthetic data in the test database.

V3 revokes existing authenticated sessions on upgrade. Role and permission links use explicit insertion and deletion. Triggers revoke affected sessions and append audit entries when grants or membership change. Changing the password hash, email, enabled status or TOTP secret also revokes sessions. The single access_guard row serializes last-administrator checks. V4 adds an index for stable recent event ordering.

## Recovery

Back up with pg_dump -Fc as the database owner to a protected location outside source control. Keep media and encryption keys backed up separately. Restore with pg_restore --exit-on-error --no-owner into a fresh isolated database with matching roles, verify migrations and counts, invalidate restored sessions and smoke-test before use. Do not restore over existing business data.
