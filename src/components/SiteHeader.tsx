import Image from "next/image";
import Offer from "./Offer";
import { offer } from "@/content/programmes";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <>
      <div className="announce">
        <Offer endsAt={offer.endsAt} fallback={<p>Admissions open for the {offer.session} session. Counselling is free.</p>}>
          <p>Get {offer.headline}.<span className="announce__more"> Admissions open for the {offer.session} session.</span> {offer.endsLabel ? <span className="announce__tag">Ends {offer.endsLabel}</span> : <span className="announce__tag">Apply now</span>}</p>
        </Offer>
      </div>
      <header className="hdr">
        <div className="container hdr__row">
          <Link className="hdr__brand" href="/" aria-label="Amity University Online admissions, home">
            <Image src="/brand/amity-university-online.svg" alt="Amity University Online" width={146} height={48} priority unoptimized className="hdr__logo" />
          </Link>
          <nav className="hdr__nav" aria-label="Main">
            <Link href="/#programmes">Programmes</Link>
            <Link href="/fees">Fees</Link>
          </nav>
          <a className="pillbtn pillbtn--gold hdr__cta" href="#enquire">Get free counselling</a>
        </div>
      </header>
    </>
  );
}
