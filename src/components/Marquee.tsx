export function Marquee({ items }: { items: string[] }) {
  const list = (dup: boolean) => (
    <ul
      className={`flex shrink-0 items-center ${dup ? "marquee__dup" : ""}`}
      aria-hidden={dup || undefined}
    >
      {items.map((t) => (
        <li
          key={t}
          className="flex items-center gap-3 whitespace-nowrap px-6 py-3 font-mono text-xs text-ink"
        >
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
          {t}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Operational guarantees" className="marquee border-y border-line bg-surface">
      <div className="marquee__inner">
        {list(false)}
        {list(true)}
      </div>
    </section>
  );
}
