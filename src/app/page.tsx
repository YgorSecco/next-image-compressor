import type { Metadata } from "next";
import { LocaleRedirect } from "@/components/seo/LocaleRedirect";
import { DEFAULT_LOCALE } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Compress — Free Private Image Compressor",
  description:
    "Compress JPEG, PNG, WebP and AVIF images privately in your browser.",
  // Tell crawlers to follow the redirect to the English version.
  alternates: { canonical: `/${DEFAULT_LOCALE}` },
  // The redirect is a JS hop for users and a <meta http-equiv="refresh"> for
  // no-JS crawlers (rendered inside the component below).
  robots: { index: false, follow: true },
};

export default function RootRedirect() {
  return <LocaleRedirect />;
}
