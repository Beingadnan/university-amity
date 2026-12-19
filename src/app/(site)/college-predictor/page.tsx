import Link from "next/link";
import type { Metadata } from "next";
import { degreeMeta, naacOf, programmes, SITE, universities, universityBySlug } from "@/content/site";
import { LOGO_UNIS } from "@/content/site/partners";
import { crumbsJsonLd } from "@/components/site/PageHero";
import FitFinder, { type FitProgramme } from "@/components/site/FitFinder";
import DegreeIcon from "@/components/site/DegreeIcon";
import { CsEnquiry } from "@/components/site/cs";
import JsonLd from "@/components/JsonLd";
import { PX } from "@/components/site/photos";

export const metadata: Metadata = { title: "Find your best-fit online degree", description: "Answer four questions and see every online programme that fits your level, subject and budget.", alternates: { canonical: "/college-predictor" } };

const LOGO = Object.fromEntries(LOGO_UNIS.filter((l) => l.page).map((l) => [l.page!.replace("/universities/", ""), l]));
const Tick = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;

export default function Page() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Find your fit" }];
  const data: FitProgramme[] = programmes.filter((p) => p.total).map((p) => {
    const d = degreeMeta[p.degree];
    const u = universityBySlug[p.university];
    const l = LOGO[u.slug];
    return {
      slug: p.slug, uniSlug: u.slug, uni: u.name, degree: p.degree, short: d.short, level: d.level, family: d.family,
      total: p.total!, emi: p.emiFrom, naac: naacOf(u) ?? "",
      save: p.fees.total && p.fees.oneTime ? p.fees.total - p.fees.oneTime : 0,
      logo: l ? { src: l.logo, w: l.w, h: l.h, dark: l.dark } : undefined,
    };
  });

  return (
    <div className="cg">
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />

      {/* 1. Hero */}
      <section className="cg-hero fp-hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb"><ol className="cg-crumbs">{crumbs.map((x) => <li key={x.label}>{x.href ? <Link href={x.href}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}</li>)}</ol></nav>
          <div className="fp-hero__grid">
            <div>
              <p className="cg-kicker"><DegreeIcon k="uni" size={18} /> Free tool</p>
              <h1 className="cg-hero__title fp-title">Find your best‑fit <em>online degree</em></h1>
              <p className="cg-hero__for">Answer 4 questions about your level, subject, budget and priority. See every programme that fits, with its published fee.</p>
            </div>
            <ul className="fp-trust" aria-label="About this tool">
              <li><Tick /> {data.length} programmes from {universities.length} UGC-DEB entitled universities</li>
              <li><Tick /> Fees as each university publishes them</li>
              <li><Tick /> No sign-up, no phone number</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. The tool */}
      <section className="fp-tool" aria-label="Find your fit">
        <div className="wrap"><FitFinder programmes={data} /></div>
      </section>

      {/* 3. How we match */}
      <section className="cg-sec cg-sec--alt" aria-labelledby="how-h">
        <div className="wrap">
          <div className="cg-head">
            <div>
              <p className="cg-kicker"><DegreeIcon k="elig" size={18} /> How the matching works</p>
              <h2 id="how-h" className="cg-title">No guesswork, <em>just your answers</em></h2>
            </div>
            <p className="cg-sub">The tool filters the programmes we list. It does not predict admission; each university decides that.</p>
          </div>
          <ol className="cg-steps fp-how">
            <li><b>Level</b><span>12th shows bachelor&apos;s degrees. Graduation shows master&apos;s degrees.</span></li>
            <li><b>Subject</b><span>Management, computing, commerce or arts narrows it to one degree.</span></li>
            <li><b>Budget</b><span>Programmes whose published total fee is above your limit drop out.</span></li>
            <li><b>Priority</b><span>Matches are sorted by lowest fee, or by NAAC grade and then fee.</span></li>
          </ol>
        </div>
      </section>

      {/* 4. Counsellor */}
      <CsEnquiry photo={PX.studentSmile} />
    </div>
  );
}
