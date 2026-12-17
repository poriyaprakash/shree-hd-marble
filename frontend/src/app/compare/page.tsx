import Link from "next/link";
import { Header, Footer, Picture } from "@/components/showroom";
import { RemoveComparison } from "@/components/selection";
import { get, visitor, type Product } from "@/lib/catalogue";
export default async function Compare({
  searchParams,
}: {
  searchParams: Promise<{ stones?: string }>;
}) {
  await get("public/home");
  const raw = (await searchParams).stones;
  const items = [
    ...new Set(
      (typeof raw === "string" ? raw : "")
        .split(",")
        .filter((x) => /^[a-z0-9-]{1,96}$/.test(x)),
    ),
  ].slice(0, 3);
  const products = await Promise.all(
    items.map((slug) => get<Product>(`public/products/${slug}`)),
  );
  const rows: Record<string, (p: Product) => string> = {
    Code: (p) => p.code,
    Category: (p) => p.category,
    Colour: (p) => p.colour,
    Origin: (p) => p.origin,
    Finish: (p) => p.attributes.finish?.join(", "),
    Thickness: (p) => p.attributes.thickness?.join(", "),
    Application: (p) => p.attributes.application?.join(", "),
    Availability: (p) => p.availability,
    Maintenance: (p) => p.care,
  };
  return (
    <>
      <Header person={await visitor()} />
      <main className="office">
        <h1>Compare stones</h1>
        <p>
          Select up to three materials from their detail pages. Photos and
          sample specifications are illustrative.
        </p>
        {products.length > 0 && (
          <div
            className="overflow-auto mt-8"
            tabIndex={0}
            role="region"
            aria-label="Stone comparison"
          >
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th className="pr-4">Material</th>
                  {products.map((p) => (
                    <th className="min-w-52 p-3" key={p.slug}>
                      <div className="relative aspect-square mb-3">
                        <Picture name={p.image} alt={p.name} />
                      </div>
                      <Link href={"/collections/" + p.slug}>{p.name}</Link>
                      <br />
                      <RemoveComparison items={items} slug={p.slug} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(rows).map(([key, value]) => (
                  <tr className="border-t border-beige" key={key}>
                    <th scope="row">{key}</th>
                    {products.map((p) => (
                      <td key={p.slug} className="p-3">
                        {value(p) || "Not specified"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Link className="exit" href="/collections">
          Browse collections
        </Link>
      </main>
      <Footer />
    </>
  );
}
