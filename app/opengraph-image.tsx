import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Samarth Suthar — Building Retrieval-Augmented Systems at the Edge of Healthcare and Embedded Intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#fbfaf6",
          color: "#14110d",
          display: "flex",
          flexDirection: "column",
          padding: "70px 80px",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 22,
            color: "#4a443c",
          }}
        >
          <span
            style={{
              background: "#14110d",
              color: "#fbfaf6",
              padding: "4px 10px",
              borderRadius: 3,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            arXiv
          </span>
          <span>arXiv:2026.0519v3 [cs.AI] · 19 May 2026</span>
        </div>

        <div
          style={{
            marginTop: 50,
            fontSize: 60,
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: -1,
            display: "flex",
          }}
        >
          Building Retrieval-Augmented Systems at the Edge of Healthcare and Embedded
          Intelligence
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            fontStyle: "italic",
            color: "#4a443c",
            display: "flex",
          }}
        >
          A working portfolio of a final-year Computer Engineering student exploring
          practical applications of LLMs, RAG, and computer vision.
        </div>

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 22,
            color: "#4a443c",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontWeight: 600, color: "#14110d", fontSize: 30 }}>
              Samarth Suthar
            </div>
            <div style={{ marginTop: 4 }}>
              eInfochips · AI-Studio  ·  VSITR Kadi
            </div>
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 18,
              color: "#7a7368",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            DOI · 10.48550/s.suthar.2026
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
