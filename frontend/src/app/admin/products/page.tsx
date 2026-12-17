import Link from "next/link";
import { redirect } from "next/navigation";
import { SubmitForm } from "@/components/submit-form";
import { get, visitor, type Product, type Category } from "@/lib/catalogue";
type Editable = { product: Product; published: boolean; version: number };
function Basic({
  item,
  published,
  version,
}: {
  item?: Category | Product;
  published?: boolean;
  version?: number;
}) {
  return (
    <>
      <input type="hidden" name="version" value={version ?? -1} />
      <label>
        Name
        <input name="name" required defaultValue={item?.name} maxLength={90} />
      </label>
      <label>
        URL slug
        <input
          name="slug"
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          placeholder="white-marble"
          maxLength={64}
          required
          readOnly={!!item}
          defaultValue={item?.slug}
        />
      </label>
      <label>
        Description
        <textarea
          required
          name="description"
          defaultValue={item?.description}
          maxLength={item && "position" in item ? 600 : 2000}
        />
      </label>
      <label>
        Reference photo
        <select name="image" defaultValue={item?.image}>
          {[
            "white",
            "ivory",
            "grey",
            "bronze",
            "noir",
            "marble_01",
            "slate_floor",
            "granite_tile",
            "granite_tile_02",
            "granite_tile_03",
            "kitchen",
            "bath",
            "quarry",
          ].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          name="published"
          defaultChecked={published}
          value="true"
        />
        Published
      </label>
    </>
  );
}
function Editor({
  item,
  categories,
}: {
  item?: Editable;
  categories: Category[];
}) {
  const p = item?.product;
  return (
    <SubmitForm
      key={item?.version}
      clear={!p}
      path="admin/products"
      label={p ? "Save material" : "Create material"}
    >
      <Basic item={p} published={item?.published} version={item?.version} />
      <label>
        Product code
        <input name="code" required maxLength={32} defaultValue={p?.code} />
      </label>
      <label>
        Category
        <select name="category" required defaultValue={p?.category}>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Colour
        <input required name="colour" maxLength={50} defaultValue={p?.colour} />
      </label>
      <label>
        Pattern
        <input name="pattern" maxLength={70} defaultValue={p?.pattern} />
      </label>
      <label>
        Verified origin
        <input name="origin" defaultValue={p?.origin} maxLength={100} />
      </label>
      <label>
        Care
        <textarea name="care" defaultValue={p?.care} maxLength={700} />
      </label>
      <label>
        Availability
        <select
          name="availability"
          defaultValue={p?.availability ?? "Coming soon"}
        >
          {[
            "Available",
            "Limited availability",
            "Available on order",
            "Temporarily unavailable",
            "Coming soon",
            "Discontinued",
          ].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      {[
        "finish",
        "thickness",
        "format",
        "application",
        "alias",
        "collection",
      ].map((k) => (
        <label className="capitalize" key={k}>
          {k}
          <input
            placeholder="Comma-separated values"
            name={k}
            defaultValue={p?.attributes[k]?.join(", ")}
            maxLength={500}
          />
        </label>
      ))}
      <label>
        <input
          type="checkbox"
          name="featured"
          value="true"
          defaultChecked={p?.featured}
        />
        Featured
      </label>
    </SubmitForm>
  );
}
export default async function Manage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const person = await visitor();
  if (!person?.permissions?.includes("product:read")) redirect("/");
  const canEdit = person.permissions.includes("product:publish");
  const page = Math.min(
    10000,
    Math.max(1, parseInt((await searchParams).page ?? "1") || 1),
  );
  const products = await get<Editable[]>(`admin/products?page=${page}`);
  const categories = await get<Category[]>("admin/categories");
  return (
    <main className="office">
      <nav>
        <Link href="/">← Showroom</Link>
        {person.permissions.includes("inventory:read") && (
          <Link href="/admin/inventory">Stock register</Link>
        )}
      </nav>
      <h1>Materials</h1>
      <p>
        Only published materials in published categories appear in the showroom.
        All photos are temporary examples.
      </p>
      {canEdit && (
        <>
          <h2>Categories</h2>
          {[undefined, ...categories].map((c) => (
            <details key={c?.slug ?? "new"}>
              <summary>
                {c
                  ? c.name + (c.published ? "" : " · Draft")
                  : "+ Create category"}
              </summary>
              <SubmitForm
                key={c?.version}
                clear={!c}
                path="admin/categories"
                label="Save category"
              >
                <Basic item={c} version={c?.version} published={c?.published} />
                <label>
                  Display order
                  <input
                    type="number"
                    required
                    name="position"
                    defaultValue={c?.position ?? 0}
                  />
                </label>
              </SubmitForm>
            </details>
          ))}
        </>
      )}
      <h2>Product list</h2>
      {canEdit && categories.length > 0 && (
        <details>
          <summary>+ Create material</summary>
          <Editor categories={categories} />
        </details>
      )}
      {products.map((item) => (
        <details key={item.product.slug}>
          <summary>
            {item.product.code} · {item.product.name} ·{" "}
            {item.published ? "Published" : "Draft"}
          </summary>
          <p>Stock reference — {item.product.slug}</p>
          {canEdit && <Editor item={item} categories={categories} />}
        </details>
      ))}
      <nav>
        {page > 1 && <Link href={"?page=" + (page - 1)}>Previous</Link>}
        {products.length === 30 && (
          <Link href={"?page=" + (page + 1)}>Next</Link>
        )}
      </nav>
    </main>
  );
}
