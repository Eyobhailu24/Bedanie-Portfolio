import { ImageResponse } from "next/og";
import { getSnapshot } from "@/lib/portfolio-store";
import { translate } from "@/lib/portfolio-schema";
export const dynamic = "force-dynamic";
export const alt = "Research portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const { data } = await getSnapshot();
  const accent = data.settings.darkAccent;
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
          fontSize: 21,
          letterSpacing: 3,
          color: accent,
        }}
      >
        {data.profile.name}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
          lineHeight: 1.1,
        }}
      >
        <span>{translate(data, "Turning data")}</span>
        <span style={{ color: accent }}>
          {translate(data, "into ")}
          {translate(data, "discovery.")}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 25,
          borderTop: "1px solid #22344e",
          fontSize: 19,
          color: "#a4b5cd",
        }}
      >
        <span>{data.profile.title}</span>
        <span>{data.profile.location}</span>
      </div>
    </div>,
    size,
  );
}
