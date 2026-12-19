import { degreeMeta, inr, naacOf, programmesFor, SHORT, SITE, universityBySlug, type DegreeKey } from "@/content/site";

const MAIN = "https://www.successmentorix.com";

/** Which main-site degree an Amity ad page is about, from its slug (online-mba, online-bcom-honours, ...). */
export function degreeOf(slug: string): DegreeKey | null {
  const m = slug.match(/^online-(mba|mca|mcom|ma|bba|bca|bcom|ba)(?:-|$)/);
  return (m?.[1] as DegreeKey) ?? null;
}

/**
 * Shows the same degree at every university we compare, so the page is plainly an independent
 * comparison service and not a university's own website.
 */
export default function CompareOthers({ degree }: { degree: DegreeKey }) {
  const rows = programmesFor(degree).filter((p) => p.total != null);
  if (rows.length < 2) return null;
  const d = degreeMeta[degree];
  const checked = new Date(SITE.feesCheckedOn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return (
    <section className="container sec cmpo" aria-labelledby="cmpo-h" data-reveal>
      <div className="cmpo__head">
        <h2 id="cmpo-h" className="sec__h">Compare the Online {d.short} at {rows.length} universities</h2>
        <p>Success Mentorix is an independent counselling service. We compare published fees across universities and help you pick the one that fits, including when that is not Amity.</p>
      </div>
      <div className="cmpo__table">
        <table>
          <thead><tr><th scope="col">University</th><th scope="col">NAAC</th><th scope="col" className="num">Total fee</th><th scope="col" className="num">Per semester</th></tr></thead>
          <tbody>
            {rows.map((p) => {
              const u = universityBySlug[p.university];
              return (
                <tr key={p.slug} data-amity={p.university === "amity-university" || undefined}>
                  <th scope="row"><a href={`${MAIN}/courses/${p.slug}`}>{u.name}</a></th>
                  <td>{naacOf(u)?.replace("NAAC ", "") ?? "–"}</td>
                  <td className="num">{inr(p.total)}</td>
                  <td className="num">{p.fees.semester ? inr(p.fees.semester) : "–"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="cmpo__note">Lowest total fee first, as each university publishes it (checked {checked}; some universities&apos; fees are after a scholarship they show). <a href={`${MAIN}/courses/${degree}-online`}>See every Online {d.short} on successmentorix.com</a>. {SHORT["amity-university"]} is listed because this page is about its programme.</p>
    </section>
  );
}
