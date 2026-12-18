import type { Metadata } from "next";
import { CaseStudyCards } from "@/components/Sections";
import { CtaLink } from "@/components/CtaLink";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Challenge, solution and outcome — illustrative, sanitized examples of how OpenMind frames and delivers work.",
};

export default function CaseStudiesPage() {
  return (
    <section className="container-page py-16 sm:py-20">
      <p className="eyebrow">Case studies</p>
      <h1 className="mt-3 max-w-3xl text-display font-extrabold">Challenge, solution, outcome.</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        These are illustrative, sanitized examples of how we frame work. They will be replaced with approved client results.
      </p>
      <div className="mt-10">
        <CaseStudyCards />
      </div>
      <div className="mt-12">
        <CtaLink href="/contact" event="cta_click" meta={{ location: "case_studies", label: "Scope Your Problem" }}>
          Scope Your Problem
        </CtaLink>
      </div>
    </section>
  );
}
