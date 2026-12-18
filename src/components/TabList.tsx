"use client";

import { useRef, type KeyboardEvent } from "react";

type Item = { id: string; label: string };

/** Accessible tablist (WAI-ARIA tabs pattern): roving tabindex + arrow/Home/End keys. */
export function TabList({
  items,
  active,
  onChange,
  idPrefix,
  ariaLabel,
  className = "",
  tabClassName,
}: {
  items: Item[];
  active: string;
  onChange: (id: string) => void;
  idPrefix: string;
  ariaLabel: string;
  className?: string;
  tabClassName: (active: boolean) => string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const i = items.findIndex((x) => x.id === active);
    let n = i;
    if (e.key === "Home") n = 0;
    else if (e.key === "End") n = items.length - 1;
    else if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % items.length;
    else n = (i - 1 + items.length) % items.length;
    onChange(items[n].id);
    ref.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[n]?.focus();
  }

  return (
    <div
      ref={ref}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      className={className}
    >
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${item.id}`}
            aria-selected={isActive}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(item.id)}
            className={tabClassName(isActive)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
