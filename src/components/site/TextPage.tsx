import PageHero, { crumbsJsonLd } from "./PageHero";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/content/site";

export type TextSection = { h: string; p?: string[]; list?: string[] };

/** Plain policy-style page: hero plus numbered sections. */
export default function TextPage({ title, lead, updated, sections, slug }: { title: string; lead?: string; updated?: string; sections: TextSection[]; slug: string }) {
  const crumbs = [{ href: "/", label: "Home" }, { label: title }];
  return (
    <>
      <JsonLd data={crumbsJsonLd(SITE.url, crumbs)} />
      <PageHero crumbs={crumbs} title={title} lead={lead} disclaimer={false} />
      <div className="wrap textpage" data-page={slug}>
        {updated && <p className="card__meta">Last updated {updated}</p>}
        {sections.map((s) => (
          <section key={s.h} className="block">
            <h2>{s.h}</h2>
            {s.p?.map((t) => <p key={t}>{t}</p>)}
            {s.list && <ul className="ticks">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
          </section>
        ))}
      </div>
    </>
  );
}
