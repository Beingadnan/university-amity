import type { Metadata } from "next";
import { degreeMeta, programmes, SITE, universityBySlug } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import RoiCalculator from "@/components/site/RoiCalculator";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = { title: "Online degree ROI calculator", description: "See how many months an online degree's fee takes to pay back from the salary rise you expect.", alternates: { canonical: "/roi-calculator" } };

export default function Page() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "ROI calculator" }];
  const options = programmes.filter((p) => p.total).map((p) => ({ slug: p.slug, label: `${universityBySlug[p.university].name}, Online ${degreeMeta[p.degree].short}`, total: p.total! }));
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="Will your online degree pay for itself?" lead="Pick a programme, enter your salary now and what you expect after. Every number is yours; the fee is the university's published figure." disclaimer={false} />
      <div className="wrap textpage"><section className="block"><RoiCalculator options={options} /></section></div>
      <CtaBand />
    </>
  );
}
