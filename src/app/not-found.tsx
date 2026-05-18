import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you were looking for doesn't exist. Head back to the Compress homepage to shrink some images.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto max-w-2xl text-center space-y-6 py-16 md:py-24">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-accent">
          404
        </p>
        <h1 className="font-heading font-bold text-4xl md:text-5xl tracking-tight text-text-high-contrast">
          Page not found
        </h1>
        <p className="text-text-muted">
          The page you were looking for doesn&apos;t exist. It may have been
          moved, or never existed in the first place.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
        >
          Back to Compress
        </Link>
      </section>
    </PageShell>
  );
}
