import Link from "next/link"
import type { Metadata } from "next"
import { cell, mb, testFiles } from "@/lib/compressionTest"

export const metadata: Metadata = {
  title: "Free PDF Tools: No Upload, No Signup | Truly Free PDF Tools",
  description: "Compress, merge, split, convert to Word and unlock PDFs inside your browser. Free, with no account, no watermark and no daily limit. Files are not uploaded.",
  alternates: { canonical: "https://trulyfreetools.com" },
}

const tools = [
  { href: "/compress-pdf", label: "Compress PDF", does: "Shrinks the images in a PDF. Text, links and fonts stay as they are.", limit: "Mostly-text files barely shrink" },
  { href: "/merge-pdf", label: "Merge PDF", does: "Joins two or more PDFs in the order you choose.", limit: "Bookmarks and form fields are not carried over" },
  { href: "/split-pdf", label: "Split PDF", does: "Pulls out pages or ranges, one by one or as a ZIP.", limit: "Needs an unlocked PDF" },
  { href: "/pdf-to-word", label: "PDF to Word", does: "Puts the text of a PDF into an editable .docx file.", limit: "No images, tables, layout or scans" },
  { href: "/remove-pdf-password", label: "Remove PDF Password", does: "Saves an unlocked copy of a PDF you can already open.", limit: "Cannot recover a lost password" },
]

const faq: [string, string][] = [
  ["Are my files uploaded?", "No. Your browser opens the file and does the work on your device. We never receive the file or its name. You can check it: open your browser's developer tools, go to the Network tab, and run a tool. You will not see your file being sent."],
  ["Is it really free?", "Yes. There is no account, no payment, no watermark and no daily limit. The site shows no ads today. The plan is to pay for it with ads in the future, not with paid plans."],
  ["Is there a file size limit?", "We do not set one. The limit is the memory of your device. For very large files, use a computer instead of a phone."],
  ["Does it work on a phone?", "Yes, in a current version of Chrome, Safari, Edge or Firefox. Long documents are slower on a phone because the phone does the processing."],
  ["What can these tools not do?", "They do not read text in scans (OCR), edit or sign PDFs, or convert PDFs to images, Excel or PowerPoint. Our comparison of free PDF tools says which other tools do."],
]

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Truly Free PDF Tools",
    url: "https://trulyfreetools.com",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any device with a modern web browser",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: tools.map(t => t.label),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
]

const sample = ["NASA, Artemis Plan", "USGS, gemstones booklet", "FAA, Remote Pilot study guide", "USDA and HHS, Dietary Guidelines 2020-2025", "IRS, Publication 17"]
  .map(name => testFiles.find(f => f.name === name)!)

const guides = [
  ["/blog/pdf-file-size-reducer-guide", "PDF too large to email?", "The real attachment limits of Gmail, Outlook, Yahoo and iCloud."],
  ["/blog/best-free-pdf-tools-2026", "Free PDF tools compared", "Seven options, their free limits, and what each one is best at."],
  ["/blog/how-to-share-pdf-files-securely", "Share a PDF securely", "Link permissions, free passwords, and mistakes to avoid."],
]

const wrap = { maxWidth: 860, margin: "0 auto" }
const h2 = { fontSize: "clamp(23px, 4vw, 30px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.2, margin: "0 0 16px", color: "#181c1e" }
const p = { fontSize: 16, color: "#4a5568", lineHeight: 1.7, margin: "0 0 16px", maxWidth: 700 }
const link = { color: "#0058c3", fontWeight: 600 }

export default function HomePage() {
  return (
    <main style={{ background: "#f7fafc" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section style={{ padding: "64px 24px 40px", textAlign: "center" }}>
        <h1 style={{ fontSize: "clamp(32px, 6vw, 46px)", fontWeight: 700, color: "#181c1e", letterSpacing: "-0.04em", lineHeight: 1.15, margin: "0 0 16px" }}>Free PDF tools that run in your browser</h1>
        <p id="answer-capsule" style={{ ...p, fontSize: 18, margin: "0 auto", maxWidth: 600 }}>
          Compress, merge, split, convert to Word, or unlock a PDF. Your files are not uploaded. There is no account, no watermark and no daily limit.
        </p>
      </section>

      <section aria-label="Tools" style={{ padding: "0 24px 72px" }}>
        <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: 16 }}>
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="tool-card">
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0058c3", margin: "0 0 8px" }}>{t.label}</h2>
              <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.55, margin: "0 0 12px" }}>{t.does}</p>
              <p style={{ fontSize: 13, color: "#5a6778", lineHeight: 1.5, margin: "auto 0 0" }}>Good to know: {t.limit.charAt(0).toLowerCase() + t.limit.slice(1)}.</p>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: "#ffffff", padding: "64px 24px" }}>
        <div style={wrap}>
          <h2 style={h2}>How much smaller will my PDF get?</h2>
          <p style={p}>It depends on what is inside. We ran 18 public documents through our compressor on December 25, 2026. These five show the range:</p>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Sample compression results">
            <table>
              <thead><tr><th scope="col">Document</th><th scope="col">Original</th><th scope="col">Medium level</th></tr></thead>
              <tbody>
                {sample.map(f => <tr key={f.url}><th scope="row">{f.name}<br /><span style={{ fontWeight: 400 }}>{f.kind}</span></th><td>{mb(f.original)}</td><td>{cell(f, "medium")}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p style={{ ...p, margin: 0 }}>Large photos and color scans usually shrink a lot. Text documents, print files and pictures that are already small often do not. <Link href="/blog/pdf-compression-test-results" style={link}>See all 18 files and how we tested</Link>.</p>
        </div>
      </section>

      <section style={{ padding: "64px 24px" }}>
        <div style={wrap}>
          <h2 style={h2}>What happens to your file</h2>
          <p style={p}>Many online PDF tools copy your file to a server, process it there, and send back the result. Here the page downloads the program to your browser instead. The file is read into memory on your device, changed there, and saved to your downloads.</p>
          <p style={p}>That matters for contracts, tax forms and medical records. It also has a cost: a big job depends on your device, so an old phone may struggle where a server would not.</p>
          <p style={{ ...p, margin: 0 }}>We do use Google Analytics and Cloudflare to count visits to our pages. They do not receive your files. <Link href="/how-it-works" style={link}>How it works</Link> and the <Link href="/privacy" style={link}>privacy policy</Link> have the details.</p>
        </div>
      </section>

      <section id="faq" style={{ background: "#ffffff", padding: "64px 24px" }}>
        <div style={wrap}>
          <h2 style={h2}>Common questions</h2>
          {faq.map(([q, a]) => (
            <div key={q} style={{ borderTop: "1px solid #e5e9eb", padding: "20px 0" }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: "#181c1e", margin: "0 0 6px" }}>{q}</h3>
              <p style={{ ...p, margin: 0 }}>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "64px 24px 0" }}>
        <div style={wrap}>
          <h2 style={h2}>Guides</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 16 }}>
            {guides.map(([href, title, body]) => (
              <Link key={href} href={href} className="tool-card">
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0058c3", margin: "0 0 6px" }}>{title}</h3>
                <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.55, margin: 0 }}>{body}</p>
              </Link>
            ))}
          </div>
          <p style={{ ...p, margin: "20px 0 0" }}><Link href="/blog" style={link}>All guides</Link></p>
        </div>
      </section>
    </main>
  )
}
