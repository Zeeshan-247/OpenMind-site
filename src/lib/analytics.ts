export type TrackProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Single event hook for CTAs and form submission.
 * - pushes to window.dataLayer (GTM / GA4) when present
 * - dispatches a DOM CustomEvent "openmind:track" so any analytics script can subscribe:
 *     window.addEventListener("openmind:track", (e) => console.log(e.detail))
 */
export function track(event: string, props: TrackProps = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, ...props };
  try {
    window.dataLayer?.push(payload);
    window.dispatchEvent(new CustomEvent("openmind:track", { detail: payload }));
  } catch {
    /* analytics must never break the UI */
  }
}
