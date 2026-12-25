import type { Metadata } from "next"
import ToolPage from "@/components/tools/ToolPage"
import PDFToWordTool from "@/components/tools/PDFToWordTool"

export const metadata: Metadata = {
  title: "PDF to Word Free: Extract Text to .docx, No Upload",
  description: "Turn the text of a PDF into an editable Word file in your browser. It keeps paragraphs, not the layout or images. No upload, no email, no account.",
  alternates: { canonical: "https://trulyfreetools.com/pdf-to-word" },
}

export default function PdfToWordPage() {
  return (
    <ToolPage
      slug="pdf-to-word"
      name={"PDF to Word"}
      h1={"PDF to Word"}
      intro={"Turn the text of a PDF into a Word file you can edit. This tool extracts text and paragraphs only: it does not copy images, tables or the page design. Nothing is uploaded."}
      stepsTitle={"How to convert a PDF to Word"}
      steps={[
        [
          "Check that the PDF has real text",
          "Open it and try to select a sentence. If you can, it will convert. If you cannot, it is a scan and this tool cannot read it."
        ],
        [
          "Add your PDF",
          "The file is opened on your device."
        ],
        [
          "Click Convert to Word",
          "The text of each page is gathered into paragraphs, with a page break between pages."
        ],
        [
          "Download the .docx and review it",
          "Open it in Word, Google Docs, LibreOffice or Pages. Check where paragraphs start and end, then add your formatting."
        ]
      ]}
      facts={{
        "title": "What you get",
        "rows": [
          [
            "Kept",
            "The text, joined into paragraphs, and a page break after each page."
          ],
          [
            "Not kept",
            "Images, fonts, colors, headers in their place, and page layout."
          ],
          [
            "Tables",
            "The cells of a row usually stay on one line, separated by tabs or spaces. They are not real Word tables."
          ],
          [
            "Columns",
            "Pages with two or more columns can come out in the wrong order."
          ],
          [
            "Scans",
            "Not supported. There is no text recognition (OCR)."
          ]
        ]
      }}
      section={{
        "title": "When to use something else",
        "body": [
          "Use this tool when you want the words: to quote a report, rewrite a letter or reuse a long text without typing it again.",
          "If you need the document to look the same, open the PDF directly in Microsoft Word, which can convert it and try to rebuild the layout. The guide linked below explains that route and its limits.",
          "PDF files do not store paragraphs. They store pieces of text with a position on the page. Our tool guesses the paragraphs from the space between lines, so expect to fix a few."
        ]
      }}
      faq={[
        [
          "Why did my file say that no text was found?",
          "The PDF is probably a scan or a set of photos. You need a program with text recognition (OCR) before you can edit it."
        ],
        [
          "Do I need Microsoft Word?",
          "No. The .docx file also opens in Google Docs, LibreOffice and Apple Pages."
        ],
        [
          "Can it convert a protected PDF?",
          "Remove the password first with the Remove PDF Password tool, then convert the unlocked copy."
        ],
        [
          "Is my file uploaded?",
          "No. The conversion runs inside your browser. We never receive the PDF or the text."
        ]
      ]}
      related={[
        [
          "/blog/pdf-to-word-free-no-email",
          "All the free ways to convert PDF to Word"
        ],
        [
          "/remove-pdf-password",
          "Remove PDF password"
        ],
        [
          "/blog/best-free-pdf-tools-2026",
          "Free PDF tools compared"
        ]
      ]}
    >
      <PDFToWordTool />
    </ToolPage>
  )
}
