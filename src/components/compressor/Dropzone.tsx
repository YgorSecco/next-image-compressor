"use client";

import { useCallback, useRef, useState } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { useDictionary } from "@/components/providers/LanguageProvider";
import { ImageThumbnail } from "./ImageThumbnail";
import type { SelectedImage } from "@/lib/compression/types";

interface DropzoneProps {
  onFiles: (files: File[]) => void;
  images: SelectedImage[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

const SUPPORTED_PREFIXES = ["image/"];

function isImage(file: File): boolean {
  return SUPPORTED_PREFIXES.some((p) => file.type.startsWith(p));
}

export function Dropzone({ onFiles, images, onRemove, onClearAll }: DropzoneProps) {
  const dict = useDictionary();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [rejectedNote, setRejectedNote] = useState<string | null>(null);

  const hasImages = images.length > 0;

  const accept = useCallback(
    (files: FileList | File[]) => {
      const list = Array.from(files);
      const good = list.filter(isImage);
      const rejected = list.length - good.length;
      if (good.length > 0) onFiles(good);
      setRejectedNote(rejected > 0 ? dict.compressor.invalidType : null);
    },
    [onFiles, dict.compressor.invalidType],
  );

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      if (e.dataTransfer?.files) accept(e.dataTransfer.files);
    },
    [accept],
  );

  const openPicker = useCallback(() => inputRef.current?.click(), []);

  // Empty state acts as a single button. Populated state is a passive drop region;
  // explicit toolbar buttons handle picker/clear.
  const emptyStateHandlers = !hasImages
    ? {
        role: "button" as const,
        tabIndex: 0,
        onClick: openPicker,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPicker();
          }
        },
        "aria-label": dict.compressor.dropPrimary,
      }
    : {};

  return (
    <div
      {...emptyStateHandlers}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={onDrop}
      className={`relative rounded-2xl border-2 border-dashed border-border bg-surface transition-all ${
        hasImages ? "p-4 md:p-5" : "px-6 py-12 md:py-16 cursor-pointer"
      } ${isDragOver ? "dropzone-active" : "hover:border-accent/40"}`}
    >
      {!hasImages ? (
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent">
            <ImagePlus size={20} aria-hidden />
          </div>
          <p className="font-heading text-xl md:text-2xl text-text-high-contrast">
            {isDragOver ? dict.compressor.dropActive : dict.compressor.dropPrimary}
          </p>
          <p className="max-w-md text-sm text-text-muted">
            {dict.compressor.dropSecondary}
          </p>
          <span className="mt-2 inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-mono uppercase tracking-[0.2em] text-accent">
            {dict.compressor.chooseFiles}
          </span>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-end gap-2 mb-4">
            <button
              type="button"
              onClick={openPicker}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-mono uppercase tracking-[0.2em] text-accent hover:bg-accent hover:text-white transition-colors"
            >
              <Plus size={12} aria-hidden />
              {dict.compressor.chooseFiles}
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-danger/40 bg-danger/10 px-3 py-1 text-xs font-mono uppercase tracking-[0.2em] text-danger hover:bg-danger hover:text-white transition-colors"
            >
              <Trash2 size={12} aria-hidden />
              {dict.compressor.clearAll}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {images.map((image) => (
              <ImageThumbnail key={image.id} image={image} onRemove={onRemove} />
            ))}
          </div>
        </>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        aria-label={dict.compressor.dropPrimary}
        className="hidden"
        onChange={(e) => {
          if (e.target.files) accept(e.target.files);
          // Reset so picking the same file twice still fires onChange.
          e.target.value = "";
        }}
      />
      {rejectedNote && (
        <p
          role="status"
          aria-live="polite"
          className={`text-xs text-danger ${hasImages ? "mt-3" : "mt-2 text-center"}`}
        >
          {rejectedNote}
        </p>
      )}
    </div>
  );
}
