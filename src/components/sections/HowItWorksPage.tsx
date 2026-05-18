"use client";

import { Github } from "lucide-react";
import { useDictionary } from "@/components/providers/LanguageProvider";
import { GITHUB_URL } from "@/lib/constants";

export function HowItWorksPage() {
  const { howItWorks } = useDictionary();

  return (
    <article className="space-y-8 max-w-3xl mx-auto">
      <header className="space-y-3">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-accent">
          {howItWorks.eyebrow}
        </p>
        <h1 className="font-heading font-bold text-4xl md:text-5xl tracking-tight text-text-high-contrast">
          {howItWorks.heading}
        </h1>
        <p className="text-text-muted">{howItWorks.intro}</p>
      </header>

      <section className="rounded-xl border border-border bg-surface p-5 md:p-6 space-y-3">
        <h2 className="font-heading text-xl font-semibold text-text-high-contrast">
          {howItWorks.simpleTitle}
        </h2>
        {howItWorks.simpleBody.map((paragraph, idx) => (
          <p key={idx} className="text-sm text-text-muted leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="rounded-xl border border-border bg-surface p-5 md:p-6 space-y-4">
        <h2 className="font-heading text-xl font-semibold text-text-high-contrast">
          {howItWorks.technicalTitle}
        </h2>
        <p className="text-sm text-text-muted leading-relaxed">
          {howItWorks.technicalIntro}
        </p>
        <ul className="space-y-2">
          {howItWorks.codecs.map((codec) => (
            <li
              key={codec.name}
              className="rounded-lg border border-border bg-surface-elevated p-3 space-y-1"
            >
              <code className="font-mono text-xs text-accent">{codec.name}</code>
              <p className="text-xs text-text-muted leading-relaxed">
                {codec.description}
              </p>
            </li>
          ))}
        </ul>
        {howItWorks.technicalAfter.map((paragraph, idx) => (
          <p key={idx} className="text-sm text-text-muted leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="rounded-xl border border-border bg-surface-elevated p-5 md:p-6 space-y-3">
        <h2 className="font-heading text-xl font-semibold text-text-high-contrast">
          {howItWorks.openSourceTitle}
        </h2>
        <p className="text-sm text-text-muted leading-relaxed">
          {howItWorks.openSourceBody}
        </p>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent hover:bg-accent hover:text-white transition-colors"
        >
          <Github size={14} aria-hidden />
          {howItWorks.viewOnGitHub}
        </a>
      </section>
    </article>
  );
}
