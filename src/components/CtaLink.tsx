"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";

type Variant = "primary" | "secondary" | "onDark" | "ghostDark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors";
const variants: Record<Variant, string> = {
  primary: "bg-accent text-white dark:text-night hover:bg-accent-dark dark:hover:bg-accent-light",
  secondary: "border border-ink/20 bg-surface text-ink hover:border-ink/50",
  onDark: "bg-white text-night hover:bg-accent-light",
  ghostDark: "border border-white/25 text-white hover:border-white/60",
};

export function CtaLink({
  href,
  event,
  variant = "primary",
  className = "",
  meta,
  children,
}: {
  href: string;
  event: string;
  variant?: Variant;
  className?: string;
  meta?: Record<string, string>;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      onClick={() => track(event, { href, ...meta })}
    >
      {children}
    </Link>
  );
}
