import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { HowItWorksPage } from "@/components/sections/HowItWorksPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, faqLd } from "@/lib/seo/json-ld";
import { hreflangAlternates, localeToOg, otherOgLocales } from "@/lib/seo/hreflang";
import { isSupportedLocale } from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = DICTIONARIES[locale];
  return {
    title: { absolute: dict.meta.howItWorksTitle },
    description: dict.meta.howItWorksDescription,
    alternates: {
      canonical: `/${locale}/how-it-works`,
      languages: hreflangAlternates("/how-it-works"),
    },
    openGraph: {
      title: dict.meta.howItWorksTitle,
      description: dict.meta.howItWorksDescription,
      locale: localeToOg(locale),
      alternateLocale: otherOgLocales(locale),
      url: `/${locale}/how-it-works`,
    },
  };
}

export default async function HowItWorksRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dict = DICTIONARIES[locale];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Compress", item: `/${locale}` },
            { name: dict.howItWorks.heading, item: `/${locale}/how-it-works` },
          ]),
          faqLd([
            {
              question: "Are my images uploaded to a server?",
              answer:
                "No. Compress runs entirely in your browser. Selected images are decoded, re-encoded, and downloaded locally — no image bytes are transmitted to any server.",
            },
            {
              question: "What image formats are supported?",
              answer:
                "JPEG, PNG, WebP, and AVIF are supported for both input and output. The encoders are open-source WebAssembly ports from the Squoosh project.",
            },
            {
              question: "Why does the page stay responsive while compressing?",
              answer:
                "All four codecs run inside a dedicated Web Worker, so the encoding work happens off the main thread. The UI keeps reacting smoothly even while you compress a batch of large photos.",
            },
            {
              question: "Is Compress really free?",
              answer:
                "Yes. No account, no payment, no subscription, and no usage credits. The tool is open source and is intended to remain free for as long as it is available.",
            },
          ]),
        ]}
      />
      <PageShell>
        <HowItWorksPage />
      </PageShell>
    </>
  );
}
