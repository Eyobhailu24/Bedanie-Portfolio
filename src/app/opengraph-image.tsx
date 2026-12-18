import { ImageResponse } from "next/og";
export const alt = "Bedanie G. Bulty, PhD | Turning data into discovery.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#080f1e",
        color: "#e7effb",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "65px 80px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 15,
          fontSize: 20,
          letterSpacing: 3,
          color: "#69ccff",
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 10,
            background: "#69ccff",
          }}
        />
        BEDANIE G. BULTY, PhD
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          fontWeight: 700,
          letterSpacing: -4,
          lineHeight: 1.08,
        }}
      >
        <span>Turning data</span>
        <span style={{ color: "#69ccff" }}>into discovery.</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 25,
          borderTop: "1px solid #22344e",
          fontSize: 20,
          color: "#a4b5cd",
        }}
      >
        <span>Statistics / Machine learning / Research</span>
        <span>Lincoln University, Missouri</span>
      </div>
    </div>,
    size,
  );
}
