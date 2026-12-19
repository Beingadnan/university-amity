import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bySlug, eligibilityOptions, faqsFor, inr, longDate, offer, programmes, SITE_URL, specSummary, UNIVERSITY, VERIFIED_ON, intake, AMITY_BASE, amityPath } from "@/content/programmes";
import QuickLeadForm from "@/components/QuickLeadForm";
import { otpChannel, otpEnabled } from "@/lib/otp";
import EligibilityCheck from "@/components/EligibilityCheck";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageEffects from "@/components/PageEffects";
import StickyBar from "@/components/StickyBar";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import SpecPicker from "@/components/SpecPicker";
import WhyAmity from "@/components/WhyAmity";
import Offer from "@/components/Offer";
import CompareOthers, { degreeOf } from "@/components/CompareOthers";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/amity/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) return {};
  const label = p.abbr ?? p.short;
  const long = `Amity Online ${label} fees, EMI and eligibility`;
  const title = `Success Mentorix: ${long} (independent counselling)`;
  const description = `Amity Online ${p.short}: ${p.years} years, ${inr(p.oneTime)} paid once or no-cost EMI from ${inr(p.emi.instalment)} a month. ${p.eligibility} Free, independent counselling.`;
  return {
    title: { absolute: title },
    description: description.length > 160 ? description.slice(0, 157).replace(/\s+\S*$/, "") + "…" : description,
    alternates: { canonical: amityPath(p.slug) },
    openGraph: { title, description, url: `${SITE_URL}${amityPath(p.slug)}`, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Amity University Online degrees with fees and EMI" }] },
  };
}


export default async function ProgrammePage({ params }: PageProps<"/amity/[slug]">) {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) notFound();

  const faqs = faqsFor(p);
  const related = p.related.map((r) => bySlug[r]).filter(Boolean);
  const isPG = p.level === "PG";
  const formProgramme = { slug: p.slug, short: p.short, level: p.level, specialisations: p.specialisations };
  const steps = [
    { t: "Select your programme", d: p.specialisations ? "Choose your specialisation with your counsellor." : "Confirm the programme fits your goal." },
    { t: "Complete your application", d: "Fill the form on Amity's official admission portal." },
    { t: "Pay your programme fee", d: "Once, yearly, per semester or no-cost EMI." },
    { t: "Submit and register", d: "Amity checks your documents and registers you." },
    { t: "Receive enrolment details", d: "Amity sends your enrolment details and start date." },
  ];

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <PageEffects />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: `${p.name} (${p.short}), online`,
            description: p.summary,
            url: `${SITE_URL}${amityPath(p.slug)}`,
            educationalCredentialAwarded: p.name,
            provider: { "@type": "CollegeOrUniversity", name: UNIVERSITY, sameAs: "https://amityonline.com" },
            offers: [{ "@type": "Offer", category: "Paid", price: p.oneTime, priceCurrency: "INR", url: `${SITE_URL}${amityPath(p.slug)}` }],
            hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `P${p.years}Y` },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Amity Online programmes", item: `${SITE_URL}${AMITY_BASE}/` },
              { "@type": "ListItem", position: 2, name: `Online ${p.short}`, item: `${SITE_URL}${amityPath(p.slug)}` },
            ],
          },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
      <SiteHeader />

      <main id="main">
        {/* Hero card */}
        <section className="container hero-wrap" data-hero aria-labelledby="hero-h">
          <div className="hero-card">
            <div className="hero-card__copy">
              <p className="hero-card__kicker">{isPG ? "Postgraduate programme" : "Undergraduate programme"}, {p.years} years</p>
              <h1 id="hero-h" className="hero-card__h">
                {"Free counselling for the "}
                <mark className="hl">Online {p.abbr ?? p.short}</mark>
                {" at Amity University Online"}
              </h1>
              <a className="pillbtn pillbtn--gold pillbtn--lg" href="#fees">Check fees and EMI <Icon name="arrow" size={18} /></a>
              <ul className="badges">
                <li><span className="badges__ic"><Icon name="shield" /></span><span><b>UGC-entitled</b><small>Recognised online degree</small></span></li>
                <li><span className="badges__ic"><Icon name="rupee" /></span><span><b>No-cost EMI</b><small>From {inr(p.emi.instalment)} a month</small></span></li>
                <li><span className="badges__ic"><Icon name="laptop" /></span><span><b>100% online</b><small>Study from anywhere</small></span></li>
              </ul>
<p className="intakeline">
                <Icon name="calendar" size={16} />
                <span>Next session: <b>{intake.session}</b>.{" "}
                  {intake.lastDateToApply ? (
                    <Offer endsAt={intake.lastDateToApply} fallback={<>Your counsellor confirms the last date to apply.</>}>Apply by <b>{intake.lastDateLabel}</b>.</Offer>
                  ) : (
                    <>Admissions open; your counsellor confirms the last date to apply.</>
                  )}
                </span>
              </p>
              <Offer endsAt={offer.endsAt}>
                <p className="offerpill">{offer.headline}{offer.endsLabel ? `, ends ${offer.endsLabel}` : ""}</p>
              </Offer>
              <p className="okpill"><Icon name="check" size={18} /> Free admission counselling, no charges</p>
            </div>
            <div className="hero-card__form" id="enquire">
              <QuickLeadForm otp={otpEnabled()} otpVia={otpChannel()}
                programme={formProgramme}
                heading={`Get free counselling for Online ${p.abbr ?? p.short}`}
                subheading="Know your exact fee, eligibility and the next session date."
                bullets={["No-cost EMI options", "Fees from the university", "UGC-entitled degree", "Free, no-obligation call"]}
              />
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="container sec" aria-labelledby="ov-h" data-reveal>
          <div className="overview">
            <div className="overview__text">
              <h2 id="ov-h" className="sec__h">About the Amity Online {p.short}</h2>
              <p>{p.summary}</p>
              <p className="muted">{p.forWhom}</p>
            </div>
            <dl className="overview__stats">
              <div><dt><Icon name="calendar" size={20} /> Duration</dt><dd>{p.years} years</dd><small>{p.years * 2} semesters</small></div>
              <div><dt><Icon name="rupee" size={20} /> Pay once</dt><dd>{inr(p.oneTime)}</dd><small>List fee {inr(p.listPrice)}</small></div>
              <div><dt><Icon name="clock" size={20} /> No-cost EMI</dt><dd>{inr(p.emi.instalment)}</dd><small>a month, {p.emi.months} months</small></div>
              <div><dt><Icon name="laptop" size={20} /> Mode</dt><dd>Online</dd><small>Study from anywhere</small></div>
            </dl>
          </div>
        </section>

        {/* Specialisations */}
        {p.specialisations && (
          <section className="container sec" id="specialisations" aria-labelledby="sp-h" data-reveal>
            <div className="spec-panel">
              <div className="spec-panel__head">
                <h2 id="sp-h" className="sec__h">Choose from {specSummary(p)}</h2>
                <p className="muted">Tap one to see it in your plan, then ask a counsellor about it.</p>
              </div>
              <SpecPicker slug={p.slug} short={p.short} years={p.years} emi={inr(p.emi.instalment)} specialisations={p.specialisations} />
            </div>
          </section>
        )}

        {/* Fees */}
        <section className="container sec" id="fees" aria-labelledby="fee-h" data-reveal>
          <h2 id="fee-h" className="sec__h">Amity Online {p.abbr ?? p.short} fee structure and EMI options</h2>
          <Offer endsAt={offer.endsAt} fallback={<p className="offer-note"><span className="offer-note__tag">{intake.session}</span> <span>Admissions are open for the {intake.session} session. Your counsellor confirms the last date to apply and any current Amity scholarship.</span></p>}>
            <p className="offer-note"><span className="offer-note__tag">Scholarship</span> <span><b>{offer.headline}</b>{offer.endsLabel ? ` when you apply by ${offer.endsLabel}` : ` for the ${intake.session} session`}. Your counsellor confirms how it applies to your payment plan.</span></p>
          </Offer>
          <div className="fees-grid">
            <div className="fee-card fee-card--gold">
              <span className="fee-card__label">One-time payment</span>
              <span className="fee-card__amt">{inr(p.oneTime)}</span>
              <span className="fee-card__note">Lowest total. You save {inr(p.listPrice - p.oneTime)}.</span>
            </div>
            <div className="fee-card fee-card--blue">
              <span className="fee-card__label">Per semester</span>
              <span className="fee-card__amt">{inr(p.semester)}</span>
              <span className="fee-card__note">{p.years * 2} payments, total {inr(p.listPrice)}.</span>
            </div>
            <div className="fee-card fee-card--violet">
              <span className="fee-card__label">Per year</span>
              <span className="fee-card__amt">{inr(p.annual.instalment)}</span>
              <span className="fee-card__note">{p.years} payments, total {inr(p.annual.effective)}.</span>
            </div>
            <div className="fee-card fee-card--green fee-card--tall">
              <span className="fee-card__label">{p.emi.months} months no-cost EMI</span>
              <span className="fee-card__amt">{inr(p.emi.instalment)}<small>/month</small></span>
              <span className="fee-card__note">0% interest, total {inr(p.emi.effective)}.</span>
              <a className="pillbtn pillbtn--green" href="#enquire">Ask about EMI</a>
            </div>
          </div>
          <p className="source">Fees as listed on <a href={p.officialUrl} target="_blank" rel="noopener noreferrer">amityonline.com</a> on {longDate(VERIFIED_ON)}. Fees and offers can change between sessions.</p>
        </section>

        {/* Eligibility */}
        <section className="container sec" id="eligibility" aria-labelledby="el-h" data-reveal>
          <div className="elig-panel">
            <div className="elig-panel__rule">
              <h2 id="el-h" className="sec__h">Eligibility for the online {p.short}</h2>
              <ul className="ticks">
                <li><Icon name="check" size={20} /> {p.eligibility}</li>
                {p.eligibilityNote && <li><Icon name="check" size={20} /> {p.eligibilityNote}</li>}
              </ul>
            </div>
            <div className="elig-panel__check">
              <h3 className="elig-panel__h3">Check in one tap</h3>
              <EligibilityCheck slug={p.slug} rule={p.eligibility} options={eligibilityOptions(p)} />
            </div>
          </div>
        </section>

        {/* Independent comparison */}
        {degreeOf(p.slug) && <CompareOthers degree={degreeOf(p.slug)!} />}

        {/* What Amity says */}
        <WhyAmity />

        {/* Admission process */}
        <section className="container sec" aria-labelledby="ad-h" data-reveal>
          <h2 id="ad-h" className="sec__h">Admission process for the online {p.short}</h2>
          <ol className="process">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span className="process__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <b>{s.t}</b>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="process__help">Your Success Mentorix counsellor guides you through every step on a call, free.</p>
        </section>

        {/* FAQ */}
        <section className="container sec" id="questions" aria-labelledby="fq-h" data-reveal>
          <h2 id="fq-h" className="sec__h">Frequently asked questions</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="container sec" aria-labelledby="rl-h" data-reveal>
            <h2 id="rl-h" className="sec__h">Students also look at</h2>
            <ul className="prog-cards">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link className="prog-card" href={amityPath(r.slug)}>
                    <span className="prog-card__lvl">{r.level === "PG" ? "After graduation" : "After 12th"}</span>
                    <span className="prog-card__name">Online {r.short}</span>
                    <span className="prog-card__meta">{r.years} years, EMI from {inr(r.emi.instalment)}/month</span>
                    <span className="prog-card__go">View programme <Icon name="arrow" size={16} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Second form */}
        <section className="container sec" aria-labelledby="cta-h">
          <div className="cta-card">
            <div className="cta-card__copy">
              <h2 id="cta-h" className="sec__h sec__h--light">Your next career move starts here</h2>
              <p>Talk to a counsellor about the online {p.short}: your exact fee, your eligibility and the next session date. Free, with no obligation.</p>
            </div>
            <QuickLeadForm otp={otpEnabled()} otpVia={otpChannel()} programme={formProgramme} heading={`Enquire about the Online ${p.abbr ?? p.short}`} submitLabel="Request a call back" />
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyBar message={`Hi, I'd like the fee details for the Amity Online ${p.short}.`} />
    </>
  );
}
