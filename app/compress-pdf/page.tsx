import type { Metadata } from "next"
import ToolPage from "@/components/tools/ToolPage"
import CompressPDFTool from "@/components/tools/CompressPDFTool"

export const metadata: Metadata = {
  title: "Compress PDF Free: No Upload, No Signup, No Watermark",
  description: "Make a PDF smaller in your browser. Text, links and fonts stay as they are; images are re-encoded at the level you pick. No upload and no account.",
  alternates: { canonical: "https://trulyfreetools.com/compress-pdf" },
}

export default function CompressPdfPage() {
  return (
    <ToolPage
      slug="compress-pdf"
      name={"Compress PDF"}
      h1={"Compress PDF"}
      intro={"Make a PDF smaller without uploading it. The tool shrinks the images inside the file and leaves text, links and fonts as they are. It is free, with no account and no watermark."}
      stepsTitle={"How to compress a PDF"}
      steps={[
        [
          "Add your PDF",
          "Click the box or drop the file on it. The browser opens it on your device; nothing is sent to us."
        ],
        [
          "Pick a level",
          "Low keeps the most image detail, High makes the smallest file. Medium is a sensible first try."
        ],
        [
          "Click Compress PDF",
          "You will see the original size, the new size and the percentage saved."
        ],
        [
          "Open the result before you send it",
          "Look at one page with photos or small print. If it looks poor, run the original again at a lower level."
        ]
      ]}
      facts={{
        "title": "What each level does",
        "rows": [
          [
            "Low",
            "Images up to 150 dpi, JPEG quality 85%. Best when the file will be printed. The dpi limit is worked out for a full-page image, so smaller pictures can keep more."
          ],
          [
            "Medium",
            "Images up to 120 dpi, JPEG quality 70%. Good for reading on a screen and for email."
          ],
          [
            "High",
            "Images up to 96 dpi, JPEG quality 50%. Smallest file, with visible loss in photos."
          ],
          [
            "Image mode (optional)",
            "Turns every page into a picture, up to 100 pages. It can shrink difficult files, but text can no longer be selected, searched or read by a screen reader, and links stop working."
          ],
          [
            "Left as is",
            "Text, fonts, links, vector drawings, CMYK images, pure black-and-white scans and very small images."
          ]
        ]
      }}
      section={{
        "title": "Why some PDFs barely shrink",
        "body": [
          "Most of the weight in a large PDF is images. A scan or a report full of photos has a lot to give. A contract exported from Word is mostly text and fonts, so there is little to remove.",
          "Some files are already compressed by the program that made them. When our result is not smaller than your original, the tool tells you so and does not hand you a bigger file.",
          "Medium and High also blank the basic title and author fields, but a second copy of that data can stay inside the file. Do not rely on compression to remove personal details. If you need those fields, use Low."
        ]
      }}
      faq={[
        [
          "Is my PDF uploaded anywhere?",
          "No. The file is opened and processed by your own browser. There is no upload step and we never receive the file or its name."
        ],
        [
          "Is there a file size limit?",
          "We do not set one. The limit is the memory of your device. For very large files, a computer is more reliable than a phone."
        ],
        [
          "Will the text get blurry?",
          "No, unless you turn on image mode. In a scanned PDF the words are part of an image, so they lose detail like any other image."
        ],
        [
          "Can I compress a password-protected PDF?",
          "Not directly. Remove the password first with the Remove PDF Password tool, then compress the unlocked copy."
        ],
        [
          "Can I compress several PDFs at once?",
          "No, the tool takes one file at a time. If you are sending them together, merge them first and compress the merged file."
        ]
      ]}
      related={[
        [
          "/blog/pdf-compression-test-results",
          "Our compression test on public PDFs"
        ],
        [
          "/blog/compress-pdf-without-losing-quality",
          "How PDF compression works"
        ],
        [
          "/blog/pdf-file-size-reducer-guide",
          "PDF too large for email"
        ],
        [
          "/merge-pdf",
          "Merge PDF"
        ]
      ]}
    >
      <CompressPDFTool />
    </ToolPage>
  )
}
