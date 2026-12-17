CREATE TABLE showroom_content (
    slug varchar(80) PRIMARY KEY,
    heading varchar(150) NOT NULL,
    description varchar(600) NOT NULL,
    published boolean NOT NULL DEFAULT false,
    version bigint NOT NULL DEFAULT 0
);
GRANT SELECT ON showroom_content TO marble_app;

INSERT INTO showroom_content (slug, heading, description, published) VALUES
    ('home', 'Rooted in nature. Made for your space.',
     'Explore marble, granite and natural stone sourced across India by our family in Surat.', true);
