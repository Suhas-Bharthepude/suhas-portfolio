import { ImageResponse } from "next/og";

// Image metadata
export const alt =
  "Suhas Bharthepude — CS + Business at Northeastern, ML systems and full-stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// On-brand amber terminal OG card. Flat, high-contrast, no gradients/glow.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          padding: "80px",
          fontFamily: "monospace",
        }}
      >
        {/* terminal prompt line */}
        <div style={{ display: "flex", fontSize: 30, color: "#8a8681" }}>
          visitor@suhas:~$ whoami
        </div>

        {/* name + amber block cursor */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 28,
          }}
        >
          <div style={{ fontSize: 92, fontWeight: 800, color: "#e8e6e1" }}>
            Suhas Bharthepude
          </div>
          <div
            style={{
              width: 40,
              height: 92,
              backgroundColor: "#ffb000",
              marginLeft: 24,
            }}
          />
        </div>

        {/* subtitle */}
        <div style={{ display: "flex", fontSize: 30, color: "#8a8681", marginTop: 28 }}>
          cs + business @ northeastern // ml systems and full-stack
        </div>
      </div>
    ),
    { ...size },
  );
}
