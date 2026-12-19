import Image from "next/image";
import Link from "next/link";
import { counsellor, longDate, OFFICIAL_SITE, programmes, UNIVERSITY, VERIFIED_ON, AMITY_BASE, amityPath } from "@/content/programmes";
import Icon from "./Icon";

export default function SiteFooter({ credit }: { credit?: { label: string; href: string; licence: string } }) {
  const pg = programmes.filter((p) => p.level === "PG");
  const ug = programmes.filter((p) => p.level === "UG");
  const tel = counsellor.phone ? `tel:+${counsellor.phone}` : "";
  const wa = counsellor.whatsapp ? `https://wa.me/${counsellor.whatsapp}` : "";
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot__cta">
          <p className="foot__big">Your online degree starts with one free call.</p>
          <a className="pillbtn pillbtn--gold pillbtn--lg" href="#enquire">
            Get free counselling <Icon name="arrow" size={18} />
          </a>
        </div>

        <div className="foot__grid">
          <div className="foot__brand">
            <p className="foot__name">
              <span className="foot__logo"><Image src="/brand/successmentorix-logo.png" alt="" width={47} height={48} /></span>
              {counsellor.company}
            </p>
            <p className="foot__lead">Free counselling by {counsellor.company}, an independent education counselling company. We do not claim direct affiliation with {UNIVERSITY}.</p>
            <p>
              This website is run by {counsellor.company}. It is not the official {UNIVERSITY} website. Programme facts and fees were checked against amityonline.com on {longDate(VERIFIED_ON)}; fees and offers can change between sessions, and the official website and admission portal are final. {UNIVERSITY} may ask us to change or remove this content. Counselling is free; you pay programme fees to the university directly.
            </p>
            {(tel || wa) && (
              <p className="foot__contact">
                {tel && <a href={tel}><Icon name="phone" size={16} /> Call a counsellor</a>}
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} /> WhatsApp</a>}
              </p>
            )}
          </div>
          <nav className="foot__col" aria-label="Postgraduate programmes">
            <h2 className="foot__h">After graduation</h2>
            <ul>{pg.map((p) => <li key={p.slug}><Link href={amityPath(p.slug)}>Online {p.abbr ?? p.short}</Link></li>)}</ul>
          </nav>
          <nav className="foot__col" aria-label="Undergraduate programmes">
            <h2 className="foot__h">After 12th</h2>
            <ul>{ug.map((p) => <li key={p.slug}><Link href={amityPath(p.slug)}>Online {p.abbr ?? p.short}</Link></li>)}</ul>
          </nav>
          <nav className="foot__col" aria-label="Useful links">
            <h2 className="foot__h">Useful</h2>
            <ul>
              <li><Link href={`${AMITY_BASE}/fees`}>All fees in one table</Link></li>
              <li><Link href={`${AMITY_BASE}#finder`}>Find your degree</Link></li>
              <li><a href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer">Official Amity Online website</a></li>
              <li><a href={counsellor.site} target="_blank" rel="noopener noreferrer">{counsellor.company}</a></li>
            </ul>
          </nav>
        </div>

        {credit && (
          <p className="foot__credit">
            Photographs: <a href={credit.href} target="_blank" rel="noopener noreferrer">{credit.label}</a> ({credit.licence}).
          </p>
        )}

        <div className="foot__bar">
          <p>&copy; {VERIFIED_ON.slice(0, 4)} {counsellor.legalName || counsellor.company}{counsellor.legalName ? <> (trading as {counsellor.company})</> : null}{counsellor.gstin ? <> · GSTIN {counsellor.gstin}</> : null}</p>
          <ul>
            <li><Link href={`${AMITY_BASE}/about`}>About us</Link></li>
            <li><Link href={`${AMITY_BASE}/contact`}>Contact</Link></li>
            <li><Link href={`${AMITY_BASE}/privacy`}>Privacy policy</Link></li>
            <li><Link href={`${AMITY_BASE}/terms`}>Terms of use</Link></li>
            <li>Fees checked {longDate(VERIFIED_ON)}</li>
          </ul>
        </div>
      </div>
      <p className="foot__mark" aria-hidden="true">{counsellor.company}</p>
    </footer>
  );
}
