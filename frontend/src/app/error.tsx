"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="p-10 max-w-xl mx-auto">
      <h1>We couldn’t open this page</h1>
      <p>Please check your connection and try again.</p>
      <button className="action" onClick={reset}>
        Try again
      </button>
      <Link className="exit" href="/">
        Return home
      </Link>
    </main>
  );
}
