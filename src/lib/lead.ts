import { bySlug, type Level } from "@/content/programmes";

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
};

export type ValidationResult = { ok: true; lead: Lead; spam: boolean } | { ok: false; field: string; message: string };

const NAME_RE = /^[\p{L}][\p{L} .'-]{1,59}$/u;
const PHONE_RE = /^[6-9]\d{9}$/;

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export function normalisePhone(raw: string): string {
  return raw.replace(/[\s-]/g, "").replace(/^(\+91|0091|91|0)(?=[6-9]\d{9}$)/, "");
}

/** Server-side validation. The browser runs the same checks for speed, but only this one is trusted. */
export function validateLead(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") return { ok: false, field: "form", message: "The form could not be read." };
  const b = body as Record<string, unknown>;
  const spam = str(b.company, 200).length > 0;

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
  if (!PHONE_RE.test(phone)) return { ok: false, field: "phone", message: "Enter a 10-digit Indian mobile number." };

  if (b.consent !== true) return { ok: false, field: "consent", message: "Tick the box so a counsellor may call you." };

  const tracking: Lead["tracking"] = {};
  const t = (b.tracking && typeof b.tracking === "object" ? b.tracking : {}) as Record<string, unknown>;
  for (const k of TRACKING_KEYS) {
    const v = str(t[k], 300);
    if (v) tracking[k] = v;
  }

  return { ok: true, spam, lead: { course: programme.slug, specialisation, qualification, start, name, phone, tracking } };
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
