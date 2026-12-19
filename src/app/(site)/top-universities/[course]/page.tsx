import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SHORT, courses, DEGREES, degreeMeta, establishedOf, inr, naacOf, phoneDisplay, programmesFor, SITE, universityBySlug } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import AddToCompare from "@/components/site/AddToCompare";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";
import { CsImg } from "@/components/site/cs";
import { DEGREE_PHOTO } from "@/components/site/photos";

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/top-universities/[course]">): Promise<Metadata> {
  const key = (await params).course;
  const c = courses.find((x) => x.slug === key);
  if (!c) return {};
  const d = degreeMeta[c.degree];
  return { title: `Top universities for Online ${d.short} in India`, description: `Every UGC-DEB entitled university offering an Online ${d.short}, with published total fee, semester fee, EMI and NAAC grade.`, alternates: { canonical: `/top-universities/${c.slug}` } };
}

export default async function TopForCourse({ params }: PageProps<"/top-universities/[course]">) {
  const slug = (await params).course;
  const c = courses.find((x) => x.slug === slug);
  if (!c) notFound();
  const d = degreeMeta[c.degree];
  const ps = programmesFor(c.degree);
  const crumbs = [{ href: "/", label: "Home" }, { href: "/top-universities", label: "Top universities" }, { label: `Online ${d.short}` }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: `Universities offering Online ${d.short}`, itemListElement: ps.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}/courses/${p.slug}`, name: universityBySlug[p.university].name })) }} />
      <PageHero crumbs={crumbs} title={`Top universities for Online ${d.short}`} lead={`${ps.length} UGC-DEB entitled universities, sorted by published total fee. Add two or three to compare them side by side.`} />
      <div className="wrap layout layout--list">
        <aside className="listside" aria-label="Other degrees">
          <h2>Degrees</h2>
          <ul>
            {DEGREES.map((x) => (
              <li key={x.key}><Link href={`/top-universities/${x.key}-online`} aria-current={x.key === c.degree ? "page" : undefined}>Online {x.short}</Link></li>
            ))}
          </ul>
        </aside>
        <div className="grid grid--2 listgrid">
          {ps.map((p, i) => {
            const u = universityBySlug[p.university];
            return (
              <article key={p.slug} className="card unicard">
                <div className="unicard__head">
                  <CsImg p={DEGREE_PHOTO[p.degree]} sizes="(max-width: 639px) 100vw, 400px" className="unicard__img" />
                  <span className="unicard__mono" aria-hidden="true">{SHORT[u.slug]}</span>
                  <span className="unicard__naac">{i === 0 ? "Lowest fee" : naacOf(u)}</span>
                </div>
                <h3><Link href={`/courses/${p.slug}`}>{u.name}</Link></h3>
                <p className="card__meta">{u.location}{establishedOf(u) ? `, established ${establishedOf(u)}` : ""}</p>
                <dl className="card__rows">
                  <div><dt>Total fee</dt><dd className="num">{inr(p.total)}</dd></div>
                  <div><dt>Per semester</dt><dd className="num">{inr(p.fees.semester)}</dd></div>
                  <div><dt>EMI from</dt><dd className="num">{inr(p.emiFrom)} a month</dd></div>
                  <div><dt>Approvals</dt><dd>{u.accreditations.slice(0, 4).join(", ")}</dd></div>
                </dl>
                <div className="card__actions">
                  <Link className="btn btn--primary btn--small" href={`/courses/${p.slug}`}>View programme</Link>
                  <AddToCompare slug={u.slug} name={u.name} />
                  <a className="iconbtn" href={`tel:+${SITE.phone}`} aria-label={`Call a counsellor about ${u.name}, ${phoneDisplay()}`}>Call</a>
                  <a className="iconbtn" href={`https://wa.me/${SITE.phone}?text=${encodeURIComponent(`Hi, I want to know about ${u.name} Online ${d.short}`)}`}>WhatsApp</a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
