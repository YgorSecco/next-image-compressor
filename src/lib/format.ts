export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";

  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(
    units.length - 1,
    Math.floor(Math.log(bytes) / Math.log(1024)),
  );
  const value = bytes / Math.pow(1024, index);
  const decimals = value >= 10 || index === 0 ? 0 : 1;

  return `${value.toFixed(decimals)} ${units[index]}`;
}

export function calculateSavings(originalSize: number, compressedSize: number): number {
  if (!originalSize || originalSize <= 0) return 0;
  return Math.max(
    0,
    Math.round(((originalSize - compressedSize) / originalSize) * 100),
  );
}

export function createOutputFilename(originalName: string, outputFormat: string): string {
  const base = originalName.replace(/\.[^.]+$/, "") || "image";
  return `${base}-compressed.${outputFormat}`;
}
