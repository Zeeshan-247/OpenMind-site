import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/content";
import { CtaLink } from "@/components/CtaLink";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: c.title, description: c.challenge };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <article className="container-page max-w-4xl py-16 sm:py-20">
      <Link href="/case-studies" className="text-sm font-semibold text-accent hover:underline">
        ← All case studies
      </Link>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-muted">
          {c.area} · {c.buyer}
        </span>
        {c.illustrative && <span className="badge-illustrative">Illustrative — not verified client data</span>}
      </div>
      <h1 className="mt-3 text-h2 font-extrabold">{c.title}</h1>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="eyebrow">Challenge</h2>
          <p className="mt-2 leading-relaxed">{c.challenge}</p>
        </section>
        <section>
          <h2 className="eyebrow">Solution</h2>
          <p className="mt-2 leading-relaxed">{c.solution}</p>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="eyebrow">Outcome metrics</h2>
        <ul className="card mt-3 divide-y divide-line">
          {c.outcomes.map((o) => (
            <li key={o.label} className="flex items-baseline justify-between gap-4 px-5 py-3">
              <span className="text-muted">{o.label}</span>
              <span className="font-mono text-sm font-medium">{o.value}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="eyebrow">Approach</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            {c.approach.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="eyebrow">Artifacts delivered</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {c.artifacts.map((a) => (
              <li key={a} className="font-mono text-xs">
                {a}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-12">
        <CtaLink href="/contact" event="cta_click" meta={{ location: "case_study_detail", slug: c.slug }}>
          Scope a similar problem
        </CtaLink>
      </div>
    </article>
  );
}
