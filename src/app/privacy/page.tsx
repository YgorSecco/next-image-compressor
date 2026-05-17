import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how the private browser-based image compressor handles files locally without server uploads.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyRoute() {
  return (
    <PageShell>
      <LegalPage variant="privacy" />
    </PageShell>
  );
}
