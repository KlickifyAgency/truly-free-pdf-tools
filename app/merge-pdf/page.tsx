import type { Metadata } from "next"
import ToolPage from "@/components/tools/ToolPage"
import MergePDFTool from "@/components/tools/MergePDFTool"

export const metadata: Metadata = {
  title: "Merge PDF Free: Combine Files With No Upload or Signup",
  description: "Combine two or more PDFs into one file in your browser. Pages are copied without losing quality. No upload, no account, no watermark, no daily limit.",
  alternates: { canonical: "https://trulyfreetools.com/merge-pdf" },
}

export default function MergePdfPage() {
  return (
    <ToolPage
      slug="merge-pdf"
      name={"Merge PDF"}
      h1={"Merge PDF"}
      intro={"Combine two or more PDFs into one file, in the order you choose. Your browser does the work, so the files stay on your device. It is free, with no account and no watermark."}
      stepsTitle={"How to merge PDF files"}
      steps={[
        [
          "Add your PDFs",
          "Select several files at once, or add them in groups. Each one appears in the list with its size."
        ],
        [
          "Set the order",
          "Use the up and down arrows. The first file in the list becomes the first pages of the result."
        ],
        [
          "Click Merge",
          "The button shows how many files will be joined."
        ],
        [
          "Download the merged PDF",
          "It is saved as merged.pdf. Rename it before you send it."
        ]
      ]}
      facts={{
        "title": "What is kept and what is not",
        "rows": [
          [
            "Kept",
            "Page size, text, images, fonts and web links. Pages are copied, not re-encoded, so quality does not change."
          ],
          [
            "Not kept",
            "Bookmarks (the side panel outline), links that jump to another page, such as a clickable table of contents, and the document title and author."
          ],
          [
            "Forms",
            "Form fields stop working in the merged file. Fill in each form and print it to a new PDF before you merge, then check the result."
          ],
          [
            "Not accepted",
            "PDFs with a password or with printing and editing locks. Unlock them first."
          ]
        ]
      }}
      section={{
        "title": "When the merged file is too big",
        "body": [
          "Merging adds the sizes together: three files of 10 MB give you about 30 MB. If the result will not fit in an email, run it through Compress PDF afterwards.",
          "If you only need some pages, split the long document first and merge the parts you want. The Split tool accepts ranges such as 1-3, 5."
        ]
      }}
      faq={[
        [
          "How many PDFs can I merge?",
          "There is no fixed number. Everything is held in the memory of your device, so very large jobs work better on a computer."
        ],
        [
          "Does merging reduce quality?",
          "No. The pages are copied into a new document without re-encoding the images or the text."
        ],
        [
          "Can I merge on a phone?",
          "Yes. Open this page in the browser of your phone, pick the files, and save the result to your downloads or files app."
        ],
        [
          "Can I add a JPG or a Word file?",
          "No, only PDF files. Save the image or the document as a PDF first; most phones and computers can do it from the print menu."
        ],
        [
          "Are my files uploaded?",
          "No. They are read and joined inside your browser. We never receive them."
        ]
      ]}
      related={[
        [
          "/blog/how-to-merge-pdf-free",
          "How to merge PDFs, step by step"
        ],
        [
          "/split-pdf",
          "Split PDF"
        ],
        [
          "/compress-pdf",
          "Compress PDF"
        ]
      ]}
    >
      <MergePDFTool />
    </ToolPage>
  )
}
