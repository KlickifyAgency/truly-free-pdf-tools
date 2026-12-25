import type { Metadata } from "next"
import Link from "next/link"
import DocPage from "@/components/site/DocPage"

export const metadata: Metadata = {
  title: "Terms of Service | Truly Free PDF Tools",
  description: "The rules for using Truly Free PDF Tools: what is free, what you are responsible for, and what we cannot promise about results.",
  alternates: { canonical: "https://trulyfreetools.com/terms" },
}

export default function TermsPage() {
  return (
    <DocPage title="Terms of Service" intro="Last updated: December 25, 2026. By using trulyfreetools.com, run by Klickify Agency, you agree to these terms.">
      <h2>What you get</h2>
      <p>The compress, merge, split, PDF to Word and remove password tools are free for personal and business use. We do not ask for an account or payment details, add watermarks, or limit how many files you process. We may change or stop a tool.</p>

      <h2>Your documents</h2>
      <p>Your files are processed on your device and we never receive them. They remain yours. You are responsible for having the right to use and change them.</p>

      <h2>Fair use</h2>
      <ul>
        <li>Only remove a password from a file you own or have permission to unlock.</li>
        <li>Do not use the tools for anything illegal.</li>
        <li>Do not attack the site or try to overload it.</li>
      </ul>

      <h2>Check your results</h2>
      <p>The site is provided as is, without warranties. Compression changes images, PDF to Word drops layout, and unusual files can give unexpected results. Keep your original and check the new file before you send, file or sign it. To the extent the law allows, we are not responsible for losses caused by using the site.</p>

      <h2>Guides</h2>
      <p>Our guides are general information, not legal, medical or financial advice. Other companies change their prices and limits, so check their own page before you decide.</p>

      <h2>Advertising</h2>
      <p>The site shows no ads today. We plan to show ads from Google AdSense. Ads will not change what the tools do or put a mark on your files. The <Link href="/privacy">privacy policy</Link> explains the cookies involved.</p>

      <h2>Ownership</h2>
      <p>The name, logo, text and code of this site belong to Klickify Agency. The PDF libraries we use (pdf-lib, PDF.js and qpdf) belong to their authors and are used under their open source licenses. Product names of other companies belong to those companies, and we are not affiliated with them.</p>

      <h2>Changes and contact</h2>
      <p>If we change these terms, we will update this page and its date. Questions: <a href="mailto:info@klickifyagency.com">info@klickifyagency.com</a>.</p>
    </DocPage>
  )
}
