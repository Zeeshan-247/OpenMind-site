import { method } from "@/lib/content";
import { CtaLink } from "./CtaLink";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function DeliveryMethod() {
  return (
    <section id="method" className="container-page py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Delivery method"
          title="Three steps from problem to handoff."
        />
      </Reveal>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">
        {method.map((m, i) => (
          <li key={m.step}>
            <Reveal delay={i * 80}>
              <div className="card h-full p-6">
                <p className="font-mono text-sm text-accent">{m.step}</p>
                <h3 className="mt-2 text-lg font-extrabold">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.body}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal className="mt-10">
        <div className="on-dark flex flex-col items-start justify-between gap-6 rounded-2xl bg-night p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-extrabold">Have a problem worth scoping?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Tell us what&apos;s blocking you. We&apos;ll reply with whether we&apos;re a fit and how we&apos;d scope it.
            </p>
          </div>
          <CtaLink
            href="/contact"
            variant="onDark"
            event="cta_click"
            meta={{ location: "method_cta", label: "Scope Your Problem" }}
          >
            Scope Your Problem
          </CtaLink>
        </div>
      </Reveal>
    </section>
  );
}
