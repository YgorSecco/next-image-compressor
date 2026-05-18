import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Compress — private image compressor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #0f0b1a 0%, #1a1528 60%, #221c32 100%)",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          color: "#fafafa",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            fontSize: 28,
            color: "#9966FF",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          secco.tech
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 130,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            marginTop: 24,
            color: "#fafafa",
          }}
        >
          Compress
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            color: "#a1a1aa",
            marginTop: 28,
            maxWidth: 880,
            lineHeight: 1.25,
          }}
        >
          Free private image compressor.
          <br />
          JPEG · PNG · WebP · AVIF — all in your browser.
        </div>
        <div
          style={{
            display: "flex",
            gap: 18,
            marginTop: 48,
          }}
        >
          {["Browser-only", "No upload", "Free forever", "No account"].map(
            (chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 22px",
                  borderRadius: 9999,
                  border: "1px solid rgba(123, 63, 228, 0.4)",
                  background: "rgba(123, 63, 228, 0.12)",
                  color: "#9966FF",
                  fontSize: 22,
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {chip}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
