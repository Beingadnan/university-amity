import Image from "next/image";
import Link from "next/link";
import { compares, phoneDisplay, SHORT, SITE } from "@/content/site";
import { degreeMenu, universityMenu } from "./nav";

/** Footer laid out like CollegeSathi's: brand and expert line, two link groups, then four programme columns. */
export default function SiteFooter() {
  const degrees = degreeMenu();
  const unis = universityMenu();
  const pg = degrees.filter((d) => d.level === "PG");
  const ug = degrees.filter((d) => d.level === "UG");
  const pairLabel = (slug: string) => slug.split("-vs-").map((s) => SHORT[s] ?? s).join(" vs ");
  return (
    <footer className="sm-footer cs-footer">
      <div className="wrap">
        <div className="cs-footer__top">
          <div className="cs-footer__brand">
            <Link className="sm-brand" href="/" aria-label="Success Mentorix home">
              <Image src="/brand/successmentorix-logo.png" alt="" width={40} height={41} />
              <span className="cs-word cs-word--light"><span>Success</span><b>Mentorix</b></span>
            </Link>
            <a className="cs-expert" href={`tel:+${SITE.phone}`}>
              <span className="cs-expert__tag">Talk to an expert</span>
              <span className="num">{phoneDisplay()}</span>
            </a>
            <a className="cs-footer__mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div className="cs-footer__group">
            <h2>About the Company</h2>
            <ul className="cs-footer__cols">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/top-universities">Top Online Universities</Link></li>
              <li><Link href="/career-counselling">Free Counselling</Link></li>
              <li><Link href="/scholarship">Scholarship</Link></li>
              <li><Link href="/collaborate">Partner With Us</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/question-answer">Ask Any Question</Link></li>
              <li><Link href="/blogs">Guides</Link></li>
            </ul>
          </div>
          <div className="cs-footer__group">
            <h2>Tools</h2>
            <ul className="cs-footer__cols">
              <li><Link href="/cgpa-to-percentage-calculator">CGPA Calculator</Link></li>
              <li><Link href="/roi-calculator">ROI Calculator</Link></li>
              <li><Link href="/college-predictor">Find Your Fit</Link></li>
              <li><Link href="/compare">Compare Universities</Link></li>
              <li><Link href="/find-programs">Program Finder</Link></li>
              <li><Link href="/courses">All Programs</Link></li>
            </ul>
          </div>
        </div>
        <div className="cs-footer__lists">
          <div>
            <h2>Popular PG Programs</h2>
            <ul>{pg.map((d) => <li key={d.key}><Link href={d.href}>Online {d.short}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Trending UG Programs</h2>
            <ul>{ug.map((d) => <li key={d.key}><Link href={d.href}>Online {d.short}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Online Universities</h2>
            <ul>{unis.map((u) => <li key={u.slug}><Link href={u.href}>{u.name}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Popular Comparisons</h2>
            <ul>{compares.slice(0, 6).map((c) => <li key={c.slug}><Link href={`/compare/${c.slug}`}>{pairLabel(c.slug)}</Link></li>)}</ul>
          </div>
        </div>
        <div className="cs-footer__legal">
          <p className="cs-footer__policies"><Link href="/disclaimer">Disclaimer</Link> / <Link href="/terms">Terms and Conditions</Link> / <Link href="/privacy">Privacy Policy</Link> / <Link href="/refund">Refund Policy</Link> / <Link href="/sitemap">Sitemap</Link></p>
          <p>{SITE.statement}</p>
          <p>{SITE.howPaid} Fees are as published by each university when we last checked; confirm them on the university&rsquo;s official website before you pay.</p>
          <p className="cs-footer__ids">{SITE.office.label}: {SITE.office.address}. Registered office: {SITE.registeredOffice}. CIN {SITE.cin}. GSTIN {SITE.gstin}. {SITE.hours}.</p>
          <p className="cs-footer__copy">&copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
