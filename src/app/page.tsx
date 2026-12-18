import Link from "next/link";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { CapabilitiesGrid } from "@/components/CapabilitiesGrid";
import { TeardownSection } from "@/components/TeardownSection";
import { TemplatesVsCustom } from "@/components/TemplatesVsCustom";
import { CaseStudiesSection, EngagementModels } from "@/components/Sections";
import { DeliveryMethod } from "@/components/DeliveryMethod";
import { IntakeForm } from "@/components/IntakeForm";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CapabilitiesGrid />
      <TeardownSection />
      <TemplatesVsCustom />
      <EngagementModels />
      <CaseStudiesSection />
      <DeliveryMethod />
      <section id="intake" className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Scope your problem"
              title="Tell us what's in the way."
              lead="Four short fields. We reply with whether we're a fit and how we'd scope it."
            />
            <p className="mt-6 text-sm text-muted">
              Prefer email? See the <Link href="/contact" className="font-semibold text-accent underline">contact page</Link>.
            </p>
          </Reveal>
          <Reveal>
            <IntakeForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
