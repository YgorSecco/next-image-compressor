"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/providers/LanguageProvider";

export function Header() {
  const locale = useLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center px-4 md:h-16 md:px-6">
        <Link
          href={`/${locale}`}
          aria-label="Compress home"
          className="inline-flex items-center gap-3"
        >
          <Image
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            unoptimized
            priority
            className="rounded-lg"
          />
          <span className="hidden font-heading text-xl font-semibold tracking-tight text-text-high-contrast md:inline">
            Compress
          </span>
        </Link>
      </div>
    </header>
  );
}
