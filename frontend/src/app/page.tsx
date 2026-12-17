import Link from "next/link";
import { read } from "@/lib/backend";
import { AccessForm, SignOut } from "@/components/access";
import { Landscape } from "@/components/landscape";

import { Mark } from "@/components/mark";
import { Showroom } from "@/components/showroom";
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
  if (home) return <Showroom home={home} person={person} />;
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
