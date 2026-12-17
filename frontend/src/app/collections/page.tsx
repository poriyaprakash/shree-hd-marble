import Link from "next/link";
import {
  get,
  visitor,
  single,
  type Category,
  type Listing,
} from "@/lib/catalogue";
import { Header, Footer, Products } from "@/components/showroom";

export default async function Collection({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = single(await searchParams);
  const page = Number(params.get("page"));
  if (!Number.isInteger(page) || page < 1 || page > 10000)
    params.delete("page");
  params.set("size", "9");
  const [identity, listing, categories] = await Promise.all([
    visitor(),
    get<Listing>(`public/products?${params.toString()}`),
    get<Category[]>("public/categories"),
  ]);
  const options: Record<string, string[]> = {
    application: [
      "Flooring",
      "Kitchen countertops",
      "Bathrooms",
      "Wall cladding",
      "Outdoor spaces",
      "Staircases",
    ],
    finish: ["Polished", "Honed", "Natural", "Flamed", "Brushed", "Leathered"],
    availability: [
      "Available",
      "Limited availability",
      "Available on order",
      "Temporarily unavailable",
      "Coming soon",
      "Discontinued",
    ],
    format: ["Slab", "Tile", "Block"],
  };
  function href(key: string, value: string) {
    const next = new URLSearchParams(params);
    next.delete("page");
    next.delete("size");
    if (value) next.set(key, value);
    else next.delete(key);
    return "/collections?" + next.toString();
  }
  const active = Array.from(params.entries()).filter(
    ([k]) => !["page", "size", "sort"].includes(k),
  );
  const selected = categories.find((c) => c.slug === params.get("category"));
  return (
    <>
      <Header person={identity} />
      <main className="shop catalogue">
        <p className="kicker">Material library</p>
        <h1>{selected?.name ?? params.get("application") ?? "Collections"}</h1>
        <p>
          {selected?.description ??
            "Explore natural stone by colour, finish and application."}
        </p>
        <div className="listing">
          <details open className="filters">
            <summary>Filter & sort</summary>
            <form key={params.toString()} action="/collections" method="get">
              <label htmlFor="search">Search</label>
              <input
                id="search"
                type="search"
                maxLength={120}
                name="q"
                defaultValue={params.get("q") ?? ""}
                placeholder="Name, code or colour"
              />
              <label>
                Category
                <select
                  name="category"
                  defaultValue={params.get("category") ?? ""}
                >
                  <option value="">All stones</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Sort by
                <select name="sort" defaultValue={params.get("sort") ?? ""}>
                  <option value="">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="az">Name A–Z</option>
                  <option value="za">Name Z–A</option>
                </select>
              </label>
              {Object.entries(options).map(([key, values]) => (
                <label className="capitalize" key={key}>
                  {key}
                  <select name={key} defaultValue={params.get(key) ?? ""}>
                    <option value="">Any</option>
                    {values.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
              ))}
              <details
                open={[
                  "colour",
                  "origin",
                  "pattern",
                  "thickness",
                  "collection",
                ].some((k) => params.has(k))}
              >
                <summary>More filters</summary>
                {["colour", "origin", "pattern", "thickness", "collection"].map(
                  (k) => (
                    <label className="capitalize" key={k}>
                      {k}
                      <input
                        name={k}
                        defaultValue={params.get(k) ?? ""}
                        maxLength={100}
                      />
                    </label>
                  ),
                )}
                {["fresh", "featured"].map((k) => (
                  <label key={k}>
                    <input
                      type="checkbox"
                      name={k}
                      value="true"
                      defaultChecked={params.get(k) === "true"}
                    />
                    {k === "fresh" ? "New arrivals" : "Featured"}
                  </label>
                ))}
              </details>
              <button className="action">Apply filters</button>
              <Link className="exit" href="/collections">
                Clear filters
              </Link>
            </form>
          </details>
          <section>
            <div className="flex flex-wrap gap-3 mb-5">
              <strong>{listing.total} materials</strong>
              {active.map(([k, v]) => (
                <Link
                  className="underline wrap-anywhere"
                  href={href(k, "")}
                  key={k}
                >
                  {v === "true" ? k : v} ×
                </Link>
              ))}
            </div>
            <Products items={listing.items} />
            <nav className="flex gap-5 py-8" aria-label="Pagination">
              {listing.previous && (
                <Link href={href("page", String(listing.page - 1))}>
                  ← Previous
                </Link>
              )}
              {listing.pages > 0 && (
                <span>
                  {listing.page} / {listing.pages}
                </span>
              )}
              {listing.next && (
                <Link href={href("page", String(listing.page + 1))}>
                  Next →
                </Link>
              )}
            </nav>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
