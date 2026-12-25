import type { Metadata } from "next"
import Link from "next/link"
import ArticleWrapper from "@/components/blog/ArticleWrapper"
import AuthorBox from "@/components/blog/AuthorBox"
import { cell, mb, median, testFiles } from "@/lib/compressionTest"

const url = "https://trulyfreetools.com/blog/pdf-compression-test-results"
const title = "PDF Compression Test: 18 Public PDFs, 3 Levels"
const description = "We ran 18 public PDFs from NASA, the IRS, NIST and others through our compressor at three levels. Every size, including the files that did not shrink."

export const metadata: Metadata = { title, description, alternates: { canonical: url } }

const schema = [
  {
    "@context": "https://schema.org", "@type": "Article", headline: title, description,
    datePublished: "2026-12-25", dateModified: "2026-12-25",
    author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
    publisher: { "@type": "Organization", name: "Truly Free PDF Tools", url: "https://trulyfreetools.com" },
    mainEntityOfPage: url,
  },
  {
    "@context": "https://schema.org", "@type": "Dataset", name: title, description, url,
    creator: { "@type": "Organization", name: "Truly Free PDF Tools", url: "https://trulyfreetools.com" },
    datePublished: "2026-12-25", isAccessibleForFree: true,
    variableMeasured: ["Original size", "Size at Low", "Size at Medium", "Size at High"],
  },
]

export default function CompressionTestPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ArticleWrapper
        category="OUR TEST" categoryColor="#0058c3" categoryBg="#eff6ff"
        title={title}
        description="Real documents you can download yourself, compressed at every level. The good results, the bad ones, and why they differ."
        date="December 25, 2026" readTime="5 min read"
        relatedLinks={[
          { href: "/compress-pdf", label: "Compress a PDF" },
          { href: "/blog/compress-pdf-without-losing-quality", label: "How to Choose a Level" },
          { href: "/blog/pdf-file-size-reducer-guide", label: "PDF Too Large to Email" },
        ]}
      >
        <p><strong>Short answer: it depends almost entirely on the images.</strong> At Medium, the best file in our test shrank by 78% and four of the 18 did not shrink at all. The middle result was {median("medium")}%. Three files with large photos or color scans lost more than half their size. Forms and black-and-white scans changed little or not at all, and text documents landed anywhere from 0% to 50%.</p>
        <p>We publish this because most compression figures online come without the file they were measured on. Here you can download each original and repeat the test.</p>

        <h2>Results for all 18 files</h2>
        <p>The percentage is the size removed. One MB here is one million bytes. Our tool counts 1,048,576 bytes as one MB, so on screen the first file shows as 35.2 MB.</p>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Compression results by file">
          <table style={{ minWidth: 560 }}>
            <thead><tr><th scope="col">File</th><th scope="col">Original</th><th scope="col">Low</th><th scope="col">Medium</th><th scope="col">High</th></tr></thead>
            <tbody>
              {testFiles.map(f => (
                <tr key={f.url}>
                  <th scope="row"><a href={f.url} target="_blank" rel="noopener noreferrer">{f.name}</a><br /><span style={{ fontWeight: 400 }}>{f.kind}, {f.pages} pages</span></th>
                  <td>{mb(f.original)}</td><td>{cell(f, "low")}</td><td>{cell(f, "medium")}</td><td>{cell(f, "high")}</td>
                </tr>
              ))}
              <tr><th scope="row">Median of the 18 files</th><td></td><td>−{median("low")}%</td><td>−{median("medium")}%</td><td>−{median("high")}%</td></tr>
            </tbody>
          </table>
        </div>
        <p>&quot;No change&quot; means the tool could not make a smaller file and said so. It counts as 0% in the median.</p>

        <h2>What the results show</h2>
        <h3>Large photos and color scans shrink a lot</h3>
        <p>The NASA Artemis plan went from 36.9 MB to 10.5 MB at Medium. That takes it from too big for a 25 MB attachment limit to well under it. The USGS booklet is a color scan, so each page is one large picture, and it lost 78%. Photos are not a guarantee, though: the USCIS guide is full of them and lost only 16%, because its images were already small.</p>
        <h3>Print files with CMYK images barely move</h3>
        <p>The Dietary Guidelines file is 32 MB and only lost 2%. Almost all of its pictures use CMYK, the color model of printing presses. Our tool leaves CMYK images alone, because converting them in a browser can shift the colors. For a file like this, look for a web version, or export a new PDF from the source document.</p>
        <h3>Old black-and-white scans are already tight</h3>
        <p>The 1958 and 1971 reports store each page as pure black and white with CCITT compression, a method made for fax pages. We skip those images too, so only about 1% came off.</p>
        <h3>Text and forms have little to give</h3>
        <p>Form 1040, its instructions, Publication 17 and Form I-9 did not shrink at any level. They hold between one and three images each. What they weigh is text, fonts and form fields, and we do not touch those.</p>

        <h2>Did the documents stay intact?</h2>
        <p>The tool produced 41 smaller files. For each one we counted the pages and extracted all the text with pdftotext, then compared both with the original. <strong>Every page count and every line of text matched.</strong></p>
        <p>Images do change. We looked at one page from each of four files side by side at reduced size, and two of those pages had a picture. Both pictures looked the same at Medium. At High, the small print in the scanned booklet was visibly softer, because in a scan the words are part of the picture. This was a quick look, not a quality score.</p>

        <h2>Which level to start with</h2>
        <ul>
          <li><strong>Low</strong> already gave most of the benefit in photo-heavy files: 56% off the Artemis plan. Use it if the file may be printed.</li>
          <li><strong>Medium</strong> is a good first try for email.</li>
          <li><strong>High</strong> is for strict upload limits. Do not use it on scans with small print.</li>
        </ul>
        <p>If Low removes almost nothing, the higher levels usually add little. Two files did better: IRS Publication 15 went from 9% at Low to 38% at High, and the NASA handbook from 0% to 9%.</p>

        <h2>How we ran the test</h2>
        <ol>
          <li>We listed public documents from US government sites and downloaded them on December 25, 2026. Eight links returned an error or a web page instead of a PDF, and were left out. Every PDF that did download is in the table.</li>
          <li>Each file went through our own <Link href="/compress-pdf">Compress PDF</Link> tool three times, once per level, always from the original. Image mode was off.</li>
          <li>We used Google Chrome 159 on a Mac. Every run finished in under 12 seconds.</li>
          <li>We noted the size of the downloaded file in bytes, then checked pages and text as described above.</li>
        </ol>

        <h2>Limits of this test</h2>
        <ul>
          <li>We tested only our own tool. This is not a comparison with other compressors, and some of them may do better on CMYK or black-and-white scans.</li>
          <li>Eighteen government documents are not a sample of all PDFs. Yours may behave differently.</li>
          <li>Other browsers encode JPEG images in their own way, so sizes can vary a little.</li>
          <li>Agencies update their files. If a size does not match ours, the document has probably changed.</li>
        </ul>

        <AuthorBox />
      </ArticleWrapper>
    </>
  )
}
