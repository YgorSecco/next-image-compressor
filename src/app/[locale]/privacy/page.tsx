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
    title: { absolute: dict.meta.privacyTitle },
    description: dict.meta.privacyDescription,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: hreflangAlternates("/privacy"),
    },
    openGraph: {
      title: dict.meta.privacyTitle,
      description: dict.meta.privacyDescription,
      locale: localeToOg(locale),
      alternateLocale: otherOgLocales(locale),
      url: `/${locale}/privacy`,
    },
  };
}

export default async function PrivacyRoute({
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
          { name: dict.legal.privacyHeading, item: `/${locale}/privacy` },
        ])}
      />
      <PageShell>
        <LegalPage variant="privacy" />
      </PageShell>
    </>
  );
}
