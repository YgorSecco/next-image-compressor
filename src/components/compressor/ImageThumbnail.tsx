"use client";

import { useState } from "react";
import { ImageOff, Trash2 } from "lucide-react";
import { useDictionary } from "@/components/providers/LanguageProvider";
import { formatBytes } from "@/lib/format";
import type { SelectedImage } from "@/lib/compression/types";

interface ImageThumbnailProps {
  image: SelectedImage;
  onRemove: (id: string) => void;
}

const STATUS_TONE: Record<SelectedImage["status"], string> = {
  pending: "border-border bg-surface text-text-muted",
  compressing: "border-accent/40 bg-accent/10 text-accent",
  complete: "border-success/30 bg-success/10 text-success",
  failed: "border-danger/30 bg-danger/10 text-danger",
};

export function ImageThumbnail({ image, onRemove }: ImageThumbnailProps) {
  const dict = useDictionary();
  const [previewBroken, setPreviewBroken] = useState(false);

  const statusLabel =
    image.status === "pending"
      ? dict.compressor.statusPending
      : image.status === "compressing"
        ? dict.compressor.statusCompressing
        : image.status === "complete"
          ? dict.compressor.statusComplete
          : dict.compressor.statusFailed;

  return (
    <div className="relative rounded-xl border border-border bg-surface-elevated overflow-hidden">
      <button
        type="button"
        onClick={() => onRemove(image.id)}
        aria-label={dict.compressor.removeImage(image.name)}
        className="absolute top-2 end-2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-bg/80 backdrop-blur text-text-muted hover:text-danger hover:bg-bg transition-colors"
      >
        <Trash2 size={14} aria-hidden />
      </button>

      <div className="aspect-square w-full bg-bg/50 flex items-center justify-center">
        {!previewBroken ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.previewUrl}
            alt={image.name}
            className="h-full w-full object-cover"
            onError={() => setPreviewBroken(true)}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-text-muted">
            <ImageOff size={20} aria-hidden />
            <span className="text-xs font-mono">{dict.compressor.fallbackPreview}</span>
          </div>
        )}
      </div>

      <div className="p-3 space-y-1.5">
        <p
          className="text-xs font-medium text-text-high-contrast truncate"
          title={image.name}
        >
          {image.name}
        </p>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.7rem] font-mono text-text-muted">
            {formatBytes(image.originalSize)}
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[0.65rem] font-mono uppercase tracking-wider ${STATUS_TONE[image.status]}`}
          >
            {statusLabel}
          </span>
        </div>
        {image.result && (
          <p className="text-[0.7rem] font-mono text-success">
            {formatBytes(image.result.compressedSize)} ·{" "}
            {dict.compressor.savings(image.result.savingsPercent)}
          </p>
        )}
        {image.status === "failed" && image.error && (
          <p className="text-[0.7rem] text-danger truncate" title={image.error}>
            {dict.compressor.errorPrefix} {image.error}
          </p>
        )}
      </div>
    </div>
  );
}
