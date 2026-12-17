"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { post } from "@/lib/request";

export function MailForm({ invite = false }: { invite?: boolean }) {
  const [link, setLink] = useState<{ purpose: string; token: string } | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (invite || !location.hash) return;
    const parts = /^#(invite|reset)\/([0-9a-f]{64})$/.exec(location.hash);
    history.replaceState(null, "", location.pathname);
    if (parts)
      queueMicrotask(() => setLink({ purpose: parts[1], token: parts[2] }));
    else queueMicrotask(() => setMessage("Invalid link. Request a new one."));
  }, [invite]);
  return (
    <main className="max-w-lg mx-auto px-6 py-20">
      <p className="kicker">Shree H.D. Marble</p>
      <h1>
        {invite
          ? "Invite customer"
          : link?.purpose === "invite"
            ? "Activate account"
            : link
              ? "New password"
              : "Reset password"}
      </h1>
      <p>
        {link
          ? "Choose a unique passphrase with 16 to 256 characters."
          : invite
            ? "Invite a customer to the private showroom. Links expire after 24 hours."
            : "Enter your account email to request a link valid for 20 minutes."}
      </p>
      {!link && (
        <p className="mt-4 text-secondary text-sm">
          Local testing only. Messages go to the private development mailbox. No
          email is sent externally.
        </p>
      )}
      {!done && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const values = new FormData(e.currentTarget);
            setBusy(true);
            setMessage("");
            try {
              const response = link
                ? await post("auth/complete", {
                    ...link,
                    password: String(values.get("password")),
                  })
                : await post(
                    invite ? "admin/invitations" : "auth/forgot-password",
                    { email: String(values.get("email")) },
                  );
              if (response.ok) {
                setDone(true);
                setMessage(
                  link
                    ? "Password saved. You can now sign in."
                    : invite
                      ? "Request processed. Check the local mailbox for the invitation to a new customer."
                      : "If the account is eligible, a link will appear in the local mailbox.",
                );
              } else
                setMessage(
                  response.status === 410
                    ? "This link has expired or was already used."
                    : response.status === 422
                      ? "Choose a stronger passphrase. Avoid repeated text and common passwords."
                      : response.status === 429
                        ? "Please wait before trying again."
                        : "Check your information and try again.",
                );
            } catch {
              setMessage("Connection unavailable. Try again.");
            } finally {
              setBusy(false);
            }
          }}
        >
          {link ? (
            <>
              <label htmlFor="new">New password</label>
              <input
                required
                autoComplete="new-password"
                minLength={16}
                maxLength={256}
                name="password"
                type="password"
                id="new"
              />
            </>
          ) : (
            <>
              <label htmlFor="mail">Email address</label>
              <input
                required
                autoComplete="email"
                maxLength={254}
                id="mail"
                name="email"
                type="email"
              />
            </>
          )}
          <button className="action" disabled={busy}>
            {busy
              ? "Please wait…"
              : link
                ? "Save password"
                : invite
                  ? "Create invitation"
                  : "Request link"}
          </button>
        </form>
      )}
      <p role="status" className="mt-5">
        {message}
      </p>
      <Link href="/" className="exit">
        Back to showroom
      </Link>
    </main>
  );
}
