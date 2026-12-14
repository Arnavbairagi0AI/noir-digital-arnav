import { ImageResponse } from "next/og";
export const runtime = "edge";
export const alt = "Arnav Bairagi — NOIR / DIGITAL";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", background: "#101010", color: "#fff", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 5 }}><span>ARNAV BAIRAGI®</span><span style={{ color: "#C6FF3D" }}>NOIR / DIGITAL®</span></div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 1.02, fontWeight: 700, letterSpacing: -5 }}><span>THINKING IN CODE.</span><span>BUILDING WHAT&apos;S NEXT<span style={{ color: "#C6FF3D" }}>.</span></span></div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 3, color: "#999" }}><span>INDEPENDENT DEVELOPER / CSE × AI & ML</span><span>01 — PORTFOLIO</span></div>
    </div>,
    size
  );
}
