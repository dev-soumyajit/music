import Link from "next/link";

/** Bare fallback 404 (unknown URLs normally hit the public catch-all instead). */
export default function RootNotFound() {
  return (
    <main data-theme="dark" className="flex min-h-svh items-center">
      <div className="shell">
        <p className="t-label text-accent">404 — Page not found</p>
        <h1 className="t-h1 mt-6">Wrong note</h1>
        <Link href="/" className="t-label link-wipe mt-10 inline-block">
          Back to the start →
        </Link>
      </div>
    </main>
  );
}
