import Link from "next/link";
import type { Metadata } from "next";
import { establishedOf, naacOf, programmesAt, SITE, universities } from "@/content/site";
import PageHero, { crumbsJsonLd } from "@/components/site/PageHero";
import AddToCompare from "@/components/site/AddToCompare";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Online universities compared: fees and accreditation",
  description: "Amity, Manipal University Jaipur, Sikkim Manipal and Uttaranchal compared on NAAC grade, fees from and programmes offered. All UGC-DEB entitled for online degrees.",
  alternates: { canonical: "/universities" },
};

export default function UniversitiesPage() {
  const crumbs = [{ href: "/", label: "Home" }, { label: "Universities" }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title="UGC-DEB entitled online universities" lead={`${universities.length} universities compared on accreditation, published fees and the programmes each offers. Add any two or three to compare them side by side.`} />
      <section className="sec">
        <div className="wrap">
          <div className="sec__head"><h2>Compare at a glance</h2></div>
          <div className="table-wrap">
            <table className="t">
              <thead><tr><th scope="col">University</th><th scope="col">NAAC</th><th scope="col" className="num">Fees from</th><th scope="col" className="num">Programmes</th><th scope="col">Location</th><th scope="col">Established</th></tr></thead>
              <tbody>
                {universities.map((u) => (
                  <tr key={u.slug}>
                    <th scope="row"><Link className="link" href={`/universities/${u.slug}`}>{u.name}</Link></th>
                    <td>{(naacOf(u) ?? "").replace("NAAC ", "")}</td>
                    <td className="num">{u.feesFrom}</td>
                    <td className="num">{programmesAt(u.slug).length}</td>
                    <td>{u.location}</td>
                    <td>{establishedOf(u) ?? "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sec sec--tint">
        <div className="wrap">
          <div className="sec__head"><h2>Every university in detail</h2></div>
          <div className="grid grid--2">
            {universities.map((u) => (
              <article key={u.slug} className="card">
                <div className="chips">{u.accreditations.slice(0, 5).map((a) => <span key={a} className="chip">{a}</span>)}</div>
                <h3><Link href={`/universities/${u.slug}`}>{u.name}</Link></h3>
                <p className="card__meta clamp-3">{u.about}</p>
                <div className="card__actions">
                  <Link className="btn btn--ghost btn--small" href={`/universities/${u.slug}`}>Courses and fees</Link>
                  <AddToCompare slug={u.slug} name={u.name} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="sec__head"><h2>What the accreditations mean</h2></div>
          <dl className="card__rows glossary">
            <div><dt>UGC-DEB entitled</dt><dd>The University Grants Commission&rsquo;s Distance Education Bureau allows the university to award degrees in online mode. This is what makes the degree valid for jobs and higher study.</dd></div>
            <div><dt>NAAC grade</dt><dd>The National Assessment and Accreditation Council grades universities; A++ is the highest, then A+ and A.</dd></div>
            <div><dt>AICTE</dt><dd>Approval from the All India Council for Technical Education, relevant for management and computer applications programmes.</dd></div>
            <div><dt>WES</dt><dd>World Education Services recognition, used when you apply for study or work in the US or Canada.</dd></div>
          </dl>
        </div>
      </section>
      <CtaBand title="Not sure which university fits?" />
    </>
  );
}
