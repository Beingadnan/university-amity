import type { Metadata } from "next";
import Link from "next/link";
import { counsellor, OFFICIAL_SITE, UNIVERSITY, AMITY_BASE } from "@/content/programmes";

export const metadata: Metadata = {
  title: "About us",
  description: `SuccessMentorix Pvt. Ltd. is an independent education counselling and lead generation company. This website is not the official ${UNIVERSITY} website.`,
};

export default function About() {
  return (
    <main id="main" className="legal container">
      <h1 className="sec-h">About {counsellor.company}</h1>
      <p>
        SuccessMentorix Pvt. Ltd. is an independent education counselling and lead generation company. We provide information and
        counselling support for online higher education programs through our education aggregation partners.
      </p>

      <h2>Not the official university website</h2>
      <p>
        This website is independently operated by SuccessMentorix Pvt. Ltd. and is <strong>not</strong> the official website of{" "}
        {UNIVERSITY}. We do not claim direct affiliation with Amity University. The official website is{" "}
        <a href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer">{OFFICIAL_SITE.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>.
      </p>

      <h2>Admissions and fees</h2>
      <p>
        University admissions, eligibility, program fees and final enrolment are determined by the respective university. Students
        complete their official admission process through the university&rsquo;s authorized admission channels.
      </p>
      <p>
        Programme details and fees on this website are taken from the university&rsquo;s official website. If anything here differs,
        the university&rsquo;s official website and admission portal are final.
      </p>

      <h2>Company details</h2>
      <ul>
        {counsellor.legalName && <li><strong>Legal name:</strong> {counsellor.legalName}</li>}
        {counsellor.gstin && <li><strong>GSTIN:</strong> {counsellor.gstin}</li>}
        {counsellor.offices.map((o) => (
          <li key={o.city}><strong>{o.label}:</strong> {o.address}</li>
        ))}
      </ul>

      <p><Link href={`${AMITY_BASE}/contact`}>Contact us</Link> · <Link href={`${AMITY_BASE}/privacy`}>Privacy policy</Link> · <Link href={AMITY_BASE}>Back to programmes</Link></p>
    </main>
  );
}
