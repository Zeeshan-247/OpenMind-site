import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-h2 font-extrabold">That page doesn&apos;t exist.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">The link may be outdated. Try the home page or tell us what you&apos;re looking for.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-dark">
          Home
        </Link>
        <Link href="/contact" className="rounded-full border border-ink/20 px-5 py-3 text-sm font-semibold hover:border-ink/50">
          Contact
        </Link>
      </div>
    </section>
  );
}
