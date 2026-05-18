export type Locale =
  | "en"
  | "zh"
  | "hi"
  | "es"
  | "fr"
  | "ar"
  | "bn"
  | "pt"
  | "ru"
  | "ur"
  | "id"
  | "de"
  | "ja"
  | "sw"
  | "tr"
  | "vi";

export interface Dictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
    howItWorksTitle: string;
    howItWorksDescription: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    chips: {
      browserOnly: string;
      noUpload: string;
      freeForever: string;
      noRegistration: string;
    };
    overview: string;
  };
  ads: {
    label: string;
    placeholder: string;
  };
  compressor: {
    dropPrimary: string;
    dropSecondary: string;
    dropActive: string;
    chooseFiles: string;
    invalidType: string;
    largeWarning: string;
    statusPending: string;
    statusCompressing: string;
    statusComplete: string;
    statusFailed: string;
    removeImage: (name: string) => string;
    quality: string;
    qualityValue: (value: number) => string;
    outputFormat: string;
    formats: {
      jpeg: string;
      png: string;
      webp: string;
      avif: string;
    };
    avifBadge: string;
    compress: string;
    compressing: string;
    clearAll: string;
    download: string;
    downloadAll: string;
    fallbackPreview: string;
    progress: (done: number, total: number) => string;
    originalSize: string;
    compressedSize: string;
    savings: (percent: number) => string;
    errorPrefix: string;
    noImagesYet: string;
  };
  privacySection: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
    cards: Array<{ title: string; body: string }>;
  };
  freeSection: {
    eyebrow: string;
    heading: string;
    body: string;
    chips: string[];
    disclaimer: string;
  };
  footer: {
    brand: string;
    siteLinkLabel: string;
    privacy: string;
    terms: string;
    howItWorks: string;
    github: string;
    linkedin: string;
    languageLabel: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    intro: string;
    simpleTitle: string;
    simpleBody: string[];
    technicalTitle: string;
    technicalIntro: string;
    codecs: Array<{ name: string; description: string }>;
    technicalAfter: string[];
    openSourceTitle: string;
    openSourceBody: string;
    viewOnGitHub: string;
  };
  legal: {
    privacyHeading: string;
    privacyIntro: string;
    privacySections: Array<{ title: string; body: string }>;
    privacyDisclaimer: string;
    termsHeading: string;
    termsIntro: string;
    termsSections: Array<{ title: string; body: string }>;
    termsDisclaimer: string;
  };
  theme: {
    toggleLight: string;
    toggleDark: string;
  };
}
