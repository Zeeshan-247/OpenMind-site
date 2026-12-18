import type { Metadata } from "next";
import { TeardownSection } from "@/components/TeardownSection";
import { CtaLink } from "@/components/CtaLink";

export const metadata: Metadata = {
  title: "Engineering Proof",
  description: "A module-by-module teardown of openmind-client-hunter, our modular Python CLI/pipeline with safety gates and automated tests.",
};

export default function EngineeringProofPage() {
  return (
    <>
      <section className="container-page pb-12 pt-16 sm:pt-20">
        <p className="eyebrow">Engineering proof</p>
        <h1 className="mt-3 max-w-3xl text-display font-extrabold">Show, don&apos;t claim.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Instead of logos and adjectives, here is how we structure our own engineering: separated stages, a distinct
          safety gate, config-driven scoring and automated tests.
        </p>
      </section>
      <TeardownSection showLink={false} />
      <section className="container-page py-16">
        <h2 className="text-xl font-extrabold">What this is, and isn&apos;t</h2>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-muted">
          <li>An internal engineering asset we use to demonstrate structure and discipline.</li>
          <li>Not a live, hosted or multi-tenant product.</li>
          <li>Source access can be shared in a technical review during an audit conversation.</li>
        </ul>
        <div className="mt-8">
          <CtaLink href="/contact?persona=ctos&track=audit" event="cta_click" meta={{ location: "proof_page" }}>
            Book an architecture audit
          </CtaLink>
        </div>
      </section>
    </>
  );
}
