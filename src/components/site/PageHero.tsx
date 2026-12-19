import Link from "next/link";
import type { Photo } from "./photos";

type Crumb = { href?: string; label: string };
export default function PageHero({ crumbs, title, lead, facts, children, disclaimer = true, photo }: { crumbs: Crumb[]; title: string; lead?: string; facts?: [string, string][]; children?: React.ReactNode; disclaimer?: boolean; photo?: Photo }) {
  return (
    <section className={photo ? "phero phero--photo" : "phero"}>
      <div className="wrap">
        <div className="phero__copy">
        <ol className="crumbs" aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <li key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
          ))}
        </ol>
        <p className="phero__pill"><span aria-hidden="true">✓</span> Fees checked, free counselling</p>
        <h1>{accentTitle(title)}</h1>
        {lead && <p className="phero__lead">{lead}</p>}
        {facts && facts.length > 0 && (
          <dl className="phero__facts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        )}
        {children && <div className="phero__actions">{children}</div>}
        {disclaimer && <p className="disclaimer-line">Success Mentorix is an independent counselling company, not a university. Fees as published by each university; confirm on the official website before paying.</p>}
        </div>
        {photo && (
          <figure className="phero__photo">
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP set with srcSet */}
            <img src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 899px) 100vw, 40vw" width={photo.width} height={photo.height} alt={photo.alt} fetchPriority="high" />
          </figure>
        )}
      </div>
    </section>
  );
}

/** Colours the last words red, as CollegeSathi does ("Top Colleges for ONLINE MBA"). */
function accentTitle(title: string) {
  const m = title.match(/^(.*?\b(?:for|to|of|on|in|with|and|before|after|by)\s)(.+)$/i);
  const words = title.split(" ");
  const [head, tail] = m && m[2].split(" ").length <= 4 ? [m[1], m[2]] : words.length > 2 ? [words.slice(0, -2).join(" ") + " ", words.slice(-2).join(" ")] : ["", title];
  return <>{head}<em>{tail}</em></>;
}

export function crumbsJsonLd(base: string, crumbs: Crumb[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, ...(c.href ? { item: `${base}${c.href}` } : {}) })) };
}
