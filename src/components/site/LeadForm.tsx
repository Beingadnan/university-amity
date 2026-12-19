"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { normalisePhone, phoneInputValue, phoneProblem } from "@/lib/phone";
import { track } from "./Track";

type Option = { value: string; label: string };
type Props = {
  title?: string;
  intro?: string;
  courses: Option[];
  universities: Option[];
  defaultCourse?: string;
  defaultUniversity?: string;
  submitLabel?: string;
  id?: string;
  /** Hides the university choice and the intro, for small hero cards. */
  compact?: boolean;
};

const NAME_RE = /^[\p{L}][\p{L} .'-]{1,59}$/u;
/** Set once a visitor has sent an enquiry in this tab, so the timed pop-up stops asking. */
export const SITE_LEAD_DONE_KEY = "sm_site_lead_done";
const TRACKED = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

function tracking(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const t: Record<string, string> = { landing: window.location.pathname };
  for (const k of TRACKED) {
    const v = params.get(k);
    if (v) t[k] = v.slice(0, 300);
  }
  return t;
}

/** Enquiry form for the main site. The API repeats every check; these only give instant feedback. */
export default function LeadForm({ title = "Get free counselling", intro = "A counsellor calls you back with fees, eligibility and the next intake.", courses, universities, defaultCourse = "", defaultUniversity = "", submitLabel = "Request a call back", id, compact = false }: Props) {
  const uid = useId();
  const [course, setCourse] = useState(defaultCourse);
  const [university, setUniversity] = useState(defaultUniversity);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [formError, setFormError] = useState("");

  function check() {
    const e: Record<string, string> = {};
    if (!course) e.course = "Choose a programme.";
    if (!NAME_RE.test(name.trim().replace(/\s+/g, " "))) e.name = "Enter your name in letters.";
    const p = phoneProblem(normalisePhone(phone));
    if (p) e.phone = p;
    if (!consent) e.consent = "Tick the box so a counsellor may call you.";
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (state === "sending") return;
    const e = check();
    setErrors(e);
    setFormError("");
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      (ev.currentTarget.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setState("sending");
    const company = (ev.currentTarget.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "site", course, university, name: name.trim(), phone: normalisePhone(phone), consent, company, page: window.location.pathname, tracking: tracking() }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; field?: string };
      if (!res.ok || !data.ok) {
        if (data.field && data.field !== "form") setErrors({ [data.field]: data.error || "Check this field." });
        setFormError(data.error || "We could not send your request. Please try again.");
        setState("idle");
        return;
      }
      try {
        sessionStorage.setItem(SITE_LEAD_DONE_KEY, "1");
      } catch {}
      track("generate_lead", { course, university: university || "undecided", page: window.location.pathname });
      const label = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL;
      const gads = process.env.NEXT_PUBLIC_GADS_ID;
      if (label && gads) track("conversion", { send_to: `${gads}/${label}` });
      setState("done");
    } catch {
      setFormError("No connection. Check your internet and try again.");
      setState("idle");
    }
  }

  const err = (k: string) => (errors[k] ? <span className="field__err" id={`${uid}-${k}-err`}>{errors[k]}</span> : null);
  const aria = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <div className={compact ? "lead lead--compact" : "lead"} id={id}>
      <h2>{title}</h2>
      {!compact && <p>{intro}</p>}
      {state === "done" ? (
        <div className="lead__done" role="status">
          <strong>Thank you, {name.trim().split(" ")[0]}.</strong>
          <p>A Success Mentorix counsellor will call you on +91 {normalisePhone(phone)}, usually within a working day. Counselling is free.</p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor={`${uid}-course`}>Programme</label>
            <select id={`${uid}-course`} name="course" value={course} onChange={(e) => setCourse(e.target.value)} {...aria("course")}>
              <option value="">Choose a programme</option>
              {courses.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              <option value="not-sure">Not sure yet</option>
            </select>
            {err("course")}
          </div>
          {!compact && <div className="field">
            <label htmlFor={`${uid}-uni`}>University <span className="card__meta">(optional)</span></label>
            <select id={`${uid}-uni`} name="university" value={university} onChange={(e) => setUniversity(e.target.value)}>
              <option value="">Help me choose</option>
              {universities.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
            </select>
          </div>}
          <div className="field">
            <label htmlFor={`${uid}-name`}>Your name</label>
            <input id={`${uid}-name`} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} {...aria("name")} />
            {err("name")}
          </div>
          <div className="field">
            <label htmlFor={`${uid}-phone`}>Mobile number</label>
            <div className="phone">
              <span>+91</span>
              <input id={`${uid}-phone`} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(phoneInputValue(e.target.value))} {...aria("phone")} />
            </div>
            {err("phone")}
          </div>
          <div className="hp" aria-hidden="true">
            <label>Company <input name="company" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label className="consent">
            <input type="checkbox" name="consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} {...aria("consent")} />
            <span>I agree that Success Mentorix may call, WhatsApp or email me about this enquiry. See our <Link className="link" href="/privacy">privacy policy</Link>.</span>
          </label>
          {err("consent")}
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <button className="btn btn--primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : submitLabel}</button>
          <p className="lead__note">Free for students. We never ask you to pay us.</p>
        </form>
      )}
    </div>
  );
}
