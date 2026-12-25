import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArticleWrapper from "../../../components/blog/ArticleWrapper";
import AuthorBox from "@/components/blog/AuthorBox";

const url = "https://trulyfreetools.com/blog/how-to-split-pdf-free";
const title = "How to Split a PDF for Free (Web, Mac, Windows)";
const description = "Pull out one page, cut a PDF into parts, or save every page alone. Free ways using a browser, Mac Preview, or Print to PDF on Windows.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
};

// One source for the visible FAQ and its JSON-LD, so they always match.
const faqs = [
  { q: "Can I split a PDF by file size, such as parts of 10 MB?", a: "Not with our tool. It splits by pages only. Split in half, check the size of each part, and split again if one is still too large." },
  { q: "Can the same page be in two files?", a: "Yes. Ranges may overlap, so 1-5, 5-10 puts page 5 in both parts." },
  { q: "Does splitting lower the quality?", a: "Not in our tool. It copies the pages without compressing them again. Printing to PDF creates the pages anew, so compare that result with the original." },
];

const ulStyle: CSSProperties = { listStyle: "disc", paddingLeft: 24, margin: "0 0 18px", color: "#2d3748" };
const olStyle: CSSProperties = { ...ulStyle, listStyle: "decimal" };
const liStyle: CSSProperties = { marginBottom: 8 };
const tableStyle: CSSProperties = { width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 };
const thStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", background: "#f1f4f6", borderBottom: "2px solid #e5e9eb", fontWeight: 700 };
const tdStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#2d3748" };
const rowStyle: CSSProperties = { ...tdStyle, color: "#181c1e", fontWeight: 600 };

export default function HowToSplitPdfFreePage() {
  const articleSchema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: title,
    description,
    datePublished: "2026-06-09", dateModified: "2026-12-25",
    author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
    publisher: { "@type": "Organization", name: "Truly Free PDF Tools", url: "https://trulyfreetools.com" },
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
        description="Need only pages 5 to 9? The print window you already have can do that. Need many parts at once? Use a split tool."
        date="June 9, 2026 · Updated December 25, 2026" readTime="4 min read"
        relatedLinks={[
          { href: "/split-pdf", label: "Split a PDF" },
          { href: "/merge-pdf", label: "Merge PDFs" },
          { href: "/blog/how-to-merge-pdf-free", label: "How to Merge PDFs" },
          { href: "/blog/pdf-file-size-reducer-guide", label: "PDF Too Large to Email" },
        ]}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#5a6778", letterSpacing: "-0.01em" }}>, Founder, Klickify Agency</span></div></div>

        <p>To split a PDF into several files, open our <Link href="/split-pdf">Split PDF tool</Link>, type ranges such as <strong>1-3, 5, 7-9</strong>, and download the parts. If you only need <strong>one</strong> range, you may not need any tool: open the PDF in your browser, print it, choose <strong>Save as PDF</strong>, and enter those pages.</p>

        <h2>Which way fits your job</h2>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={tableStyle}>
            <thead><tr><th scope="col" style={thStyle}>What you want</th><th scope="col" style={thStyle}>Good choice</th></tr></thead>
            <tbody>
              <tr><th scope="row" style={rowStyle}>One range, quickly, on any computer</th><td style={tdStyle}>Print and save as PDF</td></tr>
              <tr><th scope="row" style={rowStyle}>Several parts at once, or every page alone</th><td style={tdStyle}>Split PDF tool</td></tr>
              <tr><th scope="row" style={rowStyle}>To choose pages by looking at them</th><td style={tdStyle}>Preview on a Mac</td></tr>
              <tr><th scope="row" style={rowStyle}>To keep web links and the original image quality</th><td style={tdStyle}>Split PDF tool or Preview, not printing</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Split into several files in your browser</h2>
        <ol style={olStyle}>
          <li style={liStyle}>Open <Link href="/split-pdf">Split PDF</Link> and choose your file. It shows how many pages it has.</li>
          <li style={liStyle}>Pick a mode. <strong>Extract all pages</strong> makes one PDF per page. <strong>Custom ranges</strong> makes one PDF per range.</li>
          <li style={liStyle}>For ranges, separate them with commas. Typing 1-3, 5, 7-9 gives three files: pages 1 to 3, page 5, and pages 7 to 9.</li>
          <li style={liStyle}>Click <strong>Split PDF</strong>, then download the files one by one or all together as a ZIP.</li>
        </ol>
        <p>The work happens on your device and the PDF is not uploaded. Your original file is not changed.</p>
        <p><strong>Use the page's position, not its printed number.</strong> If a report has a cover and two pages of contents, the page marked "1" may be the fourth page of the file. Check the page counter in your PDF reader before you type a range.</p>

        <h2>Take out one range with Print to PDF</h2>
        <p>Printing to a file is built into the main browsers and systems. It creates one new PDF each time.</p>
        <p><strong>Chrome (Windows, Mac, Linux)</strong></p>
        <ol style={olStyle}>
          <li style={liStyle}>Open the PDF in Chrome and press <strong>Ctrl + P</strong>, or <strong>Command + P</strong> on a Mac. Google lists the shortcuts in <a href="https://support.google.com/chrome/answer/1069693?hl=en&amp;co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">Print from Chrome</a>.</li>
          <li style={liStyle}>Set the destination to <strong>Save as PDF</strong>.</li>
          <li style={liStyle}>Under <strong>Pages</strong>, choose <strong>Custom</strong> and type the pages, for example 5-9.</li>
          <li style={liStyle}>Save the file under a new name.</li>
        </ol>
        <p><strong>Microsoft Edge</strong></p>
        <p>Press Ctrl + P and look for <strong>Pages</strong>. Microsoft's guide says <strong>Custom</strong> accepts <a href="https://support.microsoft.com/en-us/edge/print-in-microsoft-edge" target="_blank" rel="noopener noreferrer">a range such as 1-5 or single pages separated by commas</a>. Choose a PDF option as the printer.</p>
        <p><strong>Other Windows apps</strong></p>
        <p>Windows 10 and 11 include a printer called <a href="https://support.microsoft.com/en-us/outlook/mail/save-an-outlook-message-as-a-eml-file-a-pdf-file-or-as-a-draft" target="_blank" rel="noopener noreferrer"><strong>Microsoft Print to PDF</strong></a>. Choose it in the app's print window, set the page range there, and pick a folder for the new file.</p>
        <p><strong>Mac apps</strong></p>
        <p>Choose <strong>File &gt; Print</strong>, set the <a href="https://support.apple.com/guide/mac-help/print-settings-on-mac-prtct002/mac" target="_blank" rel="noopener noreferrer">range of pages</a>, then click the <strong>PDF</strong> button and <a href="https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac" target="_blank" rel="noopener noreferrer">save as PDF</a>.</p>
        <p><strong>The catch:</strong> printing draws the pages again into a new document. Check paper size, margins and scale in the preview. Links, form fields and bookmarks may not survive. Our split tool keeps web links, but not bookmarks or fillable form fields. When those matter, use a desktop PDF editor.</p>

        <h2>Pick pages by eye in Preview on a Mac</h2>
        <ol style={olStyle}>
          <li style={liStyle}>Open the PDF in Preview and choose <strong>View &gt; Thumbnails</strong>.</li>
          <li style={liStyle}>Select the pages you want. Command-click to choose pages that are not side by side.</li>
          <li style={liStyle}>Drag them from the sidebar to the desktop. Apple confirms that this <a href="https://support.apple.com/guide/preview/add-delete-or-move-pdf-pages-prvw11793/mac" target="_blank" rel="noopener noreferrer">creates a new PDF</a>.</li>
        </ol>
        <p>The other way round also works: duplicate the file, then delete the pages you do not need. Work on the copy, because Preview <a href="https://support.apple.com/guide/preview/combine-pdfs-prvw43696/mac" target="_blank" rel="noopener noreferrer">saves changes automatically</a>.</p>

        <h2>Problems you may run into</h2>
        <ul style={ulStyle}>
          <li style={liStyle}><strong>The PDF has a password.</strong> Our tool refuses encrypted files. If you know the password, <Link href="/remove-pdf-password">remove it from a copy</Link> first.</li>
          <li style={liStyle}><strong>"Invalid page range."</strong> One of the numbers is higher than the page count, or there is an extra symbol. Use only numbers, hyphens and commas.</li>
          <li style={liStyle}><strong>The parts are still too big.</strong> Splitting does not compress anything. One page with a heavy scan stays heavy, so <Link href="/compress-pdf">compress that part</Link>.</li>
          <li style={liStyle}><strong>A long file stalls on a phone.</strong> Try it on a computer, which usually has more memory for the browser.</li>
        </ul>

        <h2>Before you share an extract</h2>
        <p>Splitting is a handy way to send less, but read what you kept. A header, a footer or a signature block can still show an account number. Also open the new file and confirm the first and last page, since it is easy to be off by one with ranges.</p>
        <p>A PDF can also carry data you cannot see, such as an image stored once and shared by several pages. If the rest of the document is confidential, print the pages you need to a new PDF instead of extracting them.</p>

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
