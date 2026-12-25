import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArticleWrapper from "../../../components/blog/ArticleWrapper";
import AuthorBox from "@/components/blog/AuthorBox";

const url = "https://trulyfreetools.com/blog/pdf-file-size-reducer-guide";
const title = "PDF Too Large to Email? Real Limits and Fixes";
const description = "Attachment limits for Gmail, Outlook, Yahoo and iCloud, why a file under the limit can still bounce, and how to make your PDF fit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
};

// One source for the visible FAQ and its JSON-LD, so they always match.
const faqs = [
  { q: "Does putting the PDF in a ZIP file help?", a: "Usually very little. The photos inside a PDF are normally compressed already, and a ZIP cannot squeeze them much more. Reducing the images inside the PDF works better." },
  { q: "Can I raise the limit on my account?", a: "The help pages for Gmail, Outlook.com, Yahoo and iCloud do not offer that option for personal accounts. On a work or school account the administrator may be able to raise it, but the message still has to fit the limit of the person who receives it." },
  { q: "Why did my PDF get so big in the first place?", a: "Most often because of scans or photos saved at far more detail than a page needs. Scanning in black and white or at a lower resolution, when the document allows it, avoids the problem at the source." },
];

const ulStyle: CSSProperties = { listStyle: "disc", paddingLeft: 24, margin: "0 0 18px", color: "#2d3748" };
const olStyle: CSSProperties = { ...ulStyle, listStyle: "decimal" };
const liStyle: CSSProperties = { marginBottom: 8 };
const tableStyle: CSSProperties = { width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 };
const thStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", background: "#f1f4f6", borderBottom: "2px solid #e5e9eb", fontWeight: 700 };
const tdStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#2d3748" };
const rowStyle: CSSProperties = { ...tdStyle, color: "#181c1e", fontWeight: 600 };

export default function PdfFileSizeReducerGuidePage() {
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
        description="The limits of the big email services, checked in December 2026, a safe size to aim for, and what to do when your PDF does not fit."
        date="June 9, 2026 · Updated December 25, 2026" readTime="4 min read"
        relatedLinks={[
          { href: "/compress-pdf", label: "Compress a PDF" },
          { href: "/split-pdf", label: "Split a PDF" },
          { href: "/blog/compress-pdf-without-losing-quality", label: "How to Choose a Compression Level" },
          { href: "/blog/how-to-share-pdf-files-securely", label: "Share PDFs Securely" },
        ]}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#5a6778", letterSpacing: "-0.01em" }}>, Founder, Klickify Agency</span></div></div>

        <p>Gmail, Outlook.com and Yahoo Mail accept up to 25 MB of attachments per message, and iCloud Mail up to 20 MB per message. If your PDF is over that, <Link href="/compress-pdf">compress it</Link>, split it, or send a link. A PDF <strong>under 14 MB</strong> should fit the published limit of all four, even after the size that email itself can add.</p>

        <h2>Attachment limits, checked December 2026</h2>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={tableStyle}>
            <thead><tr><th scope="col" style={thStyle}>Service</th><th scope="col" style={thStyle}>Published limit</th><th scope="col" style={thStyle}>Cautious size for your PDF</th></tr></thead>
            <tbody>
              <tr><th scope="row" style={rowStyle}>Gmail (personal)</th><td style={tdStyle}><a href="https://support.google.com/mail/answer/6584?hl=en&amp;co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">25 MB in total</a></td><td style={tdStyle}>18 MB</td></tr>
              <tr><th scope="row" style={rowStyle}>Outlook.com</th><td style={tdStyle}><a href="https://support.microsoft.com/en-us/outlook/sending-limits-in-outlook-com" target="_blank" rel="noopener noreferrer">25 MB</a></td><td style={tdStyle}>18 MB</td></tr>
              <tr><th scope="row" style={rowStyle}>Outlook desktop app with an internet email account</th><td style={tdStyle}><a href="https://learn.microsoft.com/en-us/troubleshoot/outlook/message-body/attachment-size-exceeds-the-allowable-limit-error" target="_blank" rel="noopener noreferrer">20 MB by default</a></td><td style={tdStyle}>14 MB</td></tr>
              <tr><th scope="row" style={rowStyle}>Yahoo Mail</th><td style={tdStyle}><a href="https://help.yahoo.com/kb/SLN5673.html" target="_blank" rel="noopener noreferrer">25 MB, all files added together</a></td><td style={tdStyle}>18 MB</td></tr>
              <tr><th scope="row" style={rowStyle}>iCloud Mail</th><td style={tdStyle}><a href="https://support.apple.com/en-us/102198" target="_blank" rel="noopener noreferrer">20 MB per message</a>, more with Mail Drop</td><td style={tdStyle}>14 MB</td></tr>
              <tr><th scope="row" style={rowStyle}>Work or school account</th><td style={tdStyle}>Set by the administrator</td><td style={tdStyle}>Ask, or stay well under 10 MB</td></tr>
            </tbody>
          </table>
        </div>
        <p>The last column is our own calculation, explained below. It is not a figure from the providers.</p>
        <p>Work accounts vary a lot. With an Exchange Server mailbox, Outlook's default is <a href="https://learn.microsoft.com/en-us/troubleshoot/outlook/message-body/attachment-size-exceeds-the-allowable-limit-error" target="_blank" rel="noopener noreferrer">10 MB for all attachments together</a>, and the administrator can change it. For Google Workspace, <a href="https://support.google.com/mail/answer/6584?hl=en&amp;co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">the administrator sets the limits</a> for sending and receiving.</p>

        <h2>Why a 22 MB file can bounce from a 25 MB service</h2>
        <p>Attachments usually travel as text. The method is called base64, and the standard that defines it says the encoded data is <a href="https://www.rfc-editor.org/rfc/rfc2045.txt" target="_blank" rel="noopener noreferrer">about 33 percent larger</a> than the original. So a 22 MB PDF becomes roughly 29 MB on the way.</p>
        <p>Whether that counts depends on who is measuring:</p>
        <ul style={ulStyle}>
          <li style={liStyle}><strong>Google</strong> says its Workspace sending limits apply to the message and attachments <a href="https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace" target="_blank" rel="noopener noreferrer">before encoding</a>. So a file just under 25 MB can leave such an account.</li>
          <li style={liStyle}><strong>Microsoft</strong> tells Exchange administrators to <a href="https://learn.microsoft.com/en-us/exchange/mail-flow/message-size-limits" target="_blank" rel="noopener noreferrer">allow for about 33% extra</a>, because there the encoded message is what gets checked.</li>
          <li style={liStyle}><strong>Yahoo and Apple</strong> do not say on the pages above whether they measure before or after encoding.</li>
        </ul>
        <p>Your message also has to pass the limit at the <strong>other end</strong>. That is why a file can send without trouble and come back a minute later with a "message too large" notice. To be careful, multiply the limit by 0.73: 25 MB becomes about 18 MB, and 20 MB becomes about 14 MB. That covers the encoding and leaves a little room for the message itself.</p>

        <h2>Fix 1: compress the PDF</h2>
        <p>This works best when the file is full of photos or scanned pages.</p>
        <ol style={olStyle}>
          <li style={liStyle}>Open the <Link href="/compress-pdf">PDF compressor</Link> and choose your file. It stays on your device.</li>
          <li style={liStyle}>Choose <strong>Medium</strong>. If you are still over your target, run the original again on <strong>High</strong>.</li>
          <li style={liStyle}>Check the new size against the table, and open the file to make sure it reads well.</li>
        </ol>
        <p>If the PDF is mostly text, or was already compressed, it may hardly change. Our guide to <Link href="/blog/compress-pdf-without-losing-quality">compressing without losing quality</Link> explains why and how the levels differ.</p>

        <h2>Fix 2: send only the pages they need</h2>
        <p>A person who has to sign page 12 may not need the other 80. Use <Link href="/split-pdf">Split PDF</Link> to pull out a range, or to cut one large file into parts and send each in its own message. Attachments in the same message count together, so two 20 MB halves in one email do not help.</p>
        <p>Number the parts in the subject line, such as "Lease, part 1 of 2", so nobody misses one.</p>

        <h2>Fix 3: send a link</h2>
        <p>For a very large file, or one that must keep full quality, a link is the better choice.</p>
        <ul style={ulStyle}>
          <li style={liStyle}><strong>Gmail</strong> does it for you. If the attachments go over the limit, it <a href="https://support.google.com/mail/answer/6584?hl=en&amp;co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">replaces them with a Google Drive link</a>. Check who has access before you send.</li>
          <li style={liStyle}><strong>Outlook.com</strong> can share a file from OneDrive, with a <a href="https://support.microsoft.com/en-us/outlook/sending-limits-in-outlook-com" target="_blank" rel="noopener noreferrer">2 GB limit</a>.</li>
          <li style={liStyle}><strong>Apple Mail and iCloud.com</strong> can use <a href="https://support.apple.com/en-us/108329" target="_blank" rel="noopener noreferrer">Mail Drop</a> for attachments up to 5 GB.</li>
        </ul>
        <p>For contracts, medical papers or tax forms, read <Link href="/blog/how-to-share-pdf-files-securely">how to share PDF files securely</Link> first. A link that anyone can open is not private.</p>

        <h2>If it still does not go through</h2>
        <ol style={olStyle}>
          <li style={liStyle}>Read the bounce message. If it names the recipient's server, the limit is on their side, so making yours bigger will not help.</li>
          <li style={liStyle}>Look for other attachments and large images in your signature or in the quoted replies. They add to the total.</li>
          <li style={liStyle}>Check your storage. Gmail, for example, <a href="https://support.google.com/mail/answer/6584?hl=en&amp;co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">stops sending and receiving attachments</a> when your Google storage is full.</li>
          <li style={liStyle}>Ask the recipient for their limit, or for an upload page.</li>
        </ol>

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
