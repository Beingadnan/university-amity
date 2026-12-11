"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { bySlug, counsellor } from "@/content/programmes";

export default function ThanksBody() {
  const sp = useSearchParams();
  const p = bySlug[sp.get("p") || ""];
  const wa = counsellor.whatsapp ? `https://wa.me/${counsellor.whatsapp}` : "";
  return (
    <div className="container thanks__box">
      <h1 className="display display--s">Request received</h1>
      <p className="lead-text">
        A {counsellor.company} counsellor will call you within 15 minutes, {counsellor.hours}, with the exact fee{p ? ` for the Amity Online ${p.short}` : ""} and your next steps.
      </p>
      <p className="thanks__note">Calls come from an Indian mobile number. Keep your phone close.</p>
      <div className="actions">
        {wa && <a className="btn btn--primary" href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>}
        <Link className="btn btn--line" href={p ? `/${p.slug}` : "/"}>{p ? `Back to the ${p.short}` : "Back to programmes"}</Link>
      </div>
    </div>
  );
}
