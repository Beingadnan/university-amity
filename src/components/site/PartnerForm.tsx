"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { normalisePhone, phoneInputValue, phoneProblem } from "@/lib/phone";
import { track } from "./Track";

const NAME_RE = /^[\p{L}][\p{L} .'-]{1,59}$/u;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
// Same list as PARTNER_TYPES in lib/lead.ts, which the API checks.
const TYPES = ["Education consultant", "Coaching institute", "Training centre", "Career counsellor", "Other"];

/**
 * Partner programme enquiry. It goes to its own tab in the leads sheet and is never counted as a
 * student lead or an ad conversion. The API repeats every check; these only give instant feedback.
 */
export default function PartnerForm() {
  const uid = useId();
  const [f, setF] = useState({ name: "", phone: "", organisation: "", city: "", type: "", email: "" });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [formError, setFormError] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  function check() {
    const e: Record<string, string> = {};
    if (!NAME_RE.test(f.name.trim().replace(/\s+/g, " "))) e.name = "Enter your name in letters.";
    const p = phoneProblem(normalisePhone(f.phone));
    if (p) e.phone = p;
    if (f.organisation.trim().length < 2) e.organisation = "Enter your organisation's name.";
    if (f.city.trim().length < 2) e.city = "Enter your city.";
    if (!f.type) e.type = "Choose what you do.";
    if (f.email.trim() && !EMAIL_RE.test(f.email.trim())) e.email = "Enter a valid email, or leave it empty.";
    if (!consent) e.consent = "Tick the box so we may call you.";
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (state === "sending") return;
    const e = check();
    setErrors(e);
    setFormError("");
    if (Object.keys(e).length) {
      (ev.currentTarget.querySelector(`[name="${Object.keys(e)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setState("sending");
    const company = (ev.currentTarget.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "partner", ...f, name: f.name.trim(), phone: normalisePhone(f.phone), email: f.email.trim(), consent, company, page: window.location.pathname }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; field?: string };
      if (!res.ok || !data.ok) {
        if (data.field && data.field !== "form") setErrors({ [data.field]: data.error || "Check this field." });
        setFormError(data.error || "We could not send your details. Please try again.");
        setState("idle");
        return;
      }
      track("partner_enquiry", { partner_type: f.type });
      setState("done");
    } catch {
      setFormError("No connection. Check your internet and try again.");
      setState("idle");
    }
  }

  const err = (k: string) => (errors[k] ? <span className="field__err" id={`${uid}-${k}-err`}>{errors[k]}</span> : null);
  const aria = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  if (state === "done") {
    return (
      <div className="lead__done" role="status">
        <strong>Thank you, {f.name.trim().split(" ")[0]}.</strong>
        <p>Our partnerships team will call you on +91 {normalisePhone(f.phone)}, usually within a working day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor={`${uid}-name`}>Your name</label>
        <input id={`${uid}-name`} name="name" autoComplete="name" value={f.name} onChange={set("name")} {...aria("name")} />
        {err("name")}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-phone`}>Mobile number</label>
        <div className="phone">
          <span>+91</span>
          <input id={`${uid}-phone`} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={f.phone} onChange={(e) => setF({ ...f, phone: phoneInputValue(e.target.value) })} {...aria("phone")} />
        </div>
        {err("phone")}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-org`}>Organisation</label>
        <input id={`${uid}-org`} name="organisation" autoComplete="organization" maxLength={80} value={f.organisation} onChange={set("organisation")} {...aria("organisation")} />
        {err("organisation")}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-city`}>City</label>
        <input id={`${uid}-city`} name="city" autoComplete="address-level2" maxLength={60} value={f.city} onChange={set("city")} {...aria("city")} />
        {err("city")}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-type`}>What you do</label>
        <select id={`${uid}-type`} name="type" value={f.type} onChange={set("type")} {...aria("type")}>
          <option value="">Choose one</option>
          {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {err("type")}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-email`}>Email <span className="card__meta">(optional)</span></label>
        <input id={`${uid}-email`} name="email" type="email" autoComplete="email" maxLength={254} value={f.email} onChange={set("email")} {...aria("email")} />
        {err("email")}
      </div>
      <div className="hp" aria-hidden="true">
        <label>Company <input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} {...aria("consent")} />
        <span>I agree that Success Mentorix may call, WhatsApp or email me about the partner programme. See our <Link className="link" href="/privacy">privacy policy</Link>.</span>
      </label>
      {err("consent")}
      {formError && <p className="form-error" role="alert">{formError}</p>}
      <button className="btn btn--primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send my details"}</button>
    </form>
  );
}
