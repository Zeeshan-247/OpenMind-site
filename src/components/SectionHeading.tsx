import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-h2 font-extrabold">{title}</h2>
      {lead ? (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-muted"}`}>{lead}</p>

      ) : null}
    </div>
  );
}
