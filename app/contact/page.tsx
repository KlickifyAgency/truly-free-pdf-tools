import type { Metadata } from "next"
import Link from "next/link"
import ContactForm from "@/components/contact/ContactForm"

export const metadata: Metadata = {
  title: "Contact and Feedback | Truly Free PDF Tools",
  description: "Report a bug, correct a guide or ask a question. The form opens a message in your email program, or write to info@klickifyagency.com.",
  alternates: { canonical: "https://trulyfreetools.com/contact" },
}

export default function ContactPage() {
  return (
    <main style={{ background: "#f7fafc", padding: "64px 24px 0" }}>
      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        <h1 style={{ fontSize: "clamp(28px, 6vw, 36px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#181c1e", lineHeight: 1.15, margin: "0 0 14px" }}>Contact</h1>
        <div className="article-body" style={{ marginBottom: 28 }}>
          <p>Report a bug, point out a mistake in a guide, or tell us what is missing. We read every message and answer by email.</p>
          <p>For a bug, include the tool, your browser and device, and the exact message you saw. Please do not attach private documents. Many problems are already covered on the <Link href="/help">help page</Link>.</p>
        </div>
        <ContactForm />
      </div>
    </main>
  )
}
