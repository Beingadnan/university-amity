import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { degreeMeta, establishedOf, inr, naacOf, programmesAt, SHORT, SITE, universities, universityBySlug } from "@/content/site";
import { offer } from "@/content/programmes";
import { crumbsJsonLd } from "@/components/site/PageHero";
import AddToCompare from "@/components/site/AddToCompare";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import { CsBadges, CsBanner, CsCardPanel, CsEnquiry, CsHead, CsHighlights, CsImg, CsStats, CsTabs, UpArrow } from "@/components/site/cs";
import { DEGREE_PHOTO, PX } from "@/components/site/photos";

export function generateStaticParams() {
  return universities.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/universities/[slug]">): Promise<Metadata> {
  const u = universityBySlug[(await params).slug];
  if (!u) return {};
  return { title: { absolute: u.title.replace("SuccessMentorix", "Success Mentorix") }, description: u.desc, alternates: { canonical: `/universities/${u.slug}` } };
}

export default async function UniversityPage({ params }: PageProps<"/universities/[slug]">) {
  const u = universityBySlug[(await params).slug];
  if (!u) notFound();
  const progs = programmesAt(u.slug);
  const short = SHORT[u.slug];
  const crumbs = [{ href: "/", label: "Home" }, { href: "/universities", label: "Universities" }, { label: u.name }];
  const others = universities.filter((x) => x.slug !== u.slug);
  const naac = naacOf(u);
  const est = establishedOf(u);
  const accs = u.accreditations.filter(Boolean);
  const ugc = accs.some((a) => /UGC/.test(a));
  const levels = [...new Set(progs.map((p) => degreeMeta[p.degree].level))];
  const save = progs.map((p) => ({ p, s: p.fees.total && p.fees.oneTime ? p.fees.total - p.fees.oneTime : 0 })).sort((a, b) => b.s - a.s)[0];
  const lowEmi = Math.min(...progs.map((p) => p.emiFrom ?? Infinity));
  const checked = new Date(SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const isAmity = u.slug === "amity-university";
  const pairSlug = (o: string) => (universities.findIndex((x) => x.slug === u.slug) < universities.findIndex((x) => x.slug === o) ? `${u.slug}-vs-${o}` : `${o}-vs-${u.slug}`);

  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: u.name, address: u.location ?? undefined }} />
      {u.faqs.length > 0 && <JsonLd data={faqJsonLd(u.faqs)} />}

      <CsBanner
        crumbs={crumbs}
        photo={PX.studentsLawn}
        mono={short}
        title={u.name}
        verifiedLabel={`Fees checked by Success Mentorix, ${checked}`}
        chips={[ugc ? "UGC-DEB Entitled" : "", naac ? `${naac} Accredited` : "", est ? `Est. ${est}` : ""]}
        actions={<>
          <a className="h-btn" href="#enquire">Get Free Counselling <UpArrow /></a>
          <a className="d-btn-o" href="#fees">Fee Structure</a>
          <AddToCompare slug={u.slug} name={u.name} />
        </>}
        aside={naac ? <div className="d-rank"><b>{naac.replace("NAAC ", "")}</b><span>NAAC grade</span></div> : undefined}
        note="Success Mentorix is an independent counselling company, not this university. You apply and pay on the university's own website."
      />

      <CsTabs items={[{ href: "#courses", label: "Courses" }, { href: "#fees", label: "Fees" }, { href: "#highlights", label: "Key Insights" }, { href: "#accreditation", label: "Approvals" }, { href: "#admission", label: "Admission" }, { href: "#faqs", label: "FAQs" }, { href: "#enquire", label: "Contact Experts" }]} />

      {/* About + offer card */}
      <section className="h-sec">
        <div className="wrap d-about">
          <div>
            <h2 className="d-title">{short} Online, At a Glance</h2>
            <p className="d-prose">{u.about}</p>
          </div>
          <aside className="d-coupon">
            <p className="d-coupon__ribbon">{isAmity ? "University scholarship" : save?.s ? "Pay at once, save" : "Free counselling"}</p>
            {isAmity ? (
              <>
                <p className="d-coupon__h">{offer.headline}</p>
                <p className="d-coupon__t">Offered by Amity University Online for the {offer.session} session. Your counsellor confirms how it applies to your payment plan.</p>
                <Link className="h-btn h-btn--block" href="/scholarship">See the Offer</Link>
              </>
            ) : save?.s ? (
              <>
                <p className="d-coupon__h">Save {inr(save.s)} on Online {degreeMeta[save.p.degree].short}</p>
                <p className="d-coupon__t">{u.name} lists a lower total when you pay the whole fee at once: {inr(save.p.fees.oneTime)} instead of {inr(save.p.fees.total)}.</p>
                <a className="h-btn h-btn--block" href="#fees">See All Fees</a>
              </>
            ) : (
              <>
                <p className="d-coupon__h">EMI from {inr(lowEmi)} a month</p>
                <p className="d-coupon__t">Talk to a counsellor about semester, yearly and EMI payment plans. Counselling is free.</p>
                <a className="h-btn h-btn--block" href="#enquire">Book a Free Call</a>
              </>
            )}
          </aside>
        </div>
      </section>

      {/* Highlights */}
      <section className="h-sec h-sec--flush" id="highlights">
        <div className="wrap">
          <CsHighlights
            title={`${u.name} Highlights`}
            sub={`An overview of ${short}'s recognitions, learning model and programmes.`}
            rows={[["Established In", est ?? ""], ["Learning Mode", u.mode ?? "100% Online"], ["NAAC Grade", naac?.replace("NAAC ", "") ?? ""], ["Programs Offered", `${levels.join(" and ")} (${progs.length} programmes)`], ["Location", u.location ?? ""], ["Fees From", u.feesFrom ?? ""], ["EMI From", Number.isFinite(lowEmi) ? `${inr(lowEmi)} a month` : ""], ["Approvals", accs.slice(0, 4).join(", ")]]}
            cta={{ href: "#courses", label: "Explore Courses" }}
          />
        </div>
      </section>

      <div id="accreditation"><CsBadges title={<>Accredited.<br />Recognized.<br />Verified.</>} items={accs} /></div>

      {/* Courses */}
      <section className="h-sec" id="courses">
        <div className="wrap">
          <CsHead center before={`In-demand ${short}`} accent="Online Courses" sub={`${u.name} programmes with published fees and EMI.`} />
          <CsCardPanel
            name={`u-${u.key}`}
            cards={progs.map((p) => ({ href: `/courses/${p.slug}`, title: `Online ${degreeMeta[p.degree].short}`, photo: DEGREE_PHOTO[p.degree], badge: p.emiFrom ? `${inr(p.emiFrom)}/month` : undefined, level: degreeMeta[p.degree].level, meta: [p.duration ?? "", `${inr(p.total)} total`, "Online"] }))}
          />
        </div>
      </section>

      {/* Fees */}
      <section className="h-sec h-sec--flush" id="fees">
        <div className="wrap">
          <CsHead before={`${short} Online`} accent="Fee Structure" sub={`All figures in INR, as published by the university. ${u.feeNote}`} />
          {u.feeTables.map((t) => (
            <div key={t.title} className="d-table">
              <h3>{t.title}</h3>
              <div className="table-wrap">
                <table className="t">
                  <thead><tr><th scope="col">Programme</th><th scope="col" className="num">Total fee</th><th scope="col" className="num">One-time</th><th scope="col" className="num">Per semester</th><th scope="col" className="num">Per year</th></tr></thead>
                  <tbody>
                    {t.rows.map((r) => (
                      <tr key={r.name}>
                        <th scope="row">{r.programme ? <Link className="link" href={`/courses/${r.programme}`}>{r.name}</Link> : r.name}</th>
                        <td className="num">{inr(r.total)}</td>
                        <td className="num">{r.oneTime ? inr(r.oneTime) : "–"}</td>
                        <td className="num">{r.semester ? inr(r.semester) : "–"}</td>
                        <td className="num">{r.annual ? inr(r.annual) : "–"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key insights */}
      {u.why.length > 0 && (
        <section className="d-insight">
          <div className="wrap">
            <h2 className="d-insight__h">Key Insights You Must Know Before Choosing <mark>{u.name}</mark></h2>
            <div className="d-insight__grid">
              <div>
                <h3>Why students choose {short}</h3>
                <ul>{u.why.map((w) => <li key={w}>{w}</li>)}</ul>
                <a className="h-btn" href="#enquire">Ask a Counsellor <UpArrow /></a>
              </div>
              <figure><CsImg p={PX.proWoman} sizes="(max-width: 899px) 100vw, 40vw" /></figure>
            </div>
          </div>
        </section>
      )}

      <CsStats
        quote="With Success Mentorix, every step from shortlisting to the university's own admission form is explained, free."
        items={[[String(progs.length), "Online Programmes"], [u.feesFrom ?? "", "Fees From"], [naac?.replace("NAAC ", "") ?? "", "NAAC Grade"], ["₹0", "Counselling Fee"]]}
      />

      {/* Admission */}
      <section className="h-sec" id="admission">
        <div className="wrap">
          <CsHead before={`${short} Online`} accent="Admission Process" sub={`You apply and pay through ${u.name}'s own admission portal. Success Mentorix never collects fees.`} />
          <ol className="d-steps">{u.admission.map((s, i) => <li key={s.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>

      <CsEnquiry photo={PX.graduateProud} defaultUniversity={u.slug} />

      {/* FAQs */}
      {u.faqs.length > 0 && (
        <section className="h-sec" id="faqs">
          <div className="wrap">
            <div className="h-faq">
              <div className="h-faq__side">
                <p className="h-faq__script">Let&rsquo;s clear some of<br />your doubts</p>
                <h2>FAQ&rsquo;S</h2>
              </div>
              <div className="h-faq__list"><Faq items={u.faqs} /></div>
            </div>
          </div>
        </section>
      )}

      {/* Compare */}
      <section className="h-sec h-sec--flush">
        <div className="wrap">
          <CsHead before="Compare" accent={short} after=" With Similar Universities" />
          <div className="d-cmp">
            {others.map((o) => (
              <Link key={o.slug} href={`/compare/${pairSlug(o.slug)}`} className="d-cmp__card">
                <span className="h-utile__mono" aria-hidden="true">{short}</span><b>vs</b><span className="h-utile__mono" aria-hidden="true">{SHORT[o.slug]}</span>
                <span className="d-cmp__t">{short} vs {SHORT[o.slug]}</span>
                <span className="d-cmp__m">{naacOf(o)}, fees from {o.feesFrom}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
