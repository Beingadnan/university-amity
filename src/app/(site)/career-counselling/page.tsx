import Link from "next/link";
import type { Metadata } from "next";
import { DEGREES, phoneDisplay, programmesFor, SITE, universities, type DegreeKey } from "@/content/site";
import { crumbsJsonLd } from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import DegreeIcon from "@/components/site/DegreeIcon";
import { UpArrow } from "@/components/site/cs";
import { courseOptions, universityOptions } from "@/components/site/leadOptions";

export const metadata: Metadata = { title: "Free career counselling for online degrees", description: "Talk to a counsellor about which online degree fits, whether it will be accepted, what it costs and how it fits around your job. Free.", alternates: { canonical: "/career-counselling" } };

const faqs = [
  { q: "Is counselling really free?", a: `Yes. ${SITE.howPaid}` },
  { q: "What happens on the call?", a: "A counsellor asks about your qualification, work hours, budget and what you want the degree to do for you, then shortlists programmes with their published fees and eligibility." },
  { q: "Will you push me toward the most expensive university?", a: "No. We show every published fee side by side and will tell you when a lower-fee university fits as well." },
  { q: "Who do I pay?", a: "The university, directly, through its official admission portal. We never collect fees." },
  { q: "I work full time. Can I manage an online degree?", a: "Most programmes use weekend live classes and recorded lectures, and exams are taken online. The counsellor will check the schedule of the programme you choose." },
];
const Tick = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;
const Phone = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>;

export default function CounsellingPage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Free counselling" }];
  const topics: { icon: "mba" | "elig" | "bcom" | "level"; t: string; d: string }[] = [
    { icon: "mba", t: "The right degree for your goal", d: "We start from the role you want and work back to the degree that gets you there." },
    { icon: "elig", t: "Will it be accepted?", d: "UGC-DEB entitlement, NAAC grade, AICTE and WES, explained for each university." },
    { icon: "bcom", t: "What it really costs", d: "Total fee, semester fee, pay-at-once savings and EMI, side by side." },
    { icon: "level", t: "Documents and next intake", d: "Your eligibility, the documents you need and when the next session starts." },
  ];
  return (
    <div className="cg">
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />

      {/* 1. Hero with the form */}
      <section className="cg-hero cc-hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb"><ol className="cg-crumbs">{crumbs.map((x) => <li key={x.label}>{x.href ? <Link href={x.href}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}</li>)}</ol></nav>
          <div className="cc-hero__grid">
            <div>
              <p className="cg-kicker"><Phone /> Free counselling</p>
              <h1 className="cg-hero__title cc-title">Talk to a counsellor <em>before you choose</em></h1>
              <p className="cg-hero__for">Eligibility, approvals, published fees and how a programme fits around your job, talked through on one call.</p>
              <ul className="cc-ticks">
                <li><Tick /><span><b>₹0 for students.</b> We never ask you to pay us.</span></li>
                <li><Tick /><span><b>All {universities.length} universities</b> compared, not just one.</span></li>
                <li><Tick /><span><b>You pay the university directly,</b> on its own website.</span></li>
              </ul>
              <div className="cc-call">
                <a className="cc-call__btn" href={`tel:+${SITE.phone}`}><Phone /> Call <span className="num">{phoneDisplay()}</span></a>
                <p>Monday to Saturday, 9:00 to 18:00</p>
              </div>
            </div>
            <div className="cc-form">
              <LeadForm id="enquire" title="Request a call back" intro="Tell us what you want to study. A counsellor calls you with fees and eligibility for every university that fits." courses={courseOptions} universities={universityOptions} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. What we cover */}
      <section className="cg-sec" aria-labelledby="cover-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> On the call</p>
              <h2 id="cover-h" className="cg-title">What we work through <em>with you</em></h2>
            </div>
            <p className="cg-sub">Four questions most students have before they apply. You leave the call with a shortlist, not a sales pitch.</p>
          </div>
          <ul className="cc-topics">
            {topics.map((t) => (
              <li key={t.t}>
                <span className="cc-topics__ic" aria-hidden="true"><DegreeIcon k={t.icon} size={22} /></span>
                <h3>{t.t}</h3>
                <p>{t.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. How it works */}
      <section className="cg-sec cg-sec--alt" aria-labelledby="how-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="level" size={18} /> How it works</p>
              <h2 id="how-h" className="cg-title">From first question to <em>admission</em></h2>
            </div>
          </div>
          <ol className="cg-steps cc-steps">
            <li><b>Send your details</b><span>Programme, name and mobile number. That is all we ask.</span></li>
            <li><b>We call you back</b><span>Monday to Saturday, 9:00 to 18:00. Or call us yourself.</span></li>
            <li><b>Get your shortlist</b><span>Programmes that fit your eligibility and budget, with fees.</span></li>
            <li><b>Apply with the university</b><span>On its official website. You pay the university directly.</span></li>
          </ol>
        </div>
      </section>

      {/* 4. How we are paid */}
      <section className="cg-sec cg-car" aria-labelledby="paid-h">
        <div className="wrap cc-paid">
          <div>
            <p className="cg-kicker cg-kicker--light"><Tick /> No hidden catch</p>
            <h2 id="paid-h" className="cg-title cg-title--light">How a free service <em>gets paid</em></h2>
            <p className="cc-paid__p">{SITE.howPaid}</p>
          </div>
          <ul className="cc-promise">
            <li><b>We never collect fees</b><span>Every payment goes to the university, through its own portal.</span></li>
            <li><b>We show every fee</b><span>Including when a lower-fee university fits you just as well.</span></li>
            <li><b>No pressure to apply</b><span>You can take the shortlist and decide in your own time.</span></li>
          </ul>
        </div>
      </section>

      {/* 5. Browse yourself */}
      <section className="cg-sec" aria-labelledby="browse-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="uni" size={18} /> Prefer to look first?</p>
              <h2 id="browse-h" className="cg-title">Start browsing <em>yourself</em></h2>
            </div>
            <p className="cg-sub">Every course with its published fees, or answer 4 questions in <Link className="link" href="/college-predictor">Find your fit</Link>.</p>
          </div>
          <ul className="cg-rel">
            {DEGREES.map((d) => (
              <li key={d.key}>
                <Link className={`cg-rel__card cg-rel__card--${d.level.toLowerCase()}`} href={`/courses/${d.key}-online`}>
                  <span className="cg-rel__ic" aria-hidden="true"><DegreeIcon k={d.key} size={22} /></span>
                  <span className="cg-rel__t">Online {d.short}</span>
                  <span className="cg-rel__m">{programmesFor(d.key as DegreeKey).length} universities compared</span>
                  <span className="cg-rel__go" aria-hidden="true"><UpArrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="cg-sec cg-sec--alt" id="faqs" aria-labelledby="faq-h">
        <div className="wrap cg-faq">
          <div>
            <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> Questions</p>
            <h2 id="faq-h" className="cg-title">Counselling <em>FAQs</em></h2>
            <p className="cg-sub">Something else? Call <a className="link" href={`tel:+${SITE.phone}`}><span className="num">{phoneDisplay()}</span></a>.</p>
            <a className="h-btn cc-faq-cta" href="#enquire">Request a call back <UpArrow /></a>
          </div>
          <div className="cg-faq__list"><Faq items={faqs} /></div>
        </div>
      </section>
    </div>
  );
}
