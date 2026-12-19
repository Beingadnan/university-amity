import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cities, DEGREES, inr, naacOf, programmesAt, programmesFor, SITE, universities, type DegreeKey } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import { courseOptions, universityOptions } from "@/components/site/leadOptions";

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/online-degrees/[city]">): Promise<Metadata> {
  const key = (await params).city;
  const c = cities.find((x) => x.slug === key);
  if (!c) return {};
  return { title: { absolute: c.title.replace("SuccessMentorix", "Success Mentorix") }, description: c.desc, alternates: { canonical: `/online-degrees/${c.slug}` } };
}

export default async function CityPage({ params }: PageProps<"/online-degrees/[city]">) {
  const key = (await params).city;
  const c = cities.find((x) => x.slug === key);
  if (!c) notFound();
  const name = c.h1.replace("Online degrees in ", "");
  const crumbs = [{ href: "/", label: "Home" }, { href: "/universities", label: "Universities" }, { label: `Online degrees in ${name}` }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      {c.faqs.length > 0 && <JsonLd data={faqJsonLd(c.faqs)} />}
      <PageHero crumbs={crumbs} title={c.h1} lead={c.intro} />
      <div className="wrap layout">
        <div>
          <section className="block">
            <h2>Universities open to students in {name}</h2>
            <div className="table-wrap">
              <table className="t">
                <thead><tr><th scope="col">University</th><th scope="col">NAAC</th><th scope="col" className="num">Fees from</th><th scope="col" className="num">Programmes</th></tr></thead>
                <tbody>{universities.map((u) => <tr key={u.slug}><th scope="row"><Link className="link" href={`/universities/${u.slug}`}>{u.name}</Link></th><td>{(naacOf(u) ?? "").replace("NAAC ", "")}</td><td className="num">{u.feesFrom}</td><td className="num">{programmesAt(u.slug).length}</td></tr>)}</tbody>
              </table>
            </div>
          </section>
          <section className="block">
            <h2>Degrees you can study from {name}</h2>
            <div className="grid grid--2">
              {DEGREES.map((d) => {
                const low = programmesFor(d.key as DegreeKey)[0];
                return (
                  <Link key={d.key} className="card card--link" href={`/courses/${d.key}-online`}>
                    <h3>Online {d.short}</h3>
                    <p className="card__meta">From {low ? inr(low.total) : "On request"} in total</p>
                  </Link>
                );
              })}
            </div>
          </section>
          <section className="block">
            <h2>Online degrees in {name}: FAQs</h2>
            <Faq items={c.faqs} />
          </section>
          <section className="block">
            <h2>Other cities</h2>
            <ul className="link-list">{cities.filter((x) => x.slug !== c.slug).map((x) => <li key={x.slug}><Link className="link" href={`/online-degrees/${x.slug}`}>{x.h1.replace("Online degrees in ", "")}</Link></li>)}</ul>
          </section>
        </div>
        <aside className="layout__aside">
          <LeadForm id="enquire" courses={courseOptions} universities={universityOptions} />
        </aside>
      </div>
    </>
  );
}
