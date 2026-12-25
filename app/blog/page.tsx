import type { Metadata } from "next";
import { FeaturedCard, PostCard } from "../../components/blog/BlogCards";

export const metadata: Metadata = {
  title: "PDF Guides, Comparisons and Test Results",
  description: "Guides to compressing, merging, splitting, converting, unlocking and signing PDFs, with sources for every figure and our own compression test.",
  alternates: {
    canonical: "https://trulyfreetools.com/blog",
  },
};

const posts = [
  { slug: "pdf-compression-test-results", title: "PDF Compression Test: 18 Public PDFs, 3 Levels", description: "Real documents from NASA, the IRS, NIST and others, compressed at three levels. Every size, including the files that did not shrink.", date: "December 25, 2026", readTime: "5 min read", lang: "EN", category: "OUR TEST", categoryColor: "#0058c3", categoryBg: "#eff6ff" },
  { slug: "compress-pdf-without-losing-quality", title: "How to Compress a PDF Without Losing Quality", description: "What compression changes, how to choose a level, and why some files barely shrink.", date: "Updated December 25, 2026", readTime: "5 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "best-free-pdf-tools-2026", title: "Best Free PDF Tools in 2026: Real Limits Compared", description: "Seven options compared by free limits, where your file goes, and which job each one suits. One is ours.", date: "Updated December 25, 2026", readTime: "5 min read", lang: "EN", category: "COMPARISON", categoryColor: "#0058c3", categoryBg: "#eff6ff" },
  { slug: "pdf-file-size-reducer-guide", title: "PDF Too Large to Email? Real Limits and Fixes", description: "Gmail, Outlook, Yahoo and iCloud limits, and how to make a PDF fit.", date: "Updated December 25, 2026", readTime: "4 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "how-to-merge-pdf-free", title: "How to Merge PDF Files for Free (Web, Mac, iPhone)", description: "Three free ways to combine PDFs, and what merging does not keep.", date: "Updated December 25, 2026", readTime: "4 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "how-to-split-pdf-free", title: "How to Split a PDF for Free (Web, Mac, Windows)", description: "Use a browser tool, Mac Preview or Print to PDF to pull out the pages you need.", date: "Updated December 25, 2026", readTime: "4 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "how-to-remove-pdf-password", title: "How to Remove a PDF Password for Free", description: "The two kinds of password, the steps, and what to do if you forgot it.", date: "Updated December 25, 2026", readTime: "4 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "pdf-to-word-free-no-email", title: "PDF to Word Free, No Email: What Really Works", description: "Our converter keeps the text only. When that is enough, and when to use Word or Google Docs instead.", date: "Updated December 25, 2026", readTime: "4 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "why-smallpdf-limits-free-users", title: "Smallpdf Daily Limit: How to Keep Working for Free", description: "How many free tasks Smallpdf gives, when the limit resets, and how to finish your file today.", date: "Updated December 25, 2026", readTime: "5 min read", lang: "EN", category: "COMPARISON", categoryColor: "#0058c3", categoryBg: "#eff6ff" },
  { slug: "pdf-statistics-2026", title: "PDF Statistics 2026: Only Figures With a Source", description: "Every figure linked to the organization that produced it, plus popular numbers nobody can trace.", date: "Updated December 25, 2026", readTime: "5 min read", lang: "EN", category: "DATA", categoryColor: "#0058c3", categoryBg: "#eff6ff" },
  { slug: "how-to-sign-a-pdf-on-android-without-an-app", title: "How to Sign a PDF on Android Without an App", description: "Files by Google, Google Drive or your browser: exact steps, and when a drawn signature is not enough.", date: "Updated December 25, 2026", readTime: "5 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "how-to-share-pdf-files-securely", title: "How to Share PDF Files Securely", description: "Set link permissions correctly, add a password for free, and avoid the mistakes that expose a document.", date: "Updated December 25, 2026", readTime: "4 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "pdf-compression-for-architects-and-cad-drawings", title: "How to Compress a CAD or Architectural PDF", description: "Why a compressor barely shrinks a line drawing, which export settings do, and what to check before you print.", date: "Updated December 25, 2026", readTime: "5 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "how-to-compress-a-medical-pdf-for-email", title: "How to Compress a Medical PDF for Email", description: "Make records small enough to send, keep the small print readable, and know what HIPAA says about email.", date: "Updated December 25, 2026", readTime: "5 min read", lang: "EN", category: "HOW-TO GUIDE", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
  { slug: "herramientas-pdf-gratis", title: "Herramientas PDF gratis en 2026: cuál usar para cada tarea", description: "Qué puedes hacer gratis con cada una, dónde están los límites y cuáles no suben tu archivo.", date: "Actualizado el 25 de diciembre de 2026", readTime: "5 min de lectura", lang: "ES", category: "COMPARATIVA", categoryColor: "#6d28d9", categoryBg: "#f5f3ff" },
  { slug: "como-comprimir-pdf-sin-perder-calidad", title: "Cómo comprimir un PDF sin perder calidad", description: "Qué nivel elegir, qué se pierde de verdad y qué hacer si el archivo sigue siendo muy pesado para el correo.", date: "Actualizado el 25 de diciembre de 2026", readTime: "4 min de lectura", lang: "ES", category: "GUÍA", categoryColor: "#15803d", categoryBg: "#f0fdf4" },
];

const featuredPost = posts[0];
const restPosts = posts.slice(1);

export default function BlogIndexPage() {
  return (
    <main style={{ background: "#f7fafc", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg, #0058c3 0%, #0070f3 100%)", padding: "64px 24px 72px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: 16 }}>
            Truly Free PDF Tools
          </p>
          <h1 style={{ fontSize: "clamp(30px, 6vw, 42px)", fontWeight: 700, letterSpacing: "-0.03em", color: "#ffffff", lineHeight: 1.15, marginBottom: 16, maxWidth: 640 }}>
            PDF guides, comparisons and tests
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.8)", lineHeight: 1.6, maxWidth: 520, letterSpacing: "-0.01em" }}>
            Short guides that answer the question first. Prices and limits link to the page we checked, and our own numbers come with the files we measured.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginTop: -32 }}>
          <FeaturedCard post={featuredPost} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(360px, 100%), 1fr))", gap: 28, marginTop: 28, paddingBottom: 80 }}>
          {restPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
}
