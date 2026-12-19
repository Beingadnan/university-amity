import Link from "next/link";
import type { Metadata } from "next";
import { courses, degreeMeta, homeFaqs, SHORT, SITE, universities } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "Frequently asked questions", description: "Answers on online degree validity, fees, EMI, exams and how Success Mentorix counselling works.", alternates: { canonical: "/faqs" } };

export default function Page() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "FAQs" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <PageHero crumbs={crumbs} title="Frequently asked questions" lead="The questions students ask most, about online degrees and about us." disclaimer={false} />
      <div className="wrap textpage">
        <section className="block"><h2>Online degrees and Success Mentorix</h2><Faq items={homeFaqs} /></section>
        <section className="block">
          <h2>Questions about a degree</h2>
          <ul className="link-list link-list--cols">{courses.map((c) => <li key={c.slug}><Link className="link" href={`/courses/${c.slug}#faqs`}>Online {degreeMeta[c.degree].short} FAQs</Link></li>)}</ul>
        </section>
        <section className="block">
          <h2>Questions about a university</h2>
          <ul className="link-list link-list--cols">{universities.map((u) => <li key={u.slug}><Link className="link" href={`/universities/${u.slug}#faqs`}>{SHORT[u.slug]} FAQs</Link></li>)}</ul>
        </section>
      </div>
      <CtaBand title="Didn't find your answer?" />
    </>
  );
}
