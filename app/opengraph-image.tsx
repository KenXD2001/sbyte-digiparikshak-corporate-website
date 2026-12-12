import { ImageResponse } from "next/og";

export const alt = "Digi Parikshak — Secure Examinations & Assessments at Scale";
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
          justifyContent: "center",
          padding: "72px 88px",
          backgroundColor: "#FFFFFF",
          backgroundImage:
            "linear-gradient(to right, rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 20,
              backgroundColor: "#2563EB",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: "-2px",
            }}
          >
            DP
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 800, color: "#102A56", letterSpacing: "-0.5px" }}>
              Digi Parikshak
            </span>
            <span
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: "#1D5FD1",
                letterSpacing: "3px",
                textTransform: "uppercase",
                marginTop: 6,
              }}
            >
              Secure Examinations
            </span>
          </div>
        </div>

        <div
          style={{
            marginTop: 52,
            fontSize: 64,
            lineHeight: 1.08,
            fontWeight: 800,
            color: "#0F172A",
            letterSpacing: "-1.5px",
            maxWidth: 980,
          }}
        >
          Conduct secure examinations &amp; assessments at scale
        </div>

        <div style={{ marginTop: 30, fontSize: 26, color: "#475569", maxWidth: 920, lineHeight: 1.4 }}>
          Online, offline &amp; hybrid — delivery, AI proctoring, evaluation and results.
        </div>

        <div
          style={{
            marginTop: 44,
            display: "flex",
            gap: 14,
            fontSize: 20,
            fontWeight: 700,
            color: "#1D5FD1",
          }}
        >
          <span style={{ border: "2px solid #BFDBFE", borderRadius: 999, padding: "10px 22px", backgroundColor: "#EFF6FF" }}>
            8+ years
          </span>
          <span style={{ border: "2px solid #BFDBFE", borderRadius: 999, padding: "10px 22px", backgroundColor: "#FFFFFF" }}>
            20 Lakh+ candidates
          </span>
          <span style={{ border: "2px solid #BFDBFE", borderRadius: 999, padding: "10px 22px", backgroundColor: "#FFFFFF" }}>
            145+ cities
          </span>
          <span style={{ border: "2px solid #BFDBFE", borderRadius: 999, padding: "10px 22px", backgroundColor: "#FFFFFF" }}>
            1,000+ centres
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
