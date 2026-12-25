import { ImageResponse } from "next/og"

export const alt = "Truly Free PDF Tools: compress, merge, split, convert and unlock PDFs in your browser"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0058c3", color: "#ffffff" }}>
      <div style={{ fontSize: 88, fontWeight: 700 }}>Truly Free PDF Tools</div>
      <div style={{ fontSize: 42, marginTop: 28 }}>Compress, merge, split, convert and unlock PDFs</div>
      <div style={{ fontSize: 34, marginTop: 44 }}>In your browser. No upload, no account.</div>
    </div>,
    size,
  )
}
