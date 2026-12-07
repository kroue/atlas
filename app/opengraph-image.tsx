import { ImageResponse } from "next/og"
import { site } from "@/content/site"

export const alt = `${site.name}: ${site.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Default social share image for every page. */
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
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 36,
          }}
        >
          <svg width="64" height="64" viewBox="0 0 48 48">
            <rect width="48" height="48" rx="11" fill="#ffffff" />
            <path
              d="M24 9 L39 39 H32.2 L24 22.6 L15.8 39 H9 Z"
              fill="#0b1f3a"
            />
            <rect x="7" y="29.5" width="34" height="3.5" fill="#f5a524" />
          </svg>
          <span style={{ fontWeight: 800 }}>Atlas</span>
          <span style={{ color: "#c7d2e0", marginLeft: -8 }}>
            Media Solutions
          </span>
        </div>
        <span style={{ fontSize: 24, color: "#c7d2e0" }}>{site.location}</span>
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
      <div style={{ display: "flex", gap: 24, fontSize: 28, color: "#c7d2e0" }}>
        <span>Software</span>
        <span style={{ color: "#f5a524" }}>/</span>
        <span>Digital Media</span>
        <span style={{ color: "#f5a524" }}>/</span>
        <span>Interactive Documents</span>
      </div>
    </div>,
    size,
  )
}
