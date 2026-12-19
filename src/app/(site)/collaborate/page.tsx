import type { Metadata } from "next";
import Link from "next/link";
import { phoneDisplay, SITE } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "Partner with us", description: "Schools, coaching institutes and employers can refer learners to Success Mentorix for free, independent counselling on online degrees.", alternates: { canonical: "/collaborate" } };

export default function CollaboratePage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Partner with us" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Partner with us" lead="Schools, coaching institutes, HR teams and community groups can refer learners to us for free, independent counselling on online degrees." disclaimer={false} />
      <div className="wrap textpage">
        <section className="block">
          <h2>Who this is for</h2>
          <ul className="ticks">
            <li>Coaching institutes and schools whose students ask about online degrees after 12th or graduation.</li>
            <li>Employers and HR teams supporting staff who want to study while working.</li>
            <li>Community groups and alumni networks.</li>
          </ul>
        </section>
        <section className="block">
          <h2>What we offer</h2>
          <ul className="ticks">
            <li>Free counselling sessions for your learners, in person or online.</li>
            <li>Plain comparisons of published fees and accreditation across universities.</li>
            <li>Help through the university&rsquo;s own admission process.</li>
          </ul>
          <p>We are an independent counselling company. We do not represent any university, and learners always apply and pay through the university&rsquo;s official channel.</p>
        </section>
        <section className="block">
          <h2>Talk to us</h2>
          <p>Call <a className="link num" href={`tel:+${SITE.phone}`}>{phoneDisplay()}</a>, email <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a> or <Link className="link" href="/contact">send us a message</Link>.</p>
        </section>
      </div>
    </>
  );
}
