import Link from "next/link";
import { Header, Footer, Picture } from "@/components/showroom";
import { SubmitForm } from "@/components/submit-form";
import { DeviceList } from "@/components/selection";
import { get, visitor } from "@/lib/catalogue";
type Item = {
  slug: string;
  name: string;
  image: string;
  quantity: number;
  unit: string;
  thickness: string;
  finish: string;
  room: string;
  notes: string;
};
export default async function Shortlist() {
  await get("public/home");
  const person = await visitor();
  const items = person ? await get<Item[]>("customer/shortlist") : [];
  return (
    <>
      <Header person={person} />
      <main className="office">
        <p className="kicker">Material selection</p>
        <h1>My shortlist</h1>
        <DeviceList signed={!!person} />
        {!person ? (
          <Link href="/sign-in" className="exit">
            Sign in to save quantities and request a quote
          </Link>
        ) : items.length ? (
          <>
            <p>
              Save changes before requesting a quote. Your notes stay private.
            </p>
            {items.map((i) => (
              <section key={i.slug} className="border-t border-beige mt-6">
                <div className="flex gap-4 items-center mt-6">
                  <div className="relative size-24">
                    <Picture name={i.image} alt={i.name} />
                  </div>
                  <Link href={"/collections/" + i.slug}>
                    <h2>{i.name}</h2>
                  </Link>
                </div>
                <SubmitForm path="customer/shortlist" label="Save changes">
                  <input type="hidden" name="slug" value={i.slug} />
                  <label>
                    Quantity
                    <input
                      required
                      type="number"
                      name="quantity"
                      min=".001"
                      step=".001"
                      defaultValue={i.quantity}
                    />
                  </label>
                  <label>
                    Unit
                    <select name="unit" defaultValue={i.unit}>
                      {["sq ft", "sq m", "piece", "slab", "ton"].map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  </label>
                  {(["thickness", "finish", "room", "notes"] as const).map(
                    (k) => (
                      <label key={k} className="capitalize">
                        {k}
                        <input name={k} defaultValue={i[k]} />
                      </label>
                    ),
                  )}
                </SubmitForm>
                <SubmitForm path="customer/shortlist" label="Remove material">
                  <input type="hidden" name="slug" value={i.slug} />
                  <input type="hidden" name="action" value="remove" />
                </SubmitForm>
              </section>
            ))}
            <Link className="action" href="/inquiry?kind=Shortlist">
              Request combined quote
            </Link>
          </>
        ) : (
          <p>Save a material from its detail page to start your selection.</p>
        )}
        <Link href="/collections" className="exit">
          Browse collections
        </Link>
      </main>
      <Footer />
    </>
  );
}
