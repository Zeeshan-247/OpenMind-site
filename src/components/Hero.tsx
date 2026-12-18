import Link from "next/link";
import { guarantees } from "@/lib/content";
import { BuyerSwitcher } from "./BuyerSwitcher";
import { CtaLink } from "./CtaLink";
import { Marquee } from "./Marquee";

export function Hero() {
  return (
    <>
      <section className="container-page grid items-start gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow">Problem-first delivery partner</p>
          <h1 className="mt-4 text-display font-extrabold">
            Hard technical problems, scoped, proven and handed off.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            OpenMind is a technical problem-solving studio. We take on AI/ML, data, web and DevOps problems
            with a written scope, tested architecture and a handoff your team can run without us.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href="/contact" event="cta_click" meta={{ location: "hero", label: "Scope Your Problem" }}>
              Scope Your Problem
            </CtaLink>
            <CtaLink
              href="/engineering-proof"
              variant="secondary"
              event="cta_click"
              meta={{ location: "hero", label: "See the engineering proof" }}
            >
              See the engineering proof
            </CtaLink>
          </div>
          <p className="mt-6 text-sm text-muted">
            Not a website template from a marketplace, a cheap brochure site or an unvetted CV dump —{" "}
            <Link href="/#not-a-template" className="font-semibold text-accent underline">
              here&apos;s why that matters
            </Link>
            .
          </p>
        </div>
        <BuyerSwitcher />
      </section>
      <Marquee items={guarantees} />
    </>
  );
}
