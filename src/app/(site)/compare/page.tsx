import type { Metadata } from "next";
import { Suspense } from "react";
import { DEGREES, establishedOf, inr, naacOf, programmesAt, SHORT, SITE, universities, type DegreeKey } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import CompareTool, { type CompareUni } from "@/components/site/CompareTool";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import { compares } from "@/content/site";

export const metadata: Metadata = {
  title: "Compare online universities side by side",
  description: "Pick two or three universities and compare NAAC grade, fees and every programme they offer, on published figures.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Compare" }];
  const data: CompareUni[] = universities.map((u) => {
    const ps = programmesAt(u.slug);
    return {
      slug: u.slug,
      name: u.name,
      short: SHORT[u.slug],
      naac: (naacOf(u) ?? "").replace("NAAC ", ""),
      feesFrom: u.feesFrom ?? "On request",
      location: u.location ?? "",
      established: establishedOf(u) ?? "–",
      accreditations: u.accreditations.join(", "),
      programmes: Object.fromEntries(DEGREES.map((d) => {
        const p = ps.find((x) => x.degree === (d.key as DegreeKey));
        return [d.key, p ? { total: p.total ?? 0, label: inr(p.total), href: `/courses/${p.slug}` } : null];
      })),
    };
  });
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Compare universities side by side" lead="Choose up to three. Every figure is the university's published fee." />
      <section className="sec">
        <div className="wrap">
          <Suspense fallback={null}>
            <CompareTool unis={data} degrees={DEGREES.map((d) => ({ key: d.key, short: d.short }))} />
          </Suspense>
        </div>
      </section>
      <section className="sec sec--tint">
        <div className="wrap">
          <div className="sec__head"><h2>Popular comparisons</h2></div>
          <ul className="link-list link-list--cols">{compares.map((c) => { const [x, y] = c.slug.split("-vs-"); return <li key={c.slug}><Link className="link" href={`/compare/${c.slug}`}>{SHORT[x]} vs {SHORT[y]}</Link></li>; })}</ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
