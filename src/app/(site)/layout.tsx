import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Figtree, Gloock, Playfair_Display, Poppins, Rethink_Sans } from "next/font/google";
import "./sm.css";
import "./cs.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import CompareTray from "@/components/site/CompareTray";
import TrackClicks from "@/components/site/Track";
import SitePopup from "@/components/site/SitePopup";
import { courseOptions, universityOptions } from "@/components/site/leadOptions";
import JsonLd from "@/components/JsonLd";
import { SHORT, SITE, universities } from "@/content/site";

const rethink = Rethink_Sans({ variable: "--font-rethink", subsets: ["latin"], weight: ["700"], display: "swap" });
const gloock = Gloock({ variable: "--font-gloock", subsets: ["latin"], weight: ["400"], display: "swap" });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], weight: ["400", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Compare online degrees on published fees | Success Mentorix", template: "%s | Success Mentorix" },
  description: "Compare UGC-DEB entitled online MBA, MCA, BBA, BCA, B.Com and more from Amity, Manipal Jaipur, Sikkim Manipal and Uttaranchal on published fees. Free, independent admission counselling.",
  openGraph: { siteName: "Success Mentorix", locale: "en_IN", type: "website" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#e21b1b" };

const gadsId = process.env.NEXT_PUBLIC_GADS_ID;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const names = Object.fromEntries(universities.map((u) => [u.slug, SHORT[u.slug] ?? u.name]));
  return (
    <html lang="en-IN" className={`${rethink.variable} ${figtree.variable} ${gloock.variable} ${poppins.variable} ${playfair.variable}`}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE.url}/#organization`,
            name: SITE.name,
            legalName: SITE.legalName,
            url: SITE.url,
            logo: `${SITE.url}/brand/successmentorix-logo.png`,
            email: SITE.email,
            telephone: `+${SITE.phone}`,
            address: { "@type": "PostalAddress", streetAddress: "12/279, Gandhi Nagar Shuklaganj, Netuwa, Gangaghat", addressLocality: "Unnao", addressRegion: "Uttar Pradesh", postalCode: "209861", addressCountry: "IN" },
            location: { "@type": "Place", name: SITE.office.label, address: { "@type": "PostalAddress", streetAddress: SITE.office.street, addressLocality: SITE.office.locality, addressRegion: "Uttar Pradesh", postalCode: SITE.office.postalCode, addressCountry: "IN" } },
          }}
        />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <CompareTray names={names} />
        <TrackClicks />
        <SitePopup courses={courseOptions} universities={universityOptions} count={universities.length} />
        {gadsId && /^AW-\d+$/.test(gadsId) && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gadsId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gadsId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
