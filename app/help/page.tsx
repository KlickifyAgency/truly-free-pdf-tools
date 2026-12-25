import type { Metadata } from "next"
import Link from "next/link"
import DocPage from "@/components/site/DocPage"

export const metadata: Metadata = {
  title: "Help: Fix Common Problems With Our PDF Tools",
  description: "What each message means and what to do: password-protected files, PDFs that do not shrink, empty Word files, frozen tabs and failed downloads.",
  alternates: { canonical: "https://trulyfreetools.com/help" },
}

const groups: { title: string; items: [string, string][] }[] = [
  { title: "Opening a file", items: [
    ["The tool says my PDF is password-protected", "Compress, Merge and Split need an unlocked file, and so does PDF to Word if the PDF asks for a password to open. Run it through Remove PDF Password first, then use the unlocked copy. You need to know the password if the PDF asks for one to open."],
    ["The tool says it cannot read my PDF", "The file may be damaged or may not be a real PDF. Open it in your browser or a PDF reader. If it opens there, print it to a new PDF and try that one. If it does not open anywhere, download it again or ask the sender for another copy."],
    ["The page froze or reloaded", "The file probably needed more memory than your device could give. Close other tabs, or try a computer. Splitting a long PDF first can also help."],
  ] },
  { title: "Compress", items: [
    ["My PDF did not get smaller", "There was little to remove. Text, forms and black-and-white scans are already compact, and we leave CMYK print images alone. You can try maximum compression (image mode), but it turns pages into pictures and the text can no longer be selected."],
    ["The result looks blurry", "Go back to the original and use Low. Do not compress the compressed copy again, because the loss adds up."],
  ] },
  { title: "Merge and split", items: [
    ["How do I change the order of the files?", "Use the up and down arrows next to each file name before you merge."],
    ["My bookmarks disappeared", "Merging copies the pages, not the bookmark panel of each file. If you need bookmarks, use a desktop PDF editor."],
    ["My form fields or table of contents stopped working", "Merge and Split copy the pages, not the form or the links between pages. Fill in the form and print it to a new PDF first. For a clickable table of contents, use a desktop PDF editor."],
    ["How do I write page ranges?", "Use commas and hyphens, for example 1-3, 5, 7-9. Each range becomes its own PDF, so that example gives you three files."],
    ["My browser blocked some downloads", "Browsers may ask before saving many files at once. Use the ZIP button to get them all in one download."],
  ] },
  { title: "PDF to Word", items: [
    ["The tool found no text", "Your PDF is probably a scan, so each page is a picture. We do not offer OCR. Google Docs can turn some scans into text. Google recommends files of 2 MB or smaller."],
    ["My tables and images are missing", "That is expected. The tool extracts text only. If you need the layout, open the PDF in Microsoft Word, which tries to rebuild it."],
  ] },
  { title: "Remove password", items: [
    ["I forgot the password", "We cannot recover it. Ask the person who made the file for the password or an unlocked copy."],
    ["The PDF opens, but I cannot print or copy", "Leave the password field empty and run the tool. That kind of protection does not need the opening password. Only do this with files you have the right to change."],
  ] },
]

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap(g => g.items).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
}

export default function HelpPage() {
  return (
    <DocPage schema={schema} title="Help" intro="Find the message or problem you have. Each answer says what to do next.">
      {groups.map(g => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          {g.items.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </section>
      ))}
      <h2>Still stuck?</h2>
      <p><Link href="/contact">Write to us</Link> with the name of the tool, your browser, and the message you saw. Please do not send the PDF itself if it is private.</p>
    </DocPage>
  )
}
