"use client";

import { useDictionary } from "@/components/providers/LanguageProvider";

export function FreeUnlimitedSection() {
  const { freeSection } = useDictionary();

  return (
    <section aria-labelledby="free-heading">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 md:p-10 space-y-5">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        />
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-accent">
          {freeSection.eyebrow}
        </p>
        <h2
          id="free-heading"
          className="font-heading font-bold text-3xl md:text-4xl tracking-tight text-text-high-contrast"
        >
          {freeSection.heading}
        </h2>
        <p className="text-text-muted max-w-2xl">{freeSection.body}</p>
        {/* <ul className="flex flex-wrap gap-2 pt-2">
          {freeSection.chips.map((chip) => (
            <li
              key={chip}
              className="inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-accent"
            >
              {chip}
            </li>
          ))}
        </ul> */}
        <div className="inline-flex max-w-2xl items-start rounded-2xl border border-border bg-surface-elevated px-4 py-3">
          <p className="text-xs text-text-muted">{freeSection.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
