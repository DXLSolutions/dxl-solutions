import { ImageResponse } from "next/og";
import { VERTEX_PATH } from "@/components/brand/vertex-path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#07070c" }}>
        <svg width="132" height="132" viewBox="0 0 1024 1024">
          <path d={VERTEX_PATH} fill="#f5f6fb" fillRule="evenodd" />
        </svg>
      </div>
    ),
    size
  );
}
