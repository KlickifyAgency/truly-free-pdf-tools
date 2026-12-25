import type { Metadata } from "next"
import Link from "next/link"
import DocPage from "@/components/site/DocPage"

export const metadata: Metadata = {
  title: "How Our PDF Tools Work Without Uploading Files",
  description: "What happens on your device when you use our PDF tools, which open source libraries do the work, and how to check that your file is not sent anywhere.",
  alternates: { canonical: "https://trulyfreetools.com/how-it-works" },
}

export default function HowItWorksPage() {
  return (
    <DocPage title="How it works" intro="The page sends the program to your browser. Your file never makes the trip in the other direction.">
      <h2>Step by step</h2>
      <ol>
        <li><strong>You choose a file.</strong> The browser lets the page read that one file. The page cannot see anything else on your device.</li>
        <li><strong>The file is read into memory.</strong> It stays in the browser tab.</li>
        <li><strong>The tool does the work.</strong> Your own processor runs it, so a newer computer is faster than an old phone.</li>
        <li><strong>You click Download.</strong> The browser saves the new file. Your original is not changed.</li>
        <li><strong>You close the tab.</strong> The copy in memory is gone. We do not keep one, because we never had one.</li>
      </ol>

      <h2>How to check it yourself</h2>
      <ol>
        <li>Open a tool on a computer and press F12, or right-click and choose Inspect.</li>
        <li>Open the <strong>Network</strong> tab and clear the list.</li>
        <li>Run the tool with a file of a few megabytes and look at what was sent. You may see analytics requests and program files. You will not see a request the size of your document.</li>
      </ol>

      <h2>What does the work in each tool</h2>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Libraries used by each tool">
        <table style={{ minWidth: 480 }}>
          <thead><tr><th scope="col">Tool</th><th scope="col">Library</th><th scope="col">What it does to the file</th></tr></thead>
          <tbody>
            <tr><th scope="row"><Link href="/compress-pdf">Compress</Link></th><td><a href="https://pdf-lib.js.org/" target="_blank" rel="noopener noreferrer">pdf-lib</a> and the browser&apos;s JPEG encoder</td><td>Replaces images with smaller versions and packs the file structure. Text and vectors stay the same. Optional image mode uses PDF.js and turns pages into pictures</td></tr>
            <tr><th scope="row"><Link href="/merge-pdf">Merge</Link></th><td>pdf-lib</td><td>Copies pages into a new file without re-encoding them</td></tr>
            <tr><th scope="row"><Link href="/split-pdf">Split</Link></th><td>pdf-lib</td><td>Copies the pages you choose into new files</td></tr>
            <tr><th scope="row"><Link href="/pdf-to-word">PDF to Word</Link></th><td><a href="https://mozilla.github.io/pdf.js/" target="_blank" rel="noopener noreferrer">PDF.js</a></td><td>Reads the text and writes it as paragraphs in a .docx file</td></tr>
            <tr><th scope="row"><Link href="/remove-pdf-password">Remove password</Link></th><td><a href="https://qpdf.readthedocs.io/" target="_blank" rel="noopener noreferrer">qpdf</a>, compiled to WebAssembly</td><td>Decrypts the file with the password you type and saves it without protection</td></tr>
          </tbody>
        </table>
      </div>
      <p>All three libraries are open source.</p>

      <h2>What this approach cannot do</h2>
      <ul>
        <li><strong>Very large files</strong> can use up the memory of a phone. If the tab reloads or freezes, try a computer.</li>
        <li><strong>Scanned pages</strong> have no text to extract. We do not offer OCR.</li>
        <li><strong>Browser extensions</strong> that can read every page you visit are outside our control. For a very sensitive file, use a private window with extensions turned off.</li>
      </ul>

      <h2>What we do collect</h2>
      <p>Page visits are measured with Google Analytics and Cloudflare Web Analytics. Neither receives your files, file names or passwords. The <Link href="/privacy">privacy policy</Link> lists every service we use.</p>
    </DocPage>
  )
}
