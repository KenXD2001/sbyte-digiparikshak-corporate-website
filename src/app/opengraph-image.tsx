import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#122751", padding: "64px 72px" }}>
        <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 3, color: "#8fb0f7" }}>
          {site.name.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, color: "#ffffff", lineHeight: 1.05, maxWidth: 900 }}>
            Examinations, run end to end.
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#c3cfe6", marginTop: 28, maxWidth: 860, lineHeight: 1.4 }}>
            {site.description}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#8fb0f7" }}>{site.url.replace("https://", "")}</div>
      </div>
    ),
    size,
  );
}
