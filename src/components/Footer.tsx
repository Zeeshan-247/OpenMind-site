import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  const col = "space-y-2.5 text-sm";
  const link = "text-slate-300 hover:text-white";
  const h = "mb-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-light";
  return (
    <footer className="on-dark bg-night text-white">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <p className="text-xl font-extrabold">Openmind</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              A problem-first delivery partner for AI/ML, data, web and DevOps. We scope the problem, prove the
              architecture, and hand over something your team can run.
            </p>
          </div>
          <nav aria-label="Services">
            <h2 className={h}>Services</h2>
            <ul className={col}>
              {nav.services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={link}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className={h}>Company</h2>
            <ul className={col}>
              {nav.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className={link}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className={h}>Contact</h2>
            <address className="space-y-2.5 text-sm not-italic text-slate-300">
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </p>
              <p>{site.phone}</p>
              <p>{site.location}</p>
              <p>{site.hours}</p>
            </address>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-night-line pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Openmind. All rights reserved.</p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/404" className="hover:text-white">
                404
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
