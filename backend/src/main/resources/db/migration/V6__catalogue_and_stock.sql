-- V5 introduced runtime resets. Their trigger must lock the guard row without granting runtime table access.
ALTER FUNCTION check_account_access() SET search_path = pg_catalog, public, pg_temp;
ALTER FUNCTION check_account_access() SECURITY DEFINER;
REVOKE ALL ON FUNCTION check_account_access() FROM PUBLIC;

CREATE TABLE categories (
    slug varchar(64) PRIMARY KEY CHECK(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    name varchar(90) UNIQUE NOT NULL, description varchar(600) NOT NULL,
    image varchar(64) NOT NULL, position integer NOT NULL DEFAULT 0,
    published boolean NOT NULL DEFAULT false, version bigint NOT NULL DEFAULT 0
);
CREATE TABLE products (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code varchar(32) UNIQUE NOT NULL, slug varchar(96) UNIQUE NOT NULL CHECK(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    name varchar(120) NOT NULL, category varchar(64) NOT NULL REFERENCES categories(slug),
    description varchar(2000) NOT NULL, origin varchar(100) NOT NULL DEFAULT '',
    colour varchar(50) NOT NULL, pattern varchar(70) NOT NULL DEFAULT '',
    care varchar(700) NOT NULL DEFAULT '', image varchar(64) NOT NULL,
    availability varchar(50) NOT NULL CHECK(availability IN ('Available','Limited availability','Available on order','Temporarily unavailable','Coming soon','Discontinued')),
    featured boolean NOT NULL DEFAULT false, published boolean NOT NULL DEFAULT false,
    sample boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(), version bigint NOT NULL DEFAULT 0
);
CREATE INDEX product_listing ON products(category,name,slug) WHERE published;
CREATE TABLE product_attributes (
    product_id uuid REFERENCES products(id),
    kind varchar(24) CHECK(kind IN ('finish','thickness','application','alias','format','collection')),
    value varchar(100) NOT NULL, PRIMARY KEY (product_id,kind,value)
);
CREATE INDEX attribute_lookup ON product_attributes(kind,lower(value),product_id);

CREATE TABLE inventory_lots (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id uuid NOT NULL REFERENCES products(id),
    code varchar(40) UNIQUE NOT NULL, location varchar(120) NOT NULL, arrival date NOT NULL,
    unit varchar(12) NOT NULL CHECK(unit IN ('sq ft','sq m','slab','piece','ton')),
    finish varchar(60) NOT NULL, thickness numeric(9,2) CHECK(thickness>0),
    quantity numeric(16,3) NOT NULL DEFAULT 0 CHECK(quantity>=0),
    reserved numeric(16,3) NOT NULL DEFAULT 0 CHECK(reserved BETWEEN 0 AND quantity),
    version bigint NOT NULL DEFAULT 0,
    CHECK(unit NOT IN ('slab','piece') OR (quantity=trunc(quantity) AND reserved=trunc(reserved)))
);
CREATE INDEX lot_arrival ON inventory_lots(product_id,arrival DESC);
CREATE TABLE stock_movements (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(), lot_id uuid NOT NULL REFERENCES inventory_lots(id),
    actor uuid NOT NULL REFERENCES users(id), kind varchar(20) NOT NULL,
    quantity_delta numeric(16,3) NOT NULL, reserved_delta numeric(16,3) NOT NULL,
    reason varchar(300) NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
    CHECK(quantity_delta<>0 OR reserved_delta<>0)
);
CREATE INDEX movement_history ON stock_movements(lot_id,created_at DESC);
GRANT SELECT,INSERT,UPDATE ON categories,products,inventory_lots TO marble_app;
GRANT SELECT,INSERT,DELETE ON product_attributes TO marble_app;
GRANT SELECT,INSERT ON stock_movements TO marble_app;
