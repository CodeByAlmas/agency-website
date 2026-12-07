import { ImageResponse } from "next/og";
import { site } from "@/config/site";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", color: "#e5283c", fontSize: 32, fontWeight: 800 }}>{site.mark}</div>,
    size,
  );
}
