"use client";

import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { useDictionary, useLocale } from "@/components/providers/LanguageProvider";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/constants";

export function Footer() {
  const dict = useDictionary();
  const locale = useLocale();
  const themeLabel = dict.theme.toggleLight;

  return (
    <footer className="mt-16 border-t border-border bg-surface/50">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
          {/* Col 1: Brand + Social */}
          <div className="flex flex-col gap-3">
            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.siteLinkLabel}
              className="self-start font-mono text-sm text-text hover:text-accent transition-colors"
            >
              {dict.footer.brand}
            </a>
            <div className="-ms-2 flex items-center gap-1">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.footer.github}
                className="inline-flex items-center justify-center p-2 text-text-muted hover:text-accent transition-colors"
              >
                <Github size={20} aria-hidden />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.footer.linkedin}
                className="inline-flex items-center justify-center p-2 text-text-muted hover:text-accent transition-colors"
              >
                <Linkedin size={20} aria-hidden />
              </a>
            </div>
          </div>

          {/* Col 2: Legal */}
          <nav aria-label="Legal" className="flex flex-col gap-2 text-sm">
            <Link
              href={`/${locale}/privacy`}
              className="self-start text-text-muted hover:text-accent transition-colors"
            >
              {dict.footer.privacy}
            </Link>
            <Link
              href={`/${locale}/terms`}
              className="self-start text-text-muted hover:text-accent transition-colors"
            >
              {dict.footer.terms}
            </Link>
            <Link
              href={`/${locale}/how-it-works`}
              className="self-start text-text-muted hover:text-accent transition-colors"
            >
              {dict.footer.howItWorks}
            </Link>
          </nav>

          {/* Col 3: Other tools — reserved space, empty for now */}
          <div className="hidden md:flex flex-col gap-2" aria-hidden="true">
            {/* Future tool links go here */}
          </div>

          {/* Col 4: Settings (theme above language) */}
          <div className="flex flex-col items-start gap-3 md:items-end">
            <LanguageSelector />
            <ThemeToggle label={themeLabel} />
          </div>
        </div>
      </div>
    </footer>
  );
}
