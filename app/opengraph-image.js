import { ImageResponse } from "next/og";

export const alt = "Eisha — Software Engineer · Full-Stack Web Developer";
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
          justifyContent: "space-between",
          background: "#0a0a0a",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            color: "#f0c000",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          Full-Stack Software Engineer
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#ededed",
              fontSize: 128,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -2,
            }}
          >
            I build fast, reliable
          </div>
          <div
            style={{
              display: "flex",
              color: "#f0c000",
              fontSize: 128,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            web applications.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#8f8f8f",
            fontSize: 30,
          }}
        >
          <span style={{ color: "#ededed", fontWeight: 700 }}>Eisha</span>
          <span>React · Next.js · Node · MongoDB</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
