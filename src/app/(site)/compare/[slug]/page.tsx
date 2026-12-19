import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compares, SHORT, SITE, universityBySlug } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import LeadForm from "@/components/site/LeadForm";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";
import { courseOptions, universityOptions } from "@/components/site/leadOptions";

export function generateStaticParams() {
  return compares.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/compare/[slug]">): Promise<Metadata> {
  const key = (await params).slug;
  const c = compares.find((x) => x.slug === key);
  if (!c) return {};
  return { title: { absolute: c.title.replace("SuccessMentorix", "Success Mentorix") }, description: c.desc, alternates: { canonical: `/compare/${c.slug}` } };
}

export default async function ComparePair({ params }: PageProps<"/compare/[slug]">) {
  const key = (await params).slug;
  const c = compares.find((x) => x.slug === key);
  if (!c) notFound();
  const [a, b] = c.slug.split("-vs-");
  const crumbs = [{ href: "/", label: "Home" }, { href: "/compare", label: "Compare" }, { label: `${SHORT[a]} vs ${SHORT[b]}` }];
  const others = compares.filter((x) => x.slug !== c.slug);
  const lowest = (row: string[]) => {
    const nums = row.slice(1).map((v) => Number((v.match(/₹([\d,]+)/)?.[1] ?? "").replace(/,/g, "")) || Infinity);
    const m = Math.min(...nums);
    return m === Infinity ? -1 : nums.indexOf(m);
  };
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      {c.faqs.length > 0 && <JsonLd data={faqJsonLd(c.faqs)} />}
      <PageHero crumbs={crumbs} title={c.h1} lead={c.intro} facts={c.facts.map(([k, v]) => [k, v.replace(" · ", ", ")] as [string, string])} />
      <div className="wrap layout">
        <div>
          <section className="block" aria-labelledby="sbs-h">
            <h2 id="sbs-h">Side by side</h2>
            <div className="table-wrap">
              <table className="t">
                <thead><tr>{c.sideBySide[0].map((h, i) => <th key={i} scope="col">{h || <span className="vh">Measure</span>}</th>)}</tr></thead>
                <tbody>{c.sideBySide.slice(1).map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </section>
          {c.shared.length > 1 && (
            <section className="block" aria-labelledby="sh-h">
              <h2 id="sh-h">Programmes both offer</h2>
              <p className="card__meta tbl-note">Total programme fee. The lower fee in each row is marked.</p>
              <div className="table-wrap">
                <table className="t">
                  <thead><tr>{c.shared[0].map((h) => <th key={h} scope="col" className={h === "Programme" ? "" : "num"}>{h}</th>)}</tr></thead>
                  <tbody>
                    {c.shared.slice(1).map((r) => {
                      const lo = lowest(r);
                      return (
                        <tr key={r[0]}>
                          <th scope="row">{r[0]}</th>
                          {r.slice(1).map((v, i) => <td key={i} className={`num${i === lo ? " is-low" : ""}`}>{v}</td>)}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          <section className="block" aria-labelledby="unis-h">
            <h2 id="unis-h">Read more about each</h2>
            <div className="grid grid--2">
              {[a, b].map((s) => (
                <Link key={s} className="card card--link" href={`/universities/${s}`}>
                  <h3>{universityBySlug[s].name}</h3>
                  <p className="card__meta">Fees from {universityBySlug[s].feesFrom}</p>
                </Link>
              ))}
            </div>
          </section>
          <section className="block" aria-labelledby="faq-h">
            <h2 id="faq-h">{SHORT[a]} vs {SHORT[b]}: FAQs</h2>
            <Faq items={c.faqs} />
          </section>
          <section className="block" aria-labelledby="oth-h">
            <h2 id="oth-h">Other comparisons</h2>
            <ul className="link-list">{others.map((o) => { const [x, y] = o.slug.split("-vs-"); return <li key={o.slug}><Link className="link" href={`/compare/${o.slug}`}>{SHORT[x]} vs {SHORT[y]}</Link></li>; })}</ul>
          </section>
        </div>
        <aside className="layout__aside">
          <LeadForm id="enquire" title="Still deciding?" intro={`A counsellor can walk you through ${SHORT[a]} and ${SHORT[b]} for your degree and budget.`} courses={courseOptions} universities={universityOptions} />
        </aside>
      </div>
      <CtaBand />
    </>
  );
}
