import Link from "next/link";
import { counsellor, longDate, OFFICIAL_SITE, programmes, UNIVERSITY, VERIFIED_ON } from "@/content/programmes";

export default function SiteFooter({ credit }: { credit?: { label: string; href: string; licence: string } }) {
  const pg = programmes.filter((p) => p.level === "PG");
  const ug = programmes.filter((p) => p.level === "UG");
  return (
    <footer className="foot">
      <div className="container foot__grid">
        <nav className="foot__col" aria-label="Postgraduate programmes">
          <h2 className="foot__h">After graduation</h2>
          <ul>{pg.map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>Online {p.abbr ?? p.short}</Link></li>)}</ul>
        </nav>
        <nav className="foot__col" aria-label="Undergraduate programmes">
          <h2 className="foot__h">After 12th</h2>
          <ul>{ug.map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>Online {p.abbr ?? p.short}</Link></li>)}</ul>
        </nav>
        <div className="foot__col">
          <h2 className="foot__h">Useful</h2>
          <ul>
            <li><Link href="/fees">All fees in one table</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><a href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer">Official Amity Online website</a></li>
            <li><a href={counsellor.site} target="_blank" rel="noopener noreferrer">{counsellor.company}</a></li>
          </ul>
        </div>
      </div>
      <div className="container foot__about">
        <h2 className="foot__h">About this website</h2>
        <p>
          This website is run by {counsellor.company}, an admission counselling partner of {UNIVERSITY}. It is not the official {UNIVERSITY} website. Programme facts and fees were checked against amityonline.com on {longDate(VERIFIED_ON)}; fees and offers can change between sessions, and the official website and admission portal are final. {UNIVERSITY} may ask us to change or remove this content. Counselling is free; you pay programme fees to the university directly.
        </p>
        {credit && (
          <p className="foot__credit">
            Photographs: <a href={credit.href} target="_blank" rel="noopener noreferrer">{credit.label}</a> ({credit.licence}).
          </p>
        )}
        <p className="foot__copy">&copy; {VERIFIED_ON.slice(0, 4)} {counsellor.company}</p>
      </div>
    </footer>
  );
}
