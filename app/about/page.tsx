import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import DocPage from "@/components/site/DocPage"

export const metadata: Metadata = {
  title: "About Truly Free PDF Tools: Who Runs It and How",
  description: "Who runs Truly Free PDF Tools, what the five tools do and do not do, how the site is paid for, and how we check what we publish.",
  alternates: { canonical: "https://trulyfreetools.com/about" },
}

const schema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: "https://trulyfreetools.com/about",
  about: { "@id": "https://trulyfreetools.com/#organization" },
}

export default function AboutPage() {
  return (
    <DocPage schema={schema} title="About Truly Free PDF Tools" intro="Five free PDF tools that work inside your browser, run by George Smith of Klickify Agency.">
      <h2>Who runs it</h2>
      <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap", marginBottom: 18 }}>
        <Image src="/george-smith.png" alt="George Smith" width={96} height={96} style={{ borderRadius: "50%", objectFit: "cover" }} />
        <p style={{ flex: 1, minWidth: 220, margin: 0 }}><strong>George Smith</strong> is the founder of <a href="https://klickifyagency.com/" target="_blank" rel="noopener noreferrer">Klickify Agency</a>, which builds and maintains this site. You can find George on <a href="https://www.linkedin.com/in/george-smith-832113217/" target="_blank" rel="noopener noreferrer">LinkedIn</a> or write to <a href="mailto:info@klickifyagency.com">info@klickifyagency.com</a>.</p>
      </div>

      <h2>Why it exists</h2>
      <p>Making a PDF smaller or joining two files is a small job. It should not need an account, a subscription, or a copy of your document on someone else&apos;s server. Browsers can now do this work by themselves, so we built the tools that way.</p>

      <h2 id="facts">Facts at a glance</h2>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Facts about the site">
        <table>
          <tbody>
            <tr><th scope="row">Tools</th><td><Link href="/compress-pdf">Compress</Link>, <Link href="/merge-pdf">merge</Link>, <Link href="/split-pdf">split</Link>, <Link href="/pdf-to-word">PDF to Word</Link>, <Link href="/remove-pdf-password">remove password</Link></td></tr>
            <tr><th scope="row">Price</th><td>Free. No paid plan, account, watermark or daily limit</td></tr>
            <tr><th scope="row">Files</th><td>Processed on your device. Never uploaded to us</td></tr>
            <tr><th scope="row">File size</th><td>No limit set by us. Your device&apos;s memory is the limit</td></tr>
            <tr><th scope="row">Not offered</th><td>OCR for scans, editing, signatures, PDF to image, Excel or PowerPoint, batch compression</td></tr>
            <tr><th scope="row">Languages</th><td>Tools in English. Guides in English, and two in Spanish</td></tr>
          </tbody>
        </table>
      </div>

      <h2>How the site is paid for</h2>
      <p>Klickify Agency pays the costs. There are no ads today. We plan to add ads later so the site can pay for itself. Because your device does the work, each extra file costs us almost nothing, and that is why we do not need a daily limit.</p>

      <h2>How we write the guides</h2>
      <ul>
        <li>Prices, limits and statistics link to the page where we found them. If we cannot find the source, we leave the number out.</li>
        <li>Our own measurements come with the files and the method, like our <Link href="/blog/pdf-compression-test-results">test of 18 public PDFs</Link>.</li>
        <li>When another tool does the job better, we say so. Our <Link href="/blog/best-free-pdf-tools-2026">comparison of free PDF tools</Link> includes ours and tells you which one it is.</li>
        <li>In December 2026 we reviewed every guide on the site. We rewrote the ones worth keeping and removed 12 that were not accurate or useful enough.</li>
      </ul>
      <p>Found a mistake? <Link href="/contact">Tell us</Link> and we will correct it.</p>
    </DocPage>
  )
}
