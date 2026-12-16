import Link from "next/link";
export default function NotFound() {
  return (
    <section className="page">
      <div className="index accent">404 // Missing record</div>
      <h1>Page not found</h1>
      <div className="actions">
        <Link className="action" href="/">
          Main menu
        </Link>
        <Link className="action muted" href="/projects">
          Projects
        </Link>
      </div>
    </section>
  );
}
