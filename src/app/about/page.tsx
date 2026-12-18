import type { Metadata } from "next";
import { notAFit, personas } from "@/lib/content";
import { CtaLink } from "@/components/CtaLink";

export const metadata: Metadata = {
  title: "About",
  description: "OpenMind is a problem-first delivery partner. How we work, who we serve and what we won't take on.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container-page py-16 sm:py-20">
        <p className="eyebrow">About</p>
        <h1 className="mt-3 max-w-3xl text-display font-extrabold">A delivery partner, not a catalog.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          OpenMind starts with the problem. We scope it in writing, prove the risky parts, and hand over work your team can
          run. We are not a resume marketplace or a body-shop.
        </p>
      </section>

      <section className="container-page pb-16" aria-labelledby="buyers-heading">
        <h2 id="buyers-heading" className="text-2xl font-extrabold">What each buyer gets</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {personas.map((p) => (
            <article key={p.id} className="card p-6">
              <h3 className="text-lg font-extrabold">{p.label}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">{p.proofFocus}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {p.proofPoints.map((x) => (
                  <li key={x}>— {x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page pb-20" aria-labelledby="nofit-heading">
        <div className="card border-ink/20 p-6 sm:p-8">
          <h2 id="nofit-heading" className="text-xl font-extrabold">Not a fit for</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
            {notAFit.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="mt-8">
          <CtaLink href="/contact" event="cta_click" meta={{ location: "about", label: "Scope Your Problem" }}>
            Scope Your Problem
          </CtaLink>
        </div>
      </section>
    </>
  );
}
