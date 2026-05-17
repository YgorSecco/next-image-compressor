"use client";

import { useDictionary } from "@/components/providers/LanguageProvider";

type Variant = "privacy" | "terms";

interface LegalPageProps {
  variant: Variant;
}

export function LegalPage({ variant }: LegalPageProps) {
  const { legal } = useDictionary();
  const heading = variant === "privacy" ? legal.privacyHeading : legal.termsHeading;
  const intro = variant === "privacy" ? legal.privacyIntro : legal.termsIntro;
  const sections = variant === "privacy" ? legal.privacySections : legal.termsSections;
  const disclaimer =
    variant === "privacy" ? legal.privacyDisclaimer : legal.termsDisclaimer;

  return (
    <article className="space-y-8 max-w-3xl mx-auto">
      <header className="space-y-3">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-accent">
          {variant === "privacy" ? "Privacy" : "Terms"}
        </p>
        <h1 className="font-heading font-bold text-4xl md:text-5xl tracking-tight text-text-high-contrast">
          {heading}
        </h1>
        <p className="text-text-muted">{intro}</p>
      </header>

      <div className="space-y-6">
        {sections.map((section) => (
          <section
            key={section.title}
            className="rounded-xl border border-border bg-surface p-5 md:p-6 space-y-2"
          >
            <h2 className="font-heading text-xl font-semibold text-text-high-contrast">
              {section.title}
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">{section.body}</p>
          </section>
        ))}
      </div>

      <p className="text-xs text-text-muted/80 italic">{disclaimer}</p>
    </article>
  );
}
