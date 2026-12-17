import Link from "next/link";
import { get, visitor, type Product } from "@/lib/catalogue";
import { Header, Footer } from "@/components/showroom";
import { EnquiryForm } from "@/components/enquiry-form";
export default async function Inquiry({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string; slug?: string }>;
}) {
  const { kind: input, slug: s } = await searchParams;
  const slug = typeof s === "string" && /^[a-z0-9-]{1,96}$/.test(s) ? s : "";
  const kind = slug
    ? "Product"
    : typeof input === "string" &&
        [
          "General",
          "Wholesale",
          "Project",
          "Shortlist",
          "Showroom",
          "Sourcing",
        ].includes(input)
      ? input
      : "General";
  await get("public/home");
  const person = await visitor();
  const product = slug ? await get<Product>(`public/products/${slug}`) : null;
  return (
    <>
      <Header person={person} />
      <main className="office">
        <p className="kicker">Private inquiry</p>
        <h1>
          {product?.name ??
            (kind === "Sourcing"
              ? "Find a stone"
              : kind === "Wholesale"
                ? "Wholesale & trade"
                : kind === "Shortlist"
                  ? "Request a combined quote"
                  : kind + " inquiry")}
        </h1>
        {kind === "Sourcing" && (
          <p>
            Tell us the colour, markings, size and names you know. We will check
            availability and sourcing options manually. A match is not
            guaranteed.
          </p>
        )}
        {kind === "Wholesale" && (
          <p>
            For architects, retailers, builders and resellers. Include the
            materials, quantity, specifications and delivery requirements for
            your project.
          </p>
        )}
        {kind === "Shortlist" && (
          <p>
            Your saved materials and quantities will be included. Private notes
            stay on your shortlist.
          </p>
        )}
        {person ? (
          <EnquiryForm kind={kind} slug={slug} />
        ) : (
          <Link href="/sign-in" className="exit">
            Sign in to submit a private inquiry
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}
