import type { Metadata } from "next";
import Link from "next/link";
import { inr, longDate, offer, programmes, SITE_URL, VERIFIED_ON, AMITY_BASE, amityPath } from "@/content/programmes";
import Offer from "@/components/Offer";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import QuickLeadForm from "@/components/QuickLeadForm";
import { otpChannel, otpEnabled } from "@/lib/otp";
import JsonLd from "@/components/JsonLd";
import StickyBar from "@/components/StickyBar";
import FeeExplorer, { type FeeRow } from "@/components/FeeExplorer";

export const metadata: Metadata = {
  title: { absolute: "Amity Online Fees 2026: Every Programme, Every Payment Plan | Success Mentorix" },
  description: "One table with the Amity University Online fee for every programme: one-time payment, yearly, per semester and no-cost EMI. Checked against amityonline.com.",
  alternates: { canonical: `${AMITY_BASE}/fees` },
};

export default function FeesPage() {
  const rows: FeeRow[] = programmes.map((p) => ({
    slug: p.slug,
    short: p.short,
    level: p.level,
    years: p.years,
    listPrice: p.listPrice,
    plans: {
      once: { amount: p.oneTime, count: 1, total: p.oneTime },
      annual: { amount: p.annual.instalment, count: p.years, total: p.annual.effective },
      semester: { amount: p.semester, count: p.years * 2, total: p.listPrice },
      emi: { amount: p.emi.instalment, count: p.emi.months, total: p.emi.effective },
    },
  }));
  const lowest = [...programmes].sort((a, b) => a.oneTime - b.oneTime)[0];
  const lowestNames = programmes.filter((p) => p.oneTime === lowest.oneTime).map((p) => p.short).join(" and ");
  const lowestEmi = Math.min(...programmes.map((p) => p.emi.instalment));
  const biggest = [...programmes].sort((a, b) => b.listPrice - b.oneTime - (a.listPrice - a.oneTime))[0];
  const groups = [
    { title: "After graduation", rows: programmes.filter((p) => p.level === "PG") },
    { title: "After 12th", rows: programmes.filter((p) => p.level === "UG") },
  ];
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Amity Online programmes", item: `${SITE_URL}${AMITY_BASE}/` }, { "@type": "ListItem", position: 2, name: "Fees", item: `${SITE_URL}${AMITY_BASE}/fees` }] }} />
      <SiteHeader />
      <main id="main">
        <section className="container hero-wrap">
          <div className="hero-card hero-card--slim">
            <h1 className="hero-card__h">Amity Online <mark className="hl">fees</mark> for every programme</h1>
            <p className="hero-card__lead">Pick how you want to pay and see the real total for each programme, as listed on amityonline.com on {longDate(VERIFIED_ON)}.</p>
          </div>
        </section>

        <section className="container sec fees-top" aria-labelledby="fx-h">
          <Offer endsAt={offer.endsAt}>
            <p className="offer-note"><span className="offer-note__tag">Scholarship</span> <span><b>{offer.headline}</b>{offer.endsLabel ? ` when you apply by ${offer.endsLabel}` : ` for the ${offer.session} session`}. Your counsellor confirms how it applies to your payment plan.</span></p>
          </Offer>
          <ul className="fee-facts">
            <li className="fee-fact fee-fact--gold">
              <small>Lowest fee</small>
              <b>{inr(lowest.oneTime)}</b>
              <span>Online {lowestNames}, paid once</span>
            </li>
            <li className="fee-fact">
              <small>EMI from</small>
              <b>{inr(lowestEmi)}<i>/month</i></b>
              <span>No-cost EMI, 0% interest</span>
            </li>
            <li className="fee-fact">
              <small>Save up to</small>
              <b>{inr(biggest.listPrice - biggest.oneTime)}</b>
              <span>Online {biggest.short}, paying once instead of by semester</span>
            </li>
          </ul>

          <h2 id="fx-h" className="sec__h fees-top__h">Compare fees by payment plan</h2>
          <FeeExplorer rows={rows} />
          <p className="fees-note">
            Totals are the effective fees Amity states for each plan. Paying per semester costs the full list price. Some specialisations cost more; a counsellor confirms your exact fee.
          </p>

          <details className="fees-all">
            <summary>See every plan in one table</summary>
            <div className="fees">
          {groups.map((g) => (
                <section key={g.title} className="fees__group" aria-label={g.title}>
                  <h2 className="sec__h">{g.title}</h2>
                  <div className="table-wrap" tabIndex={0} role="region" aria-label={`${g.title} fees`}>
                    <table className="fee-table">
                      <thead>
                        <tr>
                          <th scope="col">Programme</th>
                          <th scope="col">Duration</th>
                          <th scope="col">Pay once</th>
                          <th scope="col">Per year</th>
                          <th scope="col">Per semester</th>
                          <th scope="col">No-cost EMI</th>
                        </tr>
                      </thead>
                      <tbody>
                        {g.rows.map((p) => (
                          <tr key={p.slug}>
                            <th scope="row"><Link href={amityPath(p.slug)}>Online {p.short}</Link></th>
                            <td>{p.years} years</td>
                            <td className="num"><b>{inr(p.oneTime)}</b></td>
                            <td className="num">{inr(p.annual.instalment)}<span className="sub">total {inr(p.annual.effective)}</span></td>
                            <td className="num">{inr(p.semester)}<span className="sub">total {inr(p.listPrice)}</span></td>
                            <td className="num">{inr(p.emi.instalment)}/month<span className="sub">{p.emi.months} months, total {inr(p.emi.effective)}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </div>
          </details>
        </section>

        <section className="container sec" id="enquire" aria-labelledby="enq-h">
          <div className="cta-card">
            <div className="cta-card__copy">
              <h2 id="enq-h" className="sec__h sec__h--light">Want the fee for your specialisation?</h2>
              <p>A counsellor confirms the exact amount and the next session date on a free call.</p>
            </div>
            <QuickLeadForm otp={otpEnabled()} otpVia={otpChannel()} choices={programmes.map(({ slug, short, level, specialisations }) => ({ slug, short, level, specialisations }))} heading="Request a call back" submitLabel="Request a call back" />
          </div>
        </section>
      </main>
      <SiteFooter />
      <StickyBar message="Hi, I'd like fee details for an Amity Online programme." />
    </>
  );
}
