import type { Metadata } from "next"
import ToolPage from "@/components/tools/ToolPage"
import SplitPDFTool from "@/components/tools/SplitPDFTool"

export const metadata: Metadata = {
  title: "Split PDF Free: Extract Pages With No Upload or Signup",
  description: "Extract pages from a PDF or split it into one file per page, in your browser. Download the parts one by one or in a ZIP. No upload and no account.",
  alternates: { canonical: "https://trulyfreetools.com/split-pdf" },
}

export default function SplitPdfPage() {
  return (
    <ToolPage
      slug="split-pdf"
      name={"Split PDF"}
      h1={"Split PDF"}
      intro={"Take pages out of a PDF, or split it into one file per page. Your browser does the work, so the document stays on your device. It is free, with no account and no watermark."}
      stepsTitle={"How to split a PDF"}
      steps={[
        [
          "Add your PDF",
          "The tool shows the name and the number of pages."
        ],
        [
          "Choose how to split it",
          "Extract all pages gives you one PDF per page. Custom ranges lets you type the pages you want."
        ],
        [
          "Type the ranges, if you need them",
          "Write 1-3, 5, 7-9 to get three files: pages 1 to 3, page 5, and pages 7 to 9."
        ],
        [
          "Download",
          "Take the parts one by one, or all of them in a single ZIP file."
        ]
      ]}
      facts={{
        "title": "How ranges work",
        "rows": [
          [
            "1-3",
            "One PDF with pages 1, 2 and 3."
          ],
          [
            "5",
            "One PDF with page 5 only."
          ],
          [
            "1-3, 5",
            "Two PDFs. Each comma starts a new file."
          ],
          [
            "Page numbers",
            "They count from the first page of the file, which may differ from the number printed on the page."
          ],
          [
            "Not kept",
            "Bookmarks, working form fields, links that jump to another page, and the document title and author."
          ],
          [
            "Not accepted",
            "PDFs with a password or with printing and editing locks. Unlock them first."
          ]
        ]
      }}
      section={{
        "title": "Removing or reordering pages",
        "body": [
          "To delete pages, split out the parts you want to keep and join them with Merge PDF. For a 10-page file without page 4, use 1-3, 5-10 and merge the two results.",
          "The same method changes the order: split the document, then arrange the parts with the arrows in the Merge tool."
        ]
      }}
      faq={[
        [
          "Does splitting change the quality?",
          "No. Pages are copied without re-encoding text or images."
        ],
        [
          "Why are the parts bigger than I expected?",
          "Pages often share fonts and images. Each new file needs its own copy, so the parts can add up to more than the original."
        ],
        [
          "Is there a page limit?",
          "We do not set one. Long documents need more memory, so use a computer if your phone struggles."
        ],
        [
          "Can I split a password-protected PDF?",
          "Remove the password first with the Remove PDF Password tool, then split the unlocked copy."
        ],
        [
          "Is my file uploaded?",
          "No. It is opened and split inside your browser. We never receive it."
        ]
      ]}
      related={[
        [
          "/blog/how-to-split-pdf-free",
          "How to split a PDF, step by step"
        ],
        [
          "/merge-pdf",
          "Merge PDF"
        ],
        [
          "/remove-pdf-password",
          "Remove PDF password"
        ]
      ]}
    >
      <SplitPDFTool />
    </ToolPage>
  )
}
