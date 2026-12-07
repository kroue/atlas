import { ImageResponse } from "next/og"
import { site } from "@/content/site"

export const alt = `${site.name}: ${site.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Default social share image for every page. Replace with a designed image once the real logo exists. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0b1f3a",
        padding: "72px 80px",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36 }}
      >
        <div style={{ width: 18, height: 18, background: "#f5a524" }} />
        <span style={{ fontWeight: 800 }}>Atlas</span>
        <span style={{ color: "#c7d2e0" }}>Media Solutions</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 68,
          fontWeight: 800,
          lineHeight: 1.1,
          maxWidth: 960,
        }}
      >
        {site.tagline}
      </div>
      <div style={{ display: "flex", gap: 40, fontSize: 28, color: "#c7d2e0" }}>
        <span>IT and Software</span>
        <span style={{ color: "#f5a524" }}>/</span>
        <span>Digital Media</span>
        <span style={{ color: "#f5a524" }}>/</span>
        <span>Interactive Documents</span>
      </div>
    </div>,
    size,
  )
}
