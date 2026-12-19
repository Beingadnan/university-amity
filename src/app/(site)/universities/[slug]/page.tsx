import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compares, degreeMeta, establishedOf, inr, lakh, naacOf, phoneDisplay, programmesAt, SHORT, SITE, universities, universityBySlug } from "@/content/site";
import { offer } from "@/content/programmes";
import { LOGO_UNIS } from "@/content/site/partners";
import { crumbsJsonLd } from "@/components/site/PageHero";
import AddToCompare from "@/components/site/AddToCompare";
import DegreeIcon from "@/components/site/DegreeIcon";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import { CsEnquiry, UpArrow } from "@/components/site/cs";
import { PX } from "@/components/site/photos";

export function generateStaticParams() {
  return universities.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/universities/[slug]">): Promise<Metadata> {
  const u = universityBySlug[(await params).slug];
  if (!u) return {};
  return { title: { absolute: u.title.replace("SuccessMentorix", "Success Mentorix") }, description: u.desc, alternates: { canonical: `/universities/${u.slug}` } };
}

const LOGO = Object.fromEntries(LOGO_UNIS.filter((l) => l.page).map((l) => [l.page!.replace("/universities/", ""), l]));
/** Full names of the bodies, so a student knows what each badge means. */
const BODY: Record<string, string> = {
  "UGC DEB": "University Grants Commission, Distance Education Bureau",
  UGC: "University Grants Commission",
  AICTE: "All India Council for Technical Education",
  AIU: "Association of Indian Universities",
  WES: "World Education Services, credential evaluation",
  NBA: "National Board of Accreditation",
  "ISO 9001": "Quality management standard",
};
const Tick = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;

function Logo({ slug, name, big = false }: { slug: string; name: string; big?: boolean }) {
  const l = LOGO[slug];
  return (
    <span className={`up-logo${big ? " up-logo--big" : ""}${l?.dark ? " up-logo--dark" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- small pre-sized logo */}
      {l ? <img src={l.logo} alt={`${name} logo`} width={l.w} height={l.h} loading={big ? "eager" : "lazy"} /> : <b>{SHORT[slug]}</b>}
    </span>
  );
}

export default async function UniversityPage({ params }: PageProps<"/universities/[slug]">) {
  const u = universityBySlug[(await params).slug];
  if (!u) notFound();
  const progs = programmesAt(u.slug);
  const short = SHORT[u.slug];
  const crumbs = [{ href: "/", label: "Home" }, { href: "/universities", label: "Universities" }, { label: u.name }];
  const pairSlug0 = (o: string) => (universities.findIndex((x) => x.slug === u.slug) < universities.findIndex((x) => x.slug === o) ? `${u.slug}-vs-${o}` : `${o}-vs-${u.slug}`);
  const compareSlugs = new Set(compares.map((c) => c.slug));
  const others = universities.filter((x) => x.slug !== u.slug && compareSlugs.has(pairSlug0(x.slug)));
  const naac = naacOf(u);
  const est = establishedOf(u);
  const accs = u.accreditations.filter((a) => a && !a.startsWith("NAAC"));
  const ugc = u.accreditations.some((a) => /UGC/.test(a));
  const saveOf = (p: (typeof progs)[number]) => (p.fees.total && p.fees.oneTime ? p.fees.total - p.fees.oneTime : 0);
  const best = [...progs].sort((a, b) => saveOf(b) - saveOf(a))[0];
  const lowEmi = Math.min(...progs.map((p) => p.emiFrom ?? Infinity));
  const checked = new Date(u.checkedOn ?? SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const isAmity = u.slug === "amity-university";
  const pairSlug = (o: string) => (universities.findIndex((x) => x.slug === u.slug) < universities.findIndex((x) => x.slug === o) ? `${u.slug}-vs-${o}` : `${o}-vs-${u.slug}`);
  const tabs = [
    { href: "#courses", label: "Courses" },
    { href: "#fees", label: "Fee structure" },
    { href: "#about", label: "About" },
    { href: "#approvals", label: "Approvals" },
    { href: "#admission", label: "Admission" },
    ...(u.faqs.length ? [{ href: "#faqs", label: "FAQs" }] : []),
    { href: "#enquire", label: "Free counselling" },
  ];

  return (
    <div className="cg">
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: u.name, address: u.location ?? undefined }} />
      {u.faqs.length > 0 && <JsonLd data={faqJsonLd(u.faqs)} />}

      {/* 1. Hero */}
      <section className="cg-hero">
        <div className="wrap cg-hero__grid">
          <div className="cg-hero__copy">
            <nav aria-label="Breadcrumb"><ol className="cg-crumbs">{crumbs.map((x) => <li key={x.label}>{x.href ? <Link href={x.href}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}</li>)}</ol></nav>
            <p className="cg-kicker"><DegreeIcon k="uni" size={18} /> Online university{u.location ? `, ${u.location}` : ""}</p>
            <h1 className="cg-hero__title up-title">{u.name.replace(/ Online$/, "")} <em>Online</em></h1>
            <p className="cg-hero__for">{progs.length} online programmes, fees from {u.feesFrom}{Number.isFinite(lowEmi) ? `, EMI from ${inr(lowEmi)} a month` : ""}.</p>
            <ul className="cg-hero__chips" aria-label="Recognition">
              {ugc && <li><Tick /> UGC-DEB entitled</li>}
              {naac && <li><Tick /> {naac}</li>}
              {est && <li><DegreeIcon k="level" size={15} /> Since {est}</li>}
            </ul>
            <div className="cg-hero__ctas">
              <a className="h-btn h-btn--lg" href="#fees">See fee structure <UpArrow /></a>
              <a className="h-btn-ghost" href="#enquire">Get free counselling</a>
            </div>
            <p className="up-disc">Success Mentorix is an independent counselling company and is not the official website of {u.name}. You apply and pay on the university&apos;s own website.</p>
          </div>

          <div className="up-id">
            <div className="up-id__top">
              <Logo slug={u.slug} name={u.name} big />
              {naac && <span className="up-id__naac">{naac.replace("NAAC ", "")}<small>NAAC grade</small></span>}
            </div>
            <dl className="up-id__stats">
              <div><dt>Programmes</dt><dd className="num">{progs.length}</dd></div>
              <div><dt>Fees from</dt><dd className="num">{u.feesFrom?.endsWith("/sem") ? <>{u.feesFrom.replace("/sem", "")}<small>/sem</small></> : u.feesFrom ?? "–"}</dd></div>
              <div><dt>EMI from</dt><dd className="num">{Number.isFinite(lowEmi) ? <>{inr(lowEmi)}<small>/mo</small></> : "On request"}</dd></div>
            </dl>
            {accs.length > 0 && <ul className="up-id__acc" aria-label="Approvals">{accs.map((a) => <li key={a}>{a}</li>)}</ul>}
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

      {/* 3. Courses */}
      <section className="cg-sec" id="courses" aria-labelledby="crs-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="level" size={18} /> {progs.length} programmes</p>
              <h2 id="crs-h" className="cg-title">{short} online <em>courses</em></h2>
            </div>
            <p className="cg-sub">Each card shows the published total fee and lowest EMI. Open a course for its full fee plan, syllabus and eligibility.</p>
          </div>
          <ul className="up-progs">
            {progs.map((p) => {
              const m = degreeMeta[p.degree];
              return (
                <li key={p.slug} className={`up-prog up-prog--${m.level.toLowerCase()}`}>
                  <div className="up-prog__top">
                    <span className="up-prog__ic" aria-hidden="true"><DegreeIcon k={p.degree} size={22} /></span>
                    <span className="up-prog__lvl">{m.level === "PG" ? "Postgraduate" : "Undergraduate"}</span>
                  </div>
                  <h3><Link href={`/courses/${p.slug}`}>Online {m.short}</Link></h3>
                  <p className="up-prog__dur">{p.duration}, 100% online</p>
                  <dl className="up-prog__money">
                    <div><dt>Total fee</dt><dd className="num" title={inr(p.total)}>{lakh(p.total)}</dd></div>
                    <div><dt>EMI from</dt><dd className="num">{p.emiFrom ? `${inr(p.emiFrom)}/mo` : "On request"}</dd></div>
                  </dl>
                  {saveOf(p) > 0 && <p className="up-prog__save"><Tick /> Save {inr(saveOf(p))} paying at once</p>}
                  <Link className="up-prog__cta" href={`/courses/${p.slug}`}>Course details <UpArrow /><span className="vh"> for {short} Online {m.short}</span></Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. Fee structure */}
      <section className="cg-sec cg-sec--alt" id="fees" aria-labelledby="fees-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="bcom" size={18} /> Fee structure</p>
              <h2 id="fees-h" className="cg-title">{short} online <em>fees</em></h2>
            </div>
            <p className="cg-sub">All figures in INR, as published by the university. {u.feeNote}</p>
          </div>
          <div className="up-fees">
            {u.feeTables.map((t) => (
              <div key={t.title} className="up-fee">
                <h3>{t.title}</h3>
                <div className="table-wrap">
                  <table className="t">
                    <thead><tr><th scope="col">Programme</th><th scope="col" className="num">Total fee</th><th scope="col" className="num">Pay at once</th><th scope="col" className="num">Per semester</th><th scope="col" className="num">Per year</th></tr></thead>
                    <tbody>
                      {t.rows.map((r) => (
                        <tr key={r.name}>
                          <th scope="row">{r.programme ? <Link className="link" href={`/courses/${r.programme}`}>{r.name}</Link> : r.name}</th>
                          <td className="num" data-label="Total fee">{inr(r.total)}</td>
                          <td className="num" data-label="Pay at once">{r.oneTime ? <span className="up-fee__once">{inr(r.oneTime)}</span> : "–"}</td>
                          <td className="num" data-label="Per semester">{r.semester ? inr(r.semester) : "–"}</td>
                          <td className="num" data-label="Per year">{r.annual ? inr(r.annual) : "–"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="cg-note">Checked {checked}. Fees can change; confirm on the university&apos;s website before you pay.</p>
        </div>
      </section>

      {/* 5. About + offer */}
      <section className="cg-sec" id="about" aria-labelledby="about-h">
        <div className="wrap cg-about">
          <div>
            <p className="cg-kicker"><DegreeIcon k="uni" size={18} /> About the university</p>
            <h2 id="about-h" className="cg-title">{short} Online, <em>at a glance</em></h2>
            <p className="cg-prose">{u.about}</p>
            {u.why.length > 0 && (
              <>
                <h3 className="up-why__h">What the university highlights</h3>
                <ul className="up-why">{u.why.map((w) => <li key={w}><Tick />{w}</li>)}</ul>
              </>
            )}
          </div>
          <aside className="cg-facts" aria-label={`${u.name} at a glance`}>
            <h3>Key facts</h3>
            <dl>
              {est && <div><dt>Established</dt><dd>{est}</dd></div>}
              {u.location && <div><dt>Location</dt><dd>{u.location}</dd></div>}
              <div><dt>Mode</dt><dd>{u.mode ?? "100% Online"}</dd></div>
              {naac && <div><dt>NAAC grade</dt><dd>{naac.replace("NAAC ", "")}</dd></div>}
              <div><dt>Programmes</dt><dd>{progs.length}</dd></div>
              <div><dt>Fees from</dt><dd className="num">{u.feesFrom}</dd></div>
            </dl>
            <div className="up-offer">
              {isAmity ? (
                <>
                  <p className="up-offer__tag">University scholarship</p>
                  <p className="up-offer__h">{offer.headline}</p>
                  <p className="up-offer__t">Offered by {u.name} for the {offer.session} session. Your counsellor confirms how it applies to your payment plan.</p>
                  <Link className="cg-facts__cta" href="/scholarship">See the offer <UpArrow /></Link>
                </>
              ) : best && saveOf(best) > 0 ? (
                <>
                  <p className="up-offer__tag">Pay at once, save</p>
                  <p className="up-offer__h">Save {inr(saveOf(best))} on Online {degreeMeta[best.degree].short}</p>
                  <p className="up-offer__t">{u.name} lists {inr(best.fees.oneTime)} when you pay the whole fee at once, instead of {inr(best.fees.total)}.</p>
                  <a className="cg-facts__cta" href="#fees">See all fees <UpArrow /></a>
                </>
              ) : (
                <a className="cg-facts__cta" href="#enquire">Ask about the next intake <UpArrow /></a>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* 6. Approvals */}
      <section className="cg-sec cg-car" id="approvals" aria-labelledby="app-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker cg-kicker--light"><Tick /> Approvals and accreditation</p>
              <h2 id="app-h" className="cg-title cg-title--light">What each <em>approval</em> means</h2>
            </div>
            <p className="cg-sub up-light">What each badge on {short}&apos;s page means. Before you pay, check the university&apos;s UGC-DEB entitlement on the UGC-DEB website.</p>
          </div>
          <ul className="up-bodies">
            {naac && <li><b>{naac.replace("NAAC ", "")}</b><span>NAAC grade</span><small>National Assessment and Accreditation Council</small></li>}
            {accs.map((a) => <li key={a}><b>{a}</b><span>{BODY[a] ?? "Approval"}</span></li>)}
          </ul>
        </div>
      </section>

      {/* 7. Admission */}
      <section className="cg-sec cg-sec--alt" id="admission" aria-labelledby="adm-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Admission</p>
              <h2 id="adm-h" className="cg-title">How to get into {short} <em>Online</em></h2>
            </div>
            <p className="cg-sub">You apply and pay through {u.name}&apos;s own admission portal. Success Mentorix never collects fees.</p>
          </div>
          <ol className="cg-steps up-steps">{u.admission.map((s) => <li key={s.title}><b>{s.title}</b><span>{s.text}</span></li>)}</ol>
        </div>
      </section>

      {/* 8. Enquiry */}
      <CsEnquiry photo={PX.graduateProud} defaultUniversity={u.slug} />

      {/* 9. FAQs */}
      {u.faqs.length > 0 && (
        <section className="cg-sec" id="faqs" aria-labelledby="faq-h">
          <div className="wrap cg-faq">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Questions</p>
              <h2 id="faq-h" className="cg-title">{short} Online <em>FAQs</em></h2>
              <p className="cg-sub">Still unsure? Call <a className="link" href={`tel:+${SITE.phone}`}><span className="num">{phoneDisplay()}</span></a>, Monday to Saturday.</p>
            </div>
            <div className="cg-faq__list"><Faq items={u.faqs} /></div>
          </div>
        </section>
      )}

      {/* 10. Compare */}
      {others.length > 0 && <section className="cg-sec cg-sec--alt" aria-labelledby="vs-h">
        <div className="wrap">
          <h2 id="vs-h" className="cg-title cg-title--sm">Compare {short} with <em>similar universities</em></h2>
          <ul className="up-vs">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/compare/${pairSlug(o.slug)}`} className="up-vs__card">
                  <span className="up-vs__logos"><Logo slug={u.slug} name={u.name} /><b aria-hidden="true">vs</b><Logo slug={o.slug} name={o.name} /></span>
                  <span className="up-vs__t">{short} vs {SHORT[o.slug]}</span>
                  <span className="up-vs__m">{naacOf(o)}, fees from {o.feesFrom}</span>
                  <span className="up-vs__go" aria-hidden="true"><UpArrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>}
    </div>
  );
}
