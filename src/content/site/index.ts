// Content for the main successmentorix.com site. Figures were taken from the published pages of the
// previous successmentorix.com (crawled 16 Dec 2026) and must not be changed without official confirmation.
import universitiesJson from "./universities.json";
import programmesJson from "./programmes.json";
import coursesJson from "./courses.json";
import comparesJson from "./compares.json";
import citiesJson from "./cities.json";

export type Faq = { q: string; a: string };
export type Step = { title: string; text: string };
export type Term = { term: string; subjects: { name: string; credits: number | null }[] };

export type FeeRow = { name: string; programme: string | null; total: number | null; oneTime: number | null; semester: number | null; annual: number | null };
export type University = {
  slug: string;
  key: string;
  name: string;
  about: string;
  location: string | null;
  feesFrom: string | null;
  mode: string | null;
  chips: string[];
  accreditations: string[];
  why: string[];
  feeTables: { title: string; rows: FeeRow[] }[];
  feeNote: string;
  admission: Step[];
  faqs: Faq[];
  title: string;
  desc: string;
  /** Date this university's fees were last checked, if different from SITE.feesCheckedOn. */
  checkedOn?: string;
};

export type Programme = {
  slug: string;
  university: string;
  degree: DegreeKey;
  name: string;
  intro: string;
  total: number | null;
  emiFrom: number | null;
  duration: string | null;
  level: string | null;
  highlights: string[];
  careers: string[];
  syllabus: Term[];
  fees: { registration: string | null; total: number | null; oneTime: number | null; annual: number | null; semester: number | null; semesters: string | null; emiFrom: number | null };
  otherSpecialisations: { name: string; total: number | null; semester: number | null }[];
  eligibility: string;
  admission: Step[];
  faqs: Faq[];
  title: string;
  desc: string;
};

export type Course = {
  slug: string;
  degree: DegreeKey;
  name: string;
  tagline: string;
  intro: string;
  duration: string | null;
  level: string | null;
  mode: string | null;
  chips: string[];
  universities: { university: string | null; naac: string | null; total: number | null; semester: number | null; emiFrom: number | null }[];
  syllabus: Term[];
  careersNote: string;
  careers: string[];
  eligibility: string;
  faqs: Faq[];
  title: string;
  desc: string;
};

export type Compare = { slug: string; title: string; desc: string; h1: string; intro: string; facts: string[][]; sideBySide: string[][]; shared: string[][]; faqs: Faq[] };
export type City = { slug: string; title: string; desc: string; h1: string; intro: string; faqs: Faq[] };

export type DegreeKey = "mba" | "mca" | "mcom" | "ma" | "bba" | "bca" | "bcom" | "ba";

/** Short names and families for each degree, in the order the menus show them. */
export const DEGREES: { key: DegreeKey; short: string; level: "PG" | "UG"; family: string }[] = [
  { key: "mba", short: "MBA", level: "PG", family: "Management" },
  { key: "mca", short: "MCA", level: "PG", family: "Computing" },
  { key: "mcom", short: "M.Com", level: "PG", family: "Commerce" },
  { key: "ma", short: "MA", level: "PG", family: "Arts" },
  { key: "bba", short: "BBA", level: "UG", family: "Management" },
  { key: "bca", short: "BCA", level: "UG", family: "Computing" },
  { key: "bcom", short: "B.Com", level: "UG", family: "Commerce" },
  { key: "ba", short: "BA", level: "UG", family: "Arts" },
];

export const universities = universitiesJson as University[];
export const programmes = programmesJson as Programme[];
export const courses = coursesJson as Course[];
export const compares = comparesJson as Compare[];
export const cities = citiesJson as City[];

for (const u of universities) u.accreditations = u.accreditations.filter(Boolean);

/** Unverified counts and superlatives from the old site (alumni numbers, "years of excellence") stay out until confirmed. */
const UNVERIFIED = /alumni|\d+\+? years of|\d{1,3}(,\d{2,3})+\+|\b\d{2,3},\d{3}\b(?![^₹]*₹)|world-class|prestigious/i;
const dropSentences = (t: string) => t.split(/(?<=\.)\s+/).filter((x) => !UNVERIFIED.test(x) || /₹/.test(x)).join(" ");
for (const p of programmes) {
  p.highlights = p.highlights.filter((h) => !UNVERIFIED.test(h) || /₹/.test(h));
  p.intro = dropSentences(p.intro);
}
for (const u of universities) {
  u.why = u.why.filter((w) => !UNVERIFIED.test(w));
  u.about = dropSentences(u.about);
}
for (const c of courses) {
  c.intro = cleanClaims(dropSentences(c.intro));
  c.tagline = cleanClaims(c.tagline);
}
for (const p of programmes) p.intro = cleanClaims(p.intro);
for (const u of universities) u.about = cleanClaims(u.about);
for (const x of [...compares, ...cities]) x.intro = cleanClaims(x.intro);

/** Short labels used where space is tight (tables, chips, the compare tray). */
export const SHORT: Record<string, string> = {
  "amity-university": "Amity",
  "manipal-university-jaipur": "MUJ",
  "sikkim-manipal-university": "SMU",
  "uttaranchal-university": "Uttaranchal",
  "galgotias-university": "Galgotias",
  "jamia-hamdard": "Jamia Hamdard",
  "lovely-professional-university": "LPU",
  "chandigarh-university": "CU",
  "dy-patil-vidyapeeth": "DPU",
  "nmims-online": "NMIMS",
  "gla-university": "GLA",
  "sgt-university": "SGT",
  "shoolini-university": "Shoolini",
};

export const universityBySlug = Object.fromEntries(universities.map((u) => [u.slug, u])) as Record<string, University>;
export const programmeBySlug = Object.fromEntries(programmes.map((p) => [p.slug, p])) as Record<string, Programme>;
export const courseBySlug = Object.fromEntries(courses.map((c) => [c.slug, c])) as Record<string, Course>;
export const courseByDegree = Object.fromEntries(courses.map((c) => [c.degree, c])) as Record<DegreeKey, Course>;
export const degreeMeta = Object.fromEntries(DEGREES.map((d) => [d.key, d])) as Record<DegreeKey, (typeof DEGREES)[number]>;

export function programmesFor(degree: DegreeKey): Programme[] {
  return programmes.filter((p) => p.degree === degree).sort((a, b) => (a.total ?? Infinity) - (b.total ?? Infinity));
}

export function programmesAt(university: string): Programme[] {
  const order = DEGREES.map((d) => d.key);
  return programmes.filter((p) => p.university === university).sort((a, b) => order.indexOf(a.degree) - order.indexOf(b.degree));
}

/** NAAC grade as published, e.g. "NAAC A++". */
export function naacOf(u: University): string | undefined {
  return u.chips.find((c) => c.startsWith("NAAC")) ?? u.accreditations.find((a) => a.startsWith("NAAC"));
}

export function establishedOf(u: University): string | undefined {
  return u.chips.find((c) => c.startsWith("Est."))?.replace("Est. ", "");
}

/** Lowest published semester fee across the university's programmes, as a number. */
export function semesterFrom(u: University): number | null {
  const m = (u.feesFrom || "").match(/₹\s?([\d,]+)/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

const INR = new Intl.NumberFormat("en-IN");
export function inr(n: number | null | undefined): string {
  return n == null ? "On request" : `₹${INR.format(n)}`;
}

export const SITE = {
  name: "Success Mentorix",
  legalName: "SUCCESSMENTORIX PRIVATE LIMITED",
  cin: "U85500UP2026PTC244544",
  gstin: "09ABSCS8672C1ZO",
  phone: "917267919626",
  email: "director@successmentorix.com",
  hours: "Monday to Saturday, 9:00 to 18:00 IST",
  registeredOffice: "12/279, Gandhi Nagar Shuklaganj, Netuwa, Gangaghat, Unnao, Uttar Pradesh 209861",
  /** Counselling office (confirmed current by the owner, 16 Dec 2026). */
  office: { label: "Noida office", address: "A-84, Office No. S6, 2nd Floor, Sector 4, Noida, Uttar Pradesh 201301", street: "A-84, Office No. S6, 2nd Floor, Sector 4", locality: "Noida", postalCode: "201301", map: "https://www.google.com/maps/search/?api=1&query=A-84%2C%20Sector%204%2C%20Noida%2C%20Uttar%20Pradesh%20201301" },
  url: (process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://www.successmentorix.com").replace(/\/$/, ""),
  /** The approved business statement. Use it wherever the site describes who we are. */
  statement:
    "SuccessMentorix Pvt. Ltd. is an independent education counselling and lead generation company. We provide information and counselling support for online higher education programs through our education aggregation partners. This website is independently operated by SuccessMentorix Pvt. Ltd. and is not the official website of any university. We do not claim direct affiliation with the universities listed. University admissions, eligibility, program fees and final enrolment are determined by the respective university. Students complete their official admission process through the university's authorized admission channels.",
  /** How we are paid, worded to match the partner agreement. */
  howPaid: "Counselling is free for students. We are an independent counselling company and receive a marketing fee from our education partner, never from you.",
  feesCheckedOn: "2026-12-16",
};

export function phoneDisplay(p = SITE.phone): string {
  return `+${p.slice(0, 2)} ${p.slice(2, 7)} ${p.slice(7)}`;
}

/** Sanitises old copy that claimed an authorised partnership or payment by universities. */
export function cleanClaims(text: string): string {
  return text
    .replace(/\s+[—–]\s+/g, ", ")
    .replace(/We are authorised admission partners( with the universities)? and are paid by (the universities|them)( on enrolment| when a student enrols)?\./gi, "We receive a marketing fee from our education partner, never from students.")
    .replace(/we(?:'|’)re paid by the universities,? never by (you|students)\.?/gi, "students never pay us.")
    .replace(/we are paid by the universities,? never by (you|students)\.?/gi, "students never pay us.");
}

for (const list of [universities, programmes, courses, compares, cities] as { faqs: Faq[] }[][]) {
  for (const item of list) item.faqs = item.faqs.map((f) => ({ q: f.q, a: cleanClaims(f.a) }));
}

import homeFaqsJson from "./home-faqs.json";
export const homeFaqs: Faq[] = (homeFaqsJson as Faq[]).map((f) => ({ q: f.q.replace("SuccessMentorix", "Success Mentorix"), a: cleanClaims(f.a) }));

/** Who each degree suits, in one line. */
export const BEST_FOR: Record<DegreeKey, string> = {
  mba: "Best for working professionals moving into management.",
  mca: "Best for graduates moving into software and IT roles.",
  mcom: "Best for commerce graduates in accounts and finance.",
  ma: "Best for graduates in media, policy and the humanities.",
  bba: "Best for 12th-pass students heading into business.",
  bca: "Best for 12th-pass students who want to build software.",
  bcom: "Best for 12th-pass students into accounts and banking.",
  ba: "Best for a flexible degree alongside work or exam prep.",
};

/** ₹1,20,000 → "₹1.2L"; used where a fee range must fit one line. */
export const lakh = (n: number | null) => (n == null ? "–" : n < 100000 ? `₹${Math.round(n / 1000)}K` : `₹${(n / 100000).toFixed(2).replace(/\.?0+$/, "")}L`);
