import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import ArticleWrapper from "../../../components/blog/ArticleWrapper";
import AuthorBox from "@/components/blog/AuthorBox";

export const metadata: Metadata = {
  title: "PDF Statistics 2026: Only Figures With a Source",
  description: "PDF statistics you can check: web share, page counts, accessibility and Adobe data, each linked to its source, plus popular numbers nobody can trace.",
  alternates: { canonical: "https://trulyfreetools.com/blog/pdf-statistics-2026" },
};

const th: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#181c1e", fontWeight: 700 };
const td: CSSProperties = { verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#2d3748" };

const faqs = [
  { q: "How many PDFs are created every day?", a: "There is no measured figure. PDFs are made on private devices, printers, scanners and servers that report to no one. Any daily number is an estimate, and we have not found one with a published method." },
  { q: "Which figure is safest to cite about PDF use?", a: "For the web, use the Common Crawl share and name the crawl. For use in software, use Adobe's 400 billion opens per year, and say it covers Adobe products only." },
  { q: "Can I suggest a source?", a: "Yes. Send it through our contact page with a link to the original report. We add figures only when the organization that produced them explains what was counted." },
];

export default function PdfStatistics2026Page() {
  const articleSchema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: "PDF Statistics 2026: Only Figures With a Source",
    description: "PDF statistics you can check: web share, page counts, accessibility and Adobe data, each linked to its source, plus popular numbers nobody can trace.",
    datePublished: "2026-06-09", dateModified: "2026-12-25",
    author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
    publisher: { "@type": "Organization", name: "Truly Free PDF Tools", url: "https://trulyfreetools.com" },
    mainEntityOfPage: "https://trulyfreetools.com/blog/pdf-statistics-2026",
  };
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const speakableSchema = {
    "@context": "https://schema.org", "@type": "WebPage",
    "@id": "https://trulyfreetools.com/blog/pdf-statistics-2026#webpage",
    url: "https://trulyfreetools.com/blog/pdf-statistics-2026",
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#faq"] },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <ArticleWrapper
        category="DATA" categoryColor="#7c3aed" categoryBg="#f5f3ff"
        title="PDF Statistics 2026: Only Figures With a Source"
        description="Every figure here links to the organization that produced it, with the year and what it leaves out. The popular numbers we could not trace are listed too."
        date="June 9, 2026 · Updated December 25, 2026" readTime="6 min read"
        relatedLinks={[
          { href: "/blog/pdf-compression-test-results", label: "PDF Compression Test Results" },
          { href: "/blog/pdf-file-size-reducer-guide", label: "PDF File Size Guide" },
          { href: "/blog/best-free-pdf-tools-2026", label: "Best Free PDF Tools 2026" },
        ]}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#5a6778", letterSpacing: "-0.01em" }}>, Founder, Klickify Agency</span></div></div>

        <p>Nobody knows how many PDFs exist, and no one counts how many are created each day. What can be measured is narrower: PDFs found by web crawlers, PDFs opened in Adobe's products, and samples checked by governments and researchers. This page lists only figures we could trace to the organization that produced them, with a link to each one.</p>
        <p>An earlier version of this page gave numbers on daily use, file sizes and market share with no source behind them. We deleted them all in December 2026. If you quoted one, please replace it.</p>

        <h2>PDFs on the public web</h2>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={{ width: "100%", minWidth: 580, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 }}>
            <thead>
              <tr>
                <th scope="col" style={th}>Figure</th>
                <th scope="col" style={th}>Source and year</th>
                <th scope="col" style={th}>What it does not tell you</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" style={th}>0.86% of crawled pages are PDFs; 92.5% are HTML</th>
                <td style={td}><a href="https://commoncrawl.github.io/cc-crawl-statistics/plots/mimetypes" target="_blank" rel="noopener noreferrer">Common Crawl</a>, crawl CC-MAIN-2026-51, type detected from content</td>
                <td style={td}>Share of the whole internet. A crawl is a sample of public pages, and misses files behind logins</td>
              </tr>
              <tr>
                <th scope="row" style={th}>20,578,394 PDFs, about 38 TB</th>
                <td style={td}><a href="https://groups.google.com/g/duallab/c/hIbFNLaqG_Y" target="_blank" rel="noopener noreferrer">Dual Lab</a>, analysis of the June 2026 Common Crawl</td>
                <td style={td}>How many PDFs are on the web in total. It is one crawl</td>
              </tr>
              <tr>
                <th scope="row" style={th}>7.9 million unique PDFs, nearly 8 TB</th>
                <td style={td}><a href="https://digitalcorpora.org/corpora/file-corpora/cc-main-2021-31-pdf-untruncated/" target="_blank" rel="noopener noreferrer">SafeDocs corpus</a>, July and August 2021</td>
                <td style={td}>Representativeness. Its authors say it cannot be rigorously assessed</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Do not read the two PDF counts as growth from 2021 to 2026. The crawls differ in size and method, and the 2021 set had duplicates removed.</p>

        <h2>What a typical web PDF looks like</h2>
        <p>These come from the same <a href="https://groups.google.com/g/duallab/c/hIbFNLaqG_Y" target="_blank" rel="noopener noreferrer">Dual Lab report</a>, published in August 2026. The report explains its method.</p>
        <ul style={{ listStyle: "disc", paddingLeft: 24, marginBottom: 18 }}>
          <li><strong>Most are short.</strong> 5.8 million files have one page and 4.9 million have two or three. By our arithmetic, that is about 52% of the set.</li>
          <li><strong>9.26% contain interactive forms</strong> (1,905,490 files).</li>
          <li><strong>2.04% carry a digital signature</strong> (419,069 files).</li>
          <li><strong>2.5% are encrypted but open without a password</strong> (513,342 files). Another 80,062 need a password to open.</li>
          <li><strong>PDF 1.7 is the most common version</strong>, with more than 6 million files.</li>
        </ul>
        <p>Dividing 38 TB by the number of files gives a mean of about 1.8 MB per PDF. That is our calculation, not a figure from the report. A few huge files pull a mean up, so the typical file is probably smaller. Contracts, invoices and scans that people send by email are not in this sample at all.</p>

        <h2>PDF use in Adobe products</h2>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={{ width: "100%", minWidth: 580, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 }}>
            <thead>
              <tr>
                <th scope="col" style={th}>Figure</th>
                <th scope="col" style={th}>Source and year</th>
                <th scope="col" style={th}>What it does not tell you</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" style={th}>More than 400 billion PDFs opened in a year</th>
                <td style={td}><a href="https://blog.adobe.com/en/publish/2023/06/15/celebrating-30-years-of-digital-transformation-with-adobe-acrobat" target="_blank" rel="noopener noreferrer">Adobe blog</a>, June 2023, about the previous year. Adobe still lists <a href="https://www.adobe.com/about-adobe/fast-facts.html" target="_blank" rel="noopener noreferrer">"400 billion +" opened annually</a></td>
                <td style={td}>Opens outside Adobe products, or how many different files or people that represents</td>
              </tr>
              <tr>
                <th scope="row" style={th}>$3.18 billion in Document Cloud revenue, up 18%</th>
                <td style={td}><a href="https://www.sec.gov/Archives/edgar/data/796343/000079634325000004/adbe-20241129.htm" target="_blank" rel="noopener noreferrer">Adobe 10-K</a>, fiscal 2024</td>
                <td style={td}>The size of the PDF market. It is one company, and the line includes services such as e-signatures</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>The <a href="https://www.sec.gov/Archives/edgar/data/796343/000079634326000003/adbe-20251128.htm" target="_blank" rel="noopener noreferrer">fiscal 2025 report</a> groups subscription revenue by type of customer instead. Its "Business Professionals &amp; Consumers" line was $6.50 billion. That is a wider group, so do not compare it with the $3.18 billion.</p>

        <h2>Accessibility of PDFs</h2>
        <p>This is the best documented area, because public bodies publish checks. The results are poor.</p>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={{ width: "100%", minWidth: 580, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 }}>
            <thead>
              <tr>
                <th scope="col" style={th}>Figure</th>
                <th scope="col" style={th}>Source and year</th>
                <th scope="col" style={th}>What it does not tell you</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" style={th}>95.2% of PDFs on sampled state and local government sites need some remediation</th>
                <td style={td}><a href="https://www.ada.gov/assets/pdfs/web-fria.pdf" target="_blank" rel="noopener noreferrer">US Department of Justice</a>, regulatory analysis for the 2024 web accessibility rule</td>
                <td style={td}>The state of every site. The sample was 28 websites holding 43,502 PDFs</td>
              </tr>
              <tr>
                <th scope="row" style={th}>41% of top-viewed public electronic documents fully conform</th>
                <td style={td}><a href="https://www.section508.gov/manage/section-508-assessment/2026/reading/" target="_blank" rel="noopener noreferrer">GSA, FY 2026 Section 508 assessment</a></td>
                <td style={td}>All federal documents. 49 of 69 agencies tested, and each reported its own results. Not every document is a PDF</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Less than 3.2% of 20,000 scholarly PDFs met all six criteria; 74.9% met none</th>
                <td style={td}><a href="https://arxiv.org/abs/2410.03022" target="_blank" rel="noopener noreferrer">Kumar and Wang, 2024</a>, papers from 2014 to 2023</td>
                <td style={td}>PDFs outside academic publishing</td>
              </tr>
              <tr>
                <th scope="row" style={th}>2.4% of 11,397 scientific PDFs met all criteria</th>
                <td style={td}><a href="https://arxiv.org/abs/2105.00076" target="_blank" rel="noopener noreferrer">Wang and others, 2021</a>, papers from 2010 to 2019</td>
                <td style={td}>A trend. Its criteria differ from the 2024 study</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>The Justice Department sample has two more useful details. The median government PDF had 3 pages, while the mean was 14, because a few long files skew it. And 15.0% had not been modified since before 2012.</p>

        <h2>Are PDF reports read?</h2>
        <p>A 2014 World Bank working paper found that <a href="https://ideas.repec.org/p/wbk/wbrwps/6851.html" target="_blank" rel="noopener noreferrer">more than 31% of its policy reports were never downloaded</a>, and about 13% were downloaded at least 250 times. The figure is often repeated as "nobody reads PDFs". That goes too far. The Bank later explained that the study covered <a href="https://blogs.worldbank.org/en/developmenttalk/report-downloads-and-impact-tales-trending-working-paper" target="_blank" rel="noopener noreferrer">only certain technical and country reports</a> in one database, and that other reports were downloaded millions of times.</p>

        <h2>The standard itself</h2>
        <p>Dates here come from the <a href="https://loc.gov/preservation/digital/formats/fdd/fdd000474.shtml" target="_blank" rel="noopener noreferrer">Library of Congress format description</a>. Adobe published the first PDF specification in June 1993. PDF 1.7 became the international standard ISO 32000-1 in 2008. PDF 2.0 followed as ISO 32000-2 in 2017, with a revised edition in December 2020. Since April 2023 the PDF Association has offered PDF 2.0 as a free download.</p>

        <h2>Popular numbers we could not trace</h2>
        <p>You will see these in many articles. We looked for the original count or survey and did not find one we could check.</p>
        <ul style={{ listStyle: "disc", paddingLeft: 24, marginBottom: 18 }}>
          <li><strong>"2.5 trillion PDFs exist."</strong> This goes back to <a href="https://itextpdf.com/blog/technical-notes/do-you-know-how-many-pdf-documents-exist-world" target="_blank" rel="noopener noreferrer">an estimate by an Adobe vice president</a> that there "may be up to" that many. In 2023 Adobe wrote that it <a href="https://blog.adobe.com/en/publish/2023/06/15/celebrating-30-years-of-digital-transformation-with-adobe-acrobat" target="_blank" rel="noopener noreferrer">"conservatively" estimates more than 3 trillion</a>. Neither page explains the calculation. They are informed guesses, not counts.</li>
          <li><strong>"290+ billion new PDFs created annually, growing 12% YoY."</strong> Repeated widely, for example on <a href="https://smallpdf.com/pdf-statistics" target="_blank" rel="noopener noreferrer">Smallpdf's statistics page</a>, which gives no source next to it.</li>
          <li><strong>"98% of businesses use PDF as their default file type for external communication."</strong> The same page credits "Mobiqode, 2025", but that name is missing from its own reference list. We found no published survey method.</li>
          <li><strong>"88% of patient records are stored or shared as PDFs."</strong> Listed there without a source.</li>
          <li><strong>PDFs received per office worker, average PDF size by year, and market share of online PDF tools.</strong> We published such numbers ourselves, and could not support any of them.</li>
        </ul>

        <h2>How to quote these figures</h2>
        <p>Link to the original source, not to this page. Name the sample and the year. "2% of PDFs in a June 2026 web crawl were signed" is correct. "2% of PDFs are signed" is not. If you want measured results on file size, we publish our own <a href="/blog/pdf-compression-test-results">PDF compression test</a>.</p>

        <h2 id="faq">Frequently asked questions</h2>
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
