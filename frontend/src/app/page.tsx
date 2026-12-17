import Link from "next/link";
import { read } from "@/lib/backend";
import { AccessForm, SignOut } from "@/components/access";
import { Landscape } from "@/components/landscape";

function Mark() {
  return (
    <div className="brand">
      <svg
        width="46"
        height="50"
        viewBox="0 0 46 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden
      >
        <path d="M3 42V13L23 3l20 10v29M3 18 23 8l20 10M3 23l20-10 20 10M3 28l20-10 20 10M3 33l20-10 20 10M3 38l20-10 20 10M3 43l20-10 20 10M13 43l10-5 10 5M23 3v35" />
      </svg>
      <div>
        Shree H.D.<span>Marble</span>
      </div>
    </div>
  );
}

export default async function Page() {
  const identity = await read("auth/me");
  const person: {
    email: string;
    pending: boolean;
    roles: string[];
    permissions?: string[];
  } | null = identity.ok ? await identity.json() : null;
  const homepage = person?.pending ? null : await read("public/home");
  const home: { heading: string; description: string } | null = homepage?.ok
    ? await homepage.json()
    : null;
  const unavailable =
    !person?.pending && !home && (homepage?.status !== 401 || !!person);
  return (
    <main className="spread">
      <section className="panel">
        <Mark />
        <div className="copy">
          {unavailable ? (
            <>
              <p className="kicker">Showroom access</p>
              <h1>Temporarily unavailable</h1>
              <p>We couldn’t open the showroom. Please try again shortly.</p>
              <Link prefetch={false} className="action" href="/">
                Try again
              </Link>
              {person && <SignOut />}
            </>
          ) : home ? (
            <>
              <p className="kicker">Surat · Gujarat</p>
              <h1>{home.heading}</h1>
              <p>{home.description}</p>
              {person && (
                <>
                  <p className="signed">Signed in as {person.email}</p>
                  {person.permissions?.includes("audit:read") && (
                    <Link
                      className="action"
                      prefetch={false}
                      href="/admin/security"
                    >
                      Review security activity
                    </Link>
                  )}
                  <SignOut />
                </>
              )}
            </>
          ) : (
            <>
              <p className="kicker">Private showroom</p>
              <h1>
                {person?.pending ? "Verify your sign-in" : "Welcome back"}
              </h1>
              <p>
                {person?.pending
                  ? "Use a code from your authenticator or a single-use recovery code."
                  : "Sign in with your approved account to explore the showroom."}
              </p>
              <AccessForm pending={!!person?.pending} />
            </>
          )}
        </div>
        <footer>
          Shree H.D. Marble <span aria-hidden> / </span> Surat, India
        </footer>
      </section>
      <Landscape />
    </main>
  );
}
