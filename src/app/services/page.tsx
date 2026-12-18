import type { Metadata } from "next";
import { CapabilitiesGrid } from "@/components/CapabilitiesGrid";
import { EngagementModels } from "@/components/Sections";
import { DeliveryMethod } from "@/components/DeliveryMethod";

export const metadata: Metadata = {
  title: "Services",
  description: "AI/ML, data science & analytics, web development and DevOps — each framed as bottleneck, system we ship and typical artifact.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="container-page pb-4 pt-16 sm:pt-20">
        <p className="eyebrow">Services</p>
        <h1 className="mt-3 max-w-3xl text-display font-extrabold">Problems we solve, and what you keep.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          We work across four disciplines. For each, we start from the bottleneck and end with an artifact your team owns.
        </p>
      </section>
      <CapabilitiesGrid withHeading={false} />
      <EngagementModels />
      <DeliveryMethod />
    </>
  );
}
