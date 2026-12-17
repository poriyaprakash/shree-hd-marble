ALTER TABLE spring_session ADD COLUMN verified_at timestamptz;

CREATE TABLE permissions (
    name varchar(64) PRIMARY KEY CHECK (name ~ '^[a-z]+:[a-z]+$')
);
CREATE TABLE role_permissions (
    role varchar(48) REFERENCES roles(name) CHECK (role <> 'CUSTOMER'),
    permission varchar(64) REFERENCES permissions(name),
    PRIMARY KEY (role, permission)
);
CREATE INDEX user_roles_by_role ON user_roles(role, user_id);
GRANT SELECT ON permissions, role_permissions TO marble_app;

INSERT INTO permissions VALUES
    ('product:read'), ('product:create'), ('product:update'), ('product:publish'), ('product:archive'),
    ('inventory:read'), ('inventory:update'), ('inventory:adjust'), ('customer:read'), ('customer:update'),
    ('supplier:read'), ('supplier:manage'), ('inquiry:read'), ('inquiry:update'), ('sourcing:manage'),
    ('quotation:create'), ('quotation:update'), ('quotation:approve'), ('quotation:send'),
    ('catalogue:manage'), ('media:manage'), ('content:manage'), ('reviews:manage'),
    ('analytics:read'), ('users:manage'), ('roles:manage'), ('audit:read'), ('settings:manage');

INSERT INTO role_permissions SELECT 'SUPER_ADMIN', name FROM permissions;
INSERT INTO role_permissions SELECT 'ADMIN', name FROM permissions
    WHERE name NOT IN ('roles:manage','users:manage','settings:manage','audit:read');
INSERT INTO role_permissions VALUES
    ('INVENTORY_MANAGER','product:read'), ('INVENTORY_MANAGER','inventory:read'),
    ('INVENTORY_MANAGER','inventory:update'), ('INVENTORY_MANAGER','inventory:adjust'),
    ('SALES_MANAGER','product:read'), ('SALES_MANAGER','customer:read'), ('SALES_MANAGER','customer:update'),
    ('SALES_MANAGER','inquiry:read'), ('SALES_MANAGER','inquiry:update'), ('SALES_MANAGER','quotation:create'),
    ('SALES_MANAGER','quotation:update'), ('SALES_MANAGER','quotation:send'), ('SALES_MANAGER','catalogue:manage'),
    ('CONTENT_MANAGER','product:read'), ('CONTENT_MANAGER','content:manage'),
    ('CONTENT_MANAGER','media:manage'), ('CONTENT_MANAGER','reviews:manage');

-- Serialize security-sensitive writes, including concurrent attempts to remove different owners.
CREATE TABLE access_guard (singleton boolean PRIMARY KEY CHECK (singleton), revision bigint NOT NULL);
INSERT INTO access_guard VALUES (true, 0);

CREATE FUNCTION check_account_access() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
    target uuid;
    login text;
    losing_admin boolean;
BEGIN
    UPDATE access_guard SET revision = revision + 1;
    IF TG_TABLE_NAME = 'user_roles' THEN
        IF TG_OP = 'UPDATE' THEN
            RAISE EXCEPTION 'Use explicit role removal and assignment' USING ERRCODE='23514';
        END IF;
        target := COALESCE(NEW.user_id, OLD.user_id);
        SELECT email INTO login FROM users WHERE id=target;
        IF EXISTS (SELECT 1 FROM user_roles WHERE user_id=target AND role='CUSTOMER')
           AND EXISTS (SELECT 1 FROM user_roles WHERE user_id=target AND role<>'CUSTOMER') THEN
            RAISE EXCEPTION 'Customer and staff roles cannot coexist' USING ERRCODE='23514';
        END IF;
        losing_admin := TG_OP='DELETE' AND OLD.role='SUPER_ADMIN';
        INSERT INTO security_events(user_id,event)
            VALUES(target, TG_OP || '_ROLE_' || COALESCE(NEW.role, OLD.role));
    ELSE
        target := OLD.id;
        login := OLD.email;
        losing_admin := OLD.enabled AND (NOT NEW.enabled OR NEW.totp_secret IS NULL)
            AND EXISTS (SELECT 1 FROM user_roles WHERE user_id=target AND role='SUPER_ADMIN');
        INSERT INTO security_events(user_id,event) VALUES(target,'ACCOUNT_SECURITY_CHANGED');
    END IF;
    IF losing_admin AND NOT EXISTS (
        SELECT 1 FROM users u JOIN user_roles r ON r.user_id=u.id
        WHERE r.role='SUPER_ADMIN' AND u.enabled AND u.totp_secret IS NOT NULL
    ) THEN
        RAISE EXCEPTION 'Keep at least one active super administrator' USING ERRCODE='23514';
    END IF;
    DELETE FROM spring_session WHERE principal_name=login;
    RETURN NULL;
END $$;

CREATE TRIGGER account_security AFTER UPDATE OF email, enabled, password_hash, totp_secret ON users
    FOR EACH ROW WHEN (OLD.email IS DISTINCT FROM NEW.email OR OLD.enabled IS DISTINCT FROM NEW.enabled
        OR OLD.password_hash IS DISTINCT FROM NEW.password_hash OR OLD.totp_secret IS DISTINCT FROM NEW.totp_secret)
    EXECUTE FUNCTION check_account_access();
CREATE TRIGGER membership_security AFTER INSERT OR DELETE OR UPDATE ON user_roles
    FOR EACH ROW EXECUTE FUNCTION check_account_access();

CREATE FUNCTION revoke_role_sessions() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
    affected_role text := COALESCE(NEW.role, OLD.role);
BEGIN
    IF TG_OP='UPDATE' THEN
        RAISE EXCEPTION 'Use explicit permission removal and assignment' USING ERRCODE='23514';
    END IF;
    DELETE FROM spring_session s USING users u, user_roles r
        WHERE r.role=affected_role AND r.user_id=u.id AND s.principal_name=u.email;
    INSERT INTO security_events(event) VALUES (TG_OP || '_PERMISSION_' || affected_role || '_' ||
        COALESCE(NEW.permission, OLD.permission));
    RETURN NULL;
END $$;
ALTER TABLE security_events ALTER COLUMN event TYPE varchar(160);
CREATE TRIGGER grant_security AFTER INSERT OR DELETE OR UPDATE ON role_permissions
    FOR EACH ROW EXECUTE FUNCTION revoke_role_sessions();

-- MFA enrollment is offline. The runtime only advances replay counters.
REVOKE UPDATE (totp_secret) ON users FROM marble_app;
-- Sessions created before permission-aware authentication must sign in again.
DELETE FROM spring_session WHERE principal_name IS NOT NULL;
