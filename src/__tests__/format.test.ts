import { describe, expect, it } from "vitest";
import { calculateSavings, createOutputFilename, formatBytes } from "@/lib/format";

describe("formatBytes", () => {
  it("returns 0 B for zero", () => {
    expect(formatBytes(0)).toBe("0 B");
  });

  it("returns 0 B for negative or NaN", () => {
    expect(formatBytes(-100)).toBe("0 B");
    expect(formatBytes(Number.NaN)).toBe("0 B");
  });

  it("returns whole bytes for sub-KB values", () => {
    expect(formatBytes(1)).toBe("1 B");
    expect(formatBytes(1023)).toBe("1023 B");
  });

  it("formats KB with one decimal under 10", () => {
    expect(formatBytes(1024)).toBe("1.0 KB");
    expect(formatBytes(1536)).toBe("1.5 KB");
  });

  it("drops decimals at or above 10", () => {
    expect(formatBytes(20 * 1024)).toBe("20 KB");
  });

  it("formats MB and GB", () => {
    expect(formatBytes(1024 * 1024)).toBe("1.0 MB");
    expect(formatBytes(1.5 * 1024 * 1024 * 1024)).toBe("1.5 GB");
  });
});

describe("calculateSavings", () => {
  it("returns 0 when original is zero or negative", () => {
    expect(calculateSavings(0, 100)).toBe(0);
    expect(calculateSavings(-1, 100)).toBe(0);
  });

  it("returns 0 when compressed is larger than original", () => {
    expect(calculateSavings(100, 200)).toBe(0);
  });

  it("returns rounded percentage savings", () => {
    expect(calculateSavings(100, 75)).toBe(25);
    expect(calculateSavings(1000, 333)).toBe(67);
  });

  it("returns 100 when compressed is zero", () => {
    expect(calculateSavings(100, 0)).toBe(100);
  });
});

describe("createOutputFilename", () => {
  it("swaps the extension", () => {
    expect(createOutputFilename("photo.jpg", "webp")).toBe("photo-compressed.webp");
  });

  it("appends suffix when no extension", () => {
    expect(createOutputFilename("photo", "jpeg")).toBe("photo-compressed.jpeg");
  });

  it("only strips the last extension on multi-dot names", () => {
    expect(createOutputFilename("my.photo.png", "avif")).toBe(
      "my.photo-compressed.avif",
    );
  });

  it("falls back to 'image' when filename is empty", () => {
    expect(createOutputFilename("", "jpeg")).toBe("image-compressed.jpeg");
  });
});
