import type { Metadata } from 'next'
import Link from 'next/link'
import ArticleWrapper from '@/components/blog/ArticleWrapper'
import AuthorBox from '@/components/blog/AuthorBox'

const url = 'https://trulyfreetools.com/blog/how-to-sign-a-pdf-on-android-without-an-app'
const description = "Sign a PDF on Android with what your phone already has: Files by Google, Google Drive or Chrome. Exact steps, limits, and when to use Adobe."

export const metadata: Metadata = {
  title: "How to Sign a PDF on Android Without an App",
  description,
  alternates: { canonical: url },
}

const thStyle = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: '2px solid #e5e9eb', color: '#181c1e' }
const tdStyle = { padding: '10px 12px', borderBottom: '1px solid #e5e9eb', verticalAlign: 'top' as const, color: '#2d3748' }

const faqs = [
  {
    q: "Can I sign with a photo of my signature?",
    a: "The Google tools described here have a pen, not an option to insert an image. If you must use a saved signature, use a tool made for signing, such as Adobe Acrobat.",
  },
  {
    q: "Can I sign without Google Drive or an Adobe account?",
    a: "Not with the methods on this page: Files by Google saves the signed copy to Drive, and Adobe asks you to sign in. PDF24's web tool can also sign a PDF without an account, but it uploads the file to its servers. Otherwise, print the page, sign it on paper and scan it.",
  },
  {
    q: "Can the other person erase my drawn signature?",
    a: "Possibly. A pen annotation can stay as a separate layer that some editors can change. Keep your own copy of what you sent. If tampering is a real concern, ask for a certificate signature.",
  },
]

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "How to Sign a PDF on Android Without an App",
  description,
  datePublished: '2026-10-30',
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
        category="ANDROID"
        categoryColor="#2563eb"
        categoryBg="#e0f0ff"
        title="How to Sign a PDF on Android Without an App"
        description="Use Files by Google, Google Drive or your browser. Exact steps, and when a drawn signature is not enough."
        date="October 30, 2026 · Updated December 25, 2026"
        readTime="5 min read"
        relatedLinks={[
          { href: "/blog/how-to-share-pdf-files-securely", label: "How to Share PDF Files Securely" },
          { href: "/compress-pdf", label: "Compress PDF" },
          { href: "/merge-pdf", label: "Merge PDF" },
          { href: "/blog/best-free-pdf-tools-2026", label: "Best Free PDF Tools 2026" },
        ]}
      >
        <p>You can sign a PDF on Android without installing anything new if your phone already has <strong>Files by Google</strong> or <strong>Google Drive</strong>. Open the PDF, tap the edit (pencil) button at the bottom right, choose the pen, write your signature with your finger, and save a copy. If you want to use only the browser, Adobe’s web tool works too, but it uploads the file and asks you to sign in.</p>

        <p>Truly Free PDF Tools does not have a signing tool, so nothing below depends on our site.</p>

        <h2>Which method to use</h2>

        <div style={{ overflowX: 'auto', marginBottom: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>Your situation</th>
                <th style={thStyle}>Use</th>
                <th style={thStyle}>Keep in mind</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>The PDF is saved on your phone</td>
                <td style={tdStyle}>Files by Google</td>
                <td style={tdStyle}>The signed copy is saved to Google Drive</td>
              </tr>
              <tr>
                <td style={tdStyle}>The PDF is in Drive</td>
                <td style={tdStyle}>Google Drive</td>
                <td style={tdStyle}>Pen only, no typed text</td>
              </tr>
              <tr>
                <td style={tdStyle}>The PDF is open on a web page</td>
                <td style={tdStyle}>Chrome</td>
                <td style={tdStyle}>It may hand you over to Drive</td>
              </tr>
              <tr>
                <td style={tdStyle}>You need typed text plus a signature</td>
                <td style={tdStyle}>Adobe Acrobat on the web</td>
                <td style={tdStyle}>Upload and Adobe account required</td>
              </tr>
              <tr>
                <td style={tdStyle}>Someone sent you a Google signature request</td>
                <td style={tdStyle}>The link in the email</td>
                <td style={tdStyle}>You fill in the fields they marked</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Files by Google</h2>

        <p>These steps come from <a href="https://support.google.com/files/answer/15949407?hl=en" target="_blank" rel="noopener noreferrer">Google’s help page for Files</a>, checked December 2026.</p>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Open <strong>Files by Google</strong> and tap the PDF.</li>
          <li style={{ marginBottom: 8 }}>At the bottom right, tap <strong>Edit</strong>.</li>
          <li style={{ marginBottom: 8 }}>Choose the <strong>Pen</strong>, then a thin brush and a dark color.</li>
          <li style={{ marginBottom: 8 }}>Zoom in on the signature line and sign with your finger or a stylus. If it goes wrong, use <strong>Undo</strong> or <strong>Erase</strong>.</li>
          <li style={{ marginBottom: 8 }}>At the top right, tap <strong>Save copy</strong>.</li>
        </ol>

        <p>The copy is uploaded to your Google Drive, where you can rename it and choose the folder. The original on your phone stays unsigned. If you do not want the document in the cloud, this method is not for you.</p>

        <h2>Google Drive</h2>

        <p>Drive has a similar pen. Google says <a href="https://support.google.com/drive/answer/13207179?hl=en" target="_blank" rel="noopener noreferrer">annotating PDFs</a> requires Android 6.0 or later.</p>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Open the PDF in the <strong>Google Drive</strong> app.</li>
          <li style={{ marginBottom: 8 }}>At the bottom right, tap the annotate button.</li>
          <li style={{ marginBottom: 8 }}>Pick the pen and write your signature.</li>
          <li style={{ marginBottom: 8 }}>Save. You can overwrite the original or make a new copy with another name. Choose the copy, so you keep a clean version.</li>
        </ol>

        <p>The tools listed are a pen, a highlighter, an eraser, and undo and redo. There is no text box, so a printed name or a date has to be written by hand.</p>

        <h2>Chrome</h2>

        <p>Chrome can open a PDF from a website without downloading it. <a href="https://support.google.com/chrome/answer/16215622?hl=en&co=GENIE.Platform%3DAndroid" target="_blank" rel="noopener noreferrer">Google’s Chrome help</a> says this needs Android 12 or later and does not work in Incognito mode.</p>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Tap the PDF link to open it.</li>
          <li style={{ marginBottom: 8 }}>At the bottom right, tap <strong>Edit</strong>.</li>
          <li style={{ marginBottom: 8 }}>According to that page, the PDF then opens in Google Drive, with the same pen.</li>
        </ol>

        <p>In December 2026, <a href="https://piunikaweb.com/2026/12/15/chrome-on-android-now-has-built-in-annotation-toolbar-for-pdfs/" target="_blank" rel="noopener noreferrer">PiunikaWeb reported</a> that Google was starting to roll out a toolbar inside Chrome itself. So you may see either behavior. If there is no Edit button, tap <strong>More</strong>, then <strong>Download</strong>, and use Files by Google.</p>

        <h2>Only the browser: Adobe Acrobat on the web</h2>

        <p>Adobe’s <a href="https://www.adobe.com/acrobat/online/sign-pdf.html" target="_blank" rel="noopener noreferrer">Fill and sign page</a> runs in the browser. It is the better choice when a form needs typed text as well as a signature.</p>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Open the page and select your PDF. Adobe says the file is uploaded to Acrobat on the web.</li>
          <li style={{ marginBottom: 8 }}>Sign in. The page says you must be signed in to complete the form.</li>
          <li style={{ marginBottom: 8 }}>Use the <strong>Sign</strong> panel to fill in the fields and add your signature.</li>
          <li style={{ marginBottom: 8 }}>Tap <strong>Next</strong>, then download the file or share a link.</li>
        </ol>

        <p>Adobe states that it deletes the file unless you sign in to save it. Because signing in is part of this process, check your Adobe storage afterward and delete the document if you do not want it kept there.</p>

        <h2>If someone sent you a Google eSignature request</h2>

        <p>Open the link in the email, tap each colored field, and type or draw your signature. Then tap <strong>Adopt and sign</strong>, and <strong>Mark Complete</strong> at the end, as described in <a href="https://support.google.com/docs/answer/12315692?hl=en" target="_blank" rel="noopener noreferrer">Google’s eSignature help</a>. Creating a request is different: it needs an <a href="https://support.google.com/docs/answer/16704506?hl=en" target="_blank" rel="noopener noreferrer">eligible Workspace plan</a>, such as Workspace Individual or Business Standard.</p>

        <h2>Drawn signature or certificate signature?</h2>

        <p>These are not the same thing, and the difference matters more than which app you use.</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>Drawn signature.</strong> It is ink on the page. It shows what you wrote, but it does not prove who wrote it or whether the file was changed later. Every pen method above produces this.</li>
          <li style={{ marginBottom: 8 }}><strong>Certificate signature (digital signature).</strong> It uses cryptography. The US standards agency NIST defines it as a way to <a href="https://csrc.nist.gov/glossary/term/digital_signature" target="_blank" rel="noopener noreferrer">verify the origin and integrity of the data</a>. A PDF reader can check it and show whether the document was altered.</li>
        </ul>

        <p>In the United States, a signature <a href="https://www.law.cornell.edu/uscode/text/15/7001" target="_blank" rel="noopener noreferrer">cannot be denied legal effect solely because it is electronic</a>. That law has <a href="https://www.law.cornell.edu/uscode/text/15/7003" target="_blank" rel="noopener noreferrer">exceptions</a>, including wills, adoption, divorce and court documents. The person receiving the document can also have their own requirements. For a lease, a loan or anything filed with a government office, ask first: “Do you accept a signature drawn on the PDF, or do you need a digital certificate?” This is general information, not legal advice.</p>

        <h2>When it does not work</h2>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>No Edit button:</strong> update the app, or try the other one. Files by Google and Drive are separate apps.</li>
          <li style={{ marginBottom: 8 }}><strong>The signature looks thick or shaky:</strong> zoom in before you write and choose the thinnest brush.</li>
          <li style={{ marginBottom: 8 }}><strong>The PDF asks for a password:</strong> if you know it, <Link href="/remove-pdf-password">remove the password</Link> and sign the new copy.</li>
          <li style={{ marginBottom: 8 }}><strong>The signed file is too large to email:</strong> <Link href="/compress-pdf">compress it</Link>. Do this only with a drawn signature. Changing a file that has a certificate signature can invalidate it.</li>
          <li style={{ marginBottom: 8 }}><strong>You need to return only the signed page:</strong> <Link href="/split-pdf">extract it</Link> and send that page, if the other side agrees.</li>
        </ul>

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
