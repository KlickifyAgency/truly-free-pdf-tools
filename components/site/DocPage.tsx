export default function DocPage({ title, intro, children, schema }: { title: string; intro: string; children: React.ReactNode; schema?: object }) {
  return (
    <main style={{ background: "#f7fafc", minHeight: "100vh", padding: "64px 24px 80px" }}>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <h1 style={{ fontSize: "clamp(28px, 6vw, 36px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#181c1e", lineHeight: 1.15, marginBottom: 14 }}>{title}</h1>
        <p style={{ fontSize: 17, color: "#4a5568", lineHeight: 1.65, marginBottom: 32 }}>{intro}</p>
        <div className="article-card article-body">{children}</div>
      </div>
    </main>
  )
}
