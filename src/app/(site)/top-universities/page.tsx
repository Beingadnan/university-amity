import Link from "next/link";
import type { Metadata } from "next";
import { DEGREES, inr, programmesFor, SITE, type DegreeKey } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "Top universities for online degrees", description: "UGC-DEB entitled universities for each online degree, ranked by published total fee.", alternates: { canonical: "/top-universities" } };

export default function TopUniversitiesIndex() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Top universities" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Top universities for each online degree" lead="Pick a degree to see every UGC-DEB entitled university that offers it, sorted by published total fee." />
      <section className="sec">
        <div className="wrap grid grid--4">
          {DEGREES.map((d) => {
            const ps = programmesFor(d.key as DegreeKey);
            return (
              <Link key={d.key} className="card card--link" href={`/top-universities/${d.key}-online`}>
                <h3>Online {d.short}</h3>
                <p className="card__figure">{inr(ps[0]?.total)}<small>lowest total fee</small></p>
                <p className="card__meta">{ps.length} universities</p>
              </Link>
            );
          })}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
