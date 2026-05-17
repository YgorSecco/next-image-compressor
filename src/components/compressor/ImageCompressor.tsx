"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useDictionary } from "@/components/providers/LanguageProvider";
import { Dropzone } from "./Dropzone";
import { ImageThumbnail } from "./ImageThumbnail";
import { CompressionControls } from "./CompressionControls";
import { CompressionResultCard } from "./CompressionResultCard";
import type { OutputFormat, SelectedImage } from "@/lib/compression/types";
import { compressFile } from "@/lib/compression/client";

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function ImageCompressor() {
  const dict = useDictionary();
  const [images, setImages] = useState<SelectedImage[]>([]);
  const [quality, setQuality] = useState(75);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("jpeg");
  const [isBusy, setIsBusy] = useState(false);
  const [doneCount, setDoneCount] = useState(0);

  // Track all object URLs in a ref so we can revoke them on unmount even if state has changed.
  const urlsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      urls.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {}
      });
      urls.clear();
    };
  }, []);

  const trackUrl = useCallback((url: string) => {
    urlsRef.current.add(url);
  }, []);

  const revokeUrl = useCallback((url: string | undefined) => {
    if (!url) return;
    try {
      URL.revokeObjectURL(url);
    } catch {}
    urlsRef.current.delete(url);
  }, []);

  const handleFiles = useCallback(
    (files: File[]) => {
      setImages((prev) => {
        const added: SelectedImage[] = files.map((file) => {
          const previewUrl = URL.createObjectURL(file);
          trackUrl(previewUrl);
          return {
            id: newId(),
            file,
            name: file.name,
            type: file.type,
            originalSize: file.size,
            previewUrl,
            status: "pending",
          };
        });
        return [...prev, ...added];
      });
    },
    [trackUrl],
  );

  const handleRemove = useCallback(
    (id: string) => {
      setImages((prev) => {
        const target = prev.find((i) => i.id === id);
        if (target) {
          revokeUrl(target.previewUrl);
          revokeUrl(target.result?.downloadUrl);
        }
        return prev.filter((i) => i.id !== id);
      });
    },
    [revokeUrl],
  );

  const handleClearAll = useCallback(() => {
    setImages((prev) => {
      prev.forEach((i) => {
        revokeUrl(i.previewUrl);
        revokeUrl(i.result?.downloadUrl);
      });
      return [];
    });
    setDoneCount(0);
  }, [revokeUrl]);

  const handleCompress = useCallback(async () => {
    if (images.length === 0 || isBusy) return;
    setIsBusy(true);
    setDoneCount(0);

    // Mark all pending images as compressing.
    setImages((prev) =>
      prev.map((img) =>
        img.status === "complete"
          ? img
          : { ...img, status: "compressing", error: undefined, result: undefined },
      ),
    );

    const snapshot = images.filter((i) => i.status !== "complete");
    let completed = 0;

    await Promise.allSettled(
      snapshot.map(async (img) => {
        try {
          const result = await compressFile(img.file, { quality, outputFormat });
          trackUrl(result.downloadUrl);
          setImages((prev) =>
            prev.map((i) => (i.id === img.id ? { ...i, status: "complete", result } : i)),
          );
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          setImages((prev) =>
            prev.map((i) =>
              i.id === img.id ? { ...i, status: "failed", error: message } : i,
            ),
          );
        } finally {
          completed += 1;
          setDoneCount(completed);
        }
      }),
    );

    setIsBusy(false);
  }, [images, isBusy, quality, outputFormat, trackUrl]);

  const completedResults = images.filter(
    (i) => i.status === "complete" || i.status === "failed",
  );
  const total = images.length;

  return (
    <section
      aria-labelledby="compressor-heading"
      className="rounded-2xl border border-border bg-surface p-5 md:p-8 space-y-6"
    >
      <h2 id="compressor-heading" className="sr-only">
        {dict.compressor.dropPrimary}
      </h2>

      <Dropzone onFiles={handleFiles} />

      {total > 0 ? (
        <>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="text-xs font-mono text-text-muted"
          >
            {isBusy ? dict.compressor.progress(doneCount, total) : null}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {images.map((image) => (
              <ImageThumbnail key={image.id} image={image} onRemove={handleRemove} />
            ))}
          </div>

          <CompressionControls
            quality={quality}
            outputFormat={outputFormat}
            hasImages={total > 0}
            isBusy={isBusy}
            onQualityChange={setQuality}
            onFormatChange={setOutputFormat}
            onCompress={handleCompress}
            onClearAll={handleClearAll}
          />

          {completedResults.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {completedResults.map((img) => (
                <CompressionResultCard key={img.id} image={img} />
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="text-center text-sm text-text-muted">
          {dict.compressor.noImagesYet}
        </p>
      )}
    </section>
  );
}
