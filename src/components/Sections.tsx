import Link from "next/link";
import { caseStudies, tracks } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function EngagementModels() {
  return (
    <section id="engagement" className="container-page py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Engagement models"
          title="Three ways to work with us."
          lead="Pick the track that matches how much you already know. You can move between them."
        />
      </Reveal>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {tracks.map((t, i) => (
          <Reveal key={t.id} delay={i * 60}>
            <article className="card flex h-full flex-col p-6">
              <h3 className="text-lg font-extrabold">{t.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.bestFor}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {t.youGet.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span aria-hidden className="text-accent">
                      ✓
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-xs text-muted">{t.shape}</p>
              <Link
                href={`/contact?track=${t.id}`}
                className="mt-auto pt-6 text-sm font-semibold text-accent hover:underline"
              >
                Choose this track →
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CaseStudyCards({ limit }: { limit?: number }) {
  const list = limit ? caseStudies.slice(0, limit) : caseStudies;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {list.map((c, i) => (
        <Reveal key={c.slug} delay={i * 60}>
          <article className="card flex h-full flex-col p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-muted">{c.area}</span>
              {c.illustrative && <span className="badge-illustrative">Illustrative</span>}
            </div>
            <h3 className="mt-3 text-lg font-extrabold leading-snug">
              <Link href={`/case-studies/${c.slug}`} className="hover:text-accent">
                {c.title}
              </Link>
            </h3>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted">Challenge</dt>
                <dd className="mt-1">{c.challenge}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent">Solution</dt>
                <dd className="mt-1">{c.solution}</dd>
              </div>
            </dl>
            <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-canvas text-sm">
              {c.outcomes.map((o) => (
                <li key={o.label} className="flex items-baseline justify-between gap-4 px-3 py-2">
                  <span className="text-muted">{o.label}</span>
                  <span className="text-right font-mono text-xs font-medium">{o.value}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/case-studies/${c.slug}`}
              className="mt-auto pt-5 text-sm font-semibold text-accent hover:underline"
            >
              Read the full breakdown →
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="container-page py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Case studies"
          title="Challenge, solution, measurable outcome."
          lead="Illustrative, sanitized examples of how we frame and deliver work. Real, approved client results replace these before launch."
        />
      </Reveal>
      <div className="mt-10">
        <CaseStudyCards />
      </div>
    </section>
  );
}
