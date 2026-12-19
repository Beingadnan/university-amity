import Link from "next/link";
import { degreeMeta, inr, naacOf, programmesFor, SHORT, SITE, universityBySlug, type Programme } from "@/content/site";
import { offer } from "@/content/programmes";
import { crumbsJsonLd } from "@/components/site/PageHero";
import AddToCompare from "@/components/site/AddToCompare";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import EmiCalculator from "@/components/site/EmiCalculator";
import JsonLd from "@/components/JsonLd";
import { CsBanner, CsCardPanel, CsEnquiry, CsHead, CsHighlights, CsImg, CsStats, CsTabs, UpArrow } from "@/components/site/cs";
import { DEGREE_PHOTO, PX } from "@/components/site/photos";
import Syllabus from "./Syllabus";

export default function ProgrammeDetail({ p }: { p: Programme }) {
  const d = degreeMeta[p.degree];
  const u = universityBySlug[p.university];
  const short = SHORT[u.slug];
  const crumbs = [{ href: "/", label: "Home" }, { href: `/courses/${p.degree}-online`, label: `Online ${d.short}` }, { label: short }];
  const similar = programmesFor(p.degree).filter((x) => x.slug !== p.slug);
  const f = p.fees;
  const naac = naacOf(u);
  const save = f.total && f.oneTime ? f.total - f.oneTime : 0;
  const isAmity = u.slug === "amity-university";
  const checked = new Date(SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const plans: { name: string; value: string; note: string }[] = [
    f.oneTime ? { name: "Pay once", value: inr(f.oneTime), note: save ? `Save ${inr(save)} on the total` : "Full fee in one payment" } : null,
    f.annual ? { name: "Per year", value: inr(f.annual), note: "Yearly instalments" } : null,
    f.semester ? { name: "Per semester", value: inr(f.semester), note: `${f.semesters ?? ""} semesters`.trim() } : null,
    f.emiFrom ? { name: "EMI from", value: `${inr(f.emiFrom)}/mo`, note: "Through the university's loan partners" } : null,
  ].filter((x): x is { name: string; value: string; note: string } => x != null);

  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Course", name: p.name, description: p.desc, provider: { "@type": "CollegeOrUniversity", name: u.name }, offers: p.total ? [{ "@type": "Offer", category: "Paid", price: p.total, priceCurrency: "INR" }] : undefined }} />
      {p.faqs.length > 0 && <JsonLd data={faqJsonLd(p.faqs)} />}

      <CsBanner
        crumbs={crumbs}
        photo={DEGREE_PHOTO[p.degree]}
        mono={short}
        title={`${u.name.replace(/ Online$/, "")} Online ${d.short}`}
        verifiedLabel={`Fees checked by Success Mentorix, ${checked}`}
        chips={[p.duration ?? "", naac ? `${naac} Accredited` : "", "UGC-DEB Entitled", "100% Online"]}
        actions={<>
          <a className="h-btn" href="#enquire">Get Free Counselling <UpArrow /></a>
          <a className="d-btn-o" href="#fees">Fees and EMI</a>
          <AddToCompare slug={u.slug} name={u.name} />
        </>}
        aside={<div className="d-rank"><b className="num">{inr(p.total)}</b><span>Total fee</span></div>}
        note="Success Mentorix is an independent counselling company, not this university. You apply and pay on the university's own website."
      />

      <CsTabs items={[{ href: "#about", label: "About" }, { href: "#fees", label: "Fees" }, ...(p.highlights.length ? [{ href: "#highlights", label: "Highlights" }] : []), ...(p.syllabus.length ? [{ href: "#syllabus", label: "Syllabus" }] : []), { href: "#eligibility", label: "Eligibility" }, { href: "#faqs", label: "FAQs" }, { href: "#enquire", label: "Contact Experts" }]} />

      <section className="h-sec" id="about">
        <div className="wrap d-about">
          <div>
            <h2 className="d-title">{short} Online {d.short}: Overview</h2>
            <p className="d-prose">{p.intro}</p>
          </div>
          <aside className="d-coupon">
            <p className="d-coupon__ribbon">{isAmity ? "University scholarship" : save ? "Pay at once, save" : "EMI available"}</p>
            {isAmity ? (
              <><p className="d-coupon__h">{offer.headline}</p><p className="d-coupon__t">Offered by Amity University Online for the {offer.session} session. Your counsellor confirms how it applies to your plan.</p><Link className="h-btn h-btn--block" href="/scholarship">See the Offer</Link></>
            ) : save ? (
              <><p className="d-coupon__h">Save {inr(save)}</p><p className="d-coupon__t">Pay {inr(f.oneTime)} at once instead of {inr(f.total)} over the programme, as published by {u.name}.</p><a className="h-btn h-btn--block" href="#fees">See Payment Plans</a></>
            ) : (
              <><p className="d-coupon__h">EMI from {inr(p.emiFrom)} a month</p><p className="d-coupon__t">Spread the fee through the university&rsquo;s loan partners. Ask a counsellor what you would pay.</p><a className="h-btn h-btn--block" href="#enquire">Book a Free Call</a></>
            )}
          </aside>
        </div>
      </section>

      <section className="h-sec h-sec--flush">
        <div className="wrap">
          <CsHighlights title={`${short} Online ${d.short} Highlights`} rows={[["Duration", p.duration ?? ""], ["Level", d.level === "PG" ? "Postgraduate" : "Undergraduate"], ["Mode", "100% Online, live and recorded classes"], ["Exams", "Online, proctored"], ["Total Fee", inr(p.total)], ["EMI From", p.emiFrom ? `${inr(p.emiFrom)} a month` : ""], ["NAAC Grade", naac?.replace("NAAC ", "") ?? ""], ["Registration Fee", f.registration ?? ""]]} cta={{ href: "#fees", label: "See Fees" }} />
        </div>
      </section>

      <section className="h-sec" id="fees">
        <div className="wrap">
          <CsHead before={`${short} Online ${d.short}`} accent="Fees and EMI" sub={`As published by ${u.name}. Confirm on the university's website before you pay.`} />
          <div className="d-plans">{plans.map((x) => <div key={x.name} className="d-plan"><span>{x.name}</span><b className="num">{x.value}</b><small>{x.note}</small></div>)}</div>
          {p.otherSpecialisations.length > 0 && (
            <div className="d-table">
              <h3>Specialisations with a different fee</h3>
              <div className="table-wrap">
                <table className="t">
                  <thead><tr><th scope="col">Specialisation</th><th scope="col" className="num">Total fee</th><th scope="col" className="num">Per semester</th></tr></thead>
                  <tbody>{p.otherSpecialisations.map((s) => <tr key={s.name}><th scope="row">{s.name}</th><td className="num">{inr(s.total)}</td><td className="num">{s.semester ? inr(s.semester) : "–"}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
          )}
          {p.total && <div className="d-table"><h3>EMI calculator</h3><EmiCalculator total={p.total} /></div>}
        </div>
      </section>

      {(p.highlights.length > 0 || p.careers.length > 0) && (
        <section className="d-insight" id="highlights">
          <div className="wrap">
            <h2 className="d-insight__h">Key Insights You Must Know Before Choosing <mark>{short} Online {d.short}</mark></h2>
            <div className="d-insight__grid">
              <div>
                {p.highlights.length > 0 && <><h3>Programme highlights</h3><ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul></>}
                {p.careers.length > 0 && <><h3>Roles graduates go into</h3><p className="d-roles">{p.careers.map((c) => <span key={c}>{c}</span>)}</p></>}
              </div>
              <figure><CsImg p={DEGREE_PHOTO[p.degree]} sizes="(max-width: 899px) 100vw, 40vw" /></figure>
            </div>
          </div>
        </section>
      )}

      {p.syllabus.length > 0 && (
        <section className="h-sec" id="syllabus">
          <div className="wrap">
            <CsHead before={`${short} Online ${d.short}`} accent="Syllabus" />
            <div className="d-table"><Syllabus terms={p.syllabus} /></div>
          </div>
        </section>
      )}

      <section className="h-sec h-sec--flush" id="eligibility">
        <div className="wrap">
          <CsHead before="Eligibility and" accent="Admission Process" sub={p.eligibility} />
          {p.admission.length > 0 && <ol className="d-steps">{p.admission.map((s, i) => <li key={s.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>}
          <p className="d-note">You apply and pay through {u.name}&rsquo;s own admission portal. Success Mentorix never collects fees.</p>
        </div>
      </section>

      <CsStats quote="Compare the published fee, the payment plan and the accreditation before you decide. We explain each one, free." items={[[inr(p.total), "Total Fee"], [p.emiFrom ? `${inr(p.emiFrom)}` : "–", "EMI a Month From"], [p.duration ?? "", "Duration"], ["₹0", "Counselling Fee"]]} />

      <CsEnquiry photo={PX.studentWoman} defaultCourse={p.degree} defaultUniversity={u.slug} />

      {p.faqs.length > 0 && (
        <section className="h-sec" id="faqs">
          <div className="wrap">
            <div className="h-faq">
              <div className="h-faq__side"><p className="h-faq__script">Let&rsquo;s clear some of<br />your doubts</p><h2>FAQ&rsquo;S</h2></div>
              <div className="h-faq__list"><Faq items={p.faqs} /></div>
            </div>
          </div>
        </section>
      )}

      {similar.length > 0 && (
        <section className="h-sec h-sec--flush">
          <div className="wrap">
            <CsHead before={`Other Universities Offering`} accent={`Online ${d.short}`} />
            <CsCardPanel name={`sim-${p.slug}`} cards={similar.map((s) => ({ href: `/courses/${s.slug}`, title: universityBySlug[s.university].name, photo: DEGREE_PHOTO[s.degree], badge: s.emiFrom ? `${inr(s.emiFrom)}/month` : undefined, meta: [s.duration ?? "", `${inr(s.total)} total`, naacOf(universityBySlug[s.university]) ?? ""] }))} />
          </div>
        </section>
      )}
    </>
  );
}
