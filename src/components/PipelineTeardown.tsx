"use client";

import { useState } from "react";
import { cliSnippet, pipelineStages, sampleOutput } from "@/lib/content";
import { TabList } from "./TabList";

export function PipelineTeardown() {
  const [active, setActive] = useState(pipelineStages[0].id);
  const idx = pipelineStages.findIndex((s) => s.id === active);
  const s = pipelineStages[idx];

  return (
    <div className="on-dark">
      <TabList
        items={pipelineStages.map((x) => ({ id: x.id, label: x.file }))}
        active={active}
        onChange={setActive}
        idPrefix="pipe"
        ariaLabel="openmind-client-hunter pipeline stages"
        className="flex flex-wrap items-center gap-2"
        tabClassName={(a) =>
          `rounded-lg border px-3 py-2 font-mono text-xs transition-colors ${
            a
              ? "border-accent-light bg-accent-light text-night"
              : "border-night-line bg-night-2 text-slate-200 hover:border-slate-500"
          }`
        }
      />
      <p className="mt-3 font-mono text-xs text-slate-400" aria-hidden>
        {pipelineStages.slice(0, 6).map((x, i) => (
          <span key={x.id} className={x.id === active ? "text-accent-light" : ""}>
            {x.file}
            {i < 5 ? " → " : ""}
          </span>
        ))}
        <span className="text-slate-500"> · orchestrated by pipeline.py · verified by tests/</span>
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div
          role="tabpanel"
          id="pipe-panel"
          aria-labelledby={`pipe-tab-${s.id}`}
          tabIndex={0}
          className="rounded-2xl border border-night-line bg-night-2 p-6"
        >
          <p className="font-mono text-sm text-accent-light">{s.file}</p>
          <h3 className="mt-1 text-xl font-extrabold">{s.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{s.role}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">In</dt>
              <dd className="mt-1 text-slate-200">{s.inputs}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">Out</dt>
              <dd className="mt-1 text-slate-200">{s.outputs}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-4">
          <figure className="rounded-2xl border border-night-line bg-night-2 p-5">
            <figcaption className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
              CLI · illustrative
            </figcaption>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
              <code>{cliSnippet}</code>
            </pre>
          </figure>
          <figure className="rounded-2xl border border-night-line bg-night-2 p-5">
            <figcaption className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
              opportunities.json · sanitized sample shape
            </figcaption>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
              <code>{sampleOutput}</code>
            </pre>
          </figure>
        </div>
      </div>
      <p className="mt-5 max-w-3xl text-sm text-slate-400">
        openmind-client-hunter is an internal engineering asset: a modular Python CLI/pipeline we use to show how we
        structure, gate and test our work. It is not a hosted or multi-tenant product.
      </p>
    </div>
  );
}
