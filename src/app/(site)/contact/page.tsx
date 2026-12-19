import type { Metadata } from "next";
import { phoneDisplay, SITE } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import JsonLd from "@/components/JsonLd";
import { courseOptions, universityOptions } from "@/components/site/leadOptions";

export const metadata: Metadata = { title: "Contact us", description: "Call, WhatsApp or email a Success Mentorix counsellor. Free for students.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Contact" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Talk to a counsellor" lead="Questions about eligibility, accreditation or paying in instalments? Reach us any way you like. Counselling is free." disclaimer={false} />
      <div className="wrap layout contact">
        <div>
          <section className="block">
            <h2>Ways to reach us</h2>
            <div className="grid grid--2">
              <a className="card card--link" href={`tel:+${SITE.phone}`}><h3>Call</h3><p className="card__meta num">{phoneDisplay()}</p></a>
              <a className="card card--link" href={`https://wa.me/${SITE.phone}`}><h3>WhatsApp</h3><p className="card__meta num">{phoneDisplay()}</p></a>
              <a className="card card--link" href={`mailto:${SITE.email}`}><h3>Email</h3><p className="card__meta">{SITE.email}</p></a>
              <div className="card"><h3>Hours</h3><p className="card__meta">{SITE.hours}</p></div>
            </div>
          </section>
          <section className="block">
            <h2>Company details</h2>
            <dl className="card__rows glossary">
              <div><dt>Legal name</dt><dd>{SITE.legalName} (trading as Success Mentorix)</dd></div>
              <div><dt>{SITE.office.label}</dt><dd>{SITE.office.address} <a className="link" href={SITE.office.map}>Open in Maps</a></dd></div>
              <div><dt>Registered office</dt><dd>{SITE.registeredOffice}</dd></div>
              <div><dt>CIN</dt><dd>{SITE.cin}</dd></div>
              <div><dt>GSTIN</dt><dd>{SITE.gstin}</dd></div>
            </dl>
            <p className="card__meta adm-note">We are an independent counselling company, not a university. We never collect programme fees.</p>
          </section>
        </div>
        <aside className="layout__aside">
          <LeadForm id="enquire" title="Send us your question" intro="A counsellor calls you back during working hours." courses={courseOptions} universities={universityOptions} />
        </aside>
      </div>
    </>
  );
}
