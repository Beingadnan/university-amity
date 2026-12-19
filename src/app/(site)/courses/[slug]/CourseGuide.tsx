import Link from "next/link";
import { courses, degreeMeta, inr, naacOf, programmesFor, SHORT, SITE, universityBySlug, type Course } from "@/content/site";
import { crumbsJsonLd } from "@/components/site/PageHero";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import { CsBanner, CsCardPanel, CsEnquiry, CsHead, CsHighlights, CsImg, CsStats, CsTabs, UpArrow } from "@/components/site/cs";
import { DEGREE_PHOTO, PX } from "@/components/site/photos";
import Syllabus from "./Syllabus";

export default function CourseGuide({ course: c }: { course: Course }) {
  const d = degreeMeta[c.degree];
  const progs = programmesFor(c.degree);
  const priced = progs.filter((p) => p.total != null).sort((a, b) => a.total! - b.total!);
  const low = priced[0];
  const high = priced[priced.length - 1];
  const emi = Math.min(...progs.map((p) => p.emiFrom ?? Infinity));
  const crumbs = [{ href: "/", label: "Home" }, { href: "/courses", label: "Programmes" }, { label: `Online ${d.short}` }];
  const related = courses.filter((x) => x.slug !== c.slug && degreeMeta[x.degree].family === d.family);
  const checked = new Date(SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      {c.faqs.length > 0 && <JsonLd data={faqJsonLd(c.faqs)} />}

      <CsBanner
        crumbs={crumbs}
        photo={DEGREE_PHOTO[c.degree]}
        mono={d.short}
        title={c.name}
        verifiedLabel={`Fees from ${progs.length} universities, checked ${checked}`}
        chips={[c.duration ?? "", c.level ?? "", "UGC-DEB Entitled Universities", "100% Online"]}
        actions={<>
          <a className="h-btn" href="#compare">Compare Universities <UpArrow /></a>
          <a className="d-btn-o" href="#enquire">Get Free Counselling</a>
        </>}
        aside={low ? <div className="d-rank"><b className="num">{inr(low.total)}</b><span>Lowest total</span></div> : undefined}
      />

      <CsTabs items={[{ href: "#compare", label: "Universities" }, { href: "#about", label: "About" }, ...(c.syllabus.length ? [{ href: "#syllabus", label: "Syllabus" }] : []), ...(c.careers.length ? [{ href: "#careers", label: "Careers" }] : []), { href: "#eligibility", label: "Eligibility" }, { href: "#faqs", label: "FAQs" }, { href: "#enquire", label: "Contact Experts" }]} />

      <section className="h-sec" id="about">
        <div className="wrap d-about">
          <div>
            <h2 className="d-title">What is an {c.name}?</h2>
            <p className="d-prose">{c.intro}</p>
          </div>
          <aside className="d-coupon">
            <p className="d-coupon__ribbon">Compare before you pay</p>
            <p className="d-coupon__h">{low && high && low !== high ? `${inr(low.total)} to ${inr(high.total)}` : inr(low?.total)}</p>
            <p className="d-coupon__t">Total {c.name} fee across {progs.length} universities, as each publishes it. EMI from {inr(emi)} a month.</p>
            <a className="h-btn h-btn--block" href="#compare">See Every Fee</a>
          </aside>
        </div>
      </section>

      <section className="h-sec h-sec--flush">
        <div className="wrap">
          <CsHighlights title={`${c.name} Highlights`} rows={[["Duration", c.duration ?? ""], ["Level", c.level ?? ""], ["Mode", c.mode ?? "Online"], ["Universities", `${progs.length} UGC-DEB entitled`], ["Lowest Total Fee", low ? `${inr(low.total)} at ${SHORT[low.university]}` : ""], ["EMI From", Number.isFinite(emi) ? `${inr(emi)} a month` : ""], ["Eligibility", d.level === "PG" ? "Graduation in any discipline" : "10+2 from a recognised board"], ["Exams", "Online, proctored"]]} cta={{ href: "#compare", label: "Compare Now" }} />
        </div>
      </section>

      <section className="h-sec" id="compare">
        <div className="wrap">
          <CsHead center before={`Top Universities for`} accent={c.name} sub="Published total fee, semester fee and lowest EMI. The lowest total is highlighted." />
          <CsCardPanel name={`c-${c.degree}`} cards={progs.map((p) => ({ href: `/courses/${p.slug}`, title: universityBySlug[p.university].name, photo: DEGREE_PHOTO[c.degree], badge: p.emiFrom ? `${inr(p.emiFrom)}/month` : undefined, meta: [p.duration ?? "", `${inr(p.total)} total`, naacOf(universityBySlug[p.university]) ?? ""], cta: "View Fees and Details" }))} />
          <div className="d-table tbl-gap">
            <h3>{c.name} fees side by side</h3>
            <div className="table-wrap">
              <table className="t">
                <thead><tr><th scope="col">University</th><th scope="col">NAAC</th><th scope="col" className="num">Total fee</th><th scope="col" className="num">Per semester</th><th scope="col" className="num">EMI from</th><th scope="col"><span className="vh">Details</span></th></tr></thead>
                <tbody>
                  {progs.map((p) => (
                    <tr key={p.slug} data-low={p === low}>
                      <th scope="row">{universityBySlug[p.university].name}</th>
                      <td>{naacOf(universityBySlug[p.university])?.replace("NAAC ", "")}</td>
                      <td className="num">{inr(p.total)}</td>
                      <td className="num">{inr(p.fees.semester)}</td>
                      <td className="num">{inr(p.emiFrom)}/mo</td>
                      <td><Link className="link" href={`/courses/${p.slug}`}>Details<span className="vh"> for {SHORT[p.university]} Online {d.short}</span></Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {c.careers.length > 0 && (
        <section className="d-insight" id="careers">
          <div className="wrap">
            <h2 className="d-insight__h">Careers After an <mark>{c.name}</mark></h2>
            <div className="d-insight__grid">
              <div>
                {c.careersNote && <p className="d-insight__p">{c.careersNote}</p>}
                <h3>Roles graduates go into</h3>
                <p className="d-roles">{c.careers.map((x) => <span key={x}>{x}</span>)}</p>
                <a className="h-btn" href="#enquire">Ask a Counsellor <UpArrow /></a>
              </div>
              <figure><CsImg p={PX.graduates} sizes="(max-width: 899px) 100vw, 40vw" /></figure>
            </div>
          </div>
        </section>
      )}

      {c.syllabus.length > 0 && (
        <section className="h-sec" id="syllabus">
          <div className="wrap">
            <CsHead before={c.name} accent="Syllabus" sub="Typical subjects. Each university sets its own syllabus; see the university pages for theirs." />
            <div className="d-table"><Syllabus terms={c.syllabus} /></div>
          </div>
        </section>
      )}

      <section className="h-sec h-sec--flush" id="eligibility">
        <div className="wrap">
          <CsHead before="Who Can" accent="Apply" sub={c.eligibility} />
        </div>
      </section>

      <CsStats quote="One degree, several universities, different fees. We lay them side by side and help you pick, free." items={[[String(progs.length), "Universities"], [low ? inr(low.total) : "–", "Lowest Total Fee"], [Number.isFinite(emi) ? inr(emi) : "–", "EMI a Month From"], ["₹0", "Counselling Fee"]]} />

      <CsEnquiry photo={PX.studentSmile} defaultCourse={c.degree} />

      {c.faqs.length > 0 && (
        <section className="h-sec" id="faqs">
          <div className="wrap">
            <div className="h-faq">
              <div className="h-faq__side"><p className="h-faq__script">Let&rsquo;s clear some of<br />your doubts</p><h2>FAQ&rsquo;S</h2></div>
              <div className="h-faq__list"><Faq items={c.faqs} /></div>
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="h-sec h-sec--flush">
          <div className="wrap">
            <CsHead before="Related" accent="Programmes" />
            <div className="d-cmp">
              {related.map((r) => (
                <Link key={r.slug} className="d-cmp__card" href={`/courses/${r.slug}`}>
                  <span className="h-utile__mono" aria-hidden="true">{degreeMeta[r.degree].short}</span>
                  <span className="d-cmp__t">Online {degreeMeta[r.degree].short}</span>
                  <span className="d-cmp__m">{r.level}, {r.duration}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
