import { DEGREES, inr, naacOf, programmesFor, universities, type DegreeKey } from "@/content/site";

/** Data for the header menus, built once from the content files. */
export function degreeMenu() {
  return DEGREES.map((d) => {
    const ps = programmesFor(d.key as DegreeKey);
    const low = ps.find((p) => p.total != null)?.total ?? null;
    return { key: d.key, short: d.short, level: d.level, href: `/courses/${d.key}-online`, count: ps.length, from: low ? `from ${inr(low)}` : "" };
  });
}

export function universityMenu() {
  return universities.map((u) => ({ slug: u.slug, name: u.name, href: `/universities/${u.slug}`, naac: naacOf(u) ?? "", from: u.feesFrom ? `from ${u.feesFrom}` : "" }));
}
