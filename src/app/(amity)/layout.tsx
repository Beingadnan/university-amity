import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "../globals.css";
import { programmes, SITE_URL } from "@/content/programmes";
import { otpChannel, otpEnabled } from "@/lib/otp";
import LeadPopup from "@/components/LeadPopup";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "600", "800"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Success Mentorix: independent counselling for Amity Online degrees", template: "%s | Success Mentorix" },
  description: "Independent admission counselling by Success Mentorix: fees, eligibility and EMI for Amity University Online programmes. Not the official university website.",
  openGraph: { siteName: "Success Mentorix", locale: "en_IN", type: "website" },
  // Ad landing pages: kept out of search results so the main site pages rank instead.
  robots: { index: false, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#1A325D" };

const gadsId = process.env.NEXT_PUBLIC_GADS_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body>
        {children}
        <LeadPopup otp={otpEnabled()} otpVia={otpChannel()} choices={programmes.map(({ slug, short, level, specialisations }) => ({ slug, short, level, specialisations }))} />
        {gadsId && /^AW-\d+$/.test(gadsId) && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gadsId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gadsId}',{allow_enhanced_conversions:true});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
