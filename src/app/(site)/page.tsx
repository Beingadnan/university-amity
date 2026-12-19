import Link from "next/link";
import type { Metadata } from "next";
import { BEST_FOR, lakh, courseByDegree, degreeMeta, DEGREES, establishedOf, homeFaqs, inr, phoneDisplay, naacOf, semesterFrom, programmes, programmesAt, programmesFor, SHORT, SITE, universities, type DegreeKey } from "@/content/site";
import { offer } from "@/content/programmes";
import LeadForm from "@/components/site/LeadForm";
import AddToCompare from "@/components/site/AddToCompare";
import DegreeIcon from "@/components/site/DegreeIcon";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import { BannerSlider, StoryVideo, Track } from "@/components/site/HomeClient";
import { LOGO_UNIS } from "@/content/site/partners";
import { HERO, PX, type Photo } from "@/components/site/photos";
import { courseOptions, universityOptions } from "@/components/site/leadOptions";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Who each degree suits, in one line (positioning copy, no outcome claims). */

const Up = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>;
const Tick = () => <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="var(--h-green)" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3 1 3-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3L2.6 15.8l1-3-1-3 2.6-1.9 1-3 3.2.1z" /><path d="M8 12.2l2.6 2.6L16.4 9" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Clock = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;


function Img({ p, sizes, priority = false, className, pos }: { p: Photo; sizes: string; priority?: boolean; className?: string; pos?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP set with srcSet
  return <img className={className} src={p.src} srcSet={p.srcSet} sizes={sizes} width={p.width} height={p.height} alt={p.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} style={pos ? { objectPosition: pos } : undefined} />;
}

const Head = ({ eyebrow, before, accent, after = "", center = false, light = false, icon }: { eyebrow?: string; before: string; accent: string; after?: string; center?: boolean; light?: boolean; icon?: React.ReactNode }) => (
  <div className={`h-head${center ? " h-head--center" : ""}${light ? " h-head--light" : ""}`}>
    {eyebrow && <p className="h-eyebrow">{icon ?? <Tick />}<span>{eyebrow}</span></p>}
    <h2>{before} <em>{accent}</em>{after}</h2>
  </div>
);

export default function Home() {
  const degreeCards = DEGREES.map((d) => {
    const ps = programmesFor(d.key);
    const totals = ps.map((p) => p.total).filter((t): t is number => t != null);
    const emis = ps.map((p) => p.emiFrom).filter((t): t is number => t != null);
    const saves = ps.map((p) => (p.fees.total && p.fees.oneTime ? p.fees.total - p.fees.oneTime : 0));
    const c = courseByDegree[d.key];
    return { ...d, unis: ps.length, uniSlugs: ps.map((p) => p.university), high: totals.length ? Math.max(...totals) : null, low: totals.length ? Math.min(...totals) : null, emi: emis.length ? Math.min(...emis) : null, save: Math.max(0, ...saves), duration: c?.duration ?? (d.level === "PG" ? "2 Years" : "3 Years"), slug: c?.slug ?? `${d.key}-online`, eligibility: d.level === "PG" ? "Graduation" : "10+2", careers: (c?.careers ?? []).slice(0, 3) };
  });
  const coursePhoto: Record<DegreeKey, Photo> = { mba: PX.proWoman, mca: PX.studentMan, mcom: PX.graduateProud, ma: PX.studyDuo, bba: PX.studentsLawn, bca: PX.studentSmile, bcom: PX.studentWoman, ba: PX.graduates };
  const lowestEmi = Math.min(...programmes.map((p) => p.emiFrom ?? Infinity));
  const bestSave = programmes.map((p) => ({ s: p.fees.total && p.fees.oneTime ? p.fees.total - p.fees.oneTime : 0, label: `${SHORT[p.university]} Online ${degreeMeta[p.degree].short}` })).sort((x, y) => y.s - x.s)[0];
  const LOGO_BY_PAGE = Object.fromEntries(LOGO_UNIS.filter((l) => l.page).map((l) => [l.page!.replace("/universities/", ""), l]));
  const NAAC_RANK: Record<string, number> = { "NAAC A++": 3, "NAAC A+": 2, "NAAC A": 1 };
  const uniCards = universities.map((u) => {
    const mba = programmesFor("mba").find((p) => p.university === u.slug)?.total ?? null;
    return { u, logo: LOGO_BY_PAGE[u.slug], naac: naacOf(u), est: establishedOf(u), sem: semesterFrom(u), count: programmesAt(u.slug).length, mba, acc: u.accreditations.filter((a) => !a.startsWith("NAAC")).slice(0, 4) };
  });
  const uniMbaMax = Math.max(...uniCards.map((c) => c.mba ?? 0));
  const pickBy = <T,>(f: (c: (typeof uniCards)[number]) => T, better: (a: T, b: T) => boolean) => uniCards.reduce((best, c) => (better(f(c), f(best)) ? c : best));
  const pickFees = pickBy((c) => c.sem ?? Infinity, (a, b) => a < b);
  const pickNaac = pickBy((c) => NAAC_RANK[c.naac ?? ""] ?? 0, (a, b) => a > b);
  const pickMost = pickBy((c) => c.count, (a, b) => a > b);
  const topNaac = uniCards.filter((c) => c.naac === pickNaac.naac);
  const checked = new Date(SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="h-page">
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* 1. Banner slider (polished) */}
      <BannerSlider
        labels={["Compare universities", "Study while you work", "Fee savings"]}
        slides={[
          <div key="a" className="h-slide">
            <Img p={HERO.onlineClass} pos={HERO.onlineClass.pos} sizes="100vw" priority className="h-slide__img" />
            <div className="wrap h-slide__inner">
              <div className="h-slide__copy">
                <p className="h-slide__tag"><Tick /> Fees checked {checked}</p>
                <h1>{universities.length} online universities.<br /><em>One clear comparison.</em></h1>
                <p>Compare published fees, EMI, eligibility and accreditation to find the right online degree for you.</p>
                <div className="h-slide__ctas">
                  <Link className="h-btn h-btn--xl" href="/compare">Compare Universities <Up /></Link>
                  <Link className="h-btn-ghost" href="/career-counselling">Talk to a counsellor</Link>
                </div>
              </div>
            </div>
          </div>,
          <div key="b" className="h-slide">
            <Img p={HERO.workingCouple} pos={HERO.workingCouple.pos} sizes="100vw" className="h-slide__img" />
            <div className="wrap h-slide__inner">
              <div className="h-slide__copy">
                <p className="h-slide__tag"><Tick /> UGC-DEB entitled degrees</p>
                <h2 className="h-slide__h">Study online.<br /><em>Keep your job.</em></h2>
                <p>Live and recorded classes, online exams, and the same degree you would earn on campus.</p>
                <div className="h-slide__ctas">
                  <Link className="h-btn h-btn--xl" href="/career-counselling">Get Free Counselling <Up /></Link>
                  <Link className="h-btn-ghost" href="/courses">Browse programmes</Link>
                </div>
              </div>
              <div className="h-creative h-creative--list" aria-hidden="true">
                <p className="h-creative__k">How it works</p>
                <ol>
                  <li><b>01</b><span>Classes</span><em>Live + recorded</em></li>
                  <li><b>02</b><span>Exams</span><em>Online, proctored</em></li>
                  <li><b>03</b><span>EMI</span><em>From {inr(lowestEmi)}/month</em></li>
                </ol>
              </div>
            </div>
          </div>,
          <div key="c" className="h-slide">
            <Img p={HERO.studentsBooks} pos={HERO.studentsBooks.pos} sizes="100vw" className="h-slide__img" />
            <div className="wrap h-slide__inner">
              <div className="h-slide__copy">
                <p className="h-slide__tag"><Tick /> Published by the universities</p>
                <h2 className="h-slide__h">Pay at once,<br /><em>save on fees.</em></h2>
                <p>Several universities cut the total when you pay the full fee in one go. See the savings for every programme.</p>
                <div className="h-slide__ctas">
                  <Link className="h-btn h-btn--xl" href="/scholarship">See Fee Savings <Up /></Link>
                  <Link className="h-btn-ghost" href="/roi-calculator">ROI calculator</Link>
                </div>
              </div>
              <div className="h-creative h-creative--big" aria-hidden="true">
                <p className="h-creative__k">Save up to</p>
                <p className="h-creative__n num">{inr(bestSave.s)}</p>
                <p className="h-creative__f">{bestSave.label}, paid in one go</p>
              </div>
            </div>
          </div>,
        ]}
      />

      {/* 2. University logos */}
      <section className="lg" aria-labelledby="lg-h">
        <h2 id="lg-h" className="lg__h">Universities we help you compare</h2>
        <div className="lg__viewport">
          <ul className="lg__row">
            {[...LOGO_UNIS, ...LOGO_UNIS].map((u, i) => {
              const dup = i >= LOGO_UNIS.length;
              const img = (
                // eslint-disable-next-line @next/next/no-img-element -- small static logo
                <img src={u.logo} alt={dup ? "" : u.name} width={u.w} height={u.h} loading="lazy" />
              );
              return (
                <li key={`${u.key}-${i}`} aria-hidden={dup || undefined} className={u.dark ? "lg__tile lg__tile--dark" : "lg__tile"}>
                  {u.page ? <Link href={u.page} tabIndex={dup ? -1 : undefined}>{img}</Link> : <span>{img}</span>}
                </li>
              );
            })}
          </ul>
        </div>
        <p className="lg__note">Logos belong to the universities. Success Mentorix is an independent counselling company and is not the official website of any university.</p>
      </section>

      {/* 3. Top online programs + program finder */}
      <section className="h-sec">
        <div className="wrap">
          <div className="h-ptop">
            <Head eyebrow="Success Mentorix verified" before="Top" accent="Online Programs" />
            <p className="h-ptop__sub">{degreeCards.length} degrees across {universities.length} UGC-DEB entitled universities. See the fee range, EMI and savings for each, then compare side by side.</p>
          </div>
          <div className="h-finder">
            <input type="radio" name="h-level" id="h-all" defaultChecked className="h-finder__radio" />
            <input type="radio" name="h-level" id="h-pg" className="h-finder__radio" />
            <input type="radio" name="h-level" id="h-ug" className="h-finder__radio" />
            <aside className="h-finder__menu">
              <h3 className="h-finder__title">Browse by level</h3>
              <label htmlFor="h-all" className="h-finder__opt h-finder__opt--all">
                <span className="h-finder__ic"><DegreeIcon k="mcom" /></span>
                <span><b>All Courses</b><small>Every degree</small></span>
                <em className="h-finder__count">{degreeCards.length}</em>
              </label>
              <label htmlFor="h-pg" className="h-finder__opt h-finder__opt--pg">
                <span className="h-finder__ic"><DegreeIcon k="mba" /></span>
                <span><b>PG Courses</b><small>After graduation</small></span>
                <em className="h-finder__count">{degreeCards.filter((d) => d.level === "PG").length}</em>
              </label>
              <label htmlFor="h-ug" className="h-finder__opt h-finder__opt--ug">
                <span className="h-finder__ic"><DegreeIcon k="ba" /></span>
                <span><b>UG Courses</b><small>After 12th</small></span>
                <em className="h-finder__count">{degreeCards.filter((d) => d.level === "UG").length}</em>
              </label>
              <ul className="h-finder__trust">
                <li><Tick /> Fees checked {checked}</li>
                <li><Tick /> ₹0 counselling fee</li>
              </ul>
              <Link className="h-btn h-btn--block" href="/career-counselling">Talk to a Counsellor</Link>
              <Link className="h-finder__quiz" href="/college-predictor">Not sure? <b>Find your fit in 4 questions</b> <Up /></Link>
            </aside>
            <div className="h-finder__grid">
              {degreeCards.map((d) => (
                <article key={d.key} className={`h-pcard h-pcard--${d.level.toLowerCase()}`}>
                  
                  <div className="h-pcard__top">
                    <span className="h-pcard__ic"><DegreeIcon k={d.key} /></span>
                    <div>
                      <h3><Link href={`/courses/${d.slug}`} className="h-pcard__link">Online {d.short}</Link></h3>
                      <p className="h-pcard__dur"><Clock /> {d.duration} <span className="h-pcard__lvl">{d.level}</span></p>
                    </div>
                  </div>
                  <p className="h-pcard__for">{BEST_FOR[d.key]}</p>
                  {d.save > 0 && <p className="h-pcard__save"><Tick /><span>Save up to <b className="num">{inr(d.save)}</b> paying at once</span></p>}
                  <p className="h-pcard__unis" aria-label={`Offered by ${d.uniSlugs.map((u) => SHORT[u]).join(", ")}`}>
                    {d.uniSlugs.slice(0, 5).map((u) => <span key={u}>{SHORT[u]}</span>)}
                    {d.uniSlugs.length > 5 && <span className="h-pcard__more">+{d.uniSlugs.length - 5} more</span>}
                  </p>
                  <dl className="h-pcard__money">
                    <div><dt>Total fee</dt><dd className="num" title={d.low === d.high ? inr(d.low) : `${inr(d.low)} to ${inr(d.high)}`}>{d.low === d.high ? lakh(d.low) : `${lakh(d.low)} – ${lakh(d.high)}`}</dd></div>
                    {d.emi && <div><dt>EMI from</dt><dd className="num">{inr(d.emi)}/mo</dd></div>}
                  </dl>
                  <div className="h-pcard__foot">
                    <Link className="h-btn h-btn--sm h-pcard__cta" href={`/courses/${d.slug}`} aria-label={`Compare Online ${d.short} fees`}>Compare Fees <Up /></Link>
                    <a className="h-pcard__alt" href="#enquire">Free counselling</a>
                  </div>
                </article>
              ))}
            </div>
            <Link className="h-finder__all" href="/courses">View all programs <Up /></Link>
          </div>
        </div>
      </section>

      {/* 4. Offer banner (a university's own scholarship, confirmed by the partner) */}
      <section className="h-sec h-sec--tight">
        <div className="wrap">
          <div className="h-offer">
            <div className="h-offer__copy">
              <p className="h-offer__h">Start Your Online Education<br />Journey <b>Today!</b></p>
              <Link className="h-btn h-btn--white" href="/scholarship">Claim Now!</Link>
              <p className="h-offer__fine">*{offer.headline}, Amity University Online, {offer.session} session. Offered by the university.</p>
            </div>
            <div className="h-ticket" aria-hidden="true">
              <span>Amity Online</span>
              <strong>30% off</strong>
              <span>1st-semester fee</span>
              <i>SM</i>
            </div>
          </div>
        </div>
      </section>

      {/* 5. University wall */}
      <section className="h-unis" aria-labelledby="unis-h">
        <div className="wrap">
          <div className="h-unis__head">
            <div>
              <p className="h-unis__kicker"><DegreeIcon k="uni" size={18} /> {universities.length} online universities, side by side</p>
              <h2 id="unis-h" className="h-unis__title">Compare and choose the best UGC-entitled <em>online universities</em></h2>
            </div>
            <p className="h-unis__sub">Grade, fees and accreditations for each university on one card. Add the ones you like to compare, or ask a counsellor which fits your budget.</p>
          </div>

          <ul className="h-unis__picks" aria-label="Quick picks">
            <li><span>Lowest semester fee</span><b>{SHORT[pickFees.u.slug]}</b><small className="num">from {inr(pickFees.sem)}/sem</small></li>
            <li><span>Highest NAAC grade ({pickNaac.naac?.replace("NAAC ", "")})</span><b>{topNaac.map((c) => SHORT[c.u.slug]).join(", ")}</b></li>
            <li><span>Most online degrees</span><b>{SHORT[pickMost.u.slug]}</b><small>{pickMost.count} programmes</small></li>
          </ul>

          <ul className="h-unis__grid">
            {uniCards.map((c) => (
              <li key={c.u.slug} className="h-ucard">
                <div className="h-ucard__top">
                  <span className={`h-ucard__logo${c.logo?.dark ? " h-ucard__logo--dark" : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- small pre-sized WebP logos, same as the logo strip */}
                    {c.logo ? <img src={c.logo.logo} alt={`${c.u.name} logo`} width={c.logo.w} height={c.logo.h} loading="lazy" decoding="async" /> : <b>{SHORT[c.u.slug]}</b>}
                  </span>
                  {c.naac && <span className="h-ucard__naac">{c.naac.replace("NAAC ", "")}<small>NAAC</small></span>}
                </div>
                <h3><Link href={`/universities/${c.u.slug}`}>{c.u.name}</Link></h3>
                {c.u.location && <p className="h-ucard__loc"><svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" /></svg>{c.u.location}</p>}
                <dl className="h-ucard__facts">
                  <div><dt>Fees from</dt><dd className="num">{c.sem ? <>{inr(c.sem)}<small>/sem</small></> : c.u.feesFrom ?? "On request"}</dd></div>
                  <div><dt>Courses</dt><dd className="num">{c.count}</dd></div>
                  <div><dt>Since</dt><dd className="num">{c.est ?? "–"}</dd></div>
                </dl>
                {c.mba && (
                  <div className="h-ucard__bar">
                    <p><span>Online MBA total</span><b className="num">{lakh(c.mba)}</b></p>
                    <span className="h-ucard__track" aria-hidden="true"><i style={{ width: `${Math.round((c.mba / uniMbaMax) * 100)}%` }} /></span>
                  </div>
                )}
                {c.acc.length > 0 && <ul className="h-ucard__acc" aria-label="Approvals">{c.acc.map((a) => <li key={a}>{a}</li>)}</ul>}
                <div className="h-ucard__foot">
                  <Link className="h-ucard__view" href={`/universities/${c.u.slug}`}>View details <Up /></Link>
                  <AddToCompare slug={c.u.slug} name={c.u.name} />
                </div>
              </li>
            ))}
          </ul>
          <div className="h-unis__cta">
            <Link className="h-btn h-btn--lg" href="/compare">Compare all {universities.length} side by side <Up /></Link>
            <a className="h-btn-ghost" href="#enquire">Not sure? Ask a counsellor</a>
          </div>
          <p className="h-unis__note">Fees as published by each university, checked {checked}. Logos belong to the universities.</p>
        </div>
      </section>

      {/* 6. Brand band with stats */}
      <section className="h-dark h-story" aria-labelledby="story-h">
        <div className="wrap">
          <div className="h-story__grid">
            <div className="h-story__copy">
              <p className="h-story__kicker">Your degree, your future</p>
              <h2 id="story-h" className="h-story__title">Sahi <em>degree</em>, sahi jaankari se.</h2>
              <p className="h-story__sub">Working full time and want a degree? Here is how we help, start to finish.</p>
              <ol className="h-story__steps">
                <li><b>Keep your job</b><span>Earn a UGC-DEB entitled degree online, on your own schedule.</span></li>
                <li><b>See every fee first</b><span>Published fees for all {universities.length} universities, before you pick one.</span></li>
                <li><b>Talk to a counsellor, free</b><span>From your first question to admission, at no cost to you.</span></li>
                <li><b>Apply on the university&apos;s site</b><span>You pay only the university, on its own website.</span></li>
              </ol>
            </div>
            <figure className="h-story__media">
              <StoryVideo src="/video/success-mentorix-story.mp4" poster="/video/success-mentorix-story-poster.webp" length="36 sec" label="Success Mentorix in 36 seconds: from a job you can't quit to an online degree, with fees compared and free counselling" />
              <figcaption>From a job you can&apos;t quit to an online degree, in 36 seconds.</figcaption>
            </figure>
          </div>
          <dl className="h-story__stats">
            <div><dt className="num">{universities.length}</dt><dd>UGC-entitled universities</dd></div>
            <div><dt className="num">{programmes.length}</dt><dd>Online programmes compared</dd></div>
            <div><dt className="num">₹0</dt><dd>Counselling fee</dd></div>
            <div><dt>Mon–Sat</dt><dd>Counsellors available</dd></div>
            <div><dt className="num">{checked}</dt><dd>Fees last checked</dd></div>
          </dl>
          <div className="h-story__cta">
            <Link className="h-btn h-btn--lg" href="/career-counselling">Get Free Counselling <Up /></Link>
            <a className="h-story__call" href={`tel:+${SITE.phone}`}>Or call <span className="num">{phoneDisplay()}</span></a>
          </div>
        </div>
      </section>

      {/* 7. Trending courses */}
      <section className="h-crs" aria-labelledby="crs-h">
        <div className="wrap">
          <div className="h-crs__head">
            <div>
              <p className="h-crs__kicker"><DegreeIcon k="level" size={18} /> Industry-ready courses</p>
              <h2 id="crs-h" className="h-crs__title">Explore the trending <em>online courses</em></h2>
              <p className="h-crs__sub">See who each course suits, how long it takes and the roles it can lead to. Then open it to compare fees.</p>
            </div>
          </div>
          <Track label="courses" className="h-crs__track">
            {degreeCards.map((d) => (
              <article key={d.key} className={`h-cc h-cc--${d.level.toLowerCase()}`}>
                <div className="h-cc__media">
                  <Img p={coursePhoto[d.key]} sizes="(max-width: 699px) 85vw, 380px" className="h-cc__img" />
                  <span className="h-cc__lvl">{d.level === "PG" ? "Postgraduate" : "Undergraduate"}</span>
                  <span className="h-cc__ic" aria-hidden="true"><DegreeIcon k={d.key} size={22} /></span>
                </div>
                <div className="h-cc__body">
                  <h3><Link href={`/courses/${d.slug}`}>Online {d.short}</Link></h3>
                  <p className="h-cc__for">{BEST_FOR[d.key]}</p>
                  <dl className="h-cc__facts">
                    <div><dt><Clock /> Duration</dt><dd>{d.duration}</dd></div>
                    <div><dt><DegreeIcon k="elig" size={15} /> Eligibility</dt><dd>{d.eligibility}</dd></div>
                    <div><dt><DegreeIcon k="uni" size={15} /> Offered by</dt><dd>{d.unis} {d.unis === 1 ? "university" : "universities"}</dd></div>
                  </dl>
                  {d.careers.length > 0 && (
                    <div className="h-cc__roles">
                      <p>Common career paths</p>
                      <ul>{d.careers.map((r) => <li key={r}>{r}</li>)}</ul>
                    </div>
                  )}
                  <Link className="h-cc__cta" href={`/courses/${d.slug}`} aria-label={`View Online ${d.short} course`}>View course <Up /></Link>
                </div>
              </article>
            ))}
          </Track>
          <p className="h-crs__all"><Link href="/courses">See all {programmes.length} programmes <Up /></Link></p>
        </div>
      </section>

      {/* 8. Fit finder promo */}
      <section className="h-sec h-sec--tight">
        <div className="wrap">
          <div className="h-promo">
            <div className="h-promo__copy">
              <p className="h-promo__tag">Free Tool - Find Your Fit</p>
              <h2>Find the Right Online University For You</h2>
              <p>Answer four questions on your level, subject, budget and priority, and see every programme that fits, with its published fee.</p>
              <Link className="h-btn" href="/college-predictor">Find My Fit</Link>
            </div>
            <div className="h-promo__art"><Img p={PX.studyDuo} sizes="(max-width: 899px) 100vw, 420px" /></div>
          </div>
        </div>
      </section>

      {/* 9. Free tools */}
      <section className="h-tl" aria-labelledby="tl-h">
        <div className="wrap">
          <div className="h-tl__head">
            <p className="h-tl__kicker"><DegreeIcon k="elig" size={18} /> Choose with confidence</p>
            <h2 id="tl-h" className="h-tl__title">Free tools for <em>every student</em></h2>
            <p className="h-tl__sub">Work out your fit, your payback and your eligibility before you talk to anyone. No sign-up, no phone number.</p>
          </div>
          <div className="h-tl__grid">
            <Link href="/college-predictor" className="h-tlc h-tlc--fit">
              <span className="h-tlc__tag">4 taps</span>
              <span className="h-tlc__ic" aria-hidden="true"><DegreeIcon k="uni" size={24} /></span>
              <b className="h-tlc__name">Find your fit</b>
              <span className="h-tlc__line">Answer 4 questions and see every programme that matches, with its published fee.</span>
              <ol className="h-tlc__qs" aria-label="The 4 questions">
                <li>Level</li><li>Subject</li><li>Budget</li><li>Priority</li>
              </ol>
              <span className="h-tlc__cta">Find my fit <Up /></span>
            </Link>
            <Link href="/roi-calculator" className="h-tlc">
              <span className="h-tlc__ic" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="m7 14 4-4 3 3 5-6" /></svg></span>
              <b className="h-tlc__name">ROI calculator</b>
              <span className="h-tlc__line">Pick a programme, enter your salary now and the salary you expect after. See when the fee pays for itself.</span>
              <span className="h-tlc__demo" aria-hidden="true"><span>Programme fee</span><i /><span>Salary now</span><i /><span>Salary after</span><i /></span>
              <span className="h-tlc__cta">Check ROI <Up /></span>
            </Link>
            <Link href="/cgpa-to-percentage-calculator" className="h-tlc">
              <span className="h-tlc__ic" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></svg></span>
              <b className="h-tlc__name">CGPA to percentage</b>
              <span className="h-tlc__line">Check eligibility in seconds, with the CBSE ×9.5 rule, a ×10 rule or a 4-point scale.</span>
              <span className="h-tlc__eg" aria-hidden="true"><b className="num">8.0</b><span>CGPA</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg><b className="num">76%</b><span>at ×9.5</span></span>
              <span className="h-tlc__cta">Convert CGPA <Up /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FAQ card */}
      <section className="h-sec">
        <div className="wrap">
          <div className="h-faq">
            <div className="h-faq__side">
              <p className="h-faq__script"><svg width="40" height="22" viewBox="0 0 40 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M38 4C26 2 14 6 4 18M4 18l1-7M4 18l7-2" /></svg>Let&rsquo;s clear some of<br />your doubts</p>
              <h2>FAQ&rsquo;S</h2>
            </div>
            <div className="h-faq__list"><Faq items={homeFaqs} /></div>
          </div>
        </div>
      </section>

      {/* 11. Closing red band with the form */}
      <section className="h-red" id="enquire">
        <div className="wrap h-red__grid">
          <div>
            <h2>Take the First Step<br />Towards Your Future</h2>
            <p>Tell us what you want to study. A counsellor calls you back, free, with fees and eligibility for every university that fits.</p>
          </div>
          <LeadForm id="home-lead" title="Get free counselling" intro="" courses={courseOptions} universities={universityOptions} compact />
        </div>
      </section>
    </div>
  );
}
