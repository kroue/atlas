import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** Home-screen icon for iPhone and iPad, which do not use SVG favicons. Same mark as app/icon.svg. */
export default function AppleIcon() {
  return new ImageResponse(
    <svg width="180" height="180" viewBox="0 0 48 48">
      <rect width="48" height="48" fill="#0b1f3a" />
      <path d="M24 9 L39 39 H32.2 L24 22.6 L15.8 39 H9 Z" fill="#ffffff" />
      <rect x="7" y="29.5" width="34" height="3.5" fill="#f5a524" />
    </svg>,
    size,
  )
}
