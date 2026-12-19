import Image from "next/image";
import Link from "next/link";
import { phoneDisplay, SITE } from "@/content/site";
import HeaderMenus from "./HeaderMenus";
import MobileMenu from "./MobileMenu";
import CompareCount from "./CompareCount";
import { degreeMenu, universityMenu } from "./nav";
import { Chevron } from "./icons";
import ProgrammeSearch from "./ProgrammeSearch";
import { searchIndex } from "./searchIndex";

export default function SiteHeader() {
  const degrees = degreeMenu();
  const unis = universityMenu();
  const pg = degrees.filter((d) => d.level === "PG");
  const ug = degrees.filter((d) => d.level === "UG");
  const col = (title: string, items: typeof degrees) => (
    <div>
      <h2>{title}</h2>
      <ul>
        {items.map((d) => (
          <li key={d.key}>
            <Link href={d.href}>
              <strong>Online {d.short}</strong>
              <em className="num">{d.from}</em>
              <span>{d.count} {d.count === 1 ? "university" : "universities"}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <header className="sm-header">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap sm-header__bar">
        <Link className="sm-brand" href="/" aria-label="Success Mentorix home">
          <Image src="/brand/successmentorix-logo.png" alt="" width={44} height={45} priority />
          <span className="cs-word"><span>Success</span><b>Mentorix</b><small>.com</small></span>
        </Link>
        <HeaderMenus>
          <details className="sm-menu">
            <summary>Explore Programs <Chevron /></summary>
            <div className="sm-mega">
              {col("After graduation", pg)}
              {col("After 12th", ug)}
              <div className="sm-mega__all">
                <Link className="link" href="/courses">All programmes and fees</Link>
                <Link className="link" href="/top-universities">Top universities</Link>
                <Link className="link" href="/college-predictor">Find your fit</Link>
              </div>
            </div>
          </details>
          <details className="sm-menu">
            <summary>Top Universities <Chevron /></summary>
            <div className="sm-mega sm-mega--unis">
              <div>
                <h2>UGC-DEB entitled universities</h2>
                <ul>
                  {unis.map((u) => (
                    <li key={u.slug}>
                      <Link href={u.href}>
                        <strong>{u.name}</strong>
                        <em className="num">{u.from}</em>
                        <span>{u.naac}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sm-mega__all">
                <Link className="link" href="/universities">Compare all universities</Link>
              </div>
            </div>
          </details>
          <Link href="/college-predictor" className="cs-fit"><span className="cs-fit__tag">Free tool</span><span className="cs-fit__label"><span aria-hidden="true">✦</span> Find your fit</span></Link>
          <Link href="/compare" className="sm-compare-link cs-hide">Compare <CompareCount /></Link>
        </HeaderMenus>
        <div className="sm-header__actions">
          <div className="cs-search">
            <span className="cs-search__tag">Instant</span>
            <ProgrammeSearch items={searchIndex()} label="Search programmes and universities" />
          </div>
          <a className="cs-headset" href={`tel:+${SITE.phone}`} aria-label={`Talk to a counsellor: call ${phoneDisplay()}`}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /><path d="M19 19c0 1.5-1.5 2.5-4 2.5h-2" /></svg>
          </a>
          <MobileMenu
            degrees={degrees.map((d) => ({ href: d.href, label: `Online ${d.short}`, meta: d.from }))}
            unis={unis.map((u) => ({ href: u.href, label: u.name, meta: u.naac }))}
            links={[
              { href: "/compare", label: "Compare universities" },
              { href: "/courses", label: "All programmes" },
              { href: "/about", label: "About us" },
              { href: "/contact", label: "Contact" },
            ]}
          />
        </div>
      </div>
    </header>
  );
}
