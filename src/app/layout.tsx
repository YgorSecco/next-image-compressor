import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { INLINE_THEME_SCRIPT } from "@/lib/theme";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { SITE_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/constants";
import { organizationLd, websiteLd } from "@/lib/seo/json-ld";
import { hreflangAlternates } from "@/lib/seo/hreflang";

const inter = Inter({ subsets: ["latin"], variable: "--next-font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--next-font-space-grotesk",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--next-font-jetbrains-mono",
});

const TITLE =
  "Compress — Free Private Image Compressor (JPEG, PNG, WebP, AVIF)";
const DESCRIPTION =
  "Compress JPEG, PNG, WebP and AVIF images privately in your browser. Free, unlimited, no upload, no account — powered by open-source codecs in a Web Worker.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Compress",
  title: {
    default: TITLE,
    template: "%s | Compress",
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
    languages: hreflangAlternates("/"),
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: "Compress",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Compress — private image compressor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0b1a" },
    { media: "(prefers-color-scheme: light)", color: "#f8f7f4" },
  ],
};

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INLINE_THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              organizationLd({
                name: "Ygor Secco",
                sameAs: [GITHUB_URL, LINKEDIN_URL],
              })
            ),
          }}
        />
      </head>
      <body className="font-sans bg-bg text-text min-h-screen flex flex-col">
        {/* <LoadingScreen /> */}
        <ThemeProvider>{children}</ThemeProvider>
        {ADSENSE_CLIENT && (
          <Script
            id="adsense"
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          />
        )}
      </body>
    </html>
  );
}
