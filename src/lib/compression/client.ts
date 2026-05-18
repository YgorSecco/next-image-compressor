"use client";

import type {
  CompressedImageResult,
  CompressionRequest,
  CompressionResponse,
  OutputFormat,
} from "./types";
import { calculateSavings, createOutputFilename } from "@/lib/format";

const FORMAT_MIME: Record<OutputFormat, string> = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

let worker: Worker | null = null;
const pending = new Map<
  string,
  { resolve: (buf: ArrayBuffer) => void; reject: (err: Error) => void }
>();

function getWorker(): Worker {
  if (typeof window === "undefined") {
    throw new Error("Compression worker is only available in the browser.");
  }
  if (worker) return worker;

  worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
  worker.onmessage = (event: MessageEvent<CompressionResponse>) => {
    const { id, ok, buffer, error } = event.data;
    const entry = pending.get(id);
    if (!entry) return;
    pending.delete(id);
    if (ok && buffer) entry.resolve(buffer);
    else entry.reject(new Error(error ?? "Unknown compression error"));
  };
  worker.onerror = (event) => {
    pending.forEach(({ reject }) => reject(new Error(event.message || "Worker error")));
    pending.clear();
  };
  return worker;
}

interface CompressOptions {
  outputFormat: OutputFormat;
  quality: number;
}

export async function compressFile(
  file: File,
  options: CompressOptions,
): Promise<CompressedImageResult> {
  const w = getWorker();
  const buffer = await file.arrayBuffer();
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const compressedBuffer = await new Promise<ArrayBuffer>((resolve, reject) => {
    pending.set(id, { resolve, reject });
    const request: CompressionRequest = {
      id,
      buffer,
      sourceType: file.type,
      outputFormat: options.outputFormat,
      quality: options.quality,
    };
    w.postMessage(request, [buffer]);
  });

  const blob = new Blob([compressedBuffer], { type: FORMAT_MIME[options.outputFormat] });
  const outputFilename = createOutputFilename(file.name, options.outputFormat);

  return {
    blob,
    downloadUrl: URL.createObjectURL(blob),
    compressedSize: blob.size,
    outputFormat: options.outputFormat,
    savingsPercent: calculateSavings(file.size, blob.size),
    outputFilename,
  };
}
