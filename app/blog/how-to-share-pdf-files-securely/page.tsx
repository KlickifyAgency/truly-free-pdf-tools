import type { Metadata } from 'next'
import Link from 'next/link'
import ArticleWrapper from '@/components/blog/ArticleWrapper'
import AuthorBox from '@/components/blog/AuthorBox'

const url = 'https://trulyfreetools.com/blog/how-to-share-pdf-files-securely'
const description = "Set Google Drive, OneDrive or Dropbox links so only the right person opens your PDF, add a password for free, and send that password safely."

export const metadata: Metadata = {
  title: "How to Share PDF Files Securely: Links and Passwords",
  description,
  alternates: { canonical: url },
}

const thStyle = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: '2px solid #e5e9eb', color: '#181c1e' }
const tdStyle = { padding: '10px 12px', borderBottom: '1px solid #e5e9eb', verticalAlign: 'top' as const, color: '#2d3748' }

const faqs = [
  {
    q: "Is it safe to email a PDF without a password?",
    a: "For a menu or a flyer, yes. For anything with ID numbers, bank details or health information, use a restricted link or an opening password, because an attachment can be forwarded and stays in both mailboxes.",
  },
  {
    q: "What if the recipient does not have a Google or Microsoft account?",
    a: "Send the PDF with an opening password instead, and give the password by phone. Avoid switching the link to “anyone with the link” just to save time.",
  },
  {
    q: "What happens if I forget the password I added?",
    a: "Our tool cannot recover it, so keep the original unprotected file in a safe place. If you know the password and no longer need it, you can remove it.",
  },
  {
    q: "Can I stop access after someone has downloaded the PDF?",
    a: "No. Removing access or letting a link expire only affects the copy in the cloud. A file that was already saved stays with that person.",
  },
]

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "How to Share PDF Files Securely",
  description,
  datePublished: '2026-10-24',
  dateModified: '2026-12-25',
  author: { '@type': 'Person', name: 'George Smith', url: 'https://www.linkedin.com/in/george-smith-832113217/' },
  publisher: { '@type': 'Organization', name: 'Truly Free PDF Tools', url: 'https://trulyfreetools.com' },
  mainEntityOfPage: url,
  inLanguage: 'en',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <ArticleWrapper
        category="SECURITY"
        categoryColor="#b91c1c"
        categoryBg="#fef2f2"
        title="How to Share PDF Files Securely"
        description="Set link permissions correctly, add a password for free, and avoid the mistakes that expose a document."
        date="October 24, 2026 · Updated December 25, 2026"
        readTime="4 min read"
        relatedLinks={[
          { href: "/blog/how-to-remove-pdf-password", label: "How to Remove a PDF Password" },
          { href: "/blog/how-to-compress-a-medical-pdf-for-email", label: "Compress a Medical PDF for Email" },
          { href: "/split-pdf", label: "Split PDF" },
        ]}
      >
        <p>The safest simple method is to share a cloud link that opens only for the recipient’s account, not for “anyone with the link”, and to remove access when they are done. If you must send the file itself, protect the PDF with an opening password and give the password through a different channel, such as a phone call.</p>

        <h2>Before you share: send less</h2>

        <p>Send only the pages the other person needs. You can <Link href="/split-pdf">extract them in your browser</Link> without uploading the file. Then open the new PDF and check it. If the other pages are confidential, print the ones you need to a new PDF instead, because an extracted page can still carry shared data you cannot see.</p>

        <h2>Option 1: a link for one person</h2>

        <p>The setting that matters most is who can open the link. If it says “anyone”, whoever receives a forwarded copy can open the PDF too.</p>

        <div style={{ overflowX: 'auto', marginBottom: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>Service</th>
                <th style={thStyle}>Limit to named people</th>
                <th style={thStyle}>Expiration date</th>
                <th style={thStyle}>Password on the link</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>Google Drive</td>
                <td style={tdStyle}>Yes: “Restricted”</td>
                <td style={tdStyle}>Work and school accounts</td>
                <td style={tdStyle}>Not offered in the sharing help</td>
              </tr>
              <tr>
                <td style={tdStyle}>OneDrive</td>
                <td style={tdStyle}>Yes: “Specific people” or “Only people added”</td>
                <td style={tdStyle}>Microsoft 365 subscribers</td>
                <td style={tdStyle}>Microsoft 365 subscribers</td>
              </tr>
              <tr>
                <td style={tdStyle}>Dropbox</td>
                <td style={tdStyle}>Yes: add the person directly</td>
                <td style={tdStyle}>Professional and team plans</td>
                <td style={tdStyle}>Professional and team plans</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>Sources, checked December 2026: <a href="https://support.google.com/drive/answer/7166529?hl=en&co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">Google Drive</a>, <a href="https://support.microsoft.com/en-us/onedrive/share-files-and-folders-in-microsoft-onedrive" target="_blank" rel="noopener noreferrer">OneDrive</a>, <a href="https://help.dropbox.com/share/set-link-permissions" target="_blank" rel="noopener noreferrer">Dropbox</a>.</p>

        <h3>Google Drive</h3>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Select the PDF and click <strong>Share</strong>.</li>
          <li style={{ marginBottom: 8 }}>Type the person’s email address and choose <strong>Viewer</strong>.</li>
          <li style={{ marginBottom: 8 }}>Under <strong>General access</strong>, keep <strong>Restricted</strong>.</li>
          <li style={{ marginBottom: 8 }}>To make copying harder, open <strong>Settings</strong> in the Share window and turn off download, copy and print for viewers and commenters.</li>
          <li style={{ marginBottom: 8 }}>With a work or school account, click the arrow next to the person’s name and select <strong>Add expiration</strong>. The date must be within one year.</li>
        </ol>

        <p>To end access, open the Share window again, click the arrow next to the name and choose <strong>Remove access</strong>, then save. Check the parent folder too: a file inherits the permissions of the folder it is in.</p>

        <h3>OneDrive</h3>

        <p>Share with specific people and choose <strong>Can view</strong>. If you need an expiration date or a password, Microsoft says they apply to extra links you create, not to the main (“hero”) link. The <strong>Can’t download</strong> permission or <strong>Block download</strong> option stops people from saving the file directly.</p>

        <h3>Dropbox</h3>

        <p>On an eligible plan, open the link settings and turn on <strong>Require password</strong> or <strong>Expiration</strong>. The link stops working at 11:59 pm on the chosen day, in your time zone. These settings affect only people who use the link. Someone you added directly keeps their access.</p>

        <h2>Option 2: a password on the PDF</h2>

        <p>This protects the file wherever it goes, including a forwarded email. <strong>Our site cannot do this.</strong> Our <Link href="/remove-pdf-password">Remove password tool</Link> only takes passwords off. These two free programs add one:</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>Preview, on a Mac.</strong> Choose <strong>File &gt; Export</strong>, click <strong>Permissions</strong>, select <strong>Require Password To Open Document</strong>, and set the passwords. <a href="https://support.apple.com/guide/preview/password-protect-a-pdf-prvw587dd90f/mac" target="_blank" rel="noopener noreferrer">Apple’s guide</a> has every step.</li>
          <li style={{ marginBottom: 8 }}><strong>LibreOffice, on Windows, Mac or Linux.</strong> If you have the original document, export it as PDF and use <strong>Set passwords</strong> in the <a href="https://help.libreoffice.org/latest/en-US/text/shared/01/ref_pdf_export_security.html" target="_blank" rel="noopener noreferrer">Security tab</a>.</li>
        </ul>

        <p>Then close the file and open it again to confirm that it asks for the password.</p>

        <h3>Use an opening password, not just restrictions</h3>

        <p>A PDF can have two kinds of protection:</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>A password to open.</strong> Without it, the content cannot be read. This is the one you want.</li>
          <li style={{ marginBottom: 8 }}><strong>Restrictions on printing, copying or editing.</strong> Anyone can still read the document, and the block depends on the PDF reader respecting it. Tools such as ours can remove these restrictions without a password. Treat them as a request, not as security.</li>
        </ul>

        <p>Length matters more than symbols. The UK’s National Cyber Security Centre suggests <a href="https://www.ncsc.gov.uk/blog-post/three-random-words-or-thinkrandom-0" target="_blank" rel="noopener noreferrer">three random words</a> joined together. Do not use the recipient’s birthday, phone number or invoice number.</p>

        <h2>Send the password another way</h2>

        <p>If the PDF and its password are in the same mailbox, one stolen account exposes both. Email the PDF, then call or text the password. A second email to the same address does not solve the problem.</p>

        <p>Agree on it in advance when you can: “I’ll call you at noon with the password.” That also confirms that the address and the person are right.</p>

        <h2>What none of this prevents</h2>

        <p>Anyone who can see a document can photograph the screen. Google gives the same warning about <a href="https://support.google.com/mail/answer/7674059?hl=en&co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">Gmail’s confidential mode</a>, which can set an expiration date on a message and its attachments but cannot stop screenshots. Blocking downloads and setting expiration dates reduces careless copying. It does not control someone who wants to keep a copy.</p>

        <p>If you send contracts, health records or client files regularly, use the portal your company or provider already offers. It keeps access under one policy.</p>

        <h2>A quick check before you send</h2>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Open the link in a private browser window. If the PDF appears without signing in, the link is public.</li>
          <li style={{ marginBottom: 8 }}>Read the recipient’s address one more time.</li>
          <li style={{ marginBottom: 8 }}>Set a reminder to remove access.</li>
        </ol>

        <h2>Frequently asked questions</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}

        <AuthorBox />
      </ArticleWrapper>
    </>
  )
}
