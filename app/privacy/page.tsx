import type { Metadata } from "next"
import DocPage from "@/components/site/DocPage"

export const metadata: Metadata = {
  title: "Privacy Policy | Truly Free PDF Tools",
  description: "Your PDFs are processed on your device and never uploaded. This page lists the analytics and advertising services on the site and how to opt out.",
  alternates: { canonical: "https://trulyfreetools.com/privacy" },
}

const ext = { target: "_blank", rel: "noopener noreferrer" }

export default function PrivacyPage() {
  return (
    <DocPage title="Privacy Policy" intro="Last updated: December 25, 2026. This policy covers trulyfreetools.com, run by Klickify Agency.">
      <h2>Your files</h2>
      <p>The PDF tools run in your browser. Your files, their names and any password you type stay on your device. We do not receive or store them.</p>

      <h2>Visits to the site</h2>
      <p>We use these services to see how the site is used and to deliver it:</p>
      <ul>
        <li><strong>Google Analytics</strong>, loaded through Google Tag Manager. It records pages viewed, approximate location, device and browser type, and the site you came from. It uses cookies such as _ga.</li>
        <li><strong>Cloudflare</strong>, which delivers and protects the site, so it handles your IP address and page requests. Its Web Analytics measures page visits and speed without cookies.</li>
      </ul>

      <h2>Advertising</h2>
      <p>We do not show ads today. We plan to use Google AdSense (publisher ID ca-pub-8680464039127093), and its script is already loaded on our pages. Google may set or read cookies through it.</p>
      <p>When ads run, third-party vendors, including Google, use cookies to show ads based on your earlier visits to this site or other sites. Google&apos;s advertising cookies let Google and its partners do this.</p>
      <ul>
        <li>Turn off personalized ads from Google in <a href="https://adssettings.google.com/" {...ext}>Ads Settings</a>.</li>
        <li>Opt out of other vendors at <a href="https://optout.aboutads.info/" {...ext}>aboutads.info</a>.</li>
        <li>Read <a href="https://policies.google.com/technologies/partner-sites" {...ext}>how Google uses information from sites that use its services</a>.</li>
      </ul>

      <h2>Cookies</h2>
      <p>The tools themselves do not need cookies. You can block or delete cookies in your browser and everything will still work. To stop Google Analytics on all sites, install <a href="https://tools.google.com/dlpage/gaoptout" {...ext}>Google&apos;s opt-out add-on</a>.</p>

      <h2>When you write to us</h2>
      <p>The contact form opens a message in your own email program. If you send it, we receive your email address and what you wrote, and we use them to answer you. We do not add you to a mailing list and we do not sell your information.</p>

      <h2>Your rights</h2>
      <p>Depending on where you live, laws such as the GDPR or the CCPA may let you ask for access to your personal data, a correction, or its deletion. We have no user accounts. The data we hold is email you sent us and the visit statistics described above. Write to <a href="mailto:info@klickifyagency.com">info@klickifyagency.com</a> and we will handle your request.</p>

      <h2>Children</h2>
      <p>The site is for a general audience. We do not knowingly collect personal information from children under 13.</p>

      <h2>Changes</h2>
      <p>If this policy changes, we will update this page and the date at the top.</p>
    </DocPage>
  )
}
