import { notFound } from "next/navigation";
import { isSupportedLocale, SUPPORTED_LOCALES } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }
  const typedLocale: Locale = locale;

  return (
    <LanguageProvider initialLocale={typedLocale}>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </LanguageProvider>
  );
}
