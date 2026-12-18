import { PipelineTeardown } from "./PipelineTeardown";
import { SectionHeading } from "./SectionHeading";
import { CtaLink } from "./CtaLink";

export function TeardownSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section
      id="engineering-proof"
      aria-labelledby="proof-heading"
      className="on-dark border-y border-night-line bg-night py-16 text-white sm:py-24 dark:border-ink/40"
    >
      <div className="container-page">
        <SectionHeading
          dark
          eyebrow="Engineering teardown · openmind-client-hunter"
          title={<span id="proof-heading">How we structure, gate and test a pipeline.</span>}
          lead="Our own Python CLI/pipeline, opened up module by module. Select a stage to see its role, inputs and outputs."
        />
        <div className="mt-10">
          <PipelineTeardown />
        </div>
        {showLink && (
          <div className="mt-8">
            <CtaLink
              href="/engineering-proof"
              variant="ghostDark"
              event="cta_click"
              meta={{ location: "teardown", label: "Full engineering proof" }}
            >
              Full engineering proof →
            </CtaLink>
          </div>
        )}
      </div>
    </section>
  );
}
