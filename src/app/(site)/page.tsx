import Link from "next/link";
import type { Metadata } from "next";
import { courseByDegree, DEGREES, homeFaqs, inr, naacOf, programmes, programmesAt, programmesFor, SHORT, SITE, universities, type DegreeKey } from "@/content/site";
import { offer } from "@/content/programmes";
import LeadForm from "@/components/site/LeadForm";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import { BannerSlider, StatementStack, Track } from "@/components/site/HomeClient";
import { PX, type Photo } from "@/components/site/photos";
import { courseOptions, universityOptions } from "@/components/site/leadOptions";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const Up = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>;
const Tick = () => <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="var(--h-green)" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3 1 3-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3L2.6 15.8l1-3-1-3 2.6-1.9 1-3 3.2.1z" /><path d="M8 12.2l2.6 2.6L16.4 9" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Clock = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;

/** Line icon per degree, drawn in the card's circle. */
function DegreeIcon({ k }: { k: DegreeKey }) {
  const paths: Record<DegreeKey, string> = {
    mba: "M3 9l9-5 9 5-9 5-9-5zm4 2.5V16c0 1.5 2.5 3 5 3s5-1.5 5-3v-4.5",
    mca: "M4 5h16v10H4zM2 19h20M9 9l-2 2 2 2m6-4l2 2-2 2",
    mcom: "M4 20V10m5 10V6m5 14v-8m5 8V4M3 20h18",
    ma: "M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4zm16 0h-4a3 3 0 0 0-2 1",
    bba: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
    bca: "M5 4h14v12H5zM8 20h8M12 16v4M9 8h6M9 11h4",
    bcom: "M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3",
    ba: "M12 4l9 4-9 4-9-4 9-4zm-6 6v5c2 2 10 2 12 0v-5",
  };
  return <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[k]} /></svg>;
}

function Img({ p, sizes, priority = false, className }: { p: Photo; sizes: string; priority?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP set with srcSet
  return <img className={className} src={p.src} srcSet={p.srcSet} sizes={sizes} width={p.width} height={p.height} alt={p.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />;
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
    return { ...d, unis: ps.length, low: totals.length ? Math.min(...totals) : null, emi: emis.length ? Math.min(...emis) : null, save: Math.max(0, ...saves), duration: c?.duration ?? (d.level === "PG" ? "2 Years" : "3 Years"), slug: c?.slug ?? `${d.key}-online`, eligibility: d.level === "PG" ? "Graduation" : "10+2" };
  });
  const coursePhoto: Record<DegreeKey, Photo> = { mba: PX.proWoman, mca: PX.studentMan, mcom: PX.graduateProud, ma: PX.studyDuo, bba: PX.studentsLawn, bca: PX.studentSmile, bcom: PX.studentWoman, ba: PX.graduates };
  const checked = new Date(SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const lowestMba = Math.min(...programmesFor("mba").map((p) => p.total ?? Infinity));

  return (
    <div className="h-page">
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* 1. Banner slider */}
      <BannerSlider
        slides={[
          <div key="a" className="h-slide">
            <Img p={PX.campus} sizes="100vw" priority className="h-slide__img" />
            <div className="wrap h-slide__copy">
              <h1>{universities.length} online universities.<br />One clear comparison.</h1>
              <p>Compare published fees, EMI, eligibility and accreditation to find the right online degree for you.</p>
              <Link className="h-btn h-btn--xl" href="/compare">Compare Online Universities</Link>
            </div>
            <div className="h-billboard" aria-hidden="true"><b>SM</b><span>Compare karo,<br />sahi chuno</span></div>
          </div>,
          <div key="b" className="h-slide">
            <Img p={PX.graduates} sizes="100vw" className="h-slide__img" />
            <div className="wrap h-slide__copy">
              <h2 className="h-slide__h">Study online.<br />Keep your job.</h2>
              <p>Online MBA from {inr(lowestMba)} in total, with live and recorded classes and online exams.</p>
              <Link className="h-btn h-btn--xl" href="/career-counselling">Get Free Counselling</Link>
            </div>
          </div>,
          <div key="c" className="h-slide">
            <Img p={PX.proWoman} sizes="100vw" className="h-slide__img" />
            <div className="wrap h-slide__copy">
              <h2 className="h-slide__h">Pay at once,<br />save on fees.</h2>
              <p>Several universities cut the total when you pay the full fee in one go. See the savings for every programme.</p>
              <Link className="h-btn h-btn--xl" href="/scholarship">See Fee Savings</Link>
            </div>
          </div>,
        ]}
      />

      {/* 2. University strip */}
      <div className="h-strip" aria-label="Universities we compare">
        <ul className="h-strip__row">
          {[...universities, ...universities].map((u, i) => (
            <li key={`${u.slug}-${i}`} aria-hidden={i >= universities.length}>
              <Link href={`/universities/${u.slug}`} tabIndex={i >= universities.length ? -1 : undefined}><b>{SHORT[u.slug]}</b><span>{u.name}</span></Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 3. Top online programs + program finder */}
      <section className="h-sec">
        <div className="wrap">
          <Head eyebrow="Success Mentorix verified" before="Top" accent="Online Programs" />
          <div className="h-finder">
            <input type="radio" name="h-level" id="h-all" defaultChecked className="h-finder__radio" />
            <input type="radio" name="h-level" id="h-pg" className="h-finder__radio" />
            <input type="radio" name="h-level" id="h-ug" className="h-finder__radio" />
            <aside className="h-finder__menu">
              <h3>Program Finder</h3>
              <label htmlFor="h-all" className="h-finder__opt h-finder__opt--all">
                <span className="h-finder__ic"><DegreeIcon k="mcom" /></span>
                <span><b>All Courses</b><small>{programmes.length} programmes</small></span>
              </label>
              <label htmlFor="h-pg" className="h-finder__opt h-finder__opt--pg">
                <span className="h-finder__ic"><DegreeIcon k="mba" /></span>
                <span><b>PG Courses</b><small>After Graduation</small></span>
              </label>
              <label htmlFor="h-ug" className="h-finder__opt h-finder__opt--ug">
                <span className="h-finder__ic"><DegreeIcon k="ba" /></span>
                <span><b>UG Courses</b><small>After 12th</small></span>
              </label>
              <p className="h-finder__note">Fees as published by each university, checked {checked}.</p>
              <Link className="h-btn h-btn--block" href="/career-counselling">Talk to a Counsellor</Link>
            </aside>
            <div className="h-finder__grid">
              {degreeCards.map((d) => (
                <article key={d.key} className={`h-pcard h-pcard--${d.level.toLowerCase()}`}>
                  {d.emi && <span className="h-pcard__ribbon">EMI from {inr(d.emi)}/mo</span>}
                  <div className="h-pcard__top">
                    <span className="h-pcard__ic"><DegreeIcon k={d.key} /></span>
                    <div>
                      <h3>Online {d.short}</h3>
                      <p className="h-pcard__dur"><Clock /> {d.duration}</p>
                    </div>
                  </div>
                  <p className="h-pills">
                    <span className="h-pill h-pill--rose">{d.unis} {d.unis === 1 ? "University" : "Universities"}</span>
                    {d.low && <span className="h-pill h-pill--blue">From {inr(d.low)}</span>}
                  </p>
                  <div className="h-pcard__foot">
                    <p>{d.save > 0 ? "Save upto" : "Total fee from"}<b className="num">{inr(d.save > 0 ? d.save : d.low)}</b></p>
                    <Link className="h-btn h-btn--sm" href={`/courses/${d.slug}`}>View Details <Up /></Link>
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
      <section className="h-wall">
        <div className="wrap">
          <Head center eyebrow={`${universities.length} online universities`} icon={<span className="h-eyebrow__emoji" aria-hidden="true">🏛️</span>} before="Compare And Choose The Best UGC-Entitled" accent="Online Universities" />
          <ul className="h-wall__grid">
            {universities.map((u) => (
              <li key={u.slug}>
                <Link className="h-utile" href={`/universities/${u.slug}`}>
                  <span className="h-utile__mono" aria-hidden="true">{SHORT[u.slug]}</span>
                  <b>{u.name}</b>
                  {u.location && <span className="h-utile__loc"><svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" /></svg>{u.location}</span>}
                  <span className="h-utile__chip">{programmesAt(u.slug).length} Courses{naacOf(u) ? ` · ${naacOf(u)}` : ""}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="h-center"><Link className="h-btn h-btn--lg" href="/compare">Compare Universities <Up /></Link></p>
        </div>
      </section>

      {/* 6. Brand band with stats */}
      <section className="h-dark">
        <div className="wrap">
          <Head light eyebrow="Your degree, your future" before="Sahi" accent="DEGREE" after=" sahi jaankari se!!" />
          <div className="h-dark__grid">
            <figure className="h-dark__media">
              <video controls playsInline preload="none" poster="/video/success-mentorix-story-poster.webp" width={1280} height={720} aria-label="Success Mentorix in 36 seconds: from a job you can't quit to an online degree, with fees compared and free counselling">
                <source src="/video/success-mentorix-story.mp4" type="video/mp4" />
              </video>
            </figure>
            <StatementStack items={["Earn a UGC-DEB entitled degree while you keep working.", "See every published fee before you pick a university.", "Talk to a counsellor for free, from first question to admission.", "Apply and pay only on the university's own website."]} />
          </div>
          <dl className="h-stats">
            <div><dt>{universities.length}</dt><dd>UGC-Entitled Universities</dd></div>
            <div><dt>{programmes.length}</dt><dd>Online Programmes Compared</dd></div>
            <div><dt>₹0</dt><dd>Counselling Fee</dd></div>
            <div><dt>6 Days</dt><dd>A Week Counselling</dd></div>
            <div><dt className="num">{checked}</dt><dd>Fees Last Checked</dd></div>
          </dl>
          <p className="h-center"><Link className="h-btn h-btn--lg" href="/career-counselling">Get Free Counselling <Up /></Link></p>
        </div>
      </section>

      {/* 7. Trending courses */}
      <section className="h-sec">
        <div className="wrap">
          <Head eyebrow="Industry-ready courses" icon={<span className="h-eyebrow__emoji" aria-hidden="true">🎓</span>} before="Explore the" accent="Trending Online Courses" />
          <div className="h-courses">
            <p className="h-courses__tab">Courses</p>
            <Track label="courses" className="h-courses__track">
              {degreeCards.map((d) => (
                <article key={d.key} className="h-ccard">
                  <Img p={coursePhoto[d.key]} sizes="(max-width: 699px) 85vw, 360px" className="h-ccard__img" />
                  <h3>Online {d.short}</h3>
                  <dl className="h-ccard__facts">
                    <div><span className="h-ccard__ic"><DegreeIcon k="mcom" /></span><dt>Offered by</dt><dd>{d.unis} {d.unis === 1 ? "University" : "Universities"}</dd></div>
                    <div><span className="h-ccard__ic"><DegreeIcon k="bca" /></span><dt>Level</dt><dd>{d.level} Courses</dd></div>
                    <div><span className="h-ccard__ic"><DegreeIcon k="mba" /></span><dt>Eligibility</dt><dd>{d.eligibility}</dd></div>
                    <div><span className="h-ccard__ic"><Clock /></span><dt>Duration</dt><dd>{d.duration}</dd></div>
                  </dl>
                  <Link className="h-btn h-btn--block" href={`/courses/${d.slug}`}>View Detail <Up /></Link>
                </article>
              ))}
            </Track>
          </div>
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
      <section className="h-sec">
        <div className="wrap">
          <Head eyebrow="Choose with confidence" icon={<span className="h-eyebrow__emoji" aria-hidden="true">💡</span>} before="Free Tools For Every" accent="Student" />
          <div className="h-tools">
            {[
              { href: "/roi-calculator", title: "See when your degree pays for itself", cta: "Check ROI", icon: "M4 19V5m0 14h16M8 15l3-4 3 2 5-6" },
              { href: "/cgpa-to-percentage-calculator", title: "Convert your CGPA in seconds", cta: "Convert CGPA", icon: "M5 3h14v18H5zM8 7h8M8 11h2m3 0h3M8 15h2m3 0h3" },
              { href: "/college-predictor", title: "Predict your best-fit university", cta: "Find My Fit", icon: "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" },
            ].map((t) => (
              <Link key={t.href} href={t.href} className="h-tool">
                <span className="h-tool__art"><svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={t.icon} /></svg></span>
                <span className="h-tool__foot"><span>{t.title}</span><span className="h-btn h-btn--sq">{t.cta}</span></span>
              </Link>
            ))}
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
