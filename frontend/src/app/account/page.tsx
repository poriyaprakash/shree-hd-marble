import Link from "next/link";
import { Header, Footer } from "@/components/showroom";
import { get, visitor } from "@/lib/catalogue";
type RecordView = {
  reference: string;
  kind: string;
  status: string;
  message: string;
  materials: string;
  created_at: string;
};
export default async function Account({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = Math.min(
    10000,
    Math.max(1, parseInt((await searchParams).page ?? "1") || 1),
  );
  const items = await get<RecordView[]>(`customer/inquiries?page=${page}`);
  return (
    <>
      <Header person={await visitor()} />
      <main className="office">
        <h1>My inquiries</h1>
        <nav>
          <Link href="/inquiry">New inquiry</Link>
          <Link href="/inquiry?kind=Sourcing">Find a stone</Link>
          <Link href="/shortlist">Saved materials</Link>
        </nav>
        {!items.length && <p className="my-6">No inquiries on this page.</p>}
        {items.map((item) => (
          <article
            key={item.reference}
            className="py-5 border-b border-beige wrap-anywhere"
          >
            <p className="kicker">
              {item.reference} · {item.kind}
            </p>
            <h2>{item.status}</h2>
            <p className="whitespace-pre-wrap">{item.message}</p>
            <p className="font-semibold my-3">{item.materials}</p>
            <time dateTime={item.created_at}>
              {new Date(item.created_at).toLocaleDateString("en-IN", {
                timeZone: "Asia/Kolkata",
              })}
            </time>
          </article>
        ))}
        <nav>
          {page > 1 && <Link href={"?page=" + (page - 1)}>Previous</Link>}
          {items.length === 20 && (
            <Link href={"?page=" + (page + 1)}>Next</Link>
          )}
        </nav>
      </main>
      <Footer />
    </>
  );
}
