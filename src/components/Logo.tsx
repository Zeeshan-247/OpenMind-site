export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" className="fill-ink" />
      {/* open mind: a head silhouette with an open top */}
      <path
        d="M10 22v-4.2a6.4 6.4 0 1 1 10.4-5l3.1 3.1-3.1 1.1V22"
        fill="none"
        className="stroke-canvas"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="10.5" r="2.1" className="fill-accent" />
    </svg>
  );
}
