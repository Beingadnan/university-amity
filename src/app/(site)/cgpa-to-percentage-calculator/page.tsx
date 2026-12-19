import type { Metadata } from "next";
import { SITE } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import CgpaCalculator from "@/components/site/CgpaCalculator";
import CtaBand from "@/components/site/CtaBand";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "CGPA to percentage calculator", description: "Convert CGPA to percentage with the CBSE 9.5 rule, a ×10 rule or a 4-point scale, to check eligibility for an online degree.", alternates: { canonical: "/cgpa-to-percentage-calculator" } };

const faqs = [
  { q: "How do I convert CGPA to percentage?", a: "Under CBSE's rule, multiply your CGPA by 9.5. A CGPA of 8.0 is 76%. Many universities use the same rule, but some publish their own; use theirs if your marksheet gives it." },
  { q: "What percentage do I need for an online MBA?", a: "Most universities we compare ask for a bachelor's degree with 50% marks (45% for reserved categories). Check the eligibility on each programme page." },
  { q: "Is a 4-point GPA converted the same way?", a: "No. A 4-point GPA is usually converted as a share of 4 (GPA ÷ 4 × 100), unless your institution states another method." },
];

export default function Page() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "CGPA to percentage calculator" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero crumbs={crumbs} title="CGPA to percentage calculator" lead="Convert your grade in one step, then check it against a programme's eligibility." disclaimer={false} />
      <div className="wrap textpage">
        <section className="block"><CgpaCalculator /></section>
        <section className="block"><h2>CGPA to percentage: FAQs</h2><Faq items={faqs} /></section>
      </div>
      <CtaBand title="Check your eligibility with a counsellor" />
    </>
  );
}
