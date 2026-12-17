CREATE TABLE shortlist_items (
 user_id uuid REFERENCES users(id), product_id uuid REFERENCES products(id),
 quantity numeric(14,3) NOT NULL CHECK(quantity>0), unit varchar(16) NOT NULL,
 thickness varchar(50) NOT NULL DEFAULT '', finish varchar(60) NOT NULL DEFAULT '',
 room varchar(80) NOT NULL DEFAULT '', notes varchar(600) NOT NULL DEFAULT '',
 saved_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(user_id,product_id)
);
CREATE TABLE inquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 sequence_no bigint GENERATED ALWAYS AS IDENTITY UNIQUE,
 customer_id uuid NOT NULL REFERENCES users(id),
 request_id uuid NOT NULL, UNIQUE(customer_id,request_id),
 kind varchar(30) NOT NULL CHECK(kind IN ('General','Product','Shortlist','Wholesale','Project','Sourcing','Showroom')),
 contact varchar(100) NOT NULL, phone varchar(22) NOT NULL, city varchar(80) NOT NULL,
 state varchar(80) NOT NULL, business varchar(140) NOT NULL DEFAULT '',
 customer_type varchar(70) NOT NULL, preferred varchar(24) NOT NULL,
 message varchar(2000) NOT NULL, consent_at timestamptz NOT NULL DEFAULT now(),
 status varchar(32) NOT NULL DEFAULT 'New', version bigint NOT NULL DEFAULT 0,
 priority varchar(16) NOT NULL DEFAULT 'Normal', follow_up date,
 assigned_to uuid REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX customer_requests ON inquiries(customer_id,created_at DESC);
CREATE INDEX inbox_by_status ON inquiries(status,created_at DESC);
CREATE TABLE inquiry_items (
 inquiry_id uuid REFERENCES inquiries(id), product_id uuid REFERENCES products(id),
 description varchar(160) NOT NULL, quantity numeric(14,3) NOT NULL CHECK(quantity>0),
 unit varchar(16) NOT NULL, finish varchar(60) NOT NULL, thickness varchar(50) NOT NULL,
 room varchar(80) NOT NULL, PRIMARY KEY(inquiry_id,product_id)
);
CREATE TABLE inquiry_history (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), inquiry_id uuid REFERENCES inquiries(id),
 actor uuid NOT NULL REFERENCES users(id), status varchar(32) NOT NULL,
 internal_note varchar(1200) NOT NULL, changed_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX inquiry_log ON inquiry_history(inquiry_id,changed_at DESC);
GRANT SELECT,INSERT,UPDATE,DELETE ON shortlist_items TO marble_app;
GRANT SELECT,INSERT,UPDATE ON inquiries TO marble_app;
GRANT SELECT,INSERT ON inquiry_items,inquiry_history TO marble_app;
