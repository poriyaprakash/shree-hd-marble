import Link from "next/link";
import { SubmitForm } from "@/components/submit-form";
import { get } from "@/lib/catalogue";
type Inquiry = {
  sequence_no: number;
  kind: string;
  status: string;
  contact: string;
  city: string;
  state: string;
  email: string;
  phone: string;
  preferred: string;
  customer_type: string;
  business: string;
  message: string;
  materials: string;
  history: string;
  priority: string;
  assignee: string | null;
  follow_up: string | null;
  version: number;
};
export default async function Inbox({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string }>;
}) {
  const query = await searchParams;
  const page = Math.min(10000, Math.max(1, parseInt(query.page ?? "1") || 1));
  const status = encodeURIComponent(String(query.status ?? "").slice(0, 32));
  const data = await get<{ items: Inquiry[]; steps: Record<string, string[]> }>(
    `admin/inquiries?page=${page}&status=${status}`,
  );
  const states = [
    ...new Set([
      ...Object.keys(data.steps),
      ...Object.values(data.steps).flat(),
    ]),
  ];
  return (
    <main className="office">
      <nav>
        <Link href="/">← Showroom</Link>
      </nav>
      <h1>Sales inbox</h1>
      <form className="flex flex-wrap gap-4 items-center">
        <label>
          Status
          <select name="status" defaultValue={query.status}>
            <option value="">All statuses</option>
            {states.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <button className="action">Filter requests</button>
      </form>
      {!data.items.length && <p>No matching requests.</p>}
      {data.items.map((row) => (
        <details key={row.sequence_no}>
          <summary>
            HD-{row.sequence_no} · {row.kind} · {row.contact} · {row.status} ·{" "}
            {row.priority}
          </summary>
          <section className="wrap-anywhere">
            <p>
              {row.business} · {row.customer_type} · {row.city}, {row.state}
            </p>
            <p>
              {row.phone} · {row.email} · Prefers {row.preferred}
            </p>
            <p className="whitespace-pre-wrap my-4">{row.message}</p>
            <strong>{row.materials}</strong>
            <h2>Internal history</h2>
            <p>{row.history}</p>
            <p>Assigned to {row.assignee ?? "nobody yet"}</p>
            <SubmitForm
              path="admin/inquiries"
              key={row.version}
              label="Record update"
            >
              <input type="hidden" name="number" value={row.sequence_no} />
              <input type="hidden" name="version" value={row.version} />
              <label>
                Status
                <select name="status" defaultValue={row.status}>
                  {[row.status, ...(data.steps[row.status] ?? [])].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Priority
                <select name="priority" defaultValue={row.priority}>
                  <option>Low</option>
                  <option>Normal</option>
                  <option>High</option>
                </select>
              </label>
              <label>
                Follow up
                <input
                  type="date"
                  name="followUp"
                  defaultValue={row.follow_up ?? ""}
                />
              </label>
              <label>
                Internal note
                <textarea name="note" maxLength={1200} />
              </label>
              <label>
                <input type="checkbox" value="true" name="assign" />
                Assign to me
              </label>
            </SubmitForm>
          </section>
        </details>
      ))}
      <nav>
        {page > 1 && (
          <Link href={"?status=" + status + "&page=" + (page - 1)}>
            Previous
          </Link>
        )}
        {data.items.length === 20 && (
          <Link href={"?status=" + status + "&page=" + (page + 1)}>Next</Link>
        )}
      </nav>
    </main>
  );
}
