import { courses, inr, programmes, SHORT, universities, universityBySlug } from "@/content/site";
import type { SearchItem } from "./ProgrammeSearch";

export function searchIndex(): SearchItem[] {
  return [
    ...courses.map((c) => ({ href: `/courses/${c.slug}`, label: c.name.replace(/^Online /, "Online "), meta: `${c.universities.length} universities`, terms: `${c.name} ${c.degree} ${c.level}`.toLowerCase() })),
    ...universities.map((u) => ({ href: `/universities/${u.slug}`, label: u.name, meta: u.location ?? "", terms: `${u.name} ${SHORT[u.slug]} ${u.location}`.toLowerCase() })),
    ...programmes.map((p) => ({ href: `/courses/${p.slug}`, label: `${p.name}`, meta: inr(p.total), terms: `${p.name} ${p.degree} ${SHORT[p.university]} ${universityBySlug[p.university]?.name}`.toLowerCase() })),
  ];
}
