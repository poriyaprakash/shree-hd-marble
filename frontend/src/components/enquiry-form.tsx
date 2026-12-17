"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { post } from "@/lib/request";
export function EnquiryForm({ kind, slug }: { kind: string; slug: string }) {
  const id = useRef("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState("");
  if (receipt)
    return (
      <section className="py-8">
        <h2>Request received</h2>
        <p>
          Your reference is <strong>{receipt}</strong>. Keep this number for
          follow-up.
        </p>
        <Link className="exit" href="/account">
          My inquiries
        </Link>
      </section>
    );
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        setBusy(true);
        setMessage("");
        if (!id.current) id.current = crypto.randomUUID();
        const fields: Record<string, string> = {
          kind,
          slug,
          requestId: id.current,
        };
        new FormData(e.currentTarget).forEach(
          (v, k) => (fields[k] = String(v).trim()),
        );
        try {
          const res = await post("customer/inquiries", fields);
          if (res.ok) setReceipt((await res.json()).reference);
          else
            setMessage(
              res.status === 429
                ? "Too many requests. Please try again later."
                : res.status === 409
                  ? "Check the selected products. Your shortlist may be empty."
                  : "Check all fields and make sure you are signed in.",
            );
        } catch {
          setMessage("Connection interrupted. You may retry safely.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="form-grid">
        <label>
          Contact name
          <input name="contact" required maxLength={100} autoComplete="name" />
        </label>
        <label>
          Phone with country code
          <input
            type="tel"
            name="phone"
            placeholder="+91…"
            pattern="[+]?[0-9]{7,15}"
            required
            maxLength={16}
            autoComplete="tel"
          />
        </label>
        <label>
          City
          <input
            name="city"
            maxLength={80}
            required
            autoComplete="address-level2"
          />
        </label>
        <label>
          State
          <input
            name="state"
            maxLength={80}
            required
            autoComplete="address-level1"
          />
        </label>
        <label>
          Business name{kind === "Wholesale" ? "" : " (optional)"}
          <input
            name="business"
            maxLength={140}
            required={kind === "Wholesale"}
            autoComplete="organization"
          />
        </label>
        <label>
          I am a
          <select name="customerType">
            {[
              "Homeowner",
              "Retailer",
              "Reseller",
              "Architect",
              "Designer",
              "Contractor",
              "Builder",
              "Wholesaler",
              "Other",
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Preferred response
          <select name="preferred">
            <option>Phone</option>
            <option>Email</option>
            <option>WhatsApp</option>
          </select>
        </label>
        {kind === "Product" && (
          <>
            <label>
              Quantity
              <input
                type="number"
                name="quantity"
                defaultValue={1}
                min={0.001}
                step={0.001}
                required
              />
            </label>
            <label>
              Unit
              <select name="unit">
                {["sq ft", "sq m", "slab", "piece", "ton"].map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </label>
            <label>
              Thickness
              <input name="thickness" maxLength={50} />
            </label>
            <label>
              Finish
              <input name="finish" maxLength={60} />
            </label>
          </>
        )}
      </div>
      <label>
        Requirements
        <textarea
          rows={5}
          name="message"
          required
          minLength={5}
          maxLength={2000}
          placeholder="Describe the stone, colour, project, quantity, finish and preferred delivery date."
        />
      </label>
      <label>
        <input type="checkbox" name="consent" required value="true" />I agree to
        Shree H.D. Marble using these details to respond to this request.
      </label>
      <p role="alert">{message}</p>
      <button disabled={busy} className="action">
        {busy ? "Submitting…" : "Submit inquiry"}
      </button>
    </form>
  );
}
