"use client";

import { useState, type FormEvent } from "react";
import { timelines, tracks } from "@/lib/content";
import { track } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

const trackOptions = [...tracks.map((t) => ({ value: t.id, label: t.name })), { value: "unsure", label: "Not sure yet" }];

export function IntakeForm({ defaultTrack = "unsure", persona }: { defaultTrack?: string; persona?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [started, setStarted] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const next: Record<string, string> = {};
    if (!data.problem || data.problem.trim().length < 20) next.problem = "Please describe the problem in at least a sentence or two.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? "")) next.email = "Enter a valid work email.";
    if (!data.timeline) next.timeline = "Choose a timeline.";
    setErrors(next);
    if (Object.keys(next).length) {
      track("intake_validation_error", { fields: Object.keys(next).join(",") });
      return;
    }

    setStatus("submitting");
    track("intake_submit", { track: data.track, timeline: data.timeline, persona });
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, persona }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      track("intake_success", { track: data.track });
      form.reset();
    } catch {
      setStatus("error");
      track("intake_error", { track: data.track });
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="card p-8">
        <h3 className="text-xl font-extrabold">Thanks — we have your brief.</h3>
        <p className="mt-2 text-muted">
          We&apos;ll reply to your work email with whether we&apos;re a fit and the next step.
        </p>
      </div>
    );
  }

  const field = "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:border-accent";
  const label = "block text-sm font-semibold";
  const err = "mt-1.5 text-sm text-red-700";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="card space-y-5 p-6 sm:p-8"
      onFocus={() => {
        if (!started) {
          setStarted(true);
          track("intake_start");
        }
      }}
    >
      <div>
        <label htmlFor="problem" className={label}>
          Problem summary
        </label>
        <textarea
          id="problem"
          name="problem"
          rows={5}
          required
          aria-invalid={!!errors.problem}
          aria-describedby={errors.problem ? "problem-err" : undefined}
          className={field}
          placeholder="What is blocking you, and what would a good outcome look like?"
        />
        {errors.problem && (
          <p id="problem-err" className={err}>
            {errors.problem}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="track" className={label}>
            Track
          </label>
          <select id="track" name="track" defaultValue={defaultTrack} className={field}>
            {trackOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className={label}>
            Timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            defaultValue=""
            aria-invalid={!!errors.timeline}
            aria-describedby={errors.timeline ? "timeline-err" : undefined}
            className={field}
          >
            <option value="" disabled>
              Select…
            </option>
            {timelines.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p id="timeline-err" className={err}>
              {errors.timeline}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className={label}>
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-err" : undefined}
          className={field}
          placeholder="you@company.com"
        />
        {errors.email && (
          <p id="email-err" className={err}>
            {errors.email}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots fill it */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send for scoping"}
      </button>

      <p role="alert" className={`text-sm text-red-700 ${status === "error" ? "" : "hidden"}`}>
        Something went wrong sending your brief. Please try again or email us directly.
      </p>
      <p className="text-xs text-muted">
        We use your details only to reply about this request. See our{" "}
        <a href="/privacy" className="underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
