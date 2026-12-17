import Link from "next/link";
import { SubmitForm } from "@/components/submit-form";
import { get } from "@/lib/catalogue";

type Lot = {
  code: string;
  product: string;
  location: string;
  arrival: string;
  unit: string;
  finish: string;
  thickness: number | null;
  quantity: number;
  reserved: number;
  version: number;
};
type Movement = {
  lot: string;
  kind: string;
  change: number;
  reserved: number;
  reason: string;
  occurred: string;
};

function Move({ lot }: { lot?: Lot }) {
  return (
    <SubmitForm
      path="admin/inventory"
      clear
      label={lot ? "Record movement" : "Receive lot"}
    >
      <input type="hidden" name="version" value={lot?.version ?? -1} />
      <label>
        Lot code
        <input
          name="code"
          required
          defaultValue={lot?.code}
          readOnly={!!lot}
          maxLength={40}
        />
      </label>
      {lot ? (
        <label>
          Movement
          <select name="kind">
            {[
              "RECEIVE",
              "RESERVE",
              "RELEASE",
              "SOLD",
              "DAMAGED",
              "RETURNED",
              "CORRECTION",
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      ) : (
        <>
          <input type="hidden" name="kind" value="RECEIVE" />
          <label>
            Product slug
            <input required name="product" placeholder="From Materials" />
          </label>
          <label>
            Location
            <input name="location" required maxLength={120} />
          </label>
          <label>
            Arrival date
            <input name="arrival" required type="date" />
          </label>
          <label>
            Unit
            <select name="unit">
              {["sq ft", "sq m", "slab", "piece", "ton"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            Finish
            <input name="finish" required maxLength={60} />
          </label>
          <label>
            Thickness (mm)
            <input name="thickness" type="number" min="0.01" step="0.01" />
          </label>
        </>
      )}
      <label>
        Quantity
        <input type="number" required name="amount" step="0.001" />
      </label>
      <label>
        Reason
        <input required name="reason" maxLength={300} />
      </label>
    </SubmitForm>
  );
}
export default async function Inventory({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = Math.min(
    10000,
    Math.max(1, parseInt((await searchParams).page ?? "1") || 1),
  );
  const data = await get<{ lots: Lot[]; history: Movement[] }>(
    `admin/inventory?page=${page}`,
  );
  return (
    <main className="office">
      <nav>
        <Link href="/">← Showroom</Link>
        <Link href="/admin/products">Materials</Link>
      </nav>
      <h1>Stock register</h1>
      <p>
        Use positive quantities except for corrections. Release reserved stock
        before recording a sale.
      </p>
      <h2>Physical lots</h2>
      <details>
        <summary>+ Receive new lot</summary>
        <Move />
      </details>
      {data.lots.map((l) => (
        <details key={l.code}>
          <summary>
            {l.code} · {l.product} —{" "}
            {Number((l.quantity - l.reserved).toFixed(3))} {l.unit} available
          </summary>
          <p>
            {l.location} · {l.arrival} · {l.finish}{" "}
            {l.thickness ? l.thickness + " mm" : ""} · {l.quantity} total ·{" "}
            {l.reserved} reserved
          </p>
          <Move key={l.version} lot={l} />
        </details>
      ))}
      <nav>
        {page > 1 && <Link href={"?page=" + (page - 1)}>Previous</Link>}
        {data.lots.length === 30 && (
          <Link href={"?page=" + (page + 1)}>Next</Link>
        )}
      </nav>
      <h2>Recent movements</h2>
      {data.history.map((m, i) => (
        <div key={i} className="border-t border-beige py-4">
          <strong>
            {m.lot} · {m.kind} · {m.change || m.reserved}
          </strong>
          <p>
            {m.reason} ·{" "}
            {new Date(m.occurred).toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata",
            })}
          </p>
        </div>
      ))}
    </main>
  );
}
