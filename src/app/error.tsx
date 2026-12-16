"use client";
import Link from "next/link";
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <section className="page">
      <h1>Section unavailable</h1>
      <p>This section didn’t finish loading.</p>
      <div className="actions">
        <button className="action" onClick={retry}>
          Try again
        </button>
        <Link className="action muted" href="/">
          Main menu
        </Link>
      </div>
    </section>
  );
}
