import { bySlug, type Level } from "@/content/programmes";
import { DEGREES, programmeBySlug, universityBySlug } from "@/content/site";
import { normalisePhone, phoneProblem } from "@/lib/phone";

export { normalisePhone };

export const QUALIFICATIONS: Record<Level, readonly string[]> = {
  UG: ["Studying in 12th", "12th pass", "Already a graduate"],
  PG: ["Graduate, 40% or more", "Graduate, below 40%", "In final year of graduation", "12th pass"],
};
const ALL_QUALIFICATIONS = new Set([...QUALIFICATIONS.UG, ...QUALIFICATIONS.PG]);

export const START_TIMES = ["This session", "Next session", "Just exploring"] as const;
export const NOT_SURE = "Not sure yet";

const TRACKING_KEYS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "landing"] as const;

export type Lead = {
  course: string;
  specialisation: string;
  qualification: string;
  start: (typeof START_TIMES)[number] | "";
  name: string;
  phone: string;
  tracking: Partial<Record<(typeof TRACKING_KEYS)[number], string>>;
  /** "site" for successmentorix.com forms, "partner" for the partner programme form; absent for the Amity pages. */
  source?: "site" | "partner";
  /** Filled for site leads: university name, programme short name and level. */
  site?: { university: string; courseName: string; level: string; page: string };
  /** Filled for partner enquiries. */
  partner?: { organisation: string; city: string; type: string; email: string; page: string };
};

export const PARTNER_TYPES = ["Education consultant", "Coaching institute", "Training centre", "Career counsellor", "Other"] as const;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

/** True when the visit came from a Google Ads click; every other lead reached us free. */
export function isPaidClick(tracking: Lead["tracking"]): boolean {
  if (tracking.gclid || tracking.gbraid || tracking.wbraid) return true;
  const medium = (tracking.utm_medium || "").toLowerCase();
  return ["cpc", "ppc", "paid", "paidsearch", "paid_search"].includes(medium);
}

export type ValidationResult = { ok: true; lead: Lead; spam: boolean } | { ok: false; field: string; message: string };

const NAME_RE = /^[\p{L}][\p{L} .'-]{1,59}$/u;

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Server-side validation. The browser runs the same checks for speed, but only this one is trusted. */
export function validateLead(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") return { ok: false, field: "form", message: "The form could not be read." };
  const b = body as Record<string, unknown>;
  const spam = str(b.company, 200).length > 0;

  if (b.source === "site") return validateSiteLead(b, spam);
  if (b.source === "partner") return validatePartnerLead(b, spam);

  const programme = bySlug[str(b.course, 80)];
  if (!programme) return { ok: false, field: "course", message: "Choose a programme." };

  const specialisation = str(b.specialisation, 80);
  const allowed = programme.specialisations ? [...programme.specialisations, NOT_SURE, ""] : [""];
  if (!allowed.includes(specialisation)) return { ok: false, field: "specialisation", message: "Choose a specialisation." };

  const qualification = str(b.qualification, 60);
  if (!ALL_QUALIFICATIONS.has(qualification)) return { ok: false, field: "qualification", message: "Choose your highest qualification." };

  const start = str(b.start, 40) as Lead["start"];
  if (start !== "" && !(START_TIMES as readonly string[]).includes(start)) return { ok: false, field: "start", message: "Choose when you want to start." };

  const name = str(b.name, 60).replace(/\s+/g, " ");
  if (!NAME_RE.test(name)) return { ok: false, field: "name", message: "Enter your name in letters, as on your marksheet." };

  const phone = normalisePhone(str(b.phone, 20));
  const phoneErr = phoneProblem(phone);
  if (phoneErr) return { ok: false, field: "phone", message: phoneErr };

  if (b.consent !== true) return { ok: false, field: "consent", message: "Tick the box so a counsellor may call you." };

  const tracking: Lead["tracking"] = {};
  const t = (b.tracking && typeof b.tracking === "object" ? b.tracking : {}) as Record<string, unknown>;
  for (const k of TRACKING_KEYS) {
    const v = str(t[k], 300);
    if (v) tracking[k] = v;
  }

  return { ok: true, spam, lead: { course: programme.slug, specialisation, qualification, start, name, phone, tracking } };
}

export const NOT_SURE_COURSE = "not-sure";

/** Main-site form: degree (or a specific programme), optional university, name, phone, consent. */
function validateSiteLead(b: Record<string, unknown>, spam: boolean): ValidationResult {
  const course = str(b.course, 80);
  const programme = programmeBySlug[course];
  const degree = programme ? DEGREES.find((d) => d.key === programme.degree) : DEGREES.find((d) => d.key === course);
  if (!programme && !degree && course !== NOT_SURE_COURSE) return { ok: false, field: "course", message: "Choose a programme." };

  const uniSlug = programme ? programme.university : str(b.university, 80);
  if (uniSlug && !universityBySlug[uniSlug]) return { ok: false, field: "university", message: "Choose a university." };

  const name = str(b.name, 60).replace(/\s+/g, " ");
  if (!NAME_RE.test(name)) return { ok: false, field: "name", message: "Enter your name in letters, as on your marksheet." };

  const phone = normalisePhone(str(b.phone, 20));
  const phoneErr = phoneProblem(phone);
  if (phoneErr) return { ok: false, field: "phone", message: phoneErr };

  if (b.consent !== true) return { ok: false, field: "consent", message: "Tick the box so a counsellor may call you." };

  const tracking: Lead["tracking"] = {};
  const t = (b.tracking && typeof b.tracking === "object" ? b.tracking : {}) as Record<string, unknown>;
  for (const k of TRACKING_KEYS) {
    const v = str(t[k], 300);
    if (v) tracking[k] = v;
  }
  const page = str(b.page, 120).startsWith("/") ? str(b.page, 120) : "";

  return {
    ok: true,
    spam,
    lead: {
      course: course,
      specialisation: "",
      qualification: "",
      start: "",
      name,
      phone,
      tracking,
      source: "site",
      site: {
        university: uniSlug ? universityBySlug[uniSlug].name : "Not decided",
        courseName: degree ? degree.short : "Not sure yet",
        level: degree ? degree.level : "",
        page,
      },
    },
  };
}

/** Partner programme form: name, mobile, organisation, city, what they do, optional email, consent. */
function validatePartnerLead(b: Record<string, unknown>, spam: boolean): ValidationResult {
  const name = str(b.name, 60).replace(/\s+/g, " ");
  if (!NAME_RE.test(name)) return { ok: false, field: "name", message: "Enter your name in letters." };

  const phone = normalisePhone(str(b.phone, 20));
  const phoneErr = phoneProblem(phone);
  if (phoneErr) return { ok: false, field: "phone", message: phoneErr };

  const organisation = str(b.organisation, 80).replace(/\s+/g, " ");
  if (organisation.length < 2) return { ok: false, field: "organisation", message: "Enter your organisation's name." };

  const city = str(b.city, 60).replace(/\s+/g, " ");
  if (city.length < 2) return { ok: false, field: "city", message: "Enter your city." };

  const type = str(b.type, 40);
  if (!(PARTNER_TYPES as readonly string[]).includes(type)) return { ok: false, field: "type", message: "Choose what you do." };

  const email = str(b.email, 254).toLowerCase();
  if (email && !EMAIL_RE.test(email)) return { ok: false, field: "email", message: "Enter a valid email, or leave it empty." };

  if (b.consent !== true) return { ok: false, field: "consent", message: "Tick the box so we may call you." };

  const page = str(b.page, 120).startsWith("/") ? str(b.page, 120) : "";
  return {
    ok: true,
    spam,
    lead: { course: "", specialisation: "", qualification: "", start: "", name, phone, tracking: {}, source: "partner", partner: { organisation, city, type, email, page } },
  };
}

/**
 * Fixed-window rate limit in memory. On serverless hosting each instance keeps its own count, so this
 * stops bursts from one client, not a distributed attack. Move to a shared store if abuse appears.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  if (buckets.size > 5000) for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (b.count >= limit) return false;
  b.count += 1;
  return true;
}
