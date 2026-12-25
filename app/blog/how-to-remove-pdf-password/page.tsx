import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArticleWrapper from "../../../components/blog/ArticleWrapper";
import AuthorBox from "@/components/blog/AuthorBox";

const url = "https://trulyfreetools.com/blog/how-to-remove-pdf-password";
const title = "How to Remove a PDF Password for Free";
const description = "Remove a PDF password you know, or lift print and copy limits. How the two kinds of password differ, and what to do if you forgot it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
};

// One source for the visible FAQ and its JSON-LD, so they always match.
const faqs = [
  { q: "Does removing the password change the pages?", a: "The text, images and layout stay as they were. The tool writes a copy without encryption. A digital signature may no longer be reported as valid, because the file itself has changed." },
  { q: "Which types of encryption does the tool handle?", a: "PDFs protected with a password using AES (128-bit or 256-bit) or the older RC4 method. You still need the password if the file asks for one to open." },
  { q: "Can I unlock several PDFs at once?", a: "No, it is one file at a time. There is no daily limit, so you can repeat the steps for each file." },
];

const ulStyle: CSSProperties = { listStyle: "disc", paddingLeft: 24, margin: "0 0 18px", color: "#2d3748" };
const olStyle: CSSProperties = { ...ulStyle, listStyle: "decimal" };
const liStyle: CSSProperties = { marginBottom: 8 };
const tableStyle: CSSProperties = { width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 };
const thStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", background: "#f1f4f6", borderBottom: "2px solid #e5e9eb", fontWeight: 700 };
const tdStyle: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#2d3748" };
const rowStyle: CSSProperties = { ...tdStyle, color: "#181c1e", fontWeight: 600 };

export default function HowToRemovePdfPasswordPage() {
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
        description="First find out which kind of lock you have. One needs the password to open the file. The other only limits printing, copying or editing."
        date="June 9, 2026 · Updated December 25, 2026" readTime="4 min read"
        relatedLinks={[
          { href: "/remove-pdf-password", label: "Remove a PDF Password" },
          { href: "/blog/how-to-share-pdf-files-securely", label: "Share PDFs Securely" },
          { href: "/blog/how-to-merge-pdf-free", label: "How to Merge PDFs" },
          { href: "/privacy", label: "Privacy Policy" },
        ]}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#5a6778", letterSpacing: "-0.01em" }}>, Founder, Klickify Agency</span></div></div>

        <p>If you know the password, open our <Link href="/remove-pdf-password">Remove PDF Password tool</Link>, choose the file, type the password, and download an unlocked copy. If the PDF opens without a password but blocks printing or copying, leave the field blank. If you forgot the password that opens the file, neither our tool nor any other can simply remove it.</p>
        <p>Do this only with documents you own or have permission to unlock.</p>

        <h2>Which kind of password do you have?</h2>
        <p>A PDF can have two passwords, and they do different jobs.</p>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={tableStyle}>
            <thead><tr><td style={thStyle}></td><th scope="col" style={thStyle}>User password</th><th scope="col" style={thStyle}>Owner password</th></tr></thead>
            <tbody>
              <tr><th scope="row" style={rowStyle}>Also called</th><td style={tdStyle}>Open password</td><td style={tdStyle}>Permissions password</td></tr>
              <tr><th scope="row" style={rowStyle}>What you notice</th><td style={tdStyle}>The file asks for a password before it shows anything</td><td style={tdStyle}>The file opens, but printing, copying or editing is blocked</td></tr>
              <tr><th scope="row" style={rowStyle}>What it protects</th><td style={tdStyle}>The content itself</td><td style={tdStyle}>Only what a well-behaved PDF reader lets you do</td></tr>
              <tr><th scope="row" style={rowStyle}>What our tool needs</th><td style={tdStyle}>The password</td><td style={tdStyle}>Nothing, leave the field blank</td></tr>
            </tbody>
          </table>
        </div>
        <p>The difference is technical, not a trick. In both cases the content is encrypted. With only an owner password set, however, the file opens with an empty user password, so any program that can show the page already has the key. The <a href="https://qpdf.readthedocs.io/en/stable/encryption.html" target="_blank" rel="noopener noreferrer">qpdf manual</a> puts it plainly: those limits are enforced only by the software that reads the file. Our tool runs qpdf in your browser.</p>

        <h2>Steps</h2>
        <ol style={olStyle}>
          <li style={liStyle}>Open <Link href="/remove-pdf-password">Remove PDF Password</Link> and choose the PDF. The file and the password stay on your device.</li>
          <li style={liStyle}>Type the password. Capital letters count, so check Caps Lock. Leave the field blank if the PDF opens without one.</li>
          <li style={liStyle}>Click <strong>Remove Password</strong> and download the new file.</li>
          <li style={liStyle}>Open the copy and confirm that it no longer asks for a password.</li>
        </ol>
        <p>The original is not changed. Keep it, because it is still your protected version.</p>

        <h2>If you forgot the password</h2>
        <p>There is no reset link for a PDF. The password is not kept by a company that could send it to you again. These steps solve it more often than any software:</p>
        <ol style={olStyle}>
          <li style={liStyle}><strong>Read the message it came with.</strong> Banks, clinics and payroll offices often explain the rule, for example part of an ID number or a date of birth.</li>
          <li style={liStyle}><strong>Search your password manager</strong> and the saved passwords in your browser. Try the name of the sender as well as the name of the file.</li>
          <li style={liStyle}><strong>Ask the sender</strong> for a new copy or for the password. For a statement or a pay slip, the online account usually has another copy to download.</li>
          <li style={liStyle}><strong>Look for the source.</strong> If you made the PDF, the Word file or spreadsheet may still be on your computer or in a backup.</li>
        </ol>
        <p>What about programs that promise to "crack" a PDF? They guess passwords. Old 40-bit encryption is weak enough to break whatever the password is, but the qpdf manual compares AES-256 with a strong password to <a href="https://qpdf.readthedocs.io/en/stable/encryption.html" target="_blank" rel="noopener noreferrer">a general-purpose encryption tool like gpg</a>. Against that, guessing is not a realistic plan. Be careful with any site that asks you to upload a private document for it.</p>

        <h2>Is it legal?</h2>
        <p>Removing a password from your own document, or from one you have permission to unlock, is an ordinary task. Being able to lift a lock does not mean you have the right to do it.</p>
        <p>In the United States, <a href="https://www.law.cornell.edu/uscode/text/17/1201" target="_blank" rel="noopener noreferrer">17 U.S.C. § 1201</a> restricts getting around technical measures that control access to copyrighted works, and it speaks of doing so without the authority of the copyright owner. Other countries have their own rules. An employer or a client may also have set the limits on purpose. When in doubt, ask whoever made the file. This is general information, not legal advice.</p>

        <h2>If it does not work</h2>
        <ul style={ulStyle}>
          <li style={liStyle}><strong>"The password is wrong or the file is damaged."</strong> Type the password by hand instead of pasting it, since a pasted space counts. Then test it in your PDF reader.</li>
          <li style={liStyle}><strong>"This PDF needs a password to open."</strong> The file has a user password, so the blank field is not enough.</li>
          <li style={liStyle}><strong>"This PDF has no password protection"</strong> The lock is somewhere else. The text may be a scan, which you cannot copy because it is a picture, or a website may be asking for the password and not the PDF.</li>
          <li style={liStyle}><strong>It opens with a certificate or a company login.</strong> qpdf supports only <a href="https://qpdf.readthedocs.io/en/stable/encryption.html" target="_blank" rel="noopener noreferrer">password-based security</a>. Ask the organization that issued the file.</li>
        </ul>

        <h2>After you unlock it</h2>
        <p>Anyone who gets the unlocked copy can read it. Delete it when you finish, or protect it again. On a Mac, Preview can add a password from <a href="https://support.apple.com/guide/preview/password-protect-a-pdf-prvw587dd90f/mac" target="_blank" rel="noopener noreferrer"><strong>File &gt; Export &gt; Permissions</strong></a>. If you know the owner password, <strong>File &gt; Edit Permissions</strong> also lets you change what is allowed without removing the protection. For other ways to send private files, see <Link href="/blog/how-to-share-pdf-files-securely">how to share PDF files securely</Link>.</p>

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
