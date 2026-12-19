import Link from "next/link";
import type { Metadata } from "next";
import { DEGREES, programmes, SITE, universities } from "@/content/site";
import { HOME_OFFICE_PHOTO } from "@/components/site/photos";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "About us", description: "Success Mentorix is an independent education counselling company comparing UGC-DEB entitled online degrees on published fees.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "About us" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Independent counselling for online degrees" lead="We help students and working professionals choose a UGC-DEB entitled online degree on published fees and accreditation, then apply through the university's own channel." facts={[["Universities compared", String(universities.length)], ["Degrees", String(DEGREES.length)], ["Programmes", String(programmes.length)], ["Cost to students", "₹0"]]} photo={HOME_OFFICE_PHOTO} />
      <div className="wrap textpage">
        <section className="block">
          <h2>Who we are</h2>
          <p>{SITE.statement}</p>
        </section>
        <section className="block">
          <h2>How we work</h2>
          <ul className="ticks">
            <li>Published figures only. Every fee and accreditation on this site is the university&rsquo;s own published figure, with the date we checked it.</li>
            <li>Entitled universities only. We list programmes from universities that are UGC-DEB entitled for online mode.</li>
            <li>Free for students. {SITE.howPaid}</li>
            <li>You apply with the university. Applications and fee payments go through the university&rsquo;s official admission channel, never through us.</li>
          </ul>
        </section>
        <section className="block">
          <h2>Company details</h2>
          <dl className="card__rows glossary">
            <div><dt>Legal name</dt><dd>{SITE.legalName}</dd></div>
            <div><dt>Trading as</dt><dd>Success Mentorix</dd></div>
            <div><dt>CIN</dt><dd>{SITE.cin}</dd></div>
            <div><dt>GSTIN</dt><dd>{SITE.gstin}</dd></div>
            <div><dt>{SITE.office.label}</dt><dd>{SITE.office.address}</dd></div>
            <div><dt>Registered office</dt><dd>{SITE.registeredOffice}</dd></div>
            <div><dt>Contact</dt><dd><Link className="link" href="/contact">Phone, WhatsApp and email</Link></dd></div>
          </dl>
        </section>
      </div>
      <CtaBand />
    </>
  );
}
