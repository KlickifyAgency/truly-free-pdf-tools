import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArticleWrapper from "../../../components/blog/ArticleWrapper";
import AuthorBox from "@/components/blog/AuthorBox";

const url = "https://trulyfreetools.com/blog/compress-pdf-without-losing-quality";
const title = "How to Compress a PDF Without Losing Quality";
const description = "What PDF compression changes and what it leaves alone, how to choose a level, and what to do when your file barely gets smaller.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
};

// One source for the visible FAQ and its JSON-LD, so they always match.
const faqs = [
  { q: "Can I compress a password-protected PDF?", a: "Not directly. The compressor refuses encrypted files and asks you to remove the password first. If you know the password, unlock a copy, compress it, and protect it again afterwards if you need to." },
  { q: "Will a digitally signed PDF still be valid after compression?", a: "Do not count on it. A digital signature is there to show that the file has not changed, and compression changes the file. Compress first and sign afterwards, or send the signed original." },
  { q: "Is there a file size limit?", a: "We do not set one. The limit is the memory of your device, so a very large scan is more likely to finish on a computer than on a phone." },
  { q: "Can I compress several PDFs at once?", a: "No. The tool works on one file at a time. There is no daily limit, so you can run them one after another." },
];

const ulStyle: CSSProperties = { listStyle: "disc", paddingLeft: 24, margin: "0 0 18px", color: "#2d3748" };
const olStyle: CSSProperties = { ...ulStyle, listStyle: "decimal" };
const liStyle: CSSProperties = { marginBottom: 8 };
const tableStyle: CSSProperties = { width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 };
const thStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", background: "#f1f4f6", borderBottom: "2px solid #e5e9eb", fontWeight: 700 };
const tdStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#2d3748" };
const rowStyle: CSSProperties = { ...tdStyle, color: "#181c1e", fontWeight: 600 };

export default function CompressPdfWithoutLosingQualityPage() {
  const articleSchema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: title,
    description,
    datePublished: "2026-06-09", dateModified: "2026-12-25",
    author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
    publisher: { "@type": "Organization", name: "TrulyFreeTools", url: "https://trulyfreetools.com" },
    mainEntityOfPage: url,
  };
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const speakableSchema = {
    "@context": "https://schema.org", "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#faq"] },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <ArticleWrapper
        category="HOW-TO GUIDE" categoryColor="#16a34a" categoryBg="#f0fdf4"
        title={title}
        description="Text and drawings can stay exactly as they were. Photos and scans are where the size is, and where quality can drop. The trick is to remove only the image detail nobody will see."
        date="June 9, 2026 · Updated December 25, 2026" readTime="5 min read"
        relatedLinks={[
          { href: "/compress-pdf", label: "Compress a PDF" },
          { href: "/blog/pdf-file-size-reducer-guide", label: "PDF Too Large to Email" },
          { href: "/blog/pdf-compression-test-results", label: "Our Compression Test" },
          { href: "/blog/pdf-compression-for-architects-and-cad-drawings", label: "Compressing CAD Drawings" },
        ]}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}>, Founder, Klickify Agency</span></div></div>

        <p>To compress a PDF without visible quality loss, use a tool that shrinks the images and leaves the text alone, and start at the lightest level. In our <Link href="/compress-pdf">PDF compressor</Link> that is <strong>Low</strong>. Open the result at 100% zoom, check the photos and small print inside images, and only move to a stronger level if the file is still too big.</p>
        <p>"Without losing quality" needs one honest note. Text, fonts, links and vector drawings can come through unchanged. Photos cannot get much smaller without losing some data. What you can do is lose data that does not show at the size people will view the page.</p>

        <h2>What makes a PDF big</h2>
        <p>A PDF is a container. Different things inside it behave in different ways:</p>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={tableStyle}>
            <thead><tr><th scope="col" style={thStyle}>What is inside</th><th scope="col" style={thStyle}>How it is stored</th><th scope="col" style={thStyle}>What our compressor does</th></tr></thead>
            <tbody>
              <tr><th scope="row" style={rowStyle}>Text and fonts</th><td style={tdStyle}>Letter shapes and positions</td><td style={tdStyle}>Leaves them as they are</td></tr>
              <tr><th scope="row" style={rowStyle}>Lines, logos and charts drawn as vectors</th><td style={tdStyle}>Drawing instructions</td><td style={tdStyle}>Leaves them as they are</td></tr>
              <tr><th scope="row" style={rowStyle}>Photos and scanned pages</th><td style={tdStyle}>Grids of pixels</td><td style={tdStyle}>Re-encodes them as JPEG, with fewer pixels if there are more than needed</td></tr>
              <tr><th scope="row" style={rowStyle}>Internal file structure</th><td style={tdStyle}>Lists of objects</td><td style={tdStyle}>Cleans it up and packs it tighter</td></tr>
            </tbody>
          </table>
        </div>
        <p>This is why a ten-page contract typed in a word processor can be tiny while a ten-page scan of the same contract is large. The scan is ten photographs.</p>

        <h2>How to choose a level</h2>
        <p>The levels differ in two ways: how many pixels an image may keep, and how strongly the JPEG step squeezes it. The first is given in dots per inch (dpi).</p>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={tableStyle}>
            <thead><tr><th scope="col" style={thStyle}>Level</th><th scope="col" style={thStyle}>Image target</th><th scope="col" style={thStyle}>Good for</th><th scope="col" style={thStyle}>Our 4.2 MB photo test file became</th></tr></thead>
            <tbody>
              <tr><th scope="row" style={rowStyle}>Low</th><td style={tdStyle}>150 dpi</td><td style={tdStyle}>Printing at home or work, portfolios, anything with fine image detail</td><td style={tdStyle}>432 KB</td></tr>
              <tr><th scope="row" style={rowStyle}>Medium</th><td style={tdStyle}>120 dpi</td><td style={tdStyle}>Reading on a screen, email, most scans</td><td style={tdStyle}>212 KB</td></tr>
              <tr><th scope="row" style={rowStyle}>High</th><td style={tdStyle}>96 dpi</td><td style={tdStyle}>Upload forms with a strict limit, drafts</td><td style={tdStyle}>118 KB</td></tr>
            </tbody>
          </table>
        </div>
        <p>We measured those sizes on November 6, 2026 with a synthetic file made mostly of large photos, so they show a best case. A text-only file in the same check went from 46 KB to 39 KB. Yours will land somewhere else. The full method is in <Link href="/blog/pdf-compression-test-results">our compression test</Link>.</p>
        <p>A quick way to picture dpi: a Letter page is 11 inches tall, so at 150 dpi an image needs at most 1,650 pixels on its long side to fill it. A photo with 4,000 pixels on that side carries detail the page does not need. That surplus is what you can remove without noticing.</p>
        <p>The cap is worked out from the page size, not from the space each photo takes up. A picture that fills a quarter of the page can therefore keep more detail than the number suggests.</p>

        <h2>Steps</h2>
        <ol style={olStyle}>
          <li style={liStyle}>Open the <Link href="/compress-pdf">compressor</Link> and choose your PDF. The file is processed in your browser and is not uploaded.</li>
          <li style={liStyle}>Pick <strong>Low</strong> if quality matters most, or <strong>Medium</strong> if the file only has to look good on a screen.</li>
          <li style={liStyle}>Run it and compare the original and compressed sizes.</li>
          <li style={liStyle}>Open the new file. Look at faces, thin lines inside photos, stamps, and small text in scans. These show damage first.</li>
          <li style={liStyle}>Too soft? Go back to the <strong>original</strong> and use a lighter level. Compressing the compressed copy again only adds more loss.</li>
        </ol>
        <p>Keep the original. What JPEG compression throws away cannot be brought back.</p>

        <h2>Why some PDFs barely shrink</h2>
        <ul style={ulStyle}>
          <li style={liStyle}><strong>It is mostly text.</strong> There is little to remove. A modest drop is normal.</li>
          <li style={liStyle}><strong>The images were already compressed.</strong> If a new version of an image would be larger than the old one, the tool keeps the old one.</li>
          <li style={liStyle}><strong>The images are a type we skip.</strong> That includes CMYK images, common in files prepared for a print shop, and some less common formats.</li>
          <li style={liStyle}><strong>The size comes from vectors or fonts.</strong> Detailed maps and CAD exports can hold a huge number of lines. See <Link href="/blog/pdf-compression-for-architects-and-cad-drawings">compressing architectural and CAD PDFs</Link>.</li>
        </ul>
        <p>If the result is not smaller, the tool says so and does not hand you a larger file.</p>

        <h2>The last resort: image mode</h2>
        <p>There is an option called <strong>Maximum compression (image mode)</strong>. It turns every page into a picture. It can help with a heavy vector drawing, but the cost is high: text can no longer be selected or searched, and links stop working. It accepts up to 100 pages. Avoid it for contracts, forms, resumes, or anything a screen reader has to read.</p>

        <h2>When another option is better</h2>
        <ul style={ulStyle}>
          <li style={liStyle}><strong>For a print shop:</strong> send the original, or export again with the settings the shop gives you. Do not compress a print-ready file.</li>
          <li style={liStyle}><strong>You have the source document:</strong> resize the photos there and export a new PDF. That gives you control over each image.</li>
          <li style={liStyle}><strong>You are on a Mac:</strong> Preview can do it with <strong>File &gt; Export</strong> and the <strong>Reduce File Size</strong> filter. Apple notes that <a href="https://support.apple.com/guide/preview/reduce-the-size-of-a-pdf-prvw1509/mac" target="_blank" rel="noopener noreferrer">the result may be of lower quality</a>, so compare the two files.</li>
          <li style={liStyle}><strong>The limit is an email limit:</strong> check the real number first in our <Link href="/blog/pdf-file-size-reducer-guide">guide to PDF email limits</Link>. You may need less compression than you think.</li>
        </ul>

        <h2 id="faq">Frequently Asked Questions</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}

        <AuthorBox />
      </ArticleWrapper>
    </>
  );
}
