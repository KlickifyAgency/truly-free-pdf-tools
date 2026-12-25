import type { Metadata } from 'next'
import Link from 'next/link'
import ArticleWrapper from '@/components/blog/ArticleWrapper'
import AuthorBox from '@/components/blog/AuthorBox'

const url = 'https://trulyfreetools.com/blog/how-to-compress-a-medical-pdf-for-email'
const description = "Shrink medical records enough to email them, keep small print readable, and see what the federal HIPAA rules say about records sent by email."

export const metadata: Metadata = {
  title: "How to Compress a Medical PDF for Email",
  description,
  alternates: { canonical: url },
}

const thStyle = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: '2px solid #e5e9eb', color: '#181c1e' }
const tdStyle = { padding: '10px 12px', borderBottom: '1px solid #e5e9eb', verticalAlign: 'top' as const, color: '#2d3748' }

const faqs = [
  {
    q: "Can my doctor’s office refuse to accept records by email?",
    a: "It may ask you to use a portal, fax or mail instead, and many offices have their own policy on attachments. Ask which method they accept before you spend time preparing the file.",
  },
  {
    q: "Is it safe to compress medical records with an online tool?",
    a: "It depends on whether the tool uploads the file. Ours does the work inside your browser and does not send the PDF to a server. With any other service, read its privacy policy first.",
  },
  {
    q: "Will compression remove the patient’s name or other hidden data?",
    a: "No. Everything visible on the page stays there. Medium and High clear basic properties such as title and author, but do not count on that to anonymize a file. To leave out whole pages, print only the ones you need to a new PDF. To hide part of a page, use a real redaction tool, not a black box drawn on top.",
  },
]

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "How to Compress a Medical PDF for Email",
  description,
  datePublished: '2026-09-18',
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
        category="HOW-TO GUIDE"
        categoryColor="#16a34a"
        categoryBg="#f0fdf4"
        title="How to Compress a Medical PDF for Email"
        description="Make records small enough to send, keep the small print readable, and know what HIPAA says about email."
        date="September 18, 2026 · Updated December 25, 2026"
        readTime="5 min read"
        relatedLinks={[
          { href: "/compress-pdf", label: "Compress PDF" },
          { href: "/blog/how-to-share-pdf-files-securely", label: "How to Share PDF Files Securely" },
          { href: "/blog/compress-pdf-without-losing-quality", label: "Compress a PDF Without Losing Quality" },
        ]}
      >
        <p>Compress the PDF at the lightest level that fits your email limit, then read the smallest print on every page before you send it. If your clinic offers a patient portal, uploading the file there is usually better than emailing it. This page is general information, not legal or medical advice.</p>

        <h2>The size you need to reach</h2>

        <div style={{ overflowX: 'auto', marginBottom: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>Email service</th>
                <th style={thStyle}>Limit (checked December 2026)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>Gmail, personal accounts</td>
                <td style={tdStyle}><a href="https://support.google.com/mail/answer/6584?hl=en&co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">25 MB in total</a></td>
              </tr>
              <tr>
                <td style={tdStyle}>Outlook.com</td>
                <td style={tdStyle}><a href="https://support.microsoft.com/en-us/outlook/sending-limits-in-outlook-com" target="_blank" rel="noopener noreferrer">25 MB</a></td>
              </tr>
              <tr>
                <td style={tdStyle}>Yahoo Mail</td>
                <td style={tdStyle}><a href="https://help.yahoo.com/kb/SLN5673.html" target="_blank" rel="noopener noreferrer">25 MB for all attachments, sending and receiving</a></td>
              </tr>
              <tr>
                <td style={tdStyle}>iCloud Mail</td>
                <td style={tdStyle}><a href="https://support.apple.com/en-us/102198" target="_blank" rel="noopener noreferrer">20 MB per message</a>, more with Mail Drop</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>The clinic’s own mail server may accept less, and only the clinic can tell you its limit. Attachments also grow in transit: Google’s documentation for administrators says <a href="https://knowledge.workspace.google.com/admin/gmail/gmail-receiving-limits-in-google-workspace" target="_blank" rel="noopener noreferrer">encoding adds about 37%</a>. If you do not know the other side’s limit, a file under 14 MB is a safer target.</p>

        <h2>Compress the records</h2>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Open the <Link href="/compress-pdf">Compress PDF tool</Link> and choose the file. It is processed in your browser and is never uploaded to us.</li>
          <li style={{ marginBottom: 8 }}>Select <strong>Low</strong>. It keeps images at up to 150 dpi, the best quality of the three levels.</li>
          <li style={{ marginBottom: 8 }}>Click <strong>Compress PDF</strong> and compare the two sizes.</li>
          <li style={{ marginBottom: 8 }}>If it is still too large, start again from the original with <strong>Medium</strong>. Do not compress the compressed copy, because each pass loses more detail.</li>
          <li style={{ marginBottom: 8 }}>Download the file and check it before you attach it.</li>
        </ol>

        <p>Records exported from a portal are often mostly text, and there is little to remove from them. Scanned charts are images, so they shrink much more.</p>

        <p>If the PDF asks for a password, compression will be refused. When you know the password, <Link href="/remove-pdf-password">remove it first</Link>, and remember that the new copy is no longer protected.</p>

        <h2>Check that it can still be read</h2>

        <p>Compressing a scan removes detail, and in a medical record one lost character matters. At 100% zoom, look at:</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>decimal points and units in lab results (0.5 or 5, mg or mcg)</li>
          <li style={{ marginBottom: 8 }}>dates, dose amounts and reference ranges</li>
          <li style={{ marginBottom: 8 }}>handwritten notes, signatures and stamps</li>
          <li style={{ marginBottom: 8 }}>faint text from faxes and carbon copies</li>
          <li style={{ marginBottom: 8 }}>the patient’s name and date of birth on every page</li>
          <li style={{ marginBottom: 8 }}>the page count, compared with the original</li>
        </ul>

        <p>If anything is doubtful, go back to the original and use a lighter level or split the file. Avoid the optional image mode for records: it turns pages into pictures, so nobody can search or select the text.</p>

        <h2>If it is still too big</h2>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>Send only what was asked for.</strong> <Link href="/split-pdf">Split the PDF</Link> with custom ranges such as 1-3, 7-9. A shorter file is usually smaller and shows less. If the other pages are sensitive, print the ones you need to a new PDF instead, because an extract can carry shared data you cannot see.</li>
          <li style={{ marginBottom: 8 }}><strong>Send it in parts.</strong> Name them clearly, for example “Records part 1 of 3”.</li>
          <li style={{ marginBottom: 8 }}><strong>Scan it again</strong> in grayscale at a lower resolution, if you have the paper. Some very old black-and-white scans use an image format our compressor skips.</li>
        </ul>

        <h2>What HIPAA says about email</h2>

        <h3>If you are the patient</h3>

        <p>HIPAA’s rules <a href="https://www.ecfr.gov/current/title-45/section-160.102" target="_blank" rel="noopener noreferrer">apply to health plans, clearinghouses and providers</a> that handle certain electronic transactions, and to their business associates. A person sending their own records is not on that list. In practice, it also means those rules do not protect the copy sitting in your personal mailbox.</p>

        <p>You can also ask your provider to email your records to you. The access rule says they must provide them <a href="https://www.ecfr.gov/current/title-45/section-164.524" target="_blank" rel="noopener noreferrer">in the form and format you request</a> if they can readily produce them that way. In its <a href="https://www.federalregister.gov/documents/2013/01/25/2013-01073/modifications-to-the-hipaa-privacy-security-enforcement-and-breach-notification-rules-under-the" target="_blank" rel="noopener noreferrer">2013 rulemaking</a>, the Department of Health and Human Services (HHS) explained that if you are told about the risk and still prefer unencrypted email, you have the right to receive your information that way. HHS repeats this in <a href="https://www.hhs.gov/hipaa/for-professionals/faq/2060/do-individuals-have-the-right-under-hipaa-to-have/index.html" target="_blank" rel="noopener noreferrer">its FAQ</a>.</p>

        <h3>If you work for a provider</h3>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>HHS says the Privacy Rule <a href="https://www.hhs.gov/hipaa/for-professionals/faq/570/does-hipaa-permit-health-care-providers-to-use-email-to-discuss-health-issues-with-patients/index.html" target="_blank" rel="noopener noreferrer">does not prohibit unencrypted email</a> for treatment-related communication with patients, but reasonable safeguards apply.</li>
          <li style={{ marginBottom: 8 }}>The Security Rule requires <a href="https://www.ecfr.gov/current/title-45/section-164.312" target="_blank" rel="noopener noreferrer">measures against unauthorized access</a> to electronic health information in transit. Encryption is listed as an “addressable” specification, which means it has to be assessed, not ignored.</li>
          <li style={{ marginBottom: 8 }}>Your organization’s policy may be stricter than the federal rule. Ask your privacy officer before you use a personal mailbox or any online tool.</li>
        </ul>

        <h2>Send it with less risk</h2>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Type the address yourself and confirm it with the office. A wrong recipient is an easy mistake to make.</li>
          <li style={{ marginBottom: 8 }}>Keep diagnoses and ID numbers out of the subject line.</li>
          <li style={{ marginBottom: 8 }}>Protect the PDF with a password and give the password by phone. Our <Link href="/blog/how-to-share-pdf-files-securely">guide to sharing PDFs securely</Link> explains how. Our site can remove a password but cannot add one.</li>
          <li style={{ marginBottom: 8 }}>Afterward, delete copies you do not need from Downloads and Sent.</li>
        </ol>

        <h2>X-rays, CT, MRI and mammograms</h2>

        <p>Do not use a compressed PDF in place of the original images. For mammograms, the FDA says facilities cannot store or transfer them with lossy compression, because the images <a href="https://www.fda.gov/media/181152/download" target="_blank" rel="noopener noreferrer">would not be in their “original mammographic modality”</a>. JPEG, which our tool uses, is lossy. For any scan a doctor needs to interpret, ask the imaging center for the original digital images. The written report, usually a text PDF, is fine to compress.</p>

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
