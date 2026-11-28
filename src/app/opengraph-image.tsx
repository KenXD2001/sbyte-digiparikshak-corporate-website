import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brandAssets } from "@/lib/brand";
import { siteConfig } from "@/lib/site";

/** Short supporting line for the card — the full description is too long at
 *  this size, and the card has to stay readable at thumbnail scale. */
const CARD_LINE =
  "Customised examination management for government, private and corporate clients.";

export const alt =
  "Digi Parikshak — customised, end-to-end Examination Management Solutions, from registration to result processing.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Root Open Graph image.
 *
 * Before this, a shared link rendered as a bare URL with no preview — which on
 * LinkedIn and Slack reads as "this site is not finished". The card is
 * generated at build time (no runtime cost) from the same site config the rest
 * of the site reads, so the brand cannot drift between the page and the card.
 *
 * The font comes from the Geist face bundled with `next/og`, so nothing is
 * fetched from a CDN at build time.
 */
export default async function OpengraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public", brandAssets.logo.replace(/^\//, "")),
  );
  const logoDataUrl = `data:image/png;base64,${logo.toString("base64")}`;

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
          backgroundColor: "#ffffff",
          backgroundImage:
            "linear-gradient(135deg, #f1f5fe 0%, #ffffff 46%, #ffffff 100%)",
          fontFamily: "geist",
          color: "#0f172a",
        }}
      >
        {/* Ambient brand glow + grid */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 620,
            height: 620,
            borderRadius: 999,
            background: "radial-gradient(circle, #c5d9fc 0%, rgba(197,217,252,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(36,106,244,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(36,106,244,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            display: "flex",
          }}
        />

        {/* Brand lockup.
            `<img>` is the correct element inside ImageResponse — `next/image`
            is a client-side component and does not exist in Satori's renderer,
            so the LCP/alt rules are disabled for this one node. */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoDataUrl}
            width={230}
            height={112}
            alt=""
            style={{ objectFit: "contain" }}
          />
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 22,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#0850d7",
              fontWeight: 600,
            }}
          >
            {siteConfig.tagline}
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 74,
              lineHeight: 1.06,
              letterSpacing: -2.4,
              fontWeight: 700,
              color: "#0f172a",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Secure online examinations,</span>
            <span style={{ color: "#246af4" }}>managed end to end</span>
          </div>
          <div style={{ marginTop: 26, fontSize: 26, lineHeight: 1.4, color: "#475569" }}>
            {CARD_LINE}
          </div>
        </div>

        {/* Trust chips */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {["Registration to results", "Security-first delivery", "Region-ready"].map(
            (chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 22px",
                  borderRadius: 999,
                  border: "1px solid #dee9fc",
                  backgroundColor: "rgba(255,255,255,0.9)",
                  fontSize: 22,
                  color: "#173d86",
                  fontWeight: 600,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: "#246af4",
                    display: "flex",
                  }}
                />
                {chip}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    size,
  );
}
