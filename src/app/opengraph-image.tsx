import { ImageResponse } from "next/og";

export const alt = "Liam Mo: things I've built";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f4f1ea", color: "#17130f" }}>
        <div style={{ display: "flex", fontSize: 40 }}>Liam Mo</div>
        <div style={{ display: "flex", fontSize: 140, letterSpacing: -5, lineHeight: 1 }}>Things I&apos;ve built.</div>
        <div style={{ display: "flex", height: 28, background: "#b63d0c" }} />
      </div>
    ),
    size,
  );
}
