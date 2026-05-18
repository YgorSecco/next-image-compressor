export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQ: FaqEntry[] = [
  {
    question: "Are my images uploaded to a server?",
    answer:
      "No. Compress runs entirely inside your browser via a Web Worker. Image bytes never leave your device — nothing is sent to our servers, no analytics tracker sees your files.",
  },
  {
    question: "Which image formats are supported?",
    answer:
      "JPEG, PNG, WebP, and AVIF are supported for both input and output. The encoders are open-source WebAssembly ports of the Squoosh project codecs.",
  },
  {
    question: "Is there a file size or batch limit?",
    answer:
      "No artificial limits. The only constraint is how much memory your browser and device can comfortably allocate. Very large batches may slow the tab; compression itself runs off the main thread, so the UI stays responsive.",
  },
  {
    question: "Is Compress really free?",
    answer:
      "Yes — no account, no payment, no subscription, no usage credits. Compress is open source. It is intended to remain free for as long as it is available.",
  },
  {
    question: "How is this different from Squoosh, TinyPNG, or other compressors?",
    answer:
      "TinyPNG and similar tools upload your images to their servers. Squoosh runs locally but is no longer actively developed. Compress is a focused, browser-only successor: the same Squoosh codec lineage, with multilingual UI, batch downloads, and zero upload.",
  },
];
