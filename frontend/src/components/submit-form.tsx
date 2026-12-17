"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { post } from "@/lib/request";
export function SubmitForm({
  path,
  label,
  children,
  clear = false,
}: {
  path: string;
  label: string;
  children: React.ReactNode;
  clear?: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fields: Record<string, string> = {};
        new FormData(form).forEach((value, key) => {
          fields[key] = String(value).trim();
        });
        setBusy(true);
        setMessage("");
        try {
          const res = await post(path, fields);
          if (res.ok) {
            setMessage("Saved.");
            if (clear) form.reset();
            router.refresh();
          } else
            setMessage(
              res.status === 409
                ? "Conflict. Refresh to check stock, duplicate codes or recent edits."
                : res.status === 403 || res.status === 401
                  ? "Access denied. Please sign in again."
                  : "Could not save. Check the fields and try again.",
            );
        } catch {
          setMessage("Connection unavailable. Please retry.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="form-grid">{children}</div>
      <button className="action" disabled={busy}>
        {busy ? "Saving…" : label}
      </button>
      <output aria-live="polite">{message}</output>
    </form>
  );
}
