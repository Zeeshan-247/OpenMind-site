import { industries } from "@/lib/content";
import { Reveal } from "./Reveal";

export function TrustStrip() {
  return (
    <section aria-labelledby="trust-heading" className="container-page py-16">
      <Reveal>
        <h2 id="trust-heading" className="eyebrow">
          Partners &amp; where this work applies
        </h2>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <li
              key={i}
              className="flex h-16 items-center justify-center rounded-xl border border-dashed border-line bg-surface px-3 text-center font-mono text-[11px] leading-tight text-muted"
            >
              Verified partner logo slot {i + 1} — replace
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">
          Placeholder slots. Only add logos of partners who have approved their use.
        </p>

        <h3 className="mt-10 font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
          Industries where our approach applies
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {industries.map((x) => (
            <li key={x} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium transition-colors hover:border-accent/50">
              {x}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
