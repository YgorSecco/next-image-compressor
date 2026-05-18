import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { LegalPage } from "@/components/legal/LegalPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/seo/json-ld";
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
    title: { absolute: dict.meta.termsTitle },
    description: dict.meta.termsDescription,
    alternates: {
      canonical: `/${locale}/terms`,
      languages: hreflangAlternates("/terms"),
    },
    openGraph: {
      title: dict.meta.termsTitle,
      description: dict.meta.termsDescription,
      locale: localeToOg(locale),
      alternateLocale: otherOgLocales(locale),
      url: `/${locale}/terms`,
    },
  };
}

export default async function TermsRoute({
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
        data={breadcrumbLd([
          { name: "Compress", item: `/${locale}` },
          { name: dict.legal.termsHeading, item: `/${locale}/terms` },
        ])}
      />
      <PageShell>
        <LegalPage variant="terms" />
      </PageShell>
    </>
  );
}
