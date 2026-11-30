import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}: ${SITE.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: 96,
          display: "flex",
          flexDirection: "column",
          background: "#F5F4F0",
          color: "#1C1B19",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 56, lineHeight: 1.15, fontWeight: 500, letterSpacing: "-0.02em" }}>
          {SITE.name}
        </div>
        <div
          style={{
            marginTop: 24,
            maxWidth: 720,
            fontSize: 28,
            lineHeight: 1.15,
            fontWeight: 400,
            color: "#67655F",
          }}
        >
          {SITE.description}
        </div>
      </div>
    ),
    { ...size }
  );
}
