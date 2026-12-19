import type { Metadata } from "next";
import Link from "next/link";
import { counsellor, OFFICIAL_SITE, UNIVERSITY, AMITY_BASE } from "@/content/programmes";

export const metadata: Metadata = { title: "Terms of use" };

export default function Terms() {
  const name = counsellor.legalName || counsellor.company;
  return (
    <main id="main" className="legal container">
      <h1 className="sec-h">Terms of use</h1>
      <p>These terms apply to this website, which is independently operated by {name}{counsellor.gstin ? ` (GSTIN ${counsellor.gstin})` : ""}.</p>
      <h2>Who we are</h2>
      <p>
        {counsellor.company} is an independent education counselling and lead generation company. This is not the official website of {UNIVERSITY},
        and we do not claim direct affiliation with Amity University. The official website is{" "}
        <a href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer">{OFFICIAL_SITE.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>.
      </p>
      <h2>Information on this website</h2>
      <p>
        Programme details, fees and EMI options are taken from the university&rsquo;s official website and can change. University admissions,
        eligibility, programme fees and final enrolment are decided by the university. If anything here differs, the university&rsquo;s official
        website and admission portal are final.
      </p>
      <h2>Our service</h2>
      <p>
        Counselling is free. We never take programme fees from students; you pay fees directly to the university through its authorized admission
        channels. We do not guarantee admission, placement or any job outcome.
      </p>
      <h2>Your enquiry</h2>
      <p>When you submit the form, you agree that our counsellors may contact you by call, SMS or WhatsApp about your enquiry. See our <Link href={`${AMITY_BASE}/privacy`}>privacy policy</Link> for how we use your details.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: see our <Link href={`${AMITY_BASE}/contact`}>contact page</Link>.</p>
    </main>
  );
}
