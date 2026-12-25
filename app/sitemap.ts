import { MetadataRoute } from "next";

// Date of the last real edit. Change it when the pages change, not on every build.
const UPDATED = "2026-12-25";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://trulyfreetools.com";

  const staticPages = [
    "", "/compress-pdf", "/merge-pdf", "/split-pdf", "/pdf-to-word", "/remove-pdf-password",
    "/blog", "/about", "/how-it-works", "/help", "/contact", "/privacy", "/terms",
  ];

  const blogPosts = [
    "pdf-compression-test-results",
    "compress-pdf-without-losing-quality",
    "best-free-pdf-tools-2026",
    "pdf-file-size-reducer-guide",
    "how-to-merge-pdf-free",
    "how-to-split-pdf-free",
    "how-to-remove-pdf-password",
    "pdf-to-word-free-no-email",
    "why-smallpdf-limits-free-users",
    "pdf-statistics-2026",
    "how-to-sign-a-pdf-on-android-without-an-app",
    "how-to-share-pdf-files-securely",
    "pdf-compression-for-architects-and-cad-drawings",
    "how-to-compress-a-medical-pdf-for-email",
    "herramientas-pdf-gratis",
    "como-comprimir-pdf-sin-perder-calidad",
  ];

  return [...staticPages, ...blogPosts.map((slug) => `/blog/${slug}`)].map((path) => ({
    url: base + path,
    lastModified: UPDATED,
  }));
}
