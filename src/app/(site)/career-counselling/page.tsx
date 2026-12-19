import Link from "next/link";
import type { Metadata } from "next";
import { DEGREES, programmesFor, SITE, type DegreeKey } from "@/content/site";
import { HERO_PHOTO } from "@/components/site/photos";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import Faq, { faqJsonLd } from "@/components/site/Faq";
import JsonLd from "@/components/JsonLd";
import { courseOptions, universityOptions } from "@/components/site/leadOptions";

export const metadata: Metadata = { title: "Free career counselling for online degrees", description: "Talk to a counsellor about which online degree fits, whether it will be accepted, what it costs and how it fits around your job. Free.", alternates: { canonical: "/career-counselling" } };

const faqs = [
  { q: "Is counselling really free?", a: `Yes. ${SITE.howPaid}` },
  { q: "What happens on the call?", a: "A counsellor asks about your qualification, work hours, budget and what you want the degree to do for you, then shortlists programmes with their published fees and eligibility." },
  { q: "Will you push me toward the most expensive university?", a: "No. We show every published fee side by side and will tell you when a lower-fee university fits as well." },
  { q: "Who do I pay?", a: "The university, directly, through its official admission portal. We never collect fees." },
  { q: "I work full time. Can I manage an online degree?", a: "Most programmes use weekend live classes and recorded lectures, and exams are taken online. The counsellor will check the schedule of the programme you choose." },
];

export default function CounsellingPage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Free counselling" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero crumbs={crumbs} title="Free counselling before you choose" lead="Eligibility, accreditation, published fees and how a programme fits around your job, talked through with a counsellor." facts={[["Cost", "₹0"], ["Hours", "9:00 to 18:00, Mon to Sat"]]} photo={HERO_PHOTO} />
      <div className="wrap layout">
        <div>
          <section className="block">
            <h2>What we work through with you</h2>
            <ul className="ticks">
              <li>Which degree fits the role you want, starting from the job and working back.</li>
              <li>Whether the degree will be accepted: UGC-DEB entitlement, NAAC grade, AICTE and WES.</li>
              <li>What it really costs: total fee, semester fee and EMI options, side by side.</li>
              <li>Documents, eligibility and the next intake.</li>
            </ul>
          </section>
          <section className="block">
            <h2>How it works</h2>
            <ol className="steps steps--compact">
              <li><h3>Send your details</h3><p>Programme, name and mobile number.</p></li>
              <li><h3>We call you back</h3><p>Usually within a working day.</p></li>
              <li><h3>Get your shortlist</h3><p>Programmes that fit your eligibility and budget.</p></li>
              <li><h3>Apply with the university</h3><p>You pay the university directly.</p></li>
            </ol>
          </section>
          <section className="block">
            <h2>Or start browsing yourself</h2>
            <div className="grid grid--2">
              {DEGREES.slice(0, 4).map((d) => (
                <Link key={d.key} className="card card--link" href={`/courses/${d.key}-online`}>
                  <h3>Online {d.short}</h3>
                  <p className="card__meta">{programmesFor(d.key as DegreeKey).length} universities compared</p>
                </Link>
              ))}
            </div>
          </section>
          <section className="block">
            <h2>Counselling FAQs</h2>
            <Faq items={faqs} />
          </section>
        </div>
        <aside className="layout__aside">
          <LeadForm id="enquire" courses={courseOptions} universities={universityOptions} />
        </aside>
      </div>
    </>
  );
}
