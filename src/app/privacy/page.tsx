import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How OpenMind collects, uses, stores, and protects personal information.",
};

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-3xl py-16 sm:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 text-h2 font-extrabold">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted">
        Effective Date: December 19, 2026 · Last Updated: December 19, 2026
      </p>

      <div className="mt-8 rounded-xl border border-warning/40 bg-warning/10 p-5 text-sm leading-relaxed text-warning">
        <p className="font-semibold">Important note</p>
        <p className="mt-2">
          This is a draft template, not formal legal advice. Because Pakistan&apos;s Personal Data Protection Bill remains
          a draft as of December 2026, while international B2B clients in the EU, UK, and US may be covered by laws such
          as GDPR and CCPA, have a qualified lawyer review this before launch and replace any operational details that
          need confirmation.
        </p>
      </div>

      <div className="mt-10 space-y-10 leading-relaxed text-muted">
        <section>
          <h2 className="text-xl font-extrabold text-ink">OpenMind and this policy</h2>
          <p className="mt-3">
            OpenMind ("we," "us," or "our") operates the OpenMind website (the "Site") and provides B2B technical
            services across AI/ML, Data Science &amp; Analytics, Web Development, and DevOps. This Privacy Policy explains
            how we collect, use, store, and protect personal information when you visit our Site or submit an inquiry
            through our scoping form.
          </p>
          <h3 className="mt-5 font-extrabold text-ink">Controller / Legal Entity</h3>
          <dl className="mt-2 space-y-1">
            <div>
              <dt className="inline font-semibold text-ink">Legal name: </dt>
              <dd className="inline">OpenMind</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-ink">Privacy contact: </dt>
              <dd className="inline">
                <a href="mailto:dept.openmind@gmail.com" className="text-accent underline">
                  dept.openmind@gmail.com
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-ink">1. What We Collect</h2>
          <p className="mt-3">
            We aim to collect only the information needed to evaluate and respond to B2B inquiries.
          </p>
          <h3 className="mt-4 font-extrabold text-ink">Information you submit directly</h3>
          <p className="mt-2">
            When you use our &quot;Scope Your Problem&quot; form or contact us by email, we collect your work email, problem
            summary, selected engagement track, and timeline, plus any additional details you voluntarily share.
          </p>
          <h3 className="mt-4 font-extrabold text-ink">Technical and usage data</h3>
          <p className="mt-2">
            We do not use advertising or cross-site tracking cookies. We measure aggregate page views and form
            submissions, which may process IP addresses, browser type, and referring pages.
          </p>
          <p className="mt-3">
            We do not intentionally collect sensitive personal data, such as government IDs, financial account details,
            or health records, through our public website forms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-ink">2. How We Use It</h2>
          <p className="mt-3">We process the information we collect for the following purposes:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">To respond to your inquiry:</strong> To review your problem summary,
              determine whether OpenMind is a fit, and follow up with scoping questions or a proposed next step.
            </li>
            <li>
              <strong className="text-ink">To operate and secure the Site:</strong> To maintain website reliability,
              prevent spam or abuse on our forms, and diagnose technical issues.
            </li>
            <li>
              <strong className="text-ink">To comply with legal obligations:</strong> Where required to establish,
              exercise, or defend legal claims or respond to lawful requests from authorities.
            </li>
          </ul>
          <h3 className="mt-4 font-extrabold text-ink">Legal basis for international visitors</h3>
          <p className="mt-2">
            For visitors in jurisdictions such as the EU or UK, we rely on legitimate interests, including responding to
            B2B inquiries and securing our website, and where applicable, your consent or pre-contractual steps taken at
            your request.
          </p>
          <p className="mt-3">We do not sell your personal information.</p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-ink">3. International Transfers</h2>
          <p className="mt-3">
            OpenMind operates from Islamabad, Pakistan, and our service providers may process data in other countries.
            Where personal data is transferred across borders from jurisdictions with data transfer restrictions, such as
            the EEA or UK, we rely on appropriate contractual safeguards or your request for us to respond to your inquiry.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-ink">4. Data Retention and Security</h2>
          <h3 className="mt-3 font-extrabold text-ink">Retention</h3>
          <p className="mt-2">
            We retain scoping form submissions and inquiry correspondence only for as long as needed to respond to your
            request, evaluate a potential engagement, and meet legal or accounting record-keeping requirements. If no
            engagement proceeds, we typically retain this information for up to 12 months after the last interaction,
            unless you ask us to delete it sooner.
          </p>
          <h3 className="mt-4 font-extrabold text-ink">Security</h3>
          <p className="mt-2">
            We use reasonable technical and organisational measures, including HTTPS/TLS encryption in transit and
            restricted access controls, to protect submitted data. However, no online transmission is completely immune to
            risk.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-ink">5. Your Rights</h2>
          <p className="mt-3">Depending on where you are located, you may have the right to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Access the personal information we hold about you.</li>
            <li>Correct inaccurate or incomplete information.</li>
            <li>Delete your personal information, subject to legal retention requirements.</li>
            <li>Object to or restrict certain processing, including opting out of follow-up outreach.</li>
            <li>Withdraw consent where processing is based on consent.</li>
          </ul>
          <p className="mt-4">
            To exercise any of these rights, email us at{" "}
            <a href="mailto:dept.openmind@gmail.com" className="text-accent underline">
              dept.openmind@gmail.com
            </a>
            . We aim to respond to verified requests within 15–30 days.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-extrabold text-ink">6. Changes to This Policy</h2>
          <p className="mt-3">
            We may update this Privacy Policy as our website, tools, or applicable laws evolve. Changes will be posted on
            this page with an updated &quot;Last Updated&quot; date.
          </p>
        </section>
      </div>
    </article>
  );
}
