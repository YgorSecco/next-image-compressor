/// <reference lib="webworker" />

import decodeJpeg from "@jsquash/jpeg/decode";
import encodeJpeg from "@jsquash/jpeg/encode";
import decodePng from "@jsquash/png/decode";
import encodePng from "@jsquash/png/encode";
import decodeWebp from "@jsquash/webp/decode";
import encodeWebp from "@jsquash/webp/encode";

// AVIF encoder/decoder are dynamically imported below. @jsquash/avif's encoder
// spawns its own multithreaded worker, which forms a webpack chunk cycle if
// imported at the top level of this worker module.

import type { CompressionRequest, CompressionResponse, OutputFormat } from "./types";

declare const self: DedicatedWorkerGlobalScope;

async function decode(buffer: ArrayBuffer, sourceType: string): Promise<ImageData> {
  const type = sourceType.toLowerCase();
  let decoded: ImageData | null = null;
  if (type.includes("jpeg") || type.includes("jpg")) {
    decoded = await decodeJpeg(buffer);
  } else if (type.includes("png")) {
    decoded = await decodePng(buffer);
  } else if (type.includes("webp")) {
    decoded = await decodeWebp(buffer);
  } else if (type.includes("avif")) {
    const { default: decodeAvif } = await import("@jsquash/avif/decode");
    decoded = await decodeAvif(buffer);
  } else {
    // Last-resort try-all: jpeg, png, webp.
    try {
      decoded = await decodeJpeg(buffer);
    } catch {}
    if (!decoded) {
      try {
        decoded = await decodePng(buffer);
      } catch {}
    }
    if (!decoded) {
      decoded = await decodeWebp(buffer);
    }
  }
  if (!decoded) {
    throw new Error(`Could not decode image (${sourceType || "unknown type"})`);
  }
  return decoded;
}

async function encode(imageData: ImageData, format: OutputFormat, quality: number): Promise<ArrayBuffer> {
  const clampedQuality = Math.max(1, Math.min(100, Math.round(quality)));
  if (format === "jpeg") {
    return encodeJpeg(imageData, { quality: clampedQuality });
  }
  if (format === "webp") {
    return encodeWebp(imageData, { quality: clampedQuality });
  }
  if (format === "png") {
    // PNG is lossless; quality is ignored.
    return encodePng(imageData);
  }
  const { default: encodeAvif } = await import("@jsquash/avif/encode");
  return encodeAvif(imageData, { quality: clampedQuality });
}

self.onmessage = async (event: MessageEvent<CompressionRequest>) => {
  const { id, buffer, sourceType, outputFormat, quality } = event.data;
  try {
    const imageData = await decode(buffer, sourceType);
    const out = await encode(imageData, outputFormat, quality);
    const response: CompressionResponse = { id, ok: true, buffer: out };
    self.postMessage(response, [out]);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const response: CompressionResponse = { id, ok: false, error: message };
    self.postMessage(response);
  }
};

export {};
