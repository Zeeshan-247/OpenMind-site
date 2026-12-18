import type { Metadata } from "next";
import { IntakeForm } from "@/components/IntakeForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Scope your problem with Openmind: short intake form and direct contact details.",
};

type SP = Promise<{ track?: string; persona?: string }>;
const validTracks = ["audit", "build", "pod", "unsure"];

export default async function ContactPage({ searchParams }: { searchParams: SP }) {
  const { track, persona } = await searchParams;
  const defaultTrack = track && validTracks.includes(track) ? track : "unsure";

  return (
    <section className="container-page py-16 sm:py-20">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-3 max-w-3xl text-display font-extrabold">Scope your problem.</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <IntakeForm defaultTrack={defaultTrack} persona={persona} />
        <aside aria-label="Direct contact" className="space-y-4 text-sm">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Direct</h2>
          <p>
            <a className="font-semibold text-accent underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <p>{site.phone}</p>
          <p>{site.location}</p>
          <p className="text-muted">{site.hours}</p>
        </aside>
      </div>
    </section>
  );
}
