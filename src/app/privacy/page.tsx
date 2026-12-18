import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-3xl py-16 sm:py-20">
      <h1 className="text-h2 font-extrabold">Privacy Policy</h1>
      <p className="mt-4 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm text-warning">
        TEMPLATE PLACEHOLDER — this text is not a legal policy. Have it written or reviewed by qualified counsel before launch.
      </p>
      <div className="mt-8 space-y-4 leading-relaxed text-muted">
        <h2 className="text-lg font-extrabold text-ink">What we collect</h2>
        <p>
          Information you submit through the scoping form (problem summary, track, timeline, work email). [Confirm any
          analytics or cookies used.]
        </p>
        <h2 className="text-lg font-extrabold text-ink">How we use it</h2>
        <p>To reply to your request and assess whether we are a fit. [Confirm purposes and legal basis.]</p>
        <h2 className="text-lg font-extrabold text-ink">Retention and your rights</h2>
        <p>[Specify retention period, processors, and how to request access or deletion.]</p>
      </div>
    </article>
  );
}
