"use client";

import { Eye, KeyRound, ServerOff, ShieldCheck } from "lucide-react";
import { useDictionary } from "@/components/providers/LanguageProvider";
import { FreeUnlimitedSection } from "./FreeUnlimitedSection";

const ICONS = [ShieldCheck, KeyRound, ServerOff, Eye];

export function PrivacySecuritySection() {
  const { privacySection } = useDictionary();

  return (
    <section aria-labelledby="privacy-heading" className="space-y-8 md:space-y-12">
      {/* Row 1: narrative on the left, FreeUnlimited card on the right (desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-accent">
            {privacySection.eyebrow}
          </p>
          <h2
            id="privacy-heading"
            className="font-heading font-bold text-3xl md:text-4xl tracking-tight text-text-high-contrast"
          >
            {privacySection.heading}
          </h2>
          <p className="text-text-muted">{privacySection.body}</p>
          <ul className="space-y-2 pt-2">
            {privacySection.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-3 text-sm text-text"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {bullet}
              </li>
            ))}
          </ul>
        </div>

        <FreeUnlimitedSection />
      </div>

      {/* Row 2: feature cards span the full width below both columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {privacySection.cards.map((card, i) => {
          const Icon = ICONS[i] ?? ShieldCheck;
          return (
            <div
              key={card.title}
              className="rounded-xl border border-border bg-surface-elevated p-4 space-y-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-accent">
                <Icon size={16} aria-hidden />
              </div>
              <h3 className="font-heading text-base font-semibold text-text-high-contrast">
                {card.title}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">{card.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
