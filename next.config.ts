import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 2026-09-18: duplicado autogenerado con limites de Smallpdf inventados
      { source: "/blog/how-smallpdf-limits-free-users-and-what-to-use-instead", destination: "/blog/why-smallpdf-limits-free-users", permanent: true },
      { source: "/compress-pdf-without-uploading", destination: "/compress-pdf", permanent: true },
      { source: "/compress-large-pdf-free-no-limit", destination: "/compress-pdf", permanent: true },
      { source: "/merge-pdf-free-no-watermark", destination: "/merge-pdf", permanent: true },
      { source: "/split-pdf-free-no-account", destination: "/split-pdf", permanent: true },
      { source: "/pdf-to-word-free-no-email", destination: "/pdf-to-word", permanent: true },
      { source: "/remove-pdf-password-free-no-subscription", destination: "/remove-pdf-password", permanent: true },
      { source: "/free-pdf-tools-no-subscription", destination: "/", permanent: true },
      { source: "/pdf-tools-no-cloud-upload", destination: "/", permanent: true },
      { source: "/ilovepdf-alternative-free", destination: "/blog/best-free-pdf-tools-2026", permanent: true },
      { source: "/smallpdf-alternative-free", destination: "/blog/best-free-pdf-tools-2026", permanent: true },
      // 2026-12-25: articles retired in the content cleanup, and feedback merged into contact
      { source: "/blog/smallpdf-alternatives", destination: "/blog/best-free-pdf-tools-2026", permanent: true },
      { source: "/blog/ilovepdf-alternative-free-unlimited", destination: "/blog/best-free-pdf-tools-2026", permanent: true },
      { source: "/blog/adobe-acrobat-alternative-free", destination: "/blog/best-free-pdf-tools-2026", permanent: true },
      { source: "/blog/alternativas-smallpdf-gratis", destination: "/blog/herramientas-pdf-gratis", permanent: true },
      { source: "/blog/how-to-batch-compress-multiple-pdfs-at-once", destination: "/compress-pdf", permanent: true },
      { source: "/blog/how-to-combine-pdf-and-images-in-a-single-document", destination: "/blog/how-to-merge-pdf-free", permanent: true },
      { source: "/blog/how-to-convert-pdf-to-html", destination: "/blog", permanent: true },
      { source: "/blog/how-to-convert-pdf-to-png-for-presentations", destination: "/blog", permanent: true },
      { source: "/blog/how-to-convert-powerpoint-to-pdf-for-free", destination: "/blog", permanent: true },
      { source: "/blog/how-to-convert-excel-to-pdf-with-formatting-intact", destination: "/blog", permanent: true },
      { source: "/blog/how-to-edit-a-pdf-without-converting-it-to-word", destination: "/blog", permanent: true },
      { source: "/blog/pdf-accessibility-how-to-make-pdfs-readable-by-screen-reader", destination: "/blog", permanent: true },
      { source: "/feedback", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
