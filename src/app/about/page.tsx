import type { Metadata } from "next";
import Link from "next/link";
import { counsellor, OFFICIAL_SITE, UNIVERSITY } from "@/content/programmes";

export const metadata: Metadata = {
  title: `About ${counsellor.company}`,
  description: `${counsellor.company} is an independent admission counselling service for online degrees. This website is run by ${counsellor.company}, not by ${UNIVERSITY}.`,
};

export default function About() {
  const name = counsellor.legalName || counsellor.company;
  return (
    <main id="main" className="legal container">
      <h1 className="sec-h">About {counsellor.company}</h1>
      <p>
        This website is run by <strong>{name}</strong>
        {counsellor.legalName && counsellor.legalName !== counsellor.company ? <> (trading as {counsellor.company})</> : null}, an
        independent admission counselling service. It is <strong>not</strong> the official {UNIVERSITY} website. The official website
        is <a href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer">{OFFICIAL_SITE.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>.
      </p>

      <h2>What we do</h2>
      <p>
        We help students choose an online degree and get through admission: comparing programmes and fees, explaining EMI options,
        checking eligibility, and supporting the application and documents. Counselling is free for students.
      </p>

      <h2>Our relationship with the universities</h2>
      <p>
        We work as an admission partner of {counsellor.partnerUniversities.join(", ")}. Universities pay us when a student we
        counselled enrols. You pay programme fees to the university directly, never to us.
      </p>
      <p>
        Fees and programme details on this website are taken from the university&rsquo;s official website. If anything here differs,
        the university&rsquo;s official website and admission portal are final.
      </p>

      <h2>Where we are</h2>
      <ul>
        {counsellor.offices.map((o) => (
          <li key={o.city}><strong>{o.city} office:</strong> {o.address}</li>
        ))}
      </ul>
      {counsellor.founded && <p>Working with students since {counsellor.founded}.</p>}

      <p><Link href="/contact">Contact us</Link> · <Link href="/privacy">Privacy policy</Link> · <Link href="/">Back to programmes</Link></p>
    </main>
  );
}
