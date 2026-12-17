-- Spring Session JDBC PostgreSQL layout with email-sized principal names.
CREATE TABLE spring_session (
    primary_id char(36) PRIMARY KEY,
    session_id char(36) NOT NULL UNIQUE,
    creation_time bigint NOT NULL,
    last_access_time bigint NOT NULL,
    max_inactive_interval integer NOT NULL,
    expiry_time bigint NOT NULL,
    principal_name varchar(254)
);
CREATE INDEX session_expiry ON spring_session(expiry_time);
CREATE INDEX session_principal ON spring_session(principal_name);
CREATE TABLE spring_session_attributes (
    session_primary_id char(36) REFERENCES spring_session(primary_id) ON DELETE CASCADE,
    attribute_name varchar(200) NOT NULL,
    attribute_bytes bytea NOT NULL,
    PRIMARY KEY (session_primary_id, attribute_name)
);

CREATE TABLE users (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email varchar(254) UNIQUE NOT NULL CHECK (email = lower(trim(email))),
    password_hash text NOT NULL,
    enabled boolean NOT NULL DEFAULT true,
    totp_secret bytea,
    last_step bigint NOT NULL DEFAULT -1,
    created_at timestamptz NOT NULL DEFAULT now(),
    version bigint NOT NULL DEFAULT 0
);
CREATE TABLE roles (name varchar(48) PRIMARY KEY);
INSERT INTO roles VALUES ('SUPER_ADMIN'), ('ADMIN'), ('INVENTORY_MANAGER'),
    ('SALES_MANAGER'), ('CONTENT_MANAGER'), ('CUSTOMER');
CREATE TABLE user_roles (
    user_id uuid REFERENCES users(id),
    role varchar(48) REFERENCES roles(name),
    PRIMARY KEY (user_id, role)
);
CREATE TABLE recovery_codes (
    user_id uuid REFERENCES users(id) ON DELETE CASCADE,
    code_hash bytea NOT NULL,
    PRIMARY KEY (user_id, code_hash)
);
CREATE TABLE security_events (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES users(id),
    event varchar(64) NOT NULL,
    occurred_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX events_by_account ON security_events(user_id, occurred_at DESC);

GRANT SELECT, INSERT, UPDATE, DELETE ON spring_session, spring_session_attributes TO marble_app;
GRANT SELECT ON users, roles, user_roles TO marble_app;
GRANT UPDATE (totp_secret, last_step, version) ON users TO marble_app;
GRANT SELECT, INSERT, DELETE ON recovery_codes TO marble_app;
GRANT INSERT ON security_events TO marble_app;
