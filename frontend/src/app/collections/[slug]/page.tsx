import { SaveMaterial } from "@/components/selection";
import Link from "next/link";
import { notFound } from "next/navigation";
import { get, visitor, type Listing, type Product } from "@/lib/catalogue";
import { Header, Footer, Products, Picture } from "@/components/showroom";
export default async function Detail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug.length > 96 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) notFound();
  const [p, person] = await Promise.all([
    get<Product>(`public/products/${slug}`),
    visitor(),
  ]);
  const listing = await get<Listing>(
    `public/products?category=${encodeURIComponent(p.category)}&size=4`,
  );
  const related = listing.items.filter((x) => x.slug !== slug).slice(0, 3);
  const specs: Record<string, string> = {
    colour: p.colour,
    pattern: p.pattern,
    origin: p.origin,
    availability: p.availability,
  };
  for (const [label, values] of Object.entries(p.attributes ?? {})) {
    if (Array.isArray(values)) specs[label] = values.join(", ");
  }
  return (
    <>
      <Header person={person} />
      <main className="shop">
        <Link className="text-link" href="/collections">
          ← Collections
        </Link>
        <section className="split product-detail">
          <figure>
            <Picture
              name={p.image}
              alt={p.name + " reference texture"}
              priority
            />
            <figcaption>
              Reference image ·{" "}
              {p.sample ? "Demo specifications" : "Illustrative only"}
            </figcaption>
          </figure>
          <div>
            <p className="kicker">
              {p.code} / {p.category.replaceAll("-", " ")}
            </p>
            <h1>{p.name}</h1>
            <p>{p.description}</p>
            <dl>
              {Object.entries(specs)
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="row-link">
                    <dt className="capitalize">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
            </dl>
            {p.care && <p>Care — {p.care}</p>}
            <p>
              Natural colour and veining vary between slabs. Confirm the exact
              material, dimensions and intended use with the showroom before
              purchase.
            </p>
            <Link
              className="action"
              href={{ pathname: "/inquiry", query: { slug: p.slug } }}
            >
              Request a quote →
            </Link>
            <SaveMaterial slug={p.slug} signed={!!person} />
            <Link className="exit" href="/calculators">
              Estimate quantities →
            </Link>
          </div>
        </section>
        {related.length > 0 && (
          <section>
            <h2>Similar materials</h2>
            <Products items={related} />
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
