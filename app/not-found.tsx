import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not found",
};

export default function NotFound() {
  return (
    <div className="page">
      <nav className="topbar" aria-label="Site">
        <Link href="/">Samarth Suthar</Link>
      </nav>
      <main id="content" className="detail-head grid">
        <div className="col-lead">
          <p className="t-meta">404</p>
          <h1
            className="t-value"
            style={{ marginTop: "var(--space-3)", fontWeight: "var(--weight-medium)" }}
          >
            There’s nothing at this address.
          </h1>
          <p style={{ marginTop: "var(--space-5)" }}>
            <Link href="/">Back to the home page</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
