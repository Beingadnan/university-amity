import type { Metadata } from "next";
import Link from "next/link";
import { degreeMeta, phoneDisplay, programmes, SITE, universities } from "@/content/site";
import { LOGO_UNIS } from "@/content/site/partners";
import { crumbsJsonLd } from "@/components/site/PageHero";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import DegreeIcon from "@/components/site/DegreeIcon";
import { UpArrow } from "@/components/site/cs";
import PartnerForm from "@/components/site/PartnerForm";

export const metadata: Metadata = { title: "Partner with us: online degree admission partner programme", description: "Education consultants, coaching institutes and career counsellors can partner with Success Mentorix to offer students free, independent counselling on UGC-DEB entitled online degrees. No joining fee.", alternates: { canonical: "/collaborate" } };

const LOGO = Object.fromEntries(LOGO_UNIS.filter((l) => l.page).map((l) => [l.page!.replace("/universities/", ""), l]));
const Tick = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;
const Phone = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>;
const Mail = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>;

const faqs = [
  { q: "Who can become a partner?", a: "Education consultants, coaching institutes, training centres, career counsellors and individual advisors who already guide students on higher education, and who will counsel them honestly." },
  { q: "Is there a joining fee?", a: "No. There is no fee to join the partner programme." },
  { q: "How are partners paid?", a: "Terms, including any payout and when it is released, are set out in a written partner agreement before you refer anyone. Students never pay us or you for counselling." },
  { q: "Which programmes can my students choose from?", a: `Online degrees at the ${universities.length} universities we compare: MBA, MCA, M.Com, MA, BBA, BCA, B.Com and BA, where each university offers them.` },
  { q: "Who do students pay?", a: "The university, directly, through its official admission portal. Neither Success Mentorix nor partners collect programme fees." },
  { q: "Can partners say they represent a university?", a: "No. Success Mentorix is an independent counselling company and does not represent any university. Partners must not claim to be a university's official office or representative." },
];

export default function CollaboratePage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Partner with us" }];
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent("Partner programme enquiry")}&body=${encodeURIComponent("Name:\nOrganisation:\nCity:\nWhat you do (consultant / coaching institute / training centre / counsellor / other):\nPhone:\n")}`;
  const who: { icon: "mba" | "ba" | "level" | "elig" | "uni"; t: string; d: string }[] = [
    { icon: "uni", t: "Education consultants", d: "Add online degrees to the options you already discuss with students." },
    { icon: "ba", t: "Coaching institutes", d: "Help students who want a degree alongside exam preparation." },
    { icon: "level", t: "Training centres", d: "Offer learners a recognised degree path after a course." },
    { icon: "elig", t: "Career counsellors", d: "Back your advice with published fees for every university." },
  ];
  return (
    <div className="cg">
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />

      {/* 1. Hero */}
      <section className="cg-hero pt-hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb"><ol className="cg-crumbs">{crumbs.map((x) => <li key={x.label}>{x.href ? <Link href={x.href}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}</li>)}</ol></nav>
          <div className="cc-hero__grid">
            <div>
              <p className="cg-kicker"><DegreeIcon k="uni" size={18} /> Partner programme</p>
              <h1 className="cg-hero__title cc-title">Partner with <em>Success Mentorix</em></h1>
              <p className="cg-hero__for">If you already advise students, offer them free, independent counselling on UGC-DEB entitled online degrees from {universities.length} universities. No joining fee.</p>
              <ul className="cc-ticks">
                <li><Tick /><span><b>{programmes.length} online programmes,</b> with the fees each university publishes.</span></li>
                <li><Tick /><span><b>Free for students.</b> They apply and pay on the university&apos;s own website.</span></li>
                <li><Tick /><span><b>A written agreement</b> sets out terms before you refer anyone.</span></li>
              </ul>
            </div>
            <div className="pt-contact">
              <h2>Apply to partner</h2>
              <p>Tell us about your organisation and we will call you back, Monday to Saturday, 9:00 to 18:00.</p>
              <div className="lead pt-lead" id="partner-form"><PartnerForm /></div>
              <a className="pt-contact__btn" href={`tel:+${SITE.phone}`}><Phone /> Call <span className="num">{phoneDisplay()}</span></a>
              <p className="pt-contact__small"><Mail /> Or email <a className="link" href={mail}>{SITE.email}</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who it is for */}
      <section className="cg-sec" aria-labelledby="who-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Who it is for</p>
              <h2 id="who-h" className="cg-title">Built for people who <em>already guide students</em></h2>
            </div>
            <p className="cg-sub">You know your students. We bring the fee data, the comparison and the counselling call.</p>
          </div>
          <ul className="cc-topics">
            {who.map((w) => (
              <li key={w.t}>
                <span className="cc-topics__ic" aria-hidden="true"><DegreeIcon k={w.icon} size={22} /></span>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. What you get */}
      <section className="cg-sec cg-car" aria-labelledby="get-h">
        <div className="wrap cc-paid">
          <div>
            <p className="cg-kicker cg-kicker--light"><Tick /> What partners get</p>
            <h2 id="get-h" className="cg-title cg-title--light">Everything a student needs <em>to decide</em></h2>
            <p className="cc-paid__p">Your students get the same independent counselling as anyone who comes to us directly: every published fee, side by side, and a counsellor to talk it through.</p>
          </div>
          <ul className="cc-promise">
            <li><b>Published fees for {universities.length} universities</b><span>Total, semester and pay-at-once fees, kept up to date on this site.</span></li>
            <li><b>Free counselling for every student you refer</b><span>A call covering eligibility, fees, EMI and the next intake.</span></li>
            <li><b>No joining fee</b><span>Terms, including any payouts, are in a written agreement.</span></li>
            <li><b>No fees collected by anyone but the university</b><span>Students pay the university directly, so there is nothing to explain later.</span></li>
          </ul>
        </div>
      </section>

      {/* 4. Universities */}
      <section className="cg-sec cg-sec--alt" aria-labelledby="unis-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="uni" size={18} /> Programmes</p>
              <h2 id="unis-h" className="cg-title">Universities we help students <em>compare</em></h2>
            </div>
            <p className="cg-sub">We are an independent counselling company and do not represent these universities. Logos belong to the universities.</p>
          </div>
          <ul className="pt-unis">
            {universities.map((u) => {
              const l = LOGO[u.slug];
              const degs = programmes.filter((p) => p.university === u.slug).map((p) => degreeMeta[p.degree].short);
              return (
                <li key={u.slug}>
                  <Link href={`/universities/${u.slug}`} className="pt-uni">
                    <span className={`up-logo${l?.dark ? " up-logo--dark" : ""}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- small pre-sized logo */}
                      {l ? <img src={l.logo} alt="" width={l.w} height={l.h} loading="lazy" /> : <b>{u.name}</b>}
                    </span>
                    <span className="pt-uni__t">{u.name}</span>
                    <span className="pt-uni__m">{degs.join(", ")}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="cg-sec" aria-labelledby="how-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="level" size={18} /> How onboarding works</p>
              <h2 id="how-h" className="cg-title">From first call to <em>first student</em></h2>
            </div>
          </div>
          <ol className="cg-steps cc-steps">
            <li><b>Send your details</b><span>Email or call us with your organisation, city and what you do.</span></li>
            <li><b>We call you</b><span>We understand your students and explain how referrals work.</span></li>
            <li><b>Sign the agreement</b><span>Terms, including any payouts, are agreed in writing first.</span></li>
            <li><b>Refer students</b><span>We counsel them for free; they apply on the university&apos;s website.</span></li>
          </ol>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="cg-sec cg-sec--alt" aria-labelledby="faq-h">
        <div className="wrap cg-faq">
          <div>
            <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Questions</p>
            <h2 id="faq-h" className="cg-title">Partner programme <em>FAQs</em></h2>
            <p className="cg-sub">Something else? Call <a className="link" href={`tel:+${SITE.phone}`}><span className="num">{phoneDisplay()}</span></a>.</p>
            <a className="h-btn cc-faq-cta" href={mail}>Email your details <UpArrow /></a>
          </div>
          <div className="cg-faq__list"><Faq items={faqs} /></div>
        </div>
      </section>
    </div>
  );
}
