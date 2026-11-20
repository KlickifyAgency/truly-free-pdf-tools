import type { Metadata, Viewport } from "next"
import Script from "next/script"
import "./globals.css"
import Navbar from "@/components/ui/Navbar"
import Footer from "@/components/ui/Footer"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  title: "TrulyFree PDF Tools — Free PDF Compressor, Merger & More",
  description: "Compress, merge, split, and convert PDFs for free. No signup. No watermarks. Your files never leave your browser.",
  metadataBase: new URL("https://trulyfreetools.com"),
  alternates: { canonical: "https://trulyfreetools.com" },
  openGraph: {
    title: "TrulyFree PDF Tools",
    description: "Free PDF tools with zero limits. No signup. No watermarks. Process locally.",
    url: "https://trulyfreetools.com",
    siteName: "TrulyFree PDF Tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TrulyFree PDF Tools",
    description: "Free PDF tools with zero limits. No signup. No watermarks. Process locally.",
  },
}

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "TrulyFree PDF Tools",
  "url": "https://trulyfreetools.com",
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "Windows, macOS, Android, iOS",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "description": "Free PDF tools that run entirely in your browser. No signup, no watermarks, no file uploads to servers.",
  "featureList": "Compress PDF, Merge PDF, Split PDF, PDF to Word, Remove PDF Password"
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "TrulyFree PDF Tools",
  "url": "https://trulyfreetools.com",
  "description": "Free PDF tools that process files locally in your browser. No signup, no watermarks, no file uploads."
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Klickify Agency",
  "url": "https://klickifyagency.com",
  "founder": {
    "@type": "Person",
    "name": "George Smith",
    "url": "https://www.linkedin.com/in/george-smith-832113217/",
    "jobTitle": "Founder"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "info@klickifyagency.com",
    "contactType": "customer support"
  },
  "sameAs": [
    "https://www.linkedin.com/in/george-smith-832113217/"
  ]
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* AdSense site verification + consent message (Privacy & messaging) need this loader. Ads stay off until ADSENSE_ENABLED. */}
        <meta name="google-adsense-account" content="ca-pub-8680464039127093" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8680464039127093" crossOrigin="anonymous" />
      </head>
      <body>
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MN5QCRC4');`}</Script>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
