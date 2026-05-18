export type CompressionStatus = "pending" | "compressing" | "complete" | "failed";

export type OutputFormat = "jpeg" | "png" | "webp" | "avif";

export interface SelectedImage {
  id: string;
  file: File;
  name: string;
  type: string;
  originalSize: number;
  previewUrl: string;
  status: CompressionStatus;
  error?: string;
  result?: CompressedImageResult;
}

export interface CompressedImageResult {
  blob: Blob;
  downloadUrl: string;
  compressedSize: number;
  outputFormat: OutputFormat;
  savingsPercent: number;
  outputFilename: string;
}

export interface CompressionRequest {
  id: string;
  buffer: ArrayBuffer;
  sourceType: string;
  outputFormat: OutputFormat;
  quality: number;
}

export interface CompressionResponse {
  id: string;
  ok: boolean;
  buffer?: ArrayBuffer;
  error?: string;
}
