# Local database design

Use the Windows PostgreSQL service at 127.0.0.1 port 5432 with shree_hd_marble for development and shree_hd_marble_test for integration tests. Setup does not change privileges on any unrelated databases. Shared server administrators should review inherited PUBLIC connection permissions independently. Keep cluster administration, Flyway ownership and runtime roles separate. No superuser in Spring. Restrict public database and schema access. Grant runtime DML only as migrations require. Use versioned Flyway SQL in backend/src/main/resources/db/migration. Never edit applied scripts. Hibernate validates the result.

## Schema through Flyway V7

```mermaid
erDiagram
  categories ||--o{ products : classifies
  products ||--o{ product_attributes : describes
  products ||--o{ inventory_lots : stocks
  inventory_lots ||--o{ stock_movements : records
  users ||--o{ stock_movements : authorizes
  users ||--o{ shortlist_items : saves
  products ||--o{ shortlist_items : references
  users ||--o{ inquiries : submits
  inquiries ||--o{ inquiry_items : contains
  inquiries ||--o{ inquiry_history : tracks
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

V5 introduces verified_at and access_links with SHA-256 digests, one active link per purpose and address and an expiration index. Creation of a customer runs through a narrowly scoped database function. Password, email or account status changes invalidate outstanding links.

V6 runs the security guard with owner rights and a pinned search path for password reset. Catalogue records separate published content from lot data. A conditional lot update checks the version, nonnegative stock and reservation balance. The movement and balance commit together. Each physical unit uses up to three decimals with whole-number checks for pieces and slabs.

V7 adds per-account shortlists and idempotent inquiry intake. Customer and request IDs together identify a submission. Item descriptions and quantities are copied into inquiry items, excluding personal notes. Internal status history is visible only to authorized staff.

## Recovery

Back up with pg_dump -Fc as the database owner to a protected location outside source control. Keep media and encryption keys backed up separately. Restore with pg_restore --exit-on-error --no-owner into a fresh isolated database with matching roles, verify migrations and counts, invalidate restored sessions and smoke-test before use. Do not restore over existing business data.
