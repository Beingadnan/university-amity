import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/content/site";
import { posts } from "@/content/site/blog";
import { crumbsJsonLd } from "@/components/site/PageHero";
import DegreeIcon from "@/components/site/DegreeIcon";
import JsonLd from "@/components/JsonLd";
import { CsEnquiry, UpArrow } from "@/components/site/cs";
import { PX } from "@/components/site/photos";

export const metadata: Metadata = { title: "Guides to online degrees: fees, approvals and choosing a course", description: "Plain guides to online degrees in India: fees compared, how to check UGC-DEB entitlement, payment plans and choosing a course.", alternates: { canonical: "/blogs" } };

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogIndex() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Guides" }];
  const [lead, ...rest] = posts;
  const tags = [...new Set(posts.map((p) => p.tag))];
  return (
    <div className="cg">
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <section className="cg-hero bl-hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb"><ol className="cg-crumbs">{crumbs.map((x) => <li key={x.label}>{x.href ? <Link href={x.href}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}</li>)}</ol></nav>
          <p className="cg-kicker"><DegreeIcon k="ma" size={18} /> Guides</p>
          <h1 className="cg-hero__title bl-title">Know before you <em>enrol</em></h1>
          <p className="cg-hero__for">Plain guides to online degrees: what they cost, how to check approvals and how to pick a course. Fee figures update with our fee data.</p>
          <ul className="bl-tags" aria-label="Topics">{tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="cg-sec bl-list" aria-label="All guides">
        <div className="wrap">
          <Link href={`/blogs/${lead.slug}`} className="bl-lead">
            <span className="bl-lead__art" aria-hidden="true"><DegreeIcon k={lead.icon} size={56} /></span>
            <span className="bl-lead__body">
              <span className="bl-meta"><b>{lead.tag}</b><span>{fmt(lead.updated)}</span><span>{lead.minutes} min read</span></span>
              <span className="bl-lead__t">{lead.title}</span>
              <span className="bl-lead__d">{lead.desc}</span>
              <span className="bl-go">Read the guide <UpArrow /></span>
            </span>
          </Link>
          <ul className="bl-grid">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link href={`/blogs/${p.slug}`} className="bl-card">
                  <span className="bl-card__ic" aria-hidden="true"><DegreeIcon k={p.icon} size={24} /></span>
                  <span className="bl-meta"><b>{p.tag}</b><span>{p.minutes} min read</span></span>
                  <span className="bl-card__t">{p.title}</span>
                  <span className="bl-card__d">{p.desc}</span>
                  <span className="bl-go">Read <UpArrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CsEnquiry photo={PX.studentSmile} />
    </div>
  );
}
