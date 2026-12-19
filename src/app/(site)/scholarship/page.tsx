import Link from "next/link";
import type { Metadata } from "next";
import { degreeMeta, inr, programmes, SHORT, SITE, universityBySlug } from "@/content/site";
import { offer } from "@/content/programmes";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "Scholarships and ways to pay less", description: "Published one-time payment savings, no-cost EMI and current university scholarships for online degrees.", alternates: { canonical: "/scholarship" } };

export default function ScholarshipPage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Scholarships and savings" }];
  const savings = programmes
    .filter((p) => p.fees.total && p.fees.oneTime && p.fees.total > p.fees.oneTime)
    .map((p) => ({ p, save: p.fees.total! - p.fees.oneTime! }))
    .sort((a, b) => b.save - a.save);
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Scholarships and ways to pay less" lead="Every saving here is published by the university or confirmed by our education partner. We never offer discounts of our own." />
      <div className="wrap textpage textpage--wide">
        <section className="block">
          <h2>Current university scholarship</h2>
          <div className="card scholar">
            <span className="save__amount">Amity University Online</span>
            <h3>{offer.headline.charAt(0).toUpperCase() + offer.headline.slice(1)}</h3>
            <p className="card__meta">For the {offer.session} session. Confirmed by our education partner on 11 December 2026. Eligibility and the final amount are decided by Amity; your counsellor confirms how it applies to your programme.</p>
          </div>
          <p>Other universities announce category scholarships (for example for defence families or merit) each session. Ask a counsellor for the ones open now.</p>
        </section>
        <section className="block">
          <h2>Save by paying the full fee at once</h2>
          <p>These are the universities&rsquo; own published one-time prices.</p>
          <div className="table-wrap tbl-gap">
            <table className="t">
              <thead><tr><th scope="col">Programme</th><th scope="col" className="num">Full fee</th><th scope="col" className="num">Pay once</th><th scope="col" className="num">You save</th></tr></thead>
              <tbody>
                {savings.map(({ p, save }) => (
                  <tr key={p.slug}>
                    <th scope="row"><Link className="link" href={`/courses/${p.slug}`}>{universityBySlug[p.university].name}, Online {degreeMeta[p.degree].short}</Link></th>
                    <td className="num">{inr(p.fees.total)}</td>
                    <td className="num">{inr(p.fees.oneTime)}</td>
                    <td className="num is-low">{inr(save)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="block">
          <h2>Pay in monthly instalments</h2>
          <p>Every university here offers semester payments, and most offer no-cost EMI through a lending partner. The lowest published EMI for each programme:</p>
          <div className="grid grid--3 tbl-gap">
            {[...programmes].filter((p) => p.emiFrom).sort((a, b) => (a.emiFrom ?? 0) - (b.emiFrom ?? 0)).slice(0, 6).map((p) => (
              <Link key={p.slug} className="card card--link" href={`/courses/${p.slug}#fees`}>
                <h3>{SHORT[p.university]} Online {degreeMeta[p.degree].short}</h3>
                <p className="card__figure">{inr(p.emiFrom)}<small>a month, from</small></p>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <CtaBand title="Ask which scholarship you qualify for" />
    </>
  );
}
