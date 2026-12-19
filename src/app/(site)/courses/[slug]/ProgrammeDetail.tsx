import Link from "next/link";
import { degreeMeta, inr, lakh, naacOf, phoneDisplay, programmesFor, SHORT, SITE, universityBySlug, type Programme } from "@/content/site";
import { offer } from "@/content/programmes";
import { LOGO_UNIS } from "@/content/site/partners";
import { crumbsJsonLd } from "@/components/site/PageHero";
import AddToCompare from "@/components/site/AddToCompare";
import DegreeIcon from "@/components/site/DegreeIcon";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import EmiCalculator from "@/components/site/EmiCalculator";
import JsonLd from "@/components/JsonLd";
import { CsEnquiry, CsImg, UpArrow } from "@/components/site/cs";
import { DEGREE_PHOTO, PX } from "@/components/site/photos";

const LOGO = Object.fromEntries(LOGO_UNIS.filter((l) => l.page).map((l) => [l.page!.replace("/universities/", ""), l]));
const Tick = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;
const cleanSubject = (s: string) => s.replace(/^[•\-\s]+/, "");

function Logo({ slug, name, big = false }: { slug: string; name: string; big?: boolean }) {
  const l = LOGO[slug];
  return (
    <span className={`up-logo${big ? " up-logo--big" : ""}${l?.dark ? " up-logo--dark" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- small pre-sized logo */}
      {l ? <img src={l.logo} alt={`${name} logo`} width={l.w} height={l.h} loading={big ? "eager" : "lazy"} /> : <b>{SHORT[slug]}</b>}
    </span>
  );
}

export default function ProgrammeDetail({ p }: { p: Programme }) {
  const d = degreeMeta[p.degree];
  const u = universityBySlug[p.university];
  const short = SHORT[u.slug];
  const crumbs = [{ href: "/", label: "Home" }, { href: `/courses/${p.degree}-online`, label: `Online ${d.short}` }, { label: short }];
  const all = programmesFor(p.degree);
  const f = p.fees;
  const naac = naacOf(u);
  const save = f.total && f.oneTime ? f.total - f.oneTime : 0;
  const isAmity = u.slug === "amity-university";
  const checked = new Date(u.checkedOn ?? SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const priced = all.filter((x) => x.total != null);
  const rank = priced.findIndex((x) => x.slug === p.slug) + 1;
  const max = Math.max(...priced.map((x) => x.total!));
  const plans = [
    f.oneTime ? { name: "Pay at once", value: inr(f.oneTime), note: save ? `Save ${inr(save)} on the total` : "Full fee in one payment", best: save > 0 } : null,
    f.annual ? { name: "Per year", value: inr(f.annual), note: "Yearly instalments", best: false } : null,
    f.semester ? { name: "Per semester", value: inr(f.semester), note: `${f.semesters ?? ""} semesters`.trim(), best: false } : null,
    f.emiFrom ? { name: "EMI from", value: `${inr(f.emiFrom)}/mo`, note: "Through the university's loan partners", best: false } : null,
  ].filter((x): x is { name: string; value: string; note: string; best: boolean } => x != null);
  const elig = d.level === "PG" ? "Graduation in any discipline" : "10+2 from a recognised board";
  const tabs = [
    { href: "#fees", label: "Fees and EMI" },
    { href: "#about", label: "About" },
    ...(p.careers.length ? [{ href: "#careers", label: "Careers" }] : []),
    ...(p.syllabus.length ? [{ href: "#syllabus", label: "Syllabus" }] : []),
    { href: "#eligibility", label: "Eligibility" },
    ...(p.faqs.length ? [{ href: "#faqs", label: "FAQs" }] : []),
    { href: "#others", label: "Other universities" },
    { href: "#enquire", label: "Free counselling" },
  ];

  return (
    <div className="cg">
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Course", name: p.name, description: p.desc, provider: { "@type": "CollegeOrUniversity", name: u.name }, offers: p.total ? [{ "@type": "Offer", category: "Paid", price: p.total, priceCurrency: "INR" }] : undefined }} />
      {p.faqs.length > 0 && <JsonLd data={faqJsonLd(p.faqs)} />}

      {/* 1. Hero */}
      <section className="cg-hero">
        <div className="wrap cg-hero__grid">
          <div className="cg-hero__copy">
            <nav aria-label="Breadcrumb"><ol className="cg-crumbs">{crumbs.map((x) => <li key={x.label}>{x.href ? <Link href={x.href}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}</li>)}</ol></nav>
            <p className="cg-kicker"><DegreeIcon k={p.degree} size={18} /> Online {d.short} at {u.name}</p>
            <h1 className="cg-hero__title up-title">{short} Online <em>{d.short}</em></h1>
            <p className="cg-hero__for">{p.duration}, {d.level === "PG" ? "postgraduate" : "undergraduate"}, 100% online. Total fee {inr(p.total)}{p.emiFrom ? `, EMI from ${inr(p.emiFrom)} a month` : ""}.</p>
            <ul className="cg-hero__chips" aria-label="Recognition">
              <li><Tick /> UGC-DEB entitled</li>
              {naac && <li><Tick /> {naac}</li>}
              <li><DegreeIcon k="elig" size={15} /> {elig}</li>
            </ul>
            <div className="cg-hero__ctas">
              <a className="h-btn h-btn--lg" href="#fees">See fees and EMI <UpArrow /></a>
              <a className="h-btn-ghost" href="#enquire">Get free counselling</a>
            </div>
            <p className="up-disc">Success Mentorix is an independent counselling company and is not the official website of {u.name}. You apply and pay on the university&apos;s own website.</p>
          </div>

          <div className="up-id pd-price">
            <div className="up-id__top">
              <Logo slug={u.slug} name={u.name} big />
              {naac && <span className="up-id__naac">{naac.replace("NAAC ", "")}<small>NAAC grade</small></span>}
            </div>
            <p className="pd-price__total"><span>Total programme fee</span><b className="num">{inr(p.total)}</b></p>
            <dl className="up-id__stats">
              <div><dt>Per semester</dt><dd className="num">{f.semester ? inr(f.semester) : "–"}</dd></div>
              <div><dt>Per year</dt><dd className="num">{f.annual ? inr(f.annual) : "–"}</dd></div>
              <div><dt>EMI from</dt><dd className="num">{p.emiFrom ? inr(p.emiFrom) : "–"}<small>/mo</small></dd></div>
            </dl>
            {save > 0 && <p className="cg-uni__save pd-price__save"><Tick /> Pay {inr(f.oneTime)} at once and save {inr(save)}</p>}
            {rank > 0 && priced.length > 1 && <p className="pd-price__rank">{rank === 1 ? "Lowest" : rank === priced.length ? "Highest" : `${rank}${rank === 2 ? "nd" : "rd"} lowest`} total fee of the {priced.length} universities we compare for Online {d.short}. <a className="link" href="#others">See all</a></p>}
            <div className="up-id__foot">
              <AddToCompare slug={u.slug} name={u.name} />
              <p className="up-id__checked"><Tick /> Fees checked {checked}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tabs */}
      <nav className="cg-tabs" aria-label="On this page">
        <ul className="wrap">{tabs.map((t) => <li key={t.href}><a href={t.href}>{t.label}</a></li>)}</ul>
      </nav>

      {/* 3. Fees and EMI */}
      <section className="cg-sec" id="fees" aria-labelledby="fees-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="bcom" size={18} /> Fees and EMI</p>
              <h2 id="fees-h" className="cg-title">How you can <em>pay</em></h2>
            </div>
            <p className="cg-sub">As published by {u.name}, checked {checked}. Registration fee: {f.registration && f.registration !== "Nil" ? f.registration : "nil"}. Confirm on the university&apos;s website before you pay.</p>
          </div>
          <ul className="pd-plans">
            {plans.map((x) => (
              <li key={x.name} className="pd-plan" data-best={x.best || undefined}>
                {x.best && <span className="cg-uni__flag">Costs least</span>}
                <span className="pd-plan__n">{x.name}</span>
                <b className="num">{x.value}</b>
                <small>{x.note}</small>
              </li>
            ))}
          </ul>
          <div className="pd-fees2">
            {p.total ? <div className="pd-emi"><EmiCalculator total={p.total} /></div> : null}
            <div className="pd-side">
              {isAmity && (
                <div className="pd-offer">
                  <p className="up-offer__tag">University scholarship</p>
                  <p className="up-offer__h">{offer.headline}</p>
                  <p className="up-offer__t">Offered by {u.name} for the {offer.session} session. Your counsellor confirms how it applies to your payment plan.</p>
                  <Link className="cg-facts__cta" href="/scholarship">See the offer <UpArrow /></Link>
                </div>
              )}
              {p.otherSpecialisations.length > 0 && (
                <div className="pd-specfee">
                  <h3>Specialisations with a different fee</h3>
                  <ul>{p.otherSpecialisations.map((s) => <li key={s.name}><span>{s.name.replace(/^Online [A-Za-z.]+ /, "").replace(/^\(|\)$/g, "")}</span><b className="num">{inr(s.total)}</b>{s.semester ? <small className="num">{inr(s.semester)}/sem</small> : null}</li>)}</ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. About */}
      <section className="cg-sec cg-sec--alt" id="about" aria-labelledby="about-h">
        <div className="wrap cg-about">
          <div>
            <p className="cg-kicker"><DegreeIcon k={p.degree} size={18} /> About the programme</p>
            <h2 id="about-h" className="cg-title">{short} Online {d.short}, <em>in short</em></h2>
            <p className="cg-prose">{p.intro}</p>
            {p.highlights.length > 0 && (
              <>
                <h3 className="up-why__h">What the university highlights</h3>
                <ul className="up-why">{p.highlights.map((h) => <li key={h}><Tick />{h}</li>)}</ul>
              </>
            )}
          </div>
          <aside className="cg-facts" aria-label="At a glance">
            <h3>At a glance</h3>
            <dl>
              <div><dt>University</dt><dd>{u.name}</dd></div>
              <div><dt>Duration</dt><dd>{p.duration}</dd></div>
              <div><dt>Level</dt><dd>{d.level === "PG" ? "Postgraduate" : "Undergraduate"}</dd></div>
              <div><dt>Mode</dt><dd>100% online</dd></div>
              <div><dt>Exams</dt><dd>Online, proctored</dd></div>
              {naac && <div><dt>NAAC grade</dt><dd>{naac.replace("NAAC ", "")}</dd></div>}
              <div><dt>Total fee</dt><dd className="num">{inr(p.total)}</dd></div>
            </dl>
            <Link className="pd-uni-link" href={`/universities/${u.slug}`}>About {u.name} <UpArrow /></Link>
          </aside>
        </div>
      </section>

      {/* 5. Careers */}
      {p.careers.length > 0 && (
        <section className="cg-sec cg-car" id="careers" aria-labelledby="car-h">
          <div className="wrap cg-car__grid">
            <div>
              <p className="cg-kicker cg-kicker--light"><DegreeIcon k="mba" size={18} /> After the degree</p>
              <h2 id="car-h" className="cg-title cg-title--light">Where it <em>can take you</em></h2>
              <ul className="cg-roles">{p.careers.map((r) => <li key={r}><span aria-hidden="true"><UpArrow /></span>{r}</li>)}</ul>
              <p className="cg-car__small">Common career paths for graduates. Outcomes depend on your experience and the roles you apply for.</p>
              <a className="h-btn" href="#enquire">Talk to a counsellor <UpArrow /></a>
            </div>
            <figure className="cg-car__img"><CsImg p={DEGREE_PHOTO[p.degree]} sizes="(max-width: 899px) 100vw, 40vw" /></figure>
          </div>
        </section>
      )}

      {/* 6. Syllabus */}
      {p.syllabus.length > 0 && (
        <section className="cg-sec" id="syllabus" aria-labelledby="syl-h">
          <div className="wrap">
            <div className="cg-head">
              <div>
                <p className="cg-kicker"><DegreeIcon k="ma" size={18} /> What you will study</p>
                <h2 id="syl-h" className="cg-title">{short} Online {d.short} <em>syllabus</em></h2>
              </div>
              <p className="cg-sub">Subjects by semester as listed for this programme. The university can update its syllabus between sessions.</p>
            </div>
            <ol className="cg-terms">
              {p.syllabus.map((t, i) => (
                <li key={t.term} className="cg-term">
                  <p className="cg-term__n"><span className="num">{String(i + 1).padStart(2, "0")}</span>{t.term}</p>
                  <ul>{t.subjects.map((s) => <li key={s.name} className="pd-subj"><span>{cleanSubject(s.name)}</span>{s.credits != null && <small className="num">{s.credits} cr</small>}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 7. Eligibility and admission */}
      <section className="cg-sec cg-sec--alt" id="eligibility" aria-labelledby="el-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Eligibility and admission</p>
              <h2 id="el-h" className="cg-title">Who can apply, and <em>how</em></h2>
            </div>
            <p className="cg-sub">You apply and pay through {u.name}&apos;s own admission portal. Success Mentorix never collects fees.</p>
          </div>
          <div className="cg-elig">
            <div className="cg-elig__card">
              <h3><Tick /> You can apply if you have</h3>
              <p>{p.eligibility}</p>
            </div>
            {p.admission.length > 0 && <ol className="cg-steps">{p.admission.map((s) => <li key={s.title}><b>{s.title}</b><span>{s.text}</span></li>)}</ol>}
          </div>
        </div>
      </section>

      {/* 8. Enquiry */}
      <CsEnquiry photo={PX.studentWoman} defaultCourse={p.degree} defaultUniversity={u.slug} />

      {/* 9. FAQs */}
      {p.faqs.length > 0 && (
        <section className="cg-sec" id="faqs" aria-labelledby="faq-h">
          <div className="wrap cg-faq">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Questions</p>
              <h2 id="faq-h" className="cg-title">{short} Online {d.short} <em>FAQs</em></h2>
              <p className="cg-sub">Still unsure? Call <a className="link" href={`tel:+${SITE.phone}`}><span className="num">{phoneDisplay()}</span></a>, Monday to Saturday.</p>
            </div>
            <div className="cg-faq__list"><Faq items={p.faqs} /></div>
          </div>
        </section>
      )}

      {/* 10. Other universities */}
      {priced.length > 1 && (
        <section className="cg-sec cg-sec--alt" id="others" aria-labelledby="oth-h">
          <div className="wrap">
            <div className="cg-head">
              <div>
                <p className="cg-kicker"><DegreeIcon k="uni" size={18} /> Before you decide</p>
                <h2 id="oth-h" className="cg-title">Online {d.short} at <em>other universities</em></h2>
              </div>
              <p className="cg-sub">The same degree, lowest total fee first. Open one to see its full fee plan.</p>
            </div>
            <ol className="pd-rows">
              {priced.map((x) => {
                const xu = universityBySlug[x.university];
                const here = x.slug === p.slug;
                return (
                  <li key={x.slug} className="pd-row" data-here={here || undefined}>
                    <Logo slug={x.university} name={xu.name} />
                    <span className="pd-row__name"><b>{xu.name}</b><small>{naacOf(xu)}{here ? ", this page" : ""}</small></span>
                    <span className="pd-row__bar" aria-hidden="true"><i style={{ width: `${Math.round((x.total! / max) * 100)}%` }} /></span>
                    <span className="pd-row__fee"><b className="num">{lakh(x.total)}</b><small className="num">{x.emiFrom ? `EMI ${inr(x.emiFrom)}/mo` : ""}</small></span>
                    {here ? <span className="pd-row__here">You are here</span> : <Link className="pd-row__go" href={`/courses/${x.slug}`}>View <UpArrow /><span className="vh"> {SHORT[x.university]} Online {d.short}</span></Link>}
                  </li>
                );
              })}
            </ol>
            <p className="cg-note"><Link className="link" href={`/courses/${p.degree}-online`}>Compare every Online {d.short} side by side</Link></p>
          </div>
        </section>
      )}
    </div>
  );
}
