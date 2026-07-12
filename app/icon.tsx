import { ImageResponse } from "next/og";

// Favicon: amber terminal prompt on near-black. Next.js serves this as the icon.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          color: "#ffb000",
          fontSize: 22,
          fontWeight: 800,
          fontFamily: "monospace",
          letterSpacing: -1,
        }}
      >
        {">_"}
      </div>
    ),
    { ...size },
  );
}
