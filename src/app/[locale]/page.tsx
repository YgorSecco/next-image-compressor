import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { AdBanner } from "@/components/ads/AdBanner";
import { ImageCompressor } from "@/components/compressor/ImageCompressor";
import { PrivacySecuritySection } from "@/components/sections/PrivacySecuritySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HOMEPAGE_FAQ } from "@/lib/seo/homepage-faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqLd, webApplicationLd } from "@/lib/seo/json-ld";
import { hreflangAlternates, localeToOg, otherOgLocales } from "@/lib/seo/hreflang";
import { isSupportedLocale } from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/dictionaries";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const dict = DICTIONARIES[locale];
  return {
    title: { absolute: dict.meta.homeTitle },
    description: dict.meta.homeDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: hreflangAlternates("/"),
    },
    openGraph: {
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
      locale: localeToOg(locale),
      alternateLocale: otherOgLocales(locale),
      url: `/${locale}`,
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();

  // FAQPage schema and visible FAQ section are English-only for now. The
  // hreflang signals make per-locale pages discoverable; FAQ rich results will
  // be unlocked for other locales once their dictionaries carry the Q&A copy.
  const showFaq = locale === "en";

  return (
    <>
      <JsonLd
        data={
          showFaq
            ? [webApplicationLd(), faqLd(HOMEPAGE_FAQ)]
            : webApplicationLd()
        }
      />
      <PageShell>
        <HeroSection />
        <AdBanner slot="top-home" />
        <ImageCompressor />
        <AdBanner slot="mid-home" />
        <PrivacySecuritySection />
        {showFaq && <FaqSection />}
      </PageShell>
    </>
  );
}
