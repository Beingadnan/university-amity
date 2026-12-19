import Link from "next/link";
import type { Metadata } from "next";
import { DEGREES, inr, programmesFor, SITE, type DegreeKey } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import ProgrammeSearch from "@/components/site/ProgrammeSearch";
import { searchIndex } from "@/components/site/searchIndex";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "Find your online programme", description: "Search or browse online degrees by level: after graduation or after 12th.", alternates: { canonical: "/find-programs" } };

export default function FindPrograms() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Find your programme" }];
  const families = Array.from(new Set(DEGREES.map((d) => d.family)));
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Find your online programme" lead="Search by degree or university, or browse by what you have studied so far." disclaimer={false}>
        <div className="find-search"><ProgrammeSearch items={searchIndex()} /></div>
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <div className="table-wrap">
            <table className="t">
              <thead><tr><th scope="col">Subject area</th><th scope="col">After 12th</th><th scope="col">After graduation</th></tr></thead>
              <tbody>
                {families.map((f) => (
                  <tr key={f}>
                    <th scope="row">{f}</th>
                    {(["UG", "PG"] as const).map((lvl) => {
                      const d = DEGREES.find((x) => x.family === f && x.level === lvl);
                      if (!d) return <td key={lvl}>–</td>;
                      const ps = programmesFor(d.key as DegreeKey);
                      return <td key={lvl}><Link className="link" href={`/courses/${d.key}-online`}>Online {d.short}</Link><br /><span className="card__meta">{ps.length} universities, from {inr(ps[0]?.total)}</span></td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
