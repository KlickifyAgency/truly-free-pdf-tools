import Link from "next/link"

const columns = [
  { title: "Tools", links: [["/compress-pdf", "Compress PDF"], ["/merge-pdf", "Merge PDF"], ["/split-pdf", "Split PDF"], ["/pdf-to-word", "PDF to Word"], ["/remove-pdf-password", "Remove PDF Password"]] },
  { title: "Learn", links: [["/blog", "Guides"], ["/blog/pdf-compression-test-results", "Compression test"], ["/how-it-works", "How it works"], ["/help", "Help"]] },
  { title: "Site", links: [["/about", "About"], ["/contact", "Contact"], ["/privacy", "Privacy Policy"], ["/terms", "Terms of Service"]] },
]

export default function Footer() {
  return (
    <footer style={{ background: "#f1f4f6", marginTop: 80 }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px 32px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 32 }}>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>{title}</p>
            {links.map(([href, label]) => (
              <Link key={href} href={href} style={{ display: "block", fontSize: 14, color: "#4a5568", textDecoration: "none", padding: "6px 0" }}>{label}</Link>
            ))}
          </nav>
        ))}
      </div>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 24px 32px", borderTop: "1px solid #e5e9eb", textAlign: "center", fontSize: 13, lineHeight: 1.9, color: "#4a5568" }}>
        © 2026 Truly Free PDF Tools · Built by{" "}
        <a href="https://klickifyagency.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#0058c3", fontWeight: 600 }}>Klickify Agency</a>
        {" "}· Powered by{" "}
        <a href="https://vacaysmith.com" target="_blank" rel="noopener" style={{ color: "#0058c3", fontWeight: 600 }}>VacaySmith</a>
        <br />
        <a href="https://google.com/preferences/source?q=trulyfreetools.com" target="_blank" rel="noopener noreferrer" style={{ color: "#4a5568" }}>Mark as a preferred source on Google</a>
      </div>
    </footer>
  )
}
