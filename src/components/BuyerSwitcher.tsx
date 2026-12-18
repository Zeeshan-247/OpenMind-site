"use client";

import { useState } from "react";
import { personas } from "@/lib/content";
import { TabList } from "./TabList";
import { CtaLink } from "./CtaLink";

export function BuyerSwitcher() {
  const [active, setActive] = useState(personas[0].id);
  const p = personas.find((x) => x.id === active) ?? personas[0];

  return (
    <div className="card overflow-hidden shadow-sm">
      <div className="border-b border-line bg-surface p-3">
        <p className="px-2 pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">I am a…</p>
        <TabList
          items={personas.map((x) => ({ id: x.id, label: x.label }))}
          active={active}
          onChange={setActive}
          idPrefix="buyer"
          ariaLabel="Choose your role"
          className="flex flex-wrap gap-2"
          tabClassName={(a) =>
            `rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${
              a
                ? "border-accent bg-accent text-white"
                : "border-line bg-surface text-ink hover:border-ink/40"
            }`
          }
        />
      </div>
      <div
        role="tabpanel"
        id="buyer-panel"
        aria-labelledby={`buyer-tab-${p.id}`}
        tabIndex={0}
        className="space-y-5 p-5 sm:p-6"
      >
        <div>
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
            What&apos;s in the way
          </h3>
          <ul className="mt-2 space-y-2">
            {p.pains.map((x) => (
              <li key={x} className="flex gap-2.5 text-sm leading-relaxed">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-accent-soft p-4">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
            Proof focus
          </h3>
          <p className="mt-1.5 text-sm font-semibold">{p.proofFocus}</p>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            {p.proofPoints.map((x) => (
              <li key={x}>— {x}</li>
            ))}
          </ul>
        </div>
        <CtaLink
          href={p.cta.href}
          event="cta_click"
          meta={{ location: "hero_switcher", persona: p.id }}
          className="w-full sm:w-auto"
        >
          {p.cta.label} →
        </CtaLink>
      </div>
    </div>
  );
}
