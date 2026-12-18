"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { track } from "@/lib/analytics";

function BrandMark() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Openmind home">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="7" fill="#0F172A" />
        <circle cx="14" cy="14" r="6.5" fill="none" stroke="#fff" strokeWidth="2" />
        <circle cx="14" cy="14" r="2.2" fill="#A5B4FC" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight">Openmind</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Outside click closes the dropdown
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);

  const linkClass = (href: string) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-accent ${
      pathname === href || pathname.startsWith(href + "/") ? "text-accent" : "text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <BrandMark />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <div
            ref={wrapRef}
            className="relative flex items-center"
            onKeyDown={(e) => {
              if (e.key === "Escape" && menuOpen) {
                setMenuOpen(false);
                toggleRef.current?.focus();
              }
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setMenuOpen(false);
            }}
          >
            <Link href="/services" className={linkClass("/services")}>
              Services
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="services-menu"
              aria-label="Toggle services menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="-ml-1 rounded-md p-1.5 text-ink hover:text-accent"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                aria-hidden="true"
                className={`transition-transform ${menuOpen ? "rotate-180" : ""}`}
              >
                <path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            {menuOpen && (
              <ul
                id="services-menu"
                className="absolute left-0 top-full z-50 mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-lg"
              >
                {nav.services.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-accent-soft"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {nav.links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            onClick={() => track("cta_click", { location: "header", label: "Scope Your Problem" })}
            className="hidden rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark sm:inline-flex"
          >
            Scope Your Problem
          </Link>
          <button
            type="button"
            className="rounded-md p-2 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              {mobileOpen ? (
                <path d="M4 4l14 14M18 4 4 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-canvas md:hidden">
          <ul className="container-page space-y-1 py-4">
            <li>
              <Link href="/services" className="block rounded-lg px-3 py-2.5 font-semibold">
                Services
              </Link>
              <ul className="ml-3 border-l border-line pl-3">
                {nav.services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="block px-3 py-2 text-sm text-muted">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block rounded-lg px-3 py-2.5 font-semibold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => track("cta_click", { location: "header_mobile", label: "Scope Your Problem" })}
                className="inline-flex w-full justify-center rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white"
              >
                Scope Your Problem
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
