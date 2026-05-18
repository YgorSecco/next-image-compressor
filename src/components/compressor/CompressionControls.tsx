"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useDictionary } from "@/components/providers/LanguageProvider";
import type { OutputFormat } from "@/lib/compression/types";

interface CompressionControlsProps {
  quality: number;
  outputFormat: OutputFormat;
  hasImages: boolean;
  isBusy: boolean;
  onQualityChange: (value: number) => void;
  onFormatChange: (value: OutputFormat) => void;
  onCompress: () => void;
}

const FORMAT_OPTIONS: OutputFormat[] = ["jpeg", "png", "webp", "avif"];

export function CompressionControls({
  quality,
  outputFormat,
  hasImages,
  isBusy,
  onQualityChange,
  onFormatChange,
  onCompress,
}: CompressionControlsProps) {
  const dict = useDictionary();

  return (
    <div className="rounded-xl border border-border bg-surface p-5 md:p-6 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="quality"
              className="text-xs font-mono uppercase tracking-[0.2em] text-text-muted"
            >
              {dict.compressor.quality}
            </label>
            <span
              aria-live="polite"
              className="text-xs font-mono text-accent tabular-nums"
            >
              {dict.compressor.qualityValue(quality)}
            </span>
          </div>
          <input
            id="quality"
            type="range"
            min={1}
            max={100}
            step={1}
            value={quality}
            onChange={(e) => onQualityChange(Number(e.target.value))}
            disabled={isBusy}
            className="w-full accent-accent cursor-pointer"
          />
        </div>

        <div>
          <label
            htmlFor="output-format"
            className="block mb-2 text-xs font-mono uppercase tracking-[0.2em] text-text-muted"
          >
            {dict.compressor.outputFormat}
          </label>
          <select
            id="output-format"
            value={outputFormat}
            onChange={(e) => onFormatChange(e.target.value as OutputFormat)}
            disabled={isBusy}
            className="w-full rounded-md border border-border bg-surface-elevated px-3 py-2 text-sm text-text hover:border-accent/40 transition-colors cursor-pointer"
          >
            {FORMAT_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {dict.compressor.formats[f]}
                {f === "avif" ? ` · ${dict.compressor.avifBadge}` : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end pt-2 border-t border-border">
        <button
          type="button"
          onClick={onCompress}
          disabled={!hasImages || isBusy}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isBusy ? (
            <Loader2 size={14} className="animate-spin" aria-hidden />
          ) : (
            <Sparkles size={14} aria-hidden />
          )}
          {isBusy ? dict.compressor.compressing : dict.compressor.compress}
        </button>
      </div>
    </div>
  );
}
