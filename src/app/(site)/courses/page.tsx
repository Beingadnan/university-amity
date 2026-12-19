import Link from "next/link";
import type { Metadata } from "next";
import { DEGREES, inr, programmes, programmesFor, SITE, universityBySlug, type DegreeKey } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "All online degree programmes and fees",
  description: "Every online MBA, MCA, M.Com, MA, BBA, BCA, B.Com and BA programme we compare, with the published total fee at each university.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Programmes" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Online degree programmes and fees" lead={`${programmes.length} programmes across ${DEGREES.length} degrees, each with its published total fee.`} />
      {(["PG", "UG"] as const).map((lvl) => (
        <section key={lvl} className={lvl === "UG" ? "sec sec--tint" : "sec"}>
          <div className="wrap">
            <div className="sec__head"><h2>{lvl === "PG" ? "After graduation" : "After 12th"}</h2></div>
            <div className="grid grid--2">
              {DEGREES.filter((d) => d.level === lvl).map((d) => {
                const ps = programmesFor(d.key as DegreeKey);
                return (
                  <article key={d.key} className="card">
                    <h3><Link href={`/courses/${d.key}-online`}>Online {d.short}</Link></h3>
                    <dl className="card__rows">
                      {ps.map((p) => (
                        <div key={p.slug}><dt><Link className="link" href={`/courses/${p.slug}`}>{universityBySlug[p.university].name}</Link></dt><dd className="num">{inr(p.total)}</dd></div>
                      ))}
                    </dl>
                    <div className="card__actions"><Link className="btn btn--ghost btn--small" href={`/courses/${d.key}-online`}>Compare Online {d.short}</Link></div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
