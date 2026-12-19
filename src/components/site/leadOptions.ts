import { DEGREES, programmes, universities } from "@/content/site";

export const courseOptions = DEGREES.map((d) => ({ value: d.key, label: `Online ${d.short}` }));
export const universityOptions = universities.map((u) => ({ value: u.slug, label: u.name }));
export const programmeOptions = programmes.map((p) => ({ value: p.slug, label: p.name }));
