import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { HowItWorksPage } from "@/components/sections/HowItWorksPage";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Learn how Compress runs entirely in your browser — no upload, no server, just open-source codecs in a Web Worker.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksRoute() {
  return (
    <PageShell>
      <HowItWorksPage />
    </PageShell>
  );
}
