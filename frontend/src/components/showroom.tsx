import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, Search } from "lucide-react";
import { DeviceList } from "./selection";
import { Mark } from "./mark";
import { SignOut } from "./access";
import {
  get,
  type Person,
  type Category,
  type Listing,
  type Product,
} from "@/lib/catalogue";

export function Picture({
  name,
  alt,
  priority = false,
}: {
  name: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={"/api/v1/public/images/" + name}
      alt={alt}
      unoptimized
      fill
      loading={priority ? "eager" : "lazy"}
      className="object-cover"
    />
  );
}

export function Header({ person }: { person: Person | null }) {
  return (
    <header className="shop-head">
      <Link aria-label="Shree H.D. Marble home" href="/">
        <Mark />
      </Link>
      <nav aria-label="Showroom">
        <Link href="/collections">Collections</Link>
        <Link href="/#applications">Applications</Link>
        <Link href="/inquiry?kind=Sourcing">Find a stone</Link>
        <Link href="/shortlist">Shortlist</Link>
        <Link href="/calculators">Calculators</Link>
      </nav>
      <div className="flex items-center gap-4">
        <Link aria-label="Search stones" href="/collections#search">
          <Search size={19} />
        </Link>
        {person ? (
          <details className="relative">
            <summary className="cursor-pointer py-3">Account</summary>
            <div className="account-menu">
              <span>{person.email}</span>
              <Link href="/account">My inquiries</Link>
              {person.permissions?.includes("inquiry:read") && (
                <Link href="/admin/inquiries">Sales inbox</Link>
              )}
              {person.permissions?.includes("product:read") && (
                <Link href="/admin/products">Manage materials</Link>
              )}
              {person.permissions?.includes("inventory:read") && (
                <Link href="/admin/inventory">Stock register</Link>
              )}
              {person.permissions?.includes("users:manage") && (
                <Link href="/admin/invitations">Invite customer</Link>
              )}
              {person.permissions?.includes("audit:read") && (
                <Link href="/admin/security">Review security activity</Link>
              )}
              <SignOut />
            </div>
          </details>
        ) : (
          <Link href="/sign-in">Sign in</Link>
        )}
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="shop-foot">
      <Link href="/">Shree H.D. Marble</Link>
      <span>Surat, Gujarat · India</span>
      <Link href="/inquiry?kind=Wholesale">Wholesale & trade</Link>
      <Link href="/inquiry">Contact us</Link>
      <Link href="/#story">Our story</Link>
      <Link href="/collections">Explore materials ↗</Link>
    </footer>
  );
}
export function Products({ items }: { items: Product[] }) {
  if (!items.length)
    return (
      <p className="py-8 text-secondary">No materials match this selection.</p>
    );
  return (
    <div className="stone-grid">
      {items.map((p) => (
        <Link
          key={p.slug}
          className="stone-card"
          href={"/collections/" + p.slug}
        >
          <div className="relative aspect-[5/4] overflow-hidden bg-beige">
            <Picture name={p.image} alt={p.colour + " reference surface"} />
          </div>
          <div className="flex items-baseline justify-between mt-4 gap-2">
            <h3>{p.name}</h3>
            <ArrowUpRight size={18} />
          </div>
          <p>
            {p.category.replaceAll("-", " ")} · {p.availability}
          </p>
          <small>
            {p.sample ? "Demo material · " : ""}Reference photo
            {p.fresh ? " · New arrival" : ""}
          </small>
        </Link>
      ))}
    </div>
  );
}

export async function Showroom({
  home,
  person,
}: {
  home: { heading: string; description: string };
  person: Person | null;
}) {
  const [categories, featured, latest] = await Promise.all([
    get<Category[]>("public/categories"),
    get<Listing>("public/products?featured=true&size=3"),
    get<Listing>("public/products?fresh=true&size=3"),
  ]);
  return (
    <>
      <Header person={person} />
      <main className="shop">
        {person && <DeviceList signed />}
        <section className="cover">
          <div>
            <p className="kicker">Natural stone · Surat</p>
            <h1>{home.heading}</h1>
            <p>{home.description}</p>
            <Link className="action" href="/collections">
              Explore collections <ArrowRight size={19} />
            </Link>
            <a
              className="text-link"
              href="https://maps.app.goo.gl/KPYpVegVi7Fxsn136"
              target="_blank"
              rel="noreferrer"
            >
              Visit our showroom <ArrowUpRight size={17} />
            </a>
          </div>
          <figure>
            <Picture
              priority
              name="bath"
              alt="Marble bathroom with warm grey veining and freestanding bath"
            />
            <figcaption>Reference interior · Bathroom</figcaption>
          </figure>
        </section>
        <div className="material-index">
          {categories.map((c, i) => (
            <Link key={c.slug} href={"/collections?category=" + c.slug}>
              <span>0{i + 1}</span>
              {c.name}
              <ArrowUpRight size={19} />
            </Link>
          ))}
        </div>
        {featured.items.length > 0 && (
          <section className="block-space">
            <p className="kicker">Selected surfaces</p>
            <h2>Featured materials</h2>
            <Products items={featured.items} />
          </section>
        )}
        <section id="applications" className="split">
          <figure>
            <Picture
              name="kitchen"
              alt="Marble kitchen island and matching counters"
            />
            <figcaption>Reference interior · Kitchen</figcaption>
          </figure>
          <div>
            <p className="kicker">Browse by application</p>
            <h2>Start with the space</h2>
            {[
              "Flooring",
              "Kitchen countertops",
              "Bathrooms",
              "Wall cladding",
              "Outdoor spaces",
            ].map((a) => (
              <Link
                key={a}
                className="row-link"
                href={"/collections?application=" + encodeURIComponent(a)}
              >
                {a}
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </section>
        {latest.items.length > 0 && (
          <section className="block-space">
            <h2>New arrivals</h2>
            <Products items={latest.items} />
          </section>
        )}
        <section className="split story" id="story">
          <div>
            <p className="kicker">Our story</p>
            <h2>From across India to Surat</h2>
            <p>
              Shree H.D. Marble is a family-owned stone supplier in Surat. We
              source from Rajasthan, Andhra Pradesh and other regions of India
              for homes and trade projects.
            </p>
            <p>
              Bring a photograph, a plan or a sample to the showroom. We can
              help you compare finishes and check sourcing options for a
              particular stone.
            </p>
            <a
              className="text-link"
              href="https://maps.app.goo.gl/KPYpVegVi7Fxsn136"
              rel="noreferrer"
              target="_blank"
            >
              Find the showroom <ArrowUpRight size={16} />
            </a>
          </div>
          <figure>
            <Picture name="white" alt="White marble veining" />
            <figcaption>Reference surface · White marble</figcaption>
          </figure>
        </section>
      </main>
      <Footer />
    </>
  );
}
