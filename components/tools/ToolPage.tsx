import Link from "next/link"
import AdSlot from "@/components/ads/AdSlot"

const SITE = "https://trulyfreetools.com"

export interface ToolPageProps {
  slug: string
  name: string
  h1: string
  intro: string
  steps: [title: string, body: string][]
  stepsTitle: string
  facts: { title: string; rows: [label: string, value: string][] }
  section: { title: string; body: string[] }
  faq: [question: string, answer: string][]
  related: [href: string, label: string][]
  children: React.ReactNode
}

const card = { background: "#ffffff", borderRadius: 8, padding: "20px 24px", boxShadow: "0px 4px 12px rgba(24,28,30,0.05)" }
const h2 = { fontSize: 22, fontWeight: 700, color: "#181c1e", letterSpacing: "-0.03em", marginBottom: 20 }
const text = { fontSize: 15, color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em" }

export default function ToolPage({ slug, name, h1, intro, steps, stepsTitle, facts, section, faq, related, children }: ToolPageProps) {
  const url = `${SITE}/${slug}`
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${name} by Truly Free PDF Tools`,
      url,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any device with a modern web browser",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: intro,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  ]
  return (
    <main style={{ minHeight: "100vh", background: "#f7fafc", padding: "48px 24px 80px" }}>
      {schema.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: "#181c1e", letterSpacing: "-0.03em", marginBottom: 12 }}>{h1}</h1>
          <p id="answer-capsule" style={{ ...text, fontSize: 16, maxWidth: 560, margin: "0 auto" }}>{intro}</p>
        </div>

        <AdSlot slot="6508089281" format="leaderboard" />
        <div style={{ marginBottom: 56 }}>{children}</div>

        <section style={{ marginBottom: 48 }}>
          <h2 style={h2}>{stepsTitle}</h2>
          <ol style={{ display: "flex", flexDirection: "column", gap: 16, listStyle: "none", padding: 0, margin: 0 }}>
            {steps.map(([title, body], i) => (
              <li key={title} style={{ ...card, display: "flex", gap: 20 }}>
                <span aria-hidden="true" style={{ fontSize: 15, fontWeight: 700, color: "#0058c3", minWidth: 16 }}>{i + 1}</span>
                <div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: "#181c1e", letterSpacing: "-0.02em", margin: "0 0 4px" }}>{title}</h3>
                  <p style={{ ...text, margin: 0 }}>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section style={{ marginBottom: 48 }}>
          <h2 style={h2}>{facts.title}</h2>
          <div style={{ ...card, overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>
                {facts.rows.map(([label, value]) => (
                  <tr key={label} style={{ borderBottom: "1px solid #e5e9eb" }}>
                    <th scope="row" style={{ ...text, fontWeight: 600, color: "#181c1e", textAlign: "left", verticalAlign: "top", padding: "10px 16px 10px 0", width: "36%" }}>{label}</th>
                    <td style={{ ...text, padding: "10px 0" }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 48 }}>
          <h2 style={h2}>{section.title}</h2>
          {section.body.map(p => <p key={p.slice(0, 40)} style={{ ...text, fontSize: 16, marginBottom: 14 }}>{p}</p>)}
        </section>

        <section id="faq" style={{ marginBottom: 48 }}>
          <h2 style={h2}>Frequently asked questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faq.map(([q, a]) => (
              <div key={q} style={card}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#181c1e", letterSpacing: "-0.02em", margin: "0 0 8px" }}>{q}</h3>
                <p style={{ ...text, margin: 0 }}>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label="Related guides" style={{ background: "#f1f4f6", borderRadius: 8, padding: "24px 28px" }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "#4a5568", marginBottom: 12 }}>Related guides</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {related.map(([href, label]) => (
              <Link key={href} href={href} style={{ fontSize: 14, fontWeight: 600, color: "#0058c3", textDecoration: "none", padding: "8px 14px", borderRadius: 6, background: "#ffffff" }}>{label}</Link>
            ))}
          </div>
        </nav>
      </div>
    </main>
  )
}
