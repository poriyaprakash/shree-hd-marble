ALTER TABLE users ADD COLUMN verified_at timestamptz;
CREATE TABLE access_links (
    digest bytea PRIMARY KEY CHECK (octet_length(digest)=32),
    email varchar(254) NOT NULL,
    purpose varchar(12) NOT NULL CHECK(purpose IN ('invite','reset')),
    expires_at timestamptz NOT NULL,
    UNIQUE(email,purpose)
);
CREATE INDEX access_links_expiry ON access_links(expires_at);
GRANT SELECT, INSERT, UPDATE, DELETE ON access_links TO marble_app;

-- The web process can enroll only a customer and cannot directly assign a staff role.
CREATE FUNCTION enroll_customer(address text, encoded text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
DECLARE uid uuid;
BEGIN
    INSERT INTO users(email,password_hash,verified_at) VALUES (address,encoded,now()) RETURNING id INTO uid;
    INSERT INTO user_roles VALUES (uid,'CUSTOMER');
END $$;
REVOKE ALL ON FUNCTION enroll_customer(text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION enroll_customer(text,text) TO marble_app;
GRANT UPDATE (password_hash, verified_at) ON users TO marble_app;
CREATE FUNCTION expire_reset_links() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    DELETE FROM access_links WHERE email=OLD.email;
    RETURN NULL;
END $$;
CREATE TRIGGER revoke_links AFTER UPDATE OF password_hash, enabled, email ON users
    FOR EACH ROW EXECUTE FUNCTION expire_reset_links();
