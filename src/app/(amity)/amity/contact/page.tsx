import type { Metadata } from "next";
import Link from "next/link";
import { counsellor, UNIVERSITY, AMITY_BASE } from "@/content/programmes";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact details for ${counsellor.company}, the independent admission counselling service that runs this website.`,
};

export default function Contact() {
  const tel = counsellor.phone ? `+${counsellor.phone}` : "";
  const telLabel = tel ? tel.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2") : "";
  const wa = counsellor.whatsapp ? `https://wa.me/${counsellor.whatsapp}` : "";
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Business name", value: counsellor.legalName || counsellor.company },
    ...(counsellor.legalName && counsellor.legalName !== counsellor.company ? [{ label: "Trading as", value: counsellor.company }] : []),
    ...(counsellor.gstin ? [{ label: "GSTIN", value: counsellor.gstin }] : []),
    ...(tel ? [{ label: "Phone", value: <a href={`tel:${tel}`}>{telLabel}</a> }] : []),
    ...(wa ? [{ label: "WhatsApp", value: <a href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a> }] : []),
    ...(counsellor.email ? [{ label: "Email", value: <a href={`mailto:${counsellor.email}`}>{counsellor.email}</a> }] : []),
    { label: "Hours", value: counsellor.hours },
    ...counsellor.offices.map((o) => ({ label: o.label, value: o.address })),
    { label: "Website", value: <a href={counsellor.site} target="_blank" rel="noopener noreferrer">{counsellor.site.replace(/^https?:\/\//, "")}</a> },
  ];
  return (
    <main id="main" className="legal container">
      <h1 className="sec-h">Contact {counsellor.company}</h1>
      <p>
        This website is run by {counsellor.company}, an independent admission counselling service. It is not the official {UNIVERSITY} website.
        For questions about your application or counselling, contact us here.
      </p>
      <dl className="legal__dl">
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
      <p>Prefer a call back? <Link href={`${AMITY_BASE}#enquire`}>Leave your number</Link> and a counsellor will call you.</p>
      <p><Link href={`${AMITY_BASE}/about`}>About us</Link> · <Link href={`${AMITY_BASE}/privacy`}>Privacy policy</Link></p>
    </main>
  );
}
