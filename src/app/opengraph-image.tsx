import { ImageResponse } from "next/og";
import { VERTEX_PATH } from "@/components/brand/vertex-path";

export const alt = "DXL Solutions: brands, products and growth for ambitious companies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#07070c",
          backgroundImage:
            "radial-gradient(circle at 92% 0%, rgba(32,86,171,0.85) 0%, rgba(32,86,171,0) 55%), radial-gradient(circle at 0% 100%, rgba(77,124,255,0.35) 0%, rgba(77,124,255,0) 45%)",
          color: "#f5f6fb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 1024 1024">
            <path d={VERTEX_PATH} fill="#f5f6fb" fillRule="evenodd" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -1 }}>DXL</div>
            <div style={{ fontSize: 18, letterSpacing: 6, color: "#a6abc2" }}>SOLUTIONS</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -4, display: "flex", flexWrap: "wrap", maxWidth: 1000 }}>
            We build brands, products and growth for ambitious companies.
          </div>
          <div style={{ marginTop: 32, display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#a6abc2" }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#ff6a3d" }} />
            Karachi, Pakistan. Working with the UK, the Gulf, the US and Pakistan.
          </div>
        </div>
      </div>
    ),
    size
  );
}
