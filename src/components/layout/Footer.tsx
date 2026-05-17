"use client";

import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { useDictionary } from "@/components/providers/LanguageProvider";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const SITE_URL = "https://secco.tech";
const GITHUB_URL = "https://github.com/ygorsecco/image-compressor";
const LINKEDIN_URL = "https://www.linkedin.com/in/ygorsecco";

export function Footer() {
  const dict = useDictionary();
  const themeLabel = dict.theme.toggleLight;

  return (
    <footer className="mt-16 border-t border-border bg-surface/50">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-mono text-text-muted">{dict.footer.brand}</span>
            <span className="text-text-muted/40" aria-hidden>
              ·
            </span>
            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.siteLinkLabel}
              className="text-text hover:text-accent transition-colors"
            >
              secco.tech
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-4 md:gap-6 text-sm"
          >
            <Link
              href="/privacy"
              className="text-text-muted hover:text-accent transition-colors"
            >
              {dict.footer.privacy}
            </Link>
            <Link
              href="/terms"
              className="text-text-muted hover:text-accent transition-colors"
            >
              {dict.footer.terms}
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.github}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text-muted hover:text-accent hover:border-accent/40 transition-colors"
            >
              <Github size={16} aria-hidden />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.linkedin}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text-muted hover:text-accent hover:border-accent/40 transition-colors"
            >
              <Linkedin size={16} aria-hidden />
            </a>
            <ThemeToggle label={themeLabel} />
          </nav>

          <div className="flex md:justify-end">
            <LanguageSelector />
          </div>
        </div>
      </div>
    </footer>
  );
}
