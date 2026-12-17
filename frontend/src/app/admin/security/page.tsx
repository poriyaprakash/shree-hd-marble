import Link from "next/link";
import { redirect } from "next/navigation";
import { read } from "@/lib/backend";
import { SignOut } from "@/components/access";

type Entry = { event: string; occurredAt: string };
const time = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: "Asia/Kolkata",
});
const labels: Record<string, string> = {
  PASSWORD_ACCEPTED: "Password accepted",
  PASSWORD_REJECTED: "Sign-in attempt failed",
  MFA_ACCEPTED: "Second factor verified",
  MFA_REJECTED: "Second factor rejected",
  LOGOUT: "Signed out",
  SUPER_ADMIN_PROVISIONED: "First administrator created",
  ACCOUNT_SECURITY_CHANGED: "Account security changed",
};

export default async function SecurityActivity() {
  const response = await read("admin/security/events");
  if ([401, 403].includes(response.status)) redirect("/");
  const entries: Entry[] = response.ok ? await response.json() : [];
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 sm:px-12">
      <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-beige pb-5">
        <Link className="underline underline-offset-4" href="/">
          Back to showroom
        </Link>
        <SignOut />
      </header>
      <section className="py-10" aria-labelledby="activity">
        <p className="kicker">Administration</p>
        <h1 id="activity">Security activity</h1>
        <p>Latest 25 events in Indian Standard Time.</p>
        {!response.ok ? (
          <p role="alert">
            Activity could not be loaded. Refresh to try again.
          </p>
        ) : !entries.length ? (
          <p className="mt-8">No events recorded yet.</p>
        ) : (
          <ol className="mt-8 divide-y divide-beige border-y border-beige">
            {entries.map(({ event, occurredAt }, i) => (
              <li
                key={occurredAt + i}
                className="flex flex-wrap justify-between gap-2 py-4"
              >
                <span className="font-semibold wrap-anywhere">
                  {labels[event] ?? event.toLowerCase().replaceAll("_", " ")}
                </span>
                <time className="text-sm text-secondary" dateTime={occurredAt}>
                  {time.format(new Date(occurredAt))}
                </time>
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
}
