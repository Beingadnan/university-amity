"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { bySlug, counsellor, inr, offer, AMITY_BASE } from "@/content/programmes";
import Icon from "./Icon";
import Offer from "./Offer";

export default function ThanksBody() {
  const sp = useSearchParams();
  const p = bySlug[sp.get("p") || ""];
  const wa = counsellor.whatsapp ? `https://wa.me/${counsellor.whatsapp}` : "";

  return (
    <div className="thanks__box">
      <div className="thanks__top">
        <span className="thanks__brand"><Image src="/brand/successmentorix-logo.png" alt="" width={40} height={41} className="thanks__smlogo" /><b>Success Mentorix</b></span>
        <span className="thanks__tick" aria-hidden="true"><Icon name="check" size={28} /></span>
        <h1 className="thanks__h">Request received</h1>
        <p className="thanks__sub">
          A {counsellor.company} counsellor will call you within 15 minutes, {counsellor.hours}.
        </p>
      </div>

      <div className="thanks__body">
        {p && (
          <div className="thanks__pick">
            <span className="thanks__tile" aria-hidden="true">{p.short.split(" ")[0]}</span>
            <div>
              <p className="thanks__label">You enquired about</p>
              <p className="thanks__prog">Online {p.short}</p>
              <p className="thanks__meta">{p.years} years, EMI from {inr(p.emi.instalment)}/month</p>
            </div>
          </div>
        )}

        <h2 className="thanks__h2">What happens next</h2>
        <ol className="thanks__steps">
          <li>
            <b>Your counsellor calls you</b>
            <span>From an Indian mobile number. Keep your phone close.</span>
          </li>
          <li>
            <b>Exact fee and eligibility</b>
            <span>We confirm your fee, payment plan and documents{p ? ` for the ${p.short}` : ""}.</span>
          </li>
          <li>
            <b>Apply through the university&rsquo;s official admission channel</b>
            <span>You pay your fee to the university directly. Counselling stays free.</span>
          </li>
        </ol>

        <Offer endsAt={offer.endsAt}>
          <p className="thanks__offer">
            <span>Scholarship</span> Ask your counsellor about the {offer.headline}{offer.endsLabel ? `, open until ${offer.endsLabel}` : ` for the ${offer.session} session`}.
          </p>
        </Offer>

        <div className="thanks__actions">
          {wa && (
            <a className="pillbtn pillbtn--gold" href={wa} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> Message us on WhatsApp
            </a>
          )}
          <Link className="pillbtn pillbtn--line" href={p ? `/${p.slug}` : "/"}>
            {p ? `Back to the ${p.short}` : "Back to programmes"}
          </Link>
          <Link className="thanks__link" href={`${AMITY_BASE}/fees`}>See all fees</Link>
        </div>
      </div>
    </div>
  );
}
