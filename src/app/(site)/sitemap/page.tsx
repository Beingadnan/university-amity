import Link from "next/link";
import type { Metadata } from "next";
import { cities, compares, courses, programmes, SHORT, universities, universityBySlug, degreeMeta } from "@/content/site";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = { title: "Sitemap", description: "Every page on Success Mentorix.", alternates: { canonical: "/sitemap" } };

export default function SitemapPage() {
  const groups: [string, { href: string; label: string }[]][] = [
    ["Programmes", courses.map((c) => ({ href: `/courses/${c.slug}`, label: `Online ${degreeMeta[c.degree].short}` }))],
    ["Programmes by university", programmes.map((p) => ({ href: `/courses/${p.slug}`, label: `${universityBySlug[p.university].name}, Online ${degreeMeta[p.degree].short}` }))],
    ["Universities", universities.map((u) => ({ href: `/universities/${u.slug}`, label: u.name }))],
    ["Comparisons", compares.map((c) => { const [a, b] = c.slug.split("-vs-"); return { href: `/compare/${c.slug}`, label: `${SHORT[a]} vs ${SHORT[b]}` }; })],
    ["Cities", cities.map((c) => ({ href: `/online-degrees/${c.slug}`, label: c.h1 }))],
    ["Company", [["/about", "About us"], ["/contact", "Contact"], ["/career-counselling", "Free counselling"], ["/collaborate", "Partner with us"], ["/find-programs", "Find your programme"], ["/compare", "Compare universities"], ["/cgpa-to-percentage-calculator", "CGPA to percentage calculator"], ["/top-universities", "Top universities"], ["/college-predictor", "Find your fit"], ["/scholarship", "Scholarships and savings"], ["/roi-calculator", "ROI calculator"], ["/faqs", "FAQs"], ["/question-answer", "Questions and answers"], ["/blogs", "Guides"], ["/disclaimer", "Disclaimer"], ["/privacy", "Privacy policy"], ["/terms", "Terms of use"], ["/refund", "Refund policy"]].map(([href, label]) => ({ href, label }))],
  ];
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Sitemap" }]} title="Sitemap" disclaimer={false} />
      <div className="wrap textpage">
        {groups.map(([h, items]) => (
          <section key={h} className="block">
            <h2>{h}</h2>
            <ul className="link-list link-list--cols">{items.map((i) => <li key={i.href}><Link className="link" href={i.href}>{i.label}</Link></li>)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
