"use client";

import { HOMEPAGE_FAQ } from "@/lib/seo/homepage-faq";

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="space-y-6 max-w-3xl mx-auto"
    >
      <div className="text-center space-y-3">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-accent">
          FAQ
        </p>
        <h2
          id="faq-heading"
          className="font-heading font-bold text-3xl md:text-4xl tracking-tight text-text-high-contrast"
        >
          Frequently asked questions
        </h2>
      </div>

      <dl className="space-y-3">
        {HOMEPAGE_FAQ.map(({ question, answer }) => (
          <details
            key={question}
            className="group rounded-xl border border-border bg-surface p-5 md:p-6 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-heading text-base font-semibold text-text-high-contrast">
              <span>{question}</span>
              <span
                aria-hidden
                className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border text-text-muted transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <dd className="mt-3 text-sm text-text-muted leading-relaxed">
              {answer}
            </dd>
          </details>
        ))}
      </dl>
    </section>
  );
}
