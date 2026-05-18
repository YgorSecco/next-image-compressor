import { SITE_URL } from "@/lib/constants";

interface JsonLdBase {
  "@context": "https://schema.org";
  "@type": string;
}

export function websiteLd(): JsonLdBase & Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Compress",
    url: SITE_URL,
    description:
      "Compress JPEG, PNG, WebP and AVIF images privately in your browser. Free, unlimited, no upload, no account.",
    inLanguage: "en",
  };
}

export function organizationLd(opts: {
  name: string;
  sameAs?: string[];
}): JsonLdBase & Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: opts.name,
    url: SITE_URL,
    ...(opts.sameAs && opts.sameAs.length > 0 ? { sameAs: opts.sameAs } : {}),
  };
}

export function webApplicationLd(): JsonLdBase & Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Compress",
    url: SITE_URL,
    description:
      "Private browser-based image compressor for JPEG, PNG, WebP, and AVIF. Runs entirely in your browser via WebAssembly codecs in a Web Worker.",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any (browser)",
    browserRequirements: "Requires JavaScript and WebAssembly support.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Local-only compression — no upload",
      "Supports JPEG, PNG, WebP, and AVIF",
      "Adjustable quality (1–100)",
      "Web Worker pipeline keeps the UI responsive",
      "No account, no payment, no usage limits",
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function breadcrumbLd(
  items: BreadcrumbItem[],
): JsonLdBase & Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item.startsWith("http") ? entry.item : `${SITE_URL}${entry.item}`,
    })),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function faqLd(items: FaqEntry[]): JsonLdBase & Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}
