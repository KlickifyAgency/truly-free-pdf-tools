import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArticleWrapper from "../../../components/blog/ArticleWrapper";
import AuthorBox from "@/components/blog/AuthorBox";

const url = "https://trulyfreetools.com/blog/how-to-merge-pdf-free";
const title = "How to Merge PDF Files for Free (Web, Mac, iPhone)";
const description = "Three free ways to combine PDFs into one file: in your browser, with Preview on a Mac, or on an iPhone. Plus what merging does not keep.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
};

// One source for the visible FAQ and its JSON-LD, so they always match.
const faqs = [
  { q: "Can I merge only some pages of a PDF?", a: "Not in one step with our tool, because it joins whole files. Extract the pages you need with Split PDF first, then merge those smaller files. On a Mac, Preview lets you drag single pages." },
  { q: "Will page numbers be updated?", a: "No. Page numbers printed on the pages are part of the content, so they stay as they were in each file. Only the page counter of your PDF reader runs through the whole document." },
  { q: "What happens to a digital signature when I merge?", a: "Treat it as lost. The merged document is a new file, so it is not the file that was signed. If a signature has to be verified, send the signed PDF separately." },
];

const ulStyle: CSSProperties = { listStyle: "disc", paddingLeft: 24, margin: "0 0 18px", color: "#2d3748" };
const olStyle: CSSProperties = { ...ulStyle, listStyle: "decimal" };
const liStyle: CSSProperties = { marginBottom: 8 };
const tableStyle: CSSProperties = { width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 };
const thStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", background: "#f1f4f6", borderBottom: "2px solid #e5e9eb", fontWeight: 700 };
const tdStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#2d3748" };
const rowStyle: CSSProperties = { ...tdStyle, color: "#181c1e", fontWeight: 600 };

export default function HowToMergePdfFreePage() {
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
        description="You may already have what you need. Macs and recent iPhones can join PDFs on their own. On any other device, a browser is enough."
        date="June 9, 2026 · Updated December 25, 2026" readTime="4 min read"
        relatedLinks={[
          { href: "/merge-pdf", label: "Merge PDFs" },
          { href: "/split-pdf", label: "Split a PDF" },
          { href: "/blog/how-to-split-pdf-free", label: "How to Split a PDF" },
          { href: "/blog/pdf-file-size-reducer-guide", label: "PDF Too Large to Email" },
        ]}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#5a6778", letterSpacing: "-0.01em" }}>, Founder, Klickify Agency</span></div></div>

        <p>To merge PDFs for free, open our <Link href="/merge-pdf">Merge PDF tool</Link>, add two or more files, put them in order with the arrows, and click <strong>Merge</strong>. On a Mac you can do it without any website, by dragging pages in Preview. On an iPhone with iOS 26 or later, the Preview app can insert one PDF into another.</p>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={tableStyle}>
            <thead><tr><th scope="col" style={thStyle}>Your device</th><th scope="col" style={thStyle}>Easiest free way</th><th scope="col" style={thStyle}>Can you mix single pages?</th></tr></thead>
            <tbody>
              <tr><th scope="row" style={rowStyle}>Mac</th><td style={tdStyle}>Preview or Finder, already installed</td><td style={tdStyle}>Yes, in Preview</td></tr>
              <tr><th scope="row" style={rowStyle}>iPhone with iOS 26 or later</th><td style={tdStyle}>Preview app, already installed</td><td style={tdStyle}>Yes, by moving or deleting pages</td></tr>
              <tr><th scope="row" style={rowStyle}>Windows, Android, Chromebook, older iPhone</th><td style={tdStyle}>A browser tool such as ours</td><td style={tdStyle}>Split first, then merge</td></tr>
            </tbody>
          </table>
        </div>

        <h2>In a browser, on any device</h2>
        <ol style={olStyle}>
          <li style={liStyle}>Open <Link href="/merge-pdf">Merge PDF</Link> and add your files. You can select several at once.</li>
          <li style={liStyle}>Use the <strong>up and down arrows</strong> to set the order. The first file in the list comes first in the result.</li>
          <li style={liStyle}>Click <strong>Merge 3 PDFs</strong> (the button shows your own number).</li>
          <li style={liStyle}>Click <strong>Download Merged PDF</strong>, then scroll through the result once before you send it.</li>
        </ol>
        <p>The files are joined on your device and are not uploaded. There is no account, watermark or daily limit. We do not set a maximum number of files either, but everything has to fit in your device's memory. For a big job, use a computer.</p>

        <h2>On a Mac, with Preview</h2>
        <p>Preview is better than our tool when you want to pick single pages, because you can see every page as you work. Apple describes the steps in <a href="https://support.apple.com/guide/preview/combine-pdfs-prvw43696/mac" target="_blank" rel="noopener noreferrer">Combine PDFs in Preview</a>:</p>
        <ol style={olStyle}>
          <li style={liStyle}>Open the PDFs in Preview. Choose <strong>File &gt; Duplicate</strong> first if you want to keep the originals, because Preview saves changes automatically.</li>
          <li style={liStyle}>In each window, choose <strong>View &gt; Thumbnails</strong>.</li>
          <li style={liStyle}>Drag the thumbnails you want from one sidebar into the other. Command-click to select pages that are not next to each other.</li>
          <li style={liStyle}>Drag thumbnails up or down to change the order.</li>
        </ol>
        <p>To add a whole file, drag its icon from the Finder into the sidebar.</p>
        <p><strong>Faster, for whole files:</strong> select them in the Finder in the order you want, Control-click, and choose <a href="https://support.apple.com/guide/mac-help/combine-files-into-a-pdf-mchl21ac2368/mac" target="_blank" rel="noopener noreferrer"><strong>Quick Actions &gt; Create PDF</strong></a>. The pages follow the order in which you selected the files.</p>

        <h2>On an iPhone, with Preview</h2>
        <p>Apple's iPhone guide covers this for <a href="https://support.apple.com/guide/iphone/add-delete-rotate-move-or-crop-pdf-pages-iphbf4977cff/ios" target="_blank" rel="noopener noreferrer">iOS 26 and iOS 27</a>:</p>
        <ol style={olStyle}>
          <li style={liStyle}>Open the first PDF in the <strong>Preview</strong> app and show the page thumbnails. If you do not see the button, tap the page.</li>
          <li style={liStyle}>Touch and hold the thumbnail that should come just before the new pages.</li>
          <li style={liStyle}>Tap <strong>Insert from File</strong>, choose the second PDF, and tap <strong>Open</strong>.</li>
        </ol>
        <p>The same menu has <strong>Scan Pages</strong>, useful when the missing piece is on paper. Work on a copy if you need to keep the first PDF as it was.</p>

        <h2>What a merge keeps and what it loses</h2>
        <p>With our tool:</p>
        <ul style={ulStyle}>
          <li style={liStyle}><strong>Page content and page size stay the same.</strong> A Letter page and an A4 page can sit in one file, each at its own size.</li>
          <li style={liStyle}><strong>Link annotations inside the pages are kept</strong>, such as a link to a website.</li>
          <li style={liStyle}><strong>Form fields stop working.</strong> Fill in a form and print it to a new PDF before you merge it.</li>
          <li style={liStyle}><strong>Links between pages stop working.</strong> Web links are kept, but a clickable table of contents is not.</li>
          <li style={liStyle}><strong>Bookmarks are not carried over.</strong> If your files have an outline in the side panel, the merged file will not have it. If you need it, use a desktop PDF editor that can rebuild it.</li>
          <li style={liStyle}><strong>Quality does not change.</strong> Pages are copied, not compressed, so expect a size close to the sum of the originals.</li>
        </ul>

        <h2>If the merge fails</h2>
        <ul style={ulStyle}>
          <li style={liStyle}><strong>"Password protected" message.</strong> We refuse encrypted PDFs. If you know the password, <Link href="/remove-pdf-password">remove it from a copy</Link>, then merge.</li>
          <li style={liStyle}><strong>A file could not be read.</strong> It may be damaged, or it may be another type of file renamed to .pdf. Open it in a PDF reader to check, and download it again from the source.</li>
          <li style={liStyle}><strong>One of the items is a photo or a Word file.</strong> Our tool takes PDFs only. Save the item as a PDF first. On a Mac, <a href="https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac" target="_blank" rel="noopener noreferrer">any document you can print can be saved as a PDF</a> from the print window.</li>
          <li style={liStyle}><strong>The browser tab stops responding.</strong> The files may be too heavy for the device. Merge a few at a time, then merge the results, or move to a computer.</li>
          <li style={liStyle}><strong>The result is too big to send.</strong> <Link href="/compress-pdf">Compress the merged file</Link>, not each part.</li>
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
