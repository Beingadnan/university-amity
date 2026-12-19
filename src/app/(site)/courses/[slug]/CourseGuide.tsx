import Link from "next/link";
import { BEST_FOR, courses, degreeMeta, inr, lakh, naacOf, phoneDisplay, programmesFor, SHORT, SITE, universityBySlug, type Course } from "@/content/site";
import { LOGO_UNIS } from "@/content/site/partners";
import { crumbsJsonLd } from "@/components/site/PageHero";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import AddToCompare from "@/components/site/AddToCompare";
import DegreeIcon from "@/components/site/DegreeIcon";
import { CsEnquiry, CsImg, UpArrow } from "@/components/site/cs";
import { DEGREE_PHOTO, PX } from "@/components/site/photos";

const LOGO = Object.fromEntries(LOGO_UNIS.filter((l) => l.page).map((l) => [l.page!.replace("/universities/", ""), l]));
const Tick = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;
/** Drops salary figures and other unsourced claims from a careers note. */
const plainNote = (t: string) => t.split(/(?<=\.)\s+/).filter((x) => !/salary|lpa|package|guarantee/i.test(x)).join(" ");
const cleanSubject = (s: string) => s.replace(/^[•\-\s]+/, "");

export default function CourseGuide({ course: c }: { course: Course }) {
  const d = degreeMeta[c.degree];
  const progs = programmesFor(c.degree);
  const priced = progs.filter((p) => p.total != null).sort((a, b) => a.total! - b.total!);
  const low = priced[0];
  const high = priced[priced.length - 1];
  const max = high?.total ?? 0;
  const emi = Math.min(...progs.map((p) => p.emiFrom ?? Infinity));
  const save = (p: (typeof progs)[number]) => (p.fees.total && p.fees.oneTime ? p.fees.total - p.fees.oneTime : 0);
  const bestSave = Math.max(0, ...progs.map(save));
  const crumbs = [{ href: "/", label: "Home" }, { href: "/courses", label: "Programmes" }, { label: `Online ${d.short}` }];
  const related = courses.filter((x) => x.slug !== c.slug && (degreeMeta[x.degree].family === d.family || degreeMeta[x.degree].level === d.level)).slice(0, 4);
  const checked = new Date(SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const terms = c.syllabus.filter((t) => !/speciali[sz]ation/i.test(t.term));
  const specs = c.syllabus.find((t) => /speciali[sz]ation/i.test(t.term))?.subjects.map((s) => cleanSubject(s.name)) ?? [];
  const note = plainNote(c.careersNote ?? "");
  const elig = d.level === "PG" ? "Graduation in any discipline" : "10+2 from a recognised board";
  const tabs = [
    { href: "#compare", label: "Fees by university" },
    { href: "#about", label: "About" },
    ...(c.careers.length ? [{ href: "#careers", label: "Careers" }] : []),
    ...(c.syllabus.length ? [{ href: "#syllabus", label: "Syllabus" }] : []),
    { href: "#eligibility", label: "Eligibility" },
    ...(c.faqs.length ? [{ href: "#faqs", label: "FAQs" }] : []),
    { href: "#enquire", label: "Free counselling" },
  ];

  return (
    <div className="cg">
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      {c.faqs.length > 0 && <JsonLd data={faqJsonLd(c.faqs)} />}

      {/* 1. Hero */}
      <section className="cg-hero">
        <div className="wrap cg-hero__grid">
          <div className="cg-hero__copy">
            <nav aria-label="Breadcrumb"><ol className="cg-crumbs">{crumbs.map((x) => <li key={x.label}>{x.href ? <Link href={x.href}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}</li>)}</ol></nav>
            <p className="cg-kicker"><DegreeIcon k={c.degree} size={18} /> {d.level === "PG" ? "Postgraduate" : "Undergraduate"} degree, {d.family.toLowerCase()}</p>
            <h1 className="cg-hero__title">Online <em>{d.short}</em></h1>
            <p className="cg-hero__full">{c.name.replace(/^Online /, "")}</p>
            <p className="cg-hero__for">{BEST_FOR[c.degree]}</p>
            <ul className="cg-hero__chips" aria-label="Key facts">
              <li><DegreeIcon k="level" size={15} /> {c.duration}</li>
              <li><DegreeIcon k="elig" size={15} /> {elig}</li>
              <li><DegreeIcon k="uni" size={15} /> {progs.length} UGC-DEB entitled universities</li>
            </ul>
            <div className="cg-hero__ctas">
              <a className="h-btn h-btn--lg" href="#compare">Compare fees <UpArrow /></a>
              <a className="h-btn-ghost" href="#enquire">Get free counselling</a>
            </div>
            <p className="cg-hero__trust"><Tick /> Fees from {progs.length} universities, checked {checked}</p>
          </div>
          <div className="cg-hero__visual">
            <CsImg p={DEGREE_PHOTO[c.degree]} sizes="(max-width: 899px) 100vw, 45vw" priority className="cg-hero__img" />
            {priced.length > 0 && (
              <div className="cg-snap">
                <p className="cg-snap__h">Total {d.short} fee</p>
                <ul>
                  {priced.map((p) => (
                    <li key={p.slug} data-low={p === low || undefined}>
                      <span>{SHORT[p.university]}</span>
                      <span className="cg-snap__bar" aria-hidden="true"><i style={{ width: `${Math.round((p.total! / max) * 100)}%` }} /></span>
                      <b className="num">{lakh(p.total)}</b>
                    </li>
                  ))}
                </ul>
                <p className="cg-snap__foot">{Number.isFinite(emi) && <span>EMI from <b className="num">{inr(emi)}</b>/mo</span>}{bestSave > 0 && <span className="cg-snap__save">Save up to <b className="num">{inr(bestSave)}</b></span>}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. On-page nav */}
      <nav className="cg-tabs" aria-label="On this page">
        <ul className="wrap">{tabs.map((t) => <li key={t.href}><a href={t.href}>{t.label}</a></li>)}</ul>
      </nav>

      {/* 3. Fees by university */}
      <section className="cg-sec" id="compare" aria-labelledby="cmp-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="uni" size={18} /> {progs.length} universities, one course</p>
              <h2 id="cmp-h" className="cg-title">Online {d.short} fees, <em>university by university</em></h2>
            </div>
            <p className="cg-sub">Published total fee, per-semester fee and lowest EMI, lowest total first. Open a university for its full fee plan.</p>
          </div>
          <ul className={`cg-unis${priced.length < 4 ? " cg-unis--few" : ""}`}>
            {priced.map((p) => {
              const u = universityBySlug[p.university];
              const logo = LOGO[p.university];
              return (
                <li key={p.slug} className="cg-uni" data-low={p === low || undefined}>
                  {p === low && <span className="cg-uni__flag">Lowest total fee</span>}
                  <div className="cg-uni__top">
                    <span className={`cg-uni__logo${logo?.dark ? " cg-uni__logo--dark" : ""}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- small pre-sized logo */}
                      {logo ? <img src={logo.logo} alt={`${u.name} logo`} width={logo.w} height={logo.h} loading="lazy" /> : <b>{SHORT[p.university]}</b>}
                    </span>
                    {naacOf(u) && <span className="cg-uni__naac">{naacOf(u)!.replace("NAAC ", "")}<small>NAAC</small></span>}
                  </div>
                  <h3><Link href={`/courses/${p.slug}`}>{u.name}</Link></h3>
                  <p className="cg-uni__total"><b className="num">{inr(p.total)}</b><span>total fee</span></p>
                  <dl className="cg-uni__facts">
                    <div><dt>Per semester</dt><dd className="num">{inr(p.fees.semester)}</dd></div>
                    <div><dt>EMI from</dt><dd className="num">{p.emiFrom ? `${inr(p.emiFrom)}/mo` : "On request"}</dd></div>
                  </dl>
                  {save(p) > 0 && <p className="cg-uni__save"><Tick /> Save {inr(save(p))} paying at once</p>}
                  <div className="cg-uni__foot">
                    <Link className="cg-uni__view" href={`/courses/${p.slug}`}>Fees and details <UpArrow /><span className="vh"> for {u.name} Online {d.short}</span></Link>
                    <AddToCompare slug={p.university} name={u.name} />
                  </div>
                </li>
              );
            })}
          </ul>
          <details className="cg-table">
            <summary>See all fees in one table</summary>
            <div className="table-wrap">
              <table className="t">
                <thead><tr><th scope="col">University</th><th scope="col">NAAC</th><th scope="col" className="num">Total fee</th><th scope="col" className="num">Per semester</th><th scope="col" className="num">EMI from</th></tr></thead>
                <tbody>
                  {priced.map((p) => (
                    <tr key={p.slug} data-low={p === low}>
                      <th scope="row"><Link className="link" href={`/courses/${p.slug}`}>{universityBySlug[p.university].name}</Link></th>
                      <td>{naacOf(universityBySlug[p.university])?.replace("NAAC ", "")}</td>
                      <td className="num">{inr(p.total)}</td>
                      <td className="num">{inr(p.fees.semester)}</td>
                      <td className="num">{p.emiFrom ? `${inr(p.emiFrom)}/mo` : "On request"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <p className="cg-note">Fees as each university publishes them, checked {checked}. Confirm on the university&apos;s website before you pay.</p>
        </div>
      </section>

      {/* 4. About + key facts */}
      <section className="cg-sec cg-sec--alt" id="about" aria-labelledby="about-h">
        <div className="wrap cg-about">
          <div>
            <p className="cg-kicker"><DegreeIcon k={c.degree} size={18} /> About the course</p>
            <h2 id="about-h" className="cg-title">What is an <em>Online {d.short}</em>?</h2>
            <p className="cg-prose">{c.intro}</p>
          </div>
          <aside className="cg-facts" aria-label={`Online ${d.short} at a glance`}>
            <h3>At a glance</h3>
            <dl>
              <div><dt>Duration</dt><dd>{c.duration}</dd></div>
              <div><dt>Level</dt><dd>{c.level}</dd></div>
              <div><dt>Mode</dt><dd>{c.mode ?? "Online"}</dd></div>
              <div><dt>Exams</dt><dd>Online, proctored</dd></div>
              <div><dt>Eligibility</dt><dd>{elig}</dd></div>
              <div><dt>Total fee</dt><dd className="num">{low && high && low !== high ? `${inr(low.total)} to ${inr(high.total)}` : inr(low?.total)}</dd></div>
              {Number.isFinite(emi) && <div><dt>EMI from</dt><dd className="num">{inr(emi)} a month</dd></div>}
            </dl>
            <a className="cg-facts__cta" href="#enquire">Ask about the next intake <UpArrow /></a>
          </aside>
        </div>
      </section>

      {/* 5. Careers */}
      {c.careers.length > 0 && (
        <section className="cg-sec cg-car" id="careers" aria-labelledby="car-h">
          <div className="wrap cg-car__grid">
            <div>
              <p className="cg-kicker cg-kicker--light"><DegreeIcon k="mba" size={18} /> After the degree</p>
              <h2 id="car-h" className="cg-title cg-title--light">Where an Online {d.short} <em>can take you</em></h2>
              {note && <p className="cg-car__note">{note}</p>}
              <ul className="cg-roles">
                {c.careers.map((r) => <li key={r}><span aria-hidden="true"><UpArrow /></span>{r}</li>)}
              </ul>
              <p className="cg-car__small">Common career paths for graduates. Outcomes depend on your experience and the roles you apply for.</p>
              <a className="h-btn" href="#enquire">Talk to a counsellor <UpArrow /></a>
            </div>
            <figure className="cg-car__img"><CsImg p={PX.graduates} sizes="(max-width: 899px) 100vw, 40vw" /></figure>
          </div>
        </section>
      )}

      {/* 6. Syllabus */}
      {terms.length > 0 && (
        <section className="cg-sec" id="syllabus" aria-labelledby="syl-h">
          <div className="wrap">
            <div className="cg-head">
              <div>
                <p className="cg-kicker"><DegreeIcon k="ma" size={18} /> What you will study</p>
                <h2 id="syl-h" className="cg-title">Online {d.short} <em>syllabus</em></h2>
              </div>
              <p className="cg-sub">Typical subjects by semester. Each university sets its own syllabus; open a university for its exact list.</p>
            </div>
            <ol className="cg-terms">
              {terms.map((t, i) => (
                <li key={t.term} className="cg-term">
                  <p className="cg-term__n"><span className="num">{String(i + 1).padStart(2, "0")}</span>{t.term}</p>
                  <ul>{t.subjects.map((s) => <li key={s.name}>{cleanSubject(s.name)}</li>)}</ul>
                </li>
              ))}
            </ol>
            {specs.length > 0 && (
              <div className="cg-specs">
                <h3>Specialisations offered</h3>
                <ul>{specs.map((s) => <li key={s}>{s}</li>)}</ul>
                <p>Not every university offers every specialisation. A counsellor can tell you which ones each university runs.</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. Eligibility and admission */}
      <section className="cg-sec cg-sec--alt" id="eligibility" aria-labelledby="el-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Eligibility and admission</p>
              <h2 id="el-h" className="cg-title">Who can apply, and <em>how it works</em></h2>
            </div>
          </div>
          <div className="cg-elig">
            <div className="cg-elig__card">
              <h3><Tick /> You can apply if you have</h3>
              <p>{c.eligibility}</p>
              <p className="cg-elig__small">Exact marks and documents vary by university.</p>
            </div>
            <ol className="cg-steps">
              <li><b>Tell us what you want</b><span>Share your course, budget and timing. Counselling is free.</span></li>
              <li><b>Compare the universities</b><span>We go through fees, EMI and grades with you on a call.</span></li>
              <li><b>Apply on the university&apos;s website</b><span>Fill the official form and upload your documents there.</span></li>
              <li><b>Pay the university directly</b><span>Fees go to the university only. We never collect them.</span></li>
            </ol>
          </div>
        </div>
      </section>

      {/* 8. Enquiry */}
      <CsEnquiry photo={PX.studentSmile} defaultCourse={c.degree} />

      {/* 9. FAQs */}
      {c.faqs.length > 0 && (
        <section className="cg-sec" id="faqs" aria-labelledby="faq-h">
          <div className="wrap cg-faq">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Questions</p>
              <h2 id="faq-h" className="cg-title">Online {d.short} <em>FAQs</em></h2>
              <p className="cg-sub">Still unsure? Call <a className="link" href={`tel:+${SITE.phone}`}><span className="num">{phoneDisplay()}</span></a>, Monday to Saturday.</p>
            </div>
            <div className="cg-faq__list"><Faq items={c.faqs} /></div>
          </div>
        </section>
      )}

      {/* 10. Related */}
      {related.length > 0 && (
        <section className="cg-sec cg-sec--alt" aria-labelledby="rel-h">
          <div className="wrap">
            <h2 id="rel-h" className="cg-title cg-title--sm">Related <em>programmes</em></h2>
            <ul className="cg-rel">
              {related.map((r) => {
                const rm = degreeMeta[r.degree];
                return (
                  <li key={r.slug}>
                    <Link className={`cg-rel__card cg-rel__card--${rm.level.toLowerCase()}`} href={`/courses/${r.slug}`}>
                      <span className="cg-rel__ic" aria-hidden="true"><DegreeIcon k={r.degree} size={22} /></span>
                      <span className="cg-rel__t">Online {rm.short}</span>
                      <span className="cg-rel__m">{rm.level === "PG" ? "Postgraduate" : "Undergraduate"}, {r.duration}</span>
                      <span className="cg-rel__go" aria-hidden="true"><UpArrow /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
