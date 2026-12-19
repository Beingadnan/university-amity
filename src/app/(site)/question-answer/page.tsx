import Link from "next/link";
import type { Metadata } from "next";
import { courses, degreeMeta, programmes, SITE, universityBySlug, type Faq as F } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import Faq from "@/components/site/Faq";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "Questions and answers on online degrees", description: "Answers from Success Mentorix counsellors on online degree fees, eligibility, exams and validity, by degree.", alternates: { canonical: "/question-answer" } };

export default function Page() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Questions and answers" }];
  const groups = courses.map((c) => {
    const seen = new Set<string>();
    const qs: (F & { href: string; source: string })[] = [];
    for (const p of programmes.filter((x) => x.degree === c.degree)) {
      for (const f of p.faqs) {
        const key = f.q.replace(/Amity|MUJ|SMU|Manipal University Jaipur|Sikkim Manipal University|Uttaranchal University|Amity University Online/g, "").toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        qs.push({ ...f, href: `/courses/${p.slug}`, source: universityBySlug[p.university].name });
      }
    }
    return { c, qs: [...c.faqs.map((f) => ({ ...f, href: `/courses/${c.slug}`, source: "" })), ...qs].slice(0, 10) };
  });
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Questions students ask us" lead="Answers from our counsellors, grouped by degree. Can't find yours? Ask us directly." disclaimer={false}>
        <Link className="btn btn--primary" href="/contact">Ask a question</Link>
      </PageHero>
      <div className="wrap textpage">
        {groups.map(({ c, qs }) => (
          <section key={c.slug} className="block" id={c.degree}>
            <h2>Online {degreeMeta[c.degree].short}</h2>
            <Faq items={qs} />
            <p className="tbl-gap"><Link className="link" href={`/courses/${c.slug}`}>Compare Online {degreeMeta[c.degree].short} fees</Link></p>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
