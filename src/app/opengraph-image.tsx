import { ImageResponse } from "next/og";
export const alt = "Bedanie G. Bulty, PhD — Making sense of a complex world.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#f5f4ec",
        color: "#183e30",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "65px 80px",
      }}
    >
      <div style={{ display: "flex", fontSize: 21, letterSpacing: 4 }}>
        BEDANIE G. BULTY, PhD
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 94,
          lineHeight: 1.05,
          fontFamily: "serif",
          maxWidth: 900,
        }}
      >
        Making sense of a complex world.
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #aeb7a7",
          paddingTop: 25,
        }}
      >
        <span style={{ fontSize: 22 }}>
          Statistics · Data Science · Research
        </span>
        <span style={{ fontSize: 18 }}>
          Curiosity. Rigor. Real-world impact.
        </span>
      </div>
    </div>,
    size,
  );
}
