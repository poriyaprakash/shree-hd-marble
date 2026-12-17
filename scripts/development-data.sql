-- Explicit, local demonstration records. No stock or origin claims.
INSERT INTO categories(slug,name,description,image,position,published) VALUES
('marble','Marble','Explore layered veining, soft neutrals and expressive contrasts.','ivory',1,true),
('granite','Granite','Compare fine grain, larger crystals and darker finishes.','granite_tile_03',2,true),
('natural-stone','Natural stone','Discover slate and other natural surfaces for architectural details.','slate_floor',3,true)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products(code,slug,name,category,description,colour,pattern,image,availability,sample,published,featured) VALUES
('DEMO-M01','ivory-cloud','Ivory Cloud','marble','A quiet white ground crossed by delicate charcoal lines. Compare adjoining slabs for continuity before specifying a large floor.','White','Veined','ivory','Available on order',true,true,true),
('DEMO-M02','bronze-vein','Bronze Vein','marble','Warm umber tones and broad white seams form a bold contrast against pale joinery.','Brown','Veined','bronze','Available on order',true,true,true),
('DEMO-M03','silver-river','Silver River','marble','A network of fine and broad veins against a cool grey ground.','Grey','Veined','grey','Coming soon',true,true,true),
('DEMO-M04','alpine-white','Alpine White','marble','Linear grey markings on white suggest a directional layout for walls and floors.','White','Linear','white','Available on order',true,true,false),
('DEMO-M05','desert-cream','Desert Cream','marble','Muted biscuit and honey tones shown as a modular floor layout.','Beige','Clouded','marble_01','Available on order',true,true,false),
('DEMO-G01','pepper-brown','Pepper Brown','granite','A closely spaced mix of dark and warm mineral grains. Inspect a sample under the light used in your room.','Brown','Speckled','granite_tile_03','Available on order',true,true,true),
('DEMO-G02','basalt-grey','Graphite Grey','granite','A dark grey reference with a lightly textured appearance.','Grey','Fine grain','granite_tile','Available on order',true,true,false),
('DEMO-G03','copper-check','Copper Check','granite','A two-tone geometric tile arrangement in warm brown and charcoal.','Brown','Geometric','granite_tile_02','Coming soon',true,true,false),
('DEMO-S01','kurnool-grey','Kurnool Grey Stone','natural-stone','A sample sourcing listing. Request current photographs and a physical sample to confirm shade and finish.','Grey','Mottled','noir','Available on order',true,true,true),
('DEMO-S02','earth-slate','Earth Slate','natural-stone','Earthy charcoal tones with irregular stone edges, shown in a floor layout.','Black','Layered','slate_floor','Available on order',true,true,false)
ON CONFLICT (slug) DO NOTHING;
INSERT INTO product_attributes(product_id,kind,value)
SELECT id,kind,value FROM products CROSS JOIN LATERAL (VALUES
 ('finish',CASE WHEN category='natural-stone' THEN 'Natural' ELSE 'Polished' END),
 ('finish','Honed'), ('application','Flooring'), ('application','Wall cladding'),
 ('application',CASE WHEN category='granite' THEN 'Kitchen countertops' WHEN category='marble' THEN 'Bathrooms' ELSE 'Outdoor spaces' END),
 ('thickness','18 mm'), ('format',CASE WHEN category='marble' THEN 'Slab' ELSE 'Tile' END)
) spec(kind,value) WHERE sample ON CONFLICT DO NOTHING;
