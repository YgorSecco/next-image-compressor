import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read the terms for using the free browser-based image compression tool.",
  alternates: { canonical: "/terms" },
};

export default function TermsRoute() {
  return (
    <PageShell>
      <LegalPage variant="terms" />
    </PageShell>
  );
}
