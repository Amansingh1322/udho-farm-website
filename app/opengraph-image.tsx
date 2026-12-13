import { ImageResponse } from "next/og"

import { site } from "@/config/site"

export const alt = `${site.name}: ${site.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#163a24",
          color: "#f8f6f0",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 56, height: 56, background: "#f8f6f0", display: "flex", alignItems: "center", justifyContent: "center", color: "#163a24", fontSize: 36 }}>U</div>
          <div style={{ fontSize: 34 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 82, lineHeight: 1.05, letterSpacing: -2 }}>Nurturing Life.</div>
          <div style={{ fontSize: 82, lineHeight: 1.05, letterSpacing: -2, color: "#e3d2b0", fontStyle: "italic" }}>Delivering Quality.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(248,246,240,0.75)", fontFamily: "sans-serif", borderTop: "1px solid rgba(248,246,240,0.2)", paddingTop: 28 }}>
          <span>Contract broiler farming · Training · Consulting</span>
          <span style={{ color: "#c5a46d" }}>Una, Himachal Pradesh · Est. {site.foundingYear}</span>
        </div>
      </div>
    ),
    size,
  )
}
