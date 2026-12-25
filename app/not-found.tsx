import type { Metadata } from "next"
import Link from "next/link"
import DocPage from "@/components/site/DocPage"

export const metadata: Metadata = { title: "Page not found | Truly Free PDF Tools" }

export default function NotFound() {
  return (
    <DocPage title="Page not found" intro="This page does not exist or was removed.">
      <ul>
        <li><Link href="/compress-pdf">Compress PDF</Link></li>
        <li><Link href="/merge-pdf">Merge PDF</Link></li>
        <li><Link href="/split-pdf">Split PDF</Link></li>
        <li><Link href="/pdf-to-word">PDF to Word</Link></li>
        <li><Link href="/remove-pdf-password">Remove PDF Password</Link></li>
        <li><Link href="/blog">Guides</Link></li>
      </ul>
    </DocPage>
  )
}
