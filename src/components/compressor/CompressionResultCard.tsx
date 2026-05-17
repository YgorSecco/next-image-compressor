"use client";

import { Download } from "lucide-react";
import { useDictionary } from "@/components/providers/LanguageProvider";
import { formatBytes } from "@/lib/format";
import type { SelectedImage } from "@/lib/compression/types";

export function CompressionResultCard({ image }: { image: SelectedImage }) {
  const dict = useDictionary();

  if (image.status === "failed") {
    return (
      <div className="rounded-xl border border-danger/30 bg-danger/10 p-4">
        <p className="text-xs font-medium text-text-high-contrast truncate" title={image.name}>
          {image.name}
        </p>
        <p className="mt-2 text-xs text-danger">
          {dict.compressor.errorPrefix} {image.error}
        </p>
      </div>
    );
  }

  const r = image.result;
  if (!r) return null;

  return (
    <div className="rounded-xl border border-border bg-surface-elevated p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-text-high-contrast truncate" title={image.name}>
          {image.name}
        </p>
        <span className="shrink-0 inline-flex items-center rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[0.65rem] font-mono uppercase tracking-wider text-success">
          {dict.compressor.savings(r.savingsPercent)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs font-mono">
        <div>
          <p className="text-text-muted uppercase tracking-wider text-[0.65rem]">
            {dict.compressor.originalSize}
          </p>
          <p className="text-text">{formatBytes(image.originalSize)}</p>
        </div>
        <div>
          <p className="text-text-muted uppercase tracking-wider text-[0.65rem]">
            {dict.compressor.compressedSize}
          </p>
          <p className="text-text">{formatBytes(r.compressedSize)}</p>
        </div>
      </div>

      <a
        href={r.downloadUrl}
        download={r.outputFilename}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent hover:text-white transition-colors"
      >
        <Download size={14} aria-hidden />
        {dict.compressor.download}
      </a>
    </div>
  );
}
