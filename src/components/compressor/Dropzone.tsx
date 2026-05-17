"use client";

import { useCallback, useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { useDictionary } from "@/components/providers/LanguageProvider";

interface DropzoneProps {
  onFiles: (files: File[]) => void;
}

const SUPPORTED_PREFIXES = ["image/"];

function isImage(file: File): boolean {
  return SUPPORTED_PREFIXES.some((p) => file.type.startsWith(p));
}

export function Dropzone({ onFiles }: DropzoneProps) {
  const dict = useDictionary();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [rejectedNote, setRejectedNote] = useState<string | null>(null);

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

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openPicker}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPicker();
        }
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={onDrop}
      aria-label={dict.compressor.dropPrimary}
      className={`group relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-surface px-6 py-12 md:py-16 text-center cursor-pointer transition-all ${
        isDragOver ? "dropzone-active" : "hover:border-accent/40"
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent">
        <ImagePlus size={20} aria-hidden />
      </div>
      <p className="font-heading text-xl md:text-2xl text-text-high-contrast">
        {isDragOver ? dict.compressor.dropActive : dict.compressor.dropPrimary}
      </p>
      <p className="max-w-md text-sm text-text-muted">{dict.compressor.dropSecondary}</p>
      <span className="mt-2 inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-mono uppercase tracking-[0.2em] text-accent">
        {dict.compressor.chooseFiles}
      </span>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) accept(e.target.files);
          // Reset so picking the same file twice still fires onChange.
          e.target.value = "";
        }}
      />
      {rejectedNote && (
        <p role="status" aria-live="polite" className="mt-2 text-xs text-danger">
          {rejectedNote}
        </p>
      )}
    </div>
  );
}
