import Image from "next/image";
import Offer from "./Offer";
import { offer, AMITY_BASE } from "@/content/programmes";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <>
      <p className="disclosure">Success Mentorix is an independent counselling service, not the official Amity University website. You apply and pay on amityonline.com.</p>
      <div className="announce">
        <Offer endsAt={offer.endsAt} fallback={<p>Admissions open for the {offer.session} session. Counselling is free.</p>}>
          <p>Get {offer.headline}.<span className="announce__more"> Admissions open for the {offer.session} session.</span> {offer.endsLabel ? <span className="announce__tag">Ends {offer.endsLabel}</span> : <span className="announce__tag">Apply now</span>}</p>
        </Offer>
      </div>
      <header className="hdr">
        <div className="container hdr__row">
          <Link className="hdr__brand hdr__brand--sm" href={AMITY_BASE} aria-label="Success Mentorix, admission counselling, home">
            <Image src="/brand/successmentorix-logo.png" alt="" width={44} height={45} priority className="hdr__smlogo" />
            <span className="hdr__smtext"><strong>Success Mentorix</strong><small>Independent admission counselling</small></span>
          </Link>
          <nav className="hdr__nav" aria-label="Main">
            <Link href={`${AMITY_BASE}#programmes`}>Programmes</Link>
            <Link href={`${AMITY_BASE}/fees`}>Fees</Link>
          </nav>
          <a className="pillbtn pillbtn--gold hdr__cta" href="#enquire">Get free counselling</a>
        </div>
      </header>
    </>
  );
}
