import type { Metadata } from "next";
import Link from "next/link";
import { amityFacts, counsellor, inr, offer, programmes, SITE_URL, specCounts, UNIVERSITY, type Programme, AMITY_BASE, amityPath } from "@/content/programmes";
import Offer from "@/components/Offer";
import QuickLeadForm from "@/components/QuickLeadForm";
import { otpChannel, otpEnabled } from "@/lib/otp";
import ProgrammeFinder from "@/components/ProgrammeFinder";
import ProgrammeShelf, { type ShelfCard, type ShelfGroup } from "@/components/ProgrammeShelf";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageEffects from "@/components/PageEffects";
import StickyBar from "@/components/StickyBar";
import JsonLd from "@/components/JsonLd";
import WhyAmity from "@/components/WhyAmity";
import CounsellorSteps from "@/components/CounsellorSteps";
import Icon from "@/components/Icon";

const lowestEmi = Math.min(...programmes.map((p) => p.emi.instalment));
const cheapest = [...programmes].sort((a, b) => a.oneTime - b.oneTime)[0];

export const metadata: Metadata = {
  title: { absolute: `Amity Online Courses 2026: All ${programmes.length} Degrees, Fees and EMI | Success Mentorix` },
  description: `Every Amity University Online degree compared: MBA, MCA, BBA, BCA, B.Com, BA and more. Real fees, EMI from ${inr(lowestEmi)} a month and free counselling.`,
  alternates: { canonical: AMITY_BASE },
};

const homeFaqs = [
  { q: "Is an Amity University Online degree valid?", a: "Amity University Online is entitled by the UGC to award online degrees, which Amity states are equivalent to on-campus degrees. It is also accredited by WASC in the USA and QAA in the UK, and its degrees are recognised by WES." },
  { q: "Which Amity online course has the lowest fee?", a: `The online ${cheapest.short} and BA, at ${inr(cheapest.oneTime)} paid once, or ${inr(cheapest.emi.instalment)} a month on no-cost EMI.` },
  { q: "Can I pay Amity Online fees in EMI?", a: `Yes. Every programme on this site has a 24-month no-cost EMI at 0% interest, from ${inr(lowestEmi)} a month.` },
  { q: "Can I study while working?", a: "The programmes are taught online, so many students study alongside a job. Your counsellor can tell you how classes are scheduled for your programme." },
  { q: "Does Amity Online help with placements?", a: `Amity offers placement assistance: career coaches, an AI resume builder, mock interviews and job matching with ${amityFacts.hiringPartners}+ hiring partners. It is assistance, not a guaranteed job.` },
  { q: "Are you Amity University?", a: `No. This website is independently operated by SuccessMentorix Pvt. Ltd., an independent education counselling company, and is not the official ${UNIVERSITY} website. We do not claim direct affiliation with Amity University. Counselling is free, you complete admission through the university's authorized admission channels, and you pay fees to the university directly.` },
];

const tone: Record<Programme["family"], ShelfCard["tone"]> = {
  Management: "gold",
  Computing: "blue",
  Science: "teal",
  Commerce: "green",
  "Arts and media": "violet",
  Policy: "rose",
};
const emiMonths = Math.max(...programmes.map((p) => p.emi.months));

function toCard(p: Programme): ShelfCard {
  return {
    slug: p.slug,
    short: p.short,
    abbr: p.abbr ?? p.short,
    hook: p.hook,
    tone: tone[p.family],
    emi: inr(p.emi.instalment),
    perDay: inr(Math.round(p.emi.instalment / 30)),
    oneTime: inr(p.oneTime),
    listPrice: inr(p.listPrice),
    saving: inr(p.listPrice - p.oneTime),
    facts: [
      { label: "Duration", value: `${p.years} years, ${p.years * 2} semesters` },
      p.specialisations?.length
        ? { label: "Specialisations", value: specCounts(p).extras ? `${specCounts(p).core}, plus pathways` : `${specCounts(p).core} to choose from` }
        : { label: "Recognition", value: "UGC-entitled degree" },
      { label: "Payment", value: `${p.emi.months}-month EMI or by semester` },
    ],
  };
}

export default function Home() {
  const finder = programmes.map(({ slug, short, name, level, family, years, emi, oneTime }) => ({ slug, short, name, level, family, years, emi: emi.instalment, oneTime }));
  const choices = programmes.map(({ slug, short, level, specialisations }) => ({ slug, short, level, specialisations }));
  const shelf: ShelfGroup[] = [
    { id: "pg", label: "After graduation", cards: programmes.filter((p) => p.level === "PG").map(toCard) },
    { id: "ug", label: "After 12th", cards: programmes.filter((p) => p.level === "UG").map(toCard) },
  ];

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <PageEffects />
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "ItemList", name: "Amity University Online programmes", itemListElement: programmes.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${amityPath(p.slug)}`, name: `Amity Online ${p.short}` })) },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
      <SiteHeader />

      <main id="main">
        <section className="container hero-wrap" data-hero aria-labelledby="hero-h">
          <div className="hero-card">
            <div className="hero-card__copy">
              <p className="hero-card__kicker">{programmes.length} UGC-entitled online degrees</p>
              <h1 id="hero-h" className="hero-card__h">
                Independent counselling for <mark className="hl">Amity Online</mark> degrees, with fees upfront
              </h1>
              <a className="pillbtn pillbtn--gold pillbtn--lg" href="#programmes">Explore programmes <Icon name="arrow" size={18} /></a>
              <ul className="badges">
                <li><span className="badges__ic"><Icon name="cap" /></span><span><b>{programmes.length} programmes</b><small>After 12th or graduation</small></span></li>
                <li><span className="badges__ic"><Icon name="rupee" /></span><span><b>No-cost EMI</b><small>From {inr(lowestEmi)} a month</small></span></li>
                <li><span className="badges__ic"><Icon name="shield" /></span><span><b>UGC-entitled</b><small>WASC and QAA accredited</small></span></li>
              </ul>
<Offer endsAt={offer.endsAt}>
                <p className="offerpill">{offer.headline}{offer.endsLabel ? `, ends ${offer.endsLabel}` : `. Admissions open for the ${offer.session} session.`}</p>
              </Offer>
              <p className="okpill"><Icon name="check" size={18} /> Free admission counselling, no charges</p>
            </div>
            <div className="hero-card__form" id="enquire">
              <QuickLeadForm otp={otpEnabled()} otpVia={otpChannel()}
                choices={choices}
                heading="Get free counselling for Amity Online"
                subheading="Know your exact fee, eligibility and the next session date."
                bullets={["No-cost EMI options", "Fees from the university", "UGC-entitled degrees", "Free, no-obligation call"]}
              />
            </div>
          </div>
        </section>

        <section className="container sec" id="programmes" aria-labelledby="pr-h" data-reveal>
          <ProgrammeShelf
            groups={shelf}
            head={
              <div className="shelf-head">
                <h2 id="pr-h" className="sec__h">Amity Online programmes and fees</h2>
                <p className="muted">Fees as listed by Amity. Pay once and save, or spread it over {emiMonths} months.</p>
              </div>
            }
          />
          <p className="source"><Link href={`${AMITY_BASE}/fees`}>Compare every programme&rsquo;s payment plans in one table</Link></p>
        </section>

        <section className="container sec" id="finder" aria-labelledby="fd-h" data-reveal>
          <ProgrammeFinder
            programmes={finder}
            head={
              <div className="quiz__head">
                <h2 id="fd-h" className="sec__h sec__h--light">Not sure which degree fits you?</h2>
                <p>Answer two quick questions and see the Amity Online programmes that match, with their real fees.</p>
              </div>
            }
          />
        </section>

        <WhyAmity />

        <CounsellorSteps />

        <section className="container sec" id="questions" aria-labelledby="fq-h" data-reveal>
          <h2 id="fq-h" className="sec__h">Frequently asked questions</h2>
          <div className="faq">
            {homeFaqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="container sec" aria-labelledby="cta-h">
          <div className="cta-card">
            <div className="cta-card__copy">
              <h2 id="cta-h" className="sec__h sec__h--light">Your next career move starts here</h2>
              <p>A counsellor calls within 15 minutes, {counsellor.hours}, with your fee, your eligibility and the next session date.</p>
            </div>
            <QuickLeadForm otp={otpEnabled()} otpVia={otpChannel()} choices={choices} heading="Request a call back" submitLabel="Request a call back" />
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyBar message="Hi, I'd like fee details for an Amity Online programme." />
    </>
  );
}
