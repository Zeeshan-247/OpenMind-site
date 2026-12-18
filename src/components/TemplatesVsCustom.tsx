import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { CtaLink } from "./CtaLink";

const rows = [
  {
    label: "Where it comes from",
    template: "A pre-built design sold on a template marketplace — the same layout as thousands of other companies.",
    openmind: "Designed and built around your business, your buyers and the story only you can tell.",
  },
  {
    label: "Content model",
    template: "Placeholder copy you rewrite line by line, hoping it fits the boxes the designer left you.",
    openmind: "Real positioning, real case studies and real proof, written with you from the first draft.",
  },
  {
    label: "Ownership",
    template: "A license with renewal terms and a codebase you didn't choose and can't extend freely.",
    openmind: "Your repository, your IP, documented so any team can take it over.",
  },
  {
    label: "When it changes",
    template: "When the template author ships an update — or never.",
    openmind: "Whenever you need. Component library, tests and a deployment pipeline included.",
  },
  {
    label: "What it signals",
    template: "\"We picked something off the shelf.\" Buyers notice the same hero section for the third time that week.",
    openmind: "\"We invested in how we show up.\" A site that reads like the team behind it.",
  },
];

export function TemplatesVsCustom() {
  return (
    <section id="not-a-template" aria-labelledby="templates-heading" className="container-page py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Why not a template?"
          title={<span id="templates-heading">You&apos;re not buying a website template. Don&apos;t sell like you did.</span>}
          lead={
            <>
              Template marketplaces like ThemeForest and Webflow template shops sell attractive starting points. For a
              demo or a side project, they&apos;re fine. For a B2B company whose site has to carry trust with buyers,
              the shortcut shows. Here&apos;s the difference in practice.
            </>
          }
        />
      </Reveal>
      <Reveal delay={80}>
        <div className="mt-10 overflow-hidden rounded-2xl border border-line">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparison between buying a website template and a custom-built site
            </caption>
            <thead>
              <tr className="bg-raised">
                <th scope="col" className="px-5 py-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  &nbsp;
                </th>
                <th scope="col" className="px-5 py-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  A bought template
                </th>
                <th scope="col" className="px-5 py-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
                  OpenMind build
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface">
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-line align-top">
                  <th scope="row" className="px-5 py-4 font-semibold">
                    {r.label}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-muted">{r.template}</td>
                  <td className="px-5 py-4 leading-relaxed">{r.openmind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <Reveal delay={120}>
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-surface p-7 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            If a template genuinely fits your stage, we&apos;ll tell you. If it doesn&apos;t, we&apos;ll show you what
            a site built around your buyers looks like instead.
          </p>
          <CtaLink
            href="/contact"
            event="cta_click"
            meta={{ location: "templates_compare", label: "See the difference" }}
          >
            See the difference
          </CtaLink>
        </div>
      </Reveal>
    </section>
  );
}
