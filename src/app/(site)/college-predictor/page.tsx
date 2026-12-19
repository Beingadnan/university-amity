import type { Metadata } from "next";
import { degreeMeta, naacOf, programmes, SITE, universityBySlug } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import FitFinder, { type FitProgramme } from "@/components/site/FitFinder";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "Find your best-fit online degree", description: "Answer four questions and see every online programme that fits your level, subject and budget.", alternates: { canonical: "/college-predictor" } };

export default function Page() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Find your fit" }];
  const data: FitProgramme[] = programmes.filter((p) => p.total).map((p) => {
    const d = degreeMeta[p.degree];
    const u = universityBySlug[p.university];
    return { slug: p.slug, uni: u.name, degree: p.degree, short: d.short, level: d.level, family: d.family, total: p.total!, emi: p.emiFrom, naac: naacOf(u) ?? "" };
  });
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Find your best-fit online degree in four questions" lead="Your level, subject, budget and priority. We match them against every published fee." disclaimer={false} />
      <div className="wrap textpage textpage--wide"><section className="block"><FitFinder programmes={data} /></section></div>
      <CtaBand />
    </>
  );
}
