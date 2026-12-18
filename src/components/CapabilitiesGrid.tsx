import { capabilities } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function CapabilitiesGrid({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section id="problems" aria-labelledby="problems-heading" className="container-page py-16 sm:py-20">
      {withHeading && (
        <Reveal>
          <SectionHeading
            eyebrow="Problems we solve"
            title={<span id="problems-heading">Start from the bottleneck, not the technology.</span>}
            lead="Each engagement maps a specific bottleneck to a system we ship and the artifact you keep."
          />
        </Reveal>
      )}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {capabilities.map((c, i) => (
          <Reveal key={c.id} delay={i * 60}>
            <article id={c.id} className="card h-full scroll-mt-24 p-6 sm:p-7">
              <h3 className="text-xl font-extrabold">{c.title}</h3>
              <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted">Bottleneck</dt>
                  <dd className="mt-1">{c.bottleneck}</dd>
                </div>
                <div aria-hidden className="text-accent">
                  ↓
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent">System we ship</dt>
                  <dd className="mt-1">{c.system}</dd>
                </div>
                <div aria-hidden className="text-accent">
                  ↓
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted">Typical artifact</dt>
                  <dd className="mt-1 font-semibold">{c.artifact}</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
