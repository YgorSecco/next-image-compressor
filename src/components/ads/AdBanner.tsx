"use client";

import { useEffect, useRef } from "react";
import { useDictionary } from "@/components/providers/LanguageProvider";

interface AdBannerProps {
  slot: string;
}

const AD_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export function AdBanner({ slot }: AdBannerProps) {
  const dict = useDictionary();
  const insRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    if (!AD_CLIENT || !insRef.current) return;
    // Push to AdSense queue once the <ins> is in the DOM.
    try {
      const queue =
        (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle ??
        ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle = []);
      queue.push({});
    } catch {}
  }, []);

  if (!AD_CLIENT) {
    return (
      <div
        role="complementary"
        aria-label={dict.ads.label}
        className="flex min-h-[100px] md:min-h-[120px] items-center justify-center rounded-xl border border-dashed border-border bg-surface/40 text-xs font-mono uppercase tracking-[0.25em] text-text-muted"
        data-ad-slot={slot}
      >
        {dict.ads.placeholder}
      </div>
    );
  }

  return (
    <div
      role="complementary"
      aria-label={dict.ads.label}
      className="min-h-[100px] md:min-h-[120px] overflow-hidden rounded-xl border border-border bg-surface/40"
    >
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
