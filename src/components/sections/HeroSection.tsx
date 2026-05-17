"use client";

import { useDictionary } from "@/components/providers/LanguageProvider";

export function HeroSection() {
  const { hero } = useDictionary();

  const chipList = [
    hero.chips.browserOnly,
    hero.chips.noUpload,
    hero.chips.freeForever,
    hero.chips.noRegistration,
  ];

  return (
    <section className="text-center space-y-6 pt-4 md:pt-8">
      <p className="text-xs font-mono uppercase tracking-[0.3em] text-accent">
        {hero.eyebrow}
      </p>
      <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-text-high-contrast max-w-4xl mx-auto">
        {hero.heading}
      </h1>
      <p className="font-heading text-lg md:text-xl text-text-muted max-w-2xl mx-auto">
        {hero.subheading}
      </p>
      <ul className="flex flex-wrap justify-center gap-2 pt-2">
        {chipList.map((chip) => (
          <li
            key={chip}
            className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-mono uppercase tracking-wider text-text-muted"
          >
            {chip}
          </li>
        ))}
      </ul>
      <p className="text-sm text-text-muted max-w-2xl mx-auto pt-2">{hero.overview}</p>
    </section>
  );
}
