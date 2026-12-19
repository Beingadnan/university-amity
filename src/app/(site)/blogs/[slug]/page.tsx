import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { degreeMeta, inr, naacOf, programmes, programmesFor, SHORT, SITE, universityBySlug, type DegreeKey } from "@/content/site";
import { postBySlug, posts, type Block } from "@/content/site/blog";
import { crumbsJsonLd } from "@/components/site/PageHero";
import DegreeIcon from "@/components/site/DegreeIcon";
import JsonLd from "@/components/JsonLd";
import { CsEnquiry, UpArrow } from "@/components/site/cs";
import { PX } from "@/components/site/photos";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const p = postBySlug[(await params).slug];
  if (!p) return {};
  return { title: p.title, description: p.desc, alternates: { canonical: `/blogs/${p.slug}` }, openGraph: { type: "article", title: p.title, description: p.desc } };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const checked = () => fmt(SITE.feesCheckedOn);

function FeeTable({ degrees }: { degrees: DegreeKey[] }) {
  const rows = degrees.flatMap((k) => programmesFor(k).filter((p) => p.total != null).map((p) => ({ p, k })));
  return (
    <div className="bl-table">
      <div className="table-wrap">
        <table className="t">
          <thead><tr>{degrees.length > 1 && <th scope="col">Degree</th>}<th scope="col">University</th><th scope="col">NAAC</th><th scope="col" className="num">Total fee</th><th scope="col" className="num">EMI from</th></tr></thead>
          <tbody>
            {rows.map(({ p, k }) => (
              <tr key={p.slug}>
                {degrees.length > 1 && <td>Online {degreeMeta[k].short}</td>}
                <th scope="row"><Link className="link" href={`/courses/${p.slug}`}>{universityBySlug[p.university].name}</Link></th>
                <td>{naacOf(universityBySlug[p.university])?.replace("NAAC ", "")}</td>
                <td className="num">{inr(p.total)}</td>
                <td className="num">{p.emiFrom ? `${inr(p.emiFrom)}/mo` : "On request"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="bl-table__src">As published by each university, checked {checked()}. Lowest total fee first.</p>
    </div>
  );
}

function SavingsTable() {
  const rows = programmes
    .map((p) => ({ p, s: p.fees.total && p.fees.oneTime ? p.fees.total - p.fees.oneTime : 0 }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s);
  return (
    <div className="bl-table">
      <div className="table-wrap">
        <table className="t">
          <thead><tr><th scope="col">Programme</th><th scope="col" className="num">Total fee</th><th scope="col" className="num">Pay at once</th><th scope="col" className="num">You save</th></tr></thead>
          <tbody>
            {rows.map(({ p, s }) => (
              <tr key={p.slug}>
                <th scope="row"><Link className="link" href={`/courses/${p.slug}`}>{SHORT[p.university]} Online {degreeMeta[p.degree].short}</Link></th>
                <td className="num">{inr(p.fees.total)}</td>
                <td className="num">{inr(p.fees.oneTime)}</td>
                <td className="num bl-save">{inr(s)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="bl-table__src">As published by each university, checked {checked()}.</p>
    </div>
  );
}

function Render({ b }: { b: Block }) {
  switch (b.type) {
    case "h": return <h2>{b.text}</h2>;
    case "p": return <p>{b.text}</p>;
    case "list": return b.ordered ? <ol className="bl-ol">{b.items.map((i) => <li key={i}>{i}</li>)}</ol> : <ul className="bl-ul">{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "note": return <p className="bl-note">{b.text}</p>;
    case "fees": return <FeeTable degrees={b.degrees} />;
    case "savings": return <SavingsTable />;
  }
}

export default async function BlogPost({ params }: PageProps<"/blogs/[slug]">) {
  const p = postBySlug[(await params).slug];
  if (!p) notFound();
  const crumbs = [{ href: "/", label: "Home" }, { href: "/blogs", label: "Guides" }, { label: p.title }];
  const toc = p.blocks.filter((b): b is Extract<Block, { type: "h" }> => b.type === "h").map((b) => b.text);
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  let hi = 0;
  return (
    <div className="cg">
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.desc, datePublished: p.published, dateModified: p.updated, author: { "@type": "Organization", name: "Success Mentorix" }, publisher: { "@type": "Organization", name: "Success Mentorix", url: SITE.url }, mainEntityOfPage: `${SITE.url}/blogs/${p.slug}` }} />

      <section className="cg-hero bl-hero">
        <div className="wrap bl-narrow">
          <nav aria-label="Breadcrumb"><ol className="cg-crumbs">{crumbs.slice(0, 2).map((x) => <li key={x.label}><Link href={x.href!}>{x.label}</Link></li>)}<li><span aria-current="page">{p.tag}</span></li></ol></nav>
          <p className="cg-kicker"><DegreeIcon k={p.icon} size={18} /> {p.tag}</p>
          <h1 className="bl-h1">{p.title}</h1>
          <p className="bl-lede">{p.lead}</p>
          <p className="bl-meta bl-meta--hero"><b>Success Mentorix guides</b><span>Updated {fmt(p.updated)}</span><span>{p.minutes} min read</span></p>
        </div>
      </section>

      <section className="cg-sec bl-body">
        <div className="wrap bl-layout">
          <aside className="bl-toc" aria-label="In this guide">
            <p>In this guide</p>
            <ol>{toc.map((t, i) => <li key={t}><a href={`#s${i + 1}`}>{t}</a></li>)}</ol>
            <a className="bl-toc__cta" href="#enquire">Ask a counsellor, free <UpArrow /></a>
          </aside>
          <article className="bl-article">
            {p.blocks.map((b, i) => (b.type === "h" ? <h2 key={i} id={`s${++hi}`}>{b.text}</h2> : <Render key={i} b={b} />))}
            {p.sources.length > 0 && (
              <div className="bl-sources">
                <h2>Sources</h2>
                <ul>{p.sources.map((s) => <li key={s.url}><a className="link" href={s.url} rel="noopener noreferrer" target="_blank">{s.title}</a></li>)}</ul>
              </div>
            )}
            <div className="bl-next">
              <p>Next steps</p>
              <ul>{p.related.map((r) => <li key={r.href}><Link href={r.href}>{r.label} <UpArrow /></Link></li>)}</ul>
            </div>
          </article>
        </div>
      </section>

      <section className="cg-sec cg-sec--alt" aria-labelledby="more-h">
        <div className="wrap">
          <h2 id="more-h" className="cg-title cg-title--sm">More <em>guides</em></h2>
          <ul className="bl-grid">
            {more.map((x) => (
              <li key={x.slug}>
                <Link href={`/blogs/${x.slug}`} className="bl-card">
                  <span className="bl-card__ic" aria-hidden="true"><DegreeIcon k={x.icon} size={24} /></span>
                  <span className="bl-meta"><b>{x.tag}</b><span>{x.minutes} min read</span></span>
                  <span className="bl-card__t">{x.title}</span>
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
