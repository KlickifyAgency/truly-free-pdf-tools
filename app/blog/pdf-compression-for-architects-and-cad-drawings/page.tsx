import type { Metadata } from 'next'
import Link from 'next/link'
import ArticleWrapper from '@/components/blog/ArticleWrapper'
import AuthorBox from '@/components/blog/AuthorBox'

const url = 'https://trulyfreetools.com/blog/pdf-compression-for-architects-and-cad-drawings'
const description = "Why a compressor barely shrinks a vector CAD PDF, which AutoCAD and Revit export settings do, and how to avoid ruining the printed sheet."

export const metadata: Metadata = {
  title: "Compress CAD and Architectural PDFs: What Works",
  description,
  alternates: { canonical: url },
}

const thStyle = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: '2px solid #e5e9eb', color: '#181c1e' }
const tdStyle = { padding: '10px 12px', borderBottom: '1px solid #e5e9eb', verticalAlign: 'top' as const, color: '#2d3748' }

const faqs = [
  {
    q: "Does compressing a PDF change the scale of the drawing?",
    a: "Not with our tool. The page keeps its dimensions and only the images inside are re-encoded. Scale problems usually come from the print dialog, when “Fit” is selected instead of “Actual size”.",
  },
  {
    q: "Can I get a DWG back from a compressed PDF?",
    a: "Not with our tool, and compression does not make it any easier. Always keep the original DWG or RVT file, and treat the PDF as a copy for viewing and printing.",
  },
  {
    q: "Which level should I use for a set with renders?",
    a: "Start with Low (150 dpi). If the file is still too large and it is only for screen review, try Medium. Compare a render and a small detail before sending it.",
  },
]

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "How to Compress a CAD or Architectural PDF",
  description,
  datePublished: '2026-10-16',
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
        category="CAD & PLANS"
        categoryColor="#004a8d"
        categoryBg="#e0f0ff"
        title="How to Compress a CAD or Architectural PDF"
        description="Why a compressor barely shrinks a line drawing, which export settings do, and what to check before you print."
        date="October 16, 2026 · Updated December 25, 2026"
        readTime="5 min read"
        relatedLinks={[
          { href: "/compress-pdf", label: "Compress PDF" },
          { href: "/blog/pdf-file-size-reducer-guide", label: "PDF File Size Reducer Guide" },
          { href: "/blog/how-to-split-pdf-free", label: "How to Split a PDF" },
          { href: "/blog/pdf-compression-test-results", label: "Compression Test Results" },
        ]}
      >
        <p>If your drawing set was exported as pure linework, a PDF compressor will barely change its size, because most compressors shrink images and a line drawing has none. The real savings are in the export settings of AutoCAD or Revit. If the set contains renders, site photos, scans or shaded views, compression can help a lot.</p>

        <h2>First, find out what is inside the PDF</h2>

        <p>Open the file and zoom in as far as the viewer allows on a wall line, then on a logo or a render.</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>The edge stays sharp:</strong> it is vector. The PDF stores the line as an instruction (“draw from here to there”), not as pixels.</li>
          <li style={{ marginBottom: 8 }}><strong>The edge turns into squares:</strong> it is raster, meaning an image made of pixels.</li>
          <li style={{ marginBottom: 8 }}><strong>Everything on the sheet turns into squares:</strong> the whole page is a picture, either a scan or a view that the CAD program rasterized on export.</li>
        </ul>

        <div style={{ overflowX: 'auto', marginBottom: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>What makes the file heavy</th>
                <th style={thStyle}>What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>Renders, aerial photos, scanned details</td>
                <td style={tdStyle}>Compress the PDF, or lower the raster quality on export</td>
              </tr>
              <tr>
                <td style={tdStyle}>Shaded or shadowed Revit views</td>
                <td style={tdStyle}>Change the view settings and export again</td>
              </tr>
              <tr>
                <td style={tdStyle}>Very dense linework: hatches, contours, imported detail</td>
                <td style={tdStyle}>Simplify the drawing. A compressor will not help much</td>
              </tr>
              <tr>
                <td style={tdStyle}>Many sheets in one file</td>
                <td style={tdStyle}>Split it by discipline or by sheet</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>What a compressor does to a drawing</h2>

        <p>Our <Link href="/compress-pdf">Compress PDF tool</Link> re-encodes the images inside the file as JPEG and cleans up the file structure. Text, fonts, links and vector drawings stay as they are. So a plan with no images may come back almost the same size, or the tool will tell you there is little left to compress. That is not an error.</p>

        <p>Large sheets have a catch. The tool limits each image to the pixels needed to cover the longest side of the page at the level you choose. For a 36 × 24 inch sheet that works out to:</p>

        <div style={{ overflowX: 'auto', marginBottom: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>Level</th>
                <th style={thStyle}>Resolution</th>
                <th style={thStyle}>Longest side of an image, at most</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>Low</td>
                <td style={tdStyle}>150 dpi</td>
                <td style={tdStyle}>5,400 pixels</td>
              </tr>
              <tr>
                <td style={tdStyle}>Medium</td>
                <td style={tdStyle}>120 dpi</td>
                <td style={tdStyle}>4,320 pixels</td>
              </tr>
              <tr>
                <td style={tdStyle}>High</td>
                <td style={tdStyle}>96 dpi</td>
                <td style={tdStyle}>3,456 pixels</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>For a scanned sheet, start with Low. At 96 dpi, small dimension text on a full-size scan can become hard to read. The tool also skips CMYK images and pure black-and-white (1-bit) images, so an old bilevel scan of a blueprint may not shrink at all.</p>

        <p>The file is processed in your browser and is not uploaded, which is useful when a project is under a confidentiality agreement. Very large sets are more reliable on a computer than on a phone.</p>

        <h2>AutoCAD: settings that change the size</h2>

        <p>These options are in Autodesk’s <a href="https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-LT/files/GUID-36D8C81E-754F-4C7A-844E-3A5A131801D9.htm" target="_blank" rel="noopener noreferrer">Export to PDF Options dialog</a> (the EXPORTPDF command). The <a href="https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-LT/files/GUID-D51537B5-2F74-47F5-A9AE-046406895417.htm" target="_blank" rel="noopener noreferrer">PDF options of the PUBLISH command</a> include the same quality settings.</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>Vector quality.</strong> For a PDF that will be printed, Autodesk says to match the resolution of the plotter or printer. It also warns that a higher resolution means a larger file and slower printing.</li>
          <li style={{ marginBottom: 8 }}><strong>Raster image quality.</strong> Controls the images, and cannot be set higher than the vector quality. Lower this first if the sheet contains photos or renders.</li>
          <li style={{ marginBottom: 8 }}><strong>Convert all text to geometry.</strong> Leave it off unless you need it. Autodesk states that it increases the file size and that text can look pixelated at high zoom.</li>
          <li style={{ marginBottom: 8 }}><strong>SHX fonts.</strong> AutoCAD always converts SHX text to geometry, even with that option off. TrueType fonts can be embedded instead.</li>
          <li style={{ marginBottom: 8 }}><strong>Layer information.</strong> Include it if the recipient needs to turn layers on and off. Leave it out if they only need to look at the sheet.</li>
        </ul>

        <h2>Revit: keep views in vector</h2>

        <p>Autodesk recommends <a href="https://help.autodesk.com/cloudhelp/2027/ENU/Revit-DocumentPresent/files/GUID-EDEA2E5D-6094-4B9D-A4E7-43C95A3E0615.htm" target="_blank" rel="noopener noreferrer">vector processing whenever possible</a> and says it typically produces much smaller print files than raster processing. But Revit switches a view to raster on its own, even with Vector selected, when the view uses:</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>a shaded, Realistic or Textures visual style</li>
          <li style={{ marginBottom: 8 }}>shadows, ambient shadows, sketchy lines or depth cueing</li>
          <li style={{ marginBottom: 8 }}>point clouds</li>
          <li style={{ marginBottom: 8 }}>a gradient, sky or image background</li>
        </ul>

        <p>If one sheet is far heavier than the others, look for one of these. Turn it off in views that do not need it, such as a plan with ambient shadows left on, and export again. On a mixed sheet, Revit rasterizes only the views that require it.</p>

        <h2>When flattening makes sense</h2>

        <p>“Flattening” can mean two things, and they have different risks.</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>Flattening transparency.</strong> This turns overlapping transparent objects into opaque ones for printers that struggle with them. Acrobat Pro does it with <a href="https://helpx.adobe.com/acrobat/using/transparency-flattening-acrobat-pro.html" target="_blank" rel="noopener noreferrer">Flattener Preview</a>. High settings keep more objects as vectors and low settings turn more of them into pixels. It fixes printing problems. It is not a reliable way to shrink a file.</li>
          <li style={{ marginBottom: 8 }}><strong>Turning the page into a picture.</strong> Our optional image mode does this. Layers, links and selectable text are gone, and every line is limited to 150 dpi or less. It can rescue a very dense drawing that someone only needs to view on a screen. Do not use it for a set that will be built from, measured or marked up.</li>
        </ul>

        <h2>Before you print or issue the set</h2>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Keep the original export and compress a copy.</li>
          <li style={{ marginBottom: 8 }}>Check the smallest dimension text and the thinnest line at 100% and at high zoom.</li>
          <li style={{ marginBottom: 8 }}>Print one sheet at <strong>Actual size</strong>. In Acrobat, <a href="https://helpx.adobe.com/acrobat/current/basic-pdf-printing-tasks.html" target="_blank" rel="noopener noreferrer">“Fit” enlarges or reduces the page</a> to the paper, so the printed scale is no longer true.</li>
          <li style={{ marginBottom: 8 }}>Measure the scale bar or a known dimension on the paper.</li>
          <li style={{ marginBottom: 8 }}>Compress <strong>before</strong> applying a digital seal or certificate signature. Rewriting the file afterward changes the signed content, and the signature can show as invalid.</li>
        </ol>

        <h2>Still too big to send?</h2>

        <p><Link href="/split-pdf">Split the set</Link> into architectural, structural and MEP files, or send a link instead of an attachment. Our guide to <Link href="/blog/how-to-share-pdf-files-securely">sharing PDF files securely</Link> covers link permissions and expiration dates.</p>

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
