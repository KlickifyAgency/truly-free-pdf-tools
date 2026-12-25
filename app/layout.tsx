import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/ui/Navbar"
import Footer from "@/components/ui/Footer"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

const inter = Inter({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "Truly Free PDF Tools",
  description: "Compress, merge, split, convert and unlock PDFs in your browser. Free, with no account, no watermark and no upload.",
  metadataBase: new URL("https://trulyfreetools.com"),
  openGraph: { siteName: "Truly Free PDF Tools", type: "website" },
  twitter: { card: "summary_large_image" },
}

const siteSchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://trulyfreetools.com/#website",
    name: "Truly Free PDF Tools",
    alternateName: ["TrulyFreeTools", "trulyfreetools.com"],
    url: "https://trulyfreetools.com",
    publisher: { "@id": "https://trulyfreetools.com/#organization" },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://trulyfreetools.com/#organization",
    name: "Truly Free PDF Tools",
    url: "https://trulyfreetools.com",
    logo: "https://trulyfreetools.com/icon.png",
    parentOrganization: { "@type": "Organization", name: "Klickify Agency", url: "https://klickifyagency.com" },
    founder: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
    contactPoint: { "@type": "ContactPoint", email: "info@klickifyagency.com", contactType: "customer support" },
  },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
        {/* AdSense site verification + consent message (Privacy & messaging) need this loader. Ads stay off until ADSENSE_ENABLED. */}
        <meta name="google-adsense-account" content="ca-pub-8680464039127093" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8680464039127093" crossOrigin="anonymous" />
      </head>
      <body>
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MN5QCRC4');`}</Script>
        <a href="#content" className="skip-link">Skip to content</a>
        <Navbar />
        <div id="content">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
