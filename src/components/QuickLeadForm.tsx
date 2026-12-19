"use client";
import { AMITY_BASE } from "@/content/programmes";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { NOT_SURE, QUALIFICATIONS } from "@/lib/lead";
import { phoneInputValue, phoneProblem } from "@/lib/phone";
import type { Level } from "@/content/programmes";

export type QuickProgramme = { slug: string; short: string; level: Level; specialisations?: string[] };

type Props = {
  /** Fixed programme on programme pages; on the home page the visitor picks from `choices`. */
  programme?: QuickProgramme;
  choices?: QuickProgramme[];
  heading: string;
  subheading?: string;
  bullets?: string[];
  submitLabel?: string;
  /** Ask for a one-time code before submitting (set when OTP is configured on the server). */
  otp?: boolean;
  /** Where the code is sent, for the form's messages. */
  otpVia?: "WhatsApp" | "SMS";
};

const ATTR_KEY = "sm_attr";
const TRACKED = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
export const PREFILL_EVENT = "lead:prefill";
export const CONVERSION_KEY = "sm_conversion";
/** Set once a lead is saved, so the pop-up form never asks again in this visit. */
export const LEAD_DONE_KEY = "sm_lead_done";
/** Phone in +91 form, kept only until the thank-you page sends it (hashed by gtag) for enhanced conversions. */
export const CONVERSION_PHONE_KEY = "sm_conversion_phone";

function readTracking(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const saved = sessionStorage.getItem(ATTR_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  const params = new URLSearchParams(window.location.search);
  const t: Record<string, string> = { landing: window.location.pathname };
  for (const k of TRACKED) {
    const v = params.get(k);
    if (v) t[k] = v.slice(0, 300);
  }
  try {
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(t));
  } catch {}
  return t;
}

/** One-screen enquiry form: name, mobile, programme or specialisation, qualification, consent. */
export default function QuickLeadForm({ programme, choices, heading, subheading, bullets, submitLabel = "Get free counselling", otp = false, otpVia = "SMS" }: Props) {
  const id = useId();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [slug, setSlug] = useState(programme?.slug ?? "");
  const current = programme ?? choices?.find((c) => c.slug === slug);
  const slugRef = useRef(slug);
  useEffect(() => {
    slugRef.current = slug;
  }, [slug]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [spec, setSpec] = useState("");
  const [qual, setQual] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<{ field: string; message: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [otpState, setOtpState] = useState<"idle" | "sending" | "sent" | "checking" | "verified">("idle");
  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const cleanPhone = phone;

  function onPhoneChange(v: string) {
    const next = phoneInputValue(v);
    setPhone(next);
    if (error?.field === "phone" && !phoneProblem(next)) setError(null);
    if (otpState !== "idle") {
      setOtpState("idle");
      setCode("");
    }
  }

  async function sendCode() {
    { const pe = phoneProblem(cleanPhone); if (pe) return setError({ field: "phone", message: pe }); }
    setError(null);
    setOtpState("sending");
    try {
      const res = await fetch("/api/otp/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone: cleanPhone }) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setOtpState("idle");
        return setError({ field: "phone", message: data.error || "We could not send the code. Try again." });
      }
      setOtpState("sent");
      setCooldown(30);
      requestAnimationFrame(() => document.getElementById(`${id}-otp`)?.focus());
    } catch {
      setOtpState("idle");
      setError({ field: "phone", message: "No connection. Check your internet and try again." });
    }
  }

  async function verifyCode() {
    if (!/^\d{4,8}$/.test(code.trim())) return setError({ field: "otp", message: `Enter the 6-digit code from the ${otpVia} message.` });
    setError(null);
    setOtpState("checking");
    try {
      const res = await fetch("/api/otp/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone: cleanPhone, code: code.trim() }) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setOtpState("sent");
        return setError({ field: "otp", message: data.error || "That code is not right." });
      }
      setOtpState("verified");
    } catch {
      setOtpState("sent");
      setError({ field: "otp", message: "No connection. Check your internet and try again." });
    }
  }

  useEffect(() => {
    readTracking();
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<{ qualification?: string; slug: string; specialisation?: string }>).detail;
      if (!d || !d.slug) return;
      if (programme) {
        if (d.slug !== programme.slug) return;
      } else {
        if (!choices?.some((c) => c.slug === d.slug)) return;
        if (slugRef.current !== d.slug) {
          setSlug(d.slug);
          setSpec("");
          setQual("");
        }
      }
      if (d.qualification) setQual(d.qualification);
      const specs = programme?.specialisations ?? choices?.find((c) => c.slug === d.slug)?.specialisations;
      if (d.specialisation && specs?.includes(d.specialisation)) setSpec(d.specialisation);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, [programme, choices]);

  const err = (f: string) => (error?.field === f ? error.message : "");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[\p{L}][\p{L} .'-]{1,59}$/u.test(name.trim())) return setError({ field: "name", message: "Enter your name in letters, as on your marksheet." });
    { const pe = phoneProblem(cleanPhone); if (pe) return setError({ field: "phone", message: pe }); }
    if (otp && otpState !== "verified") return setError({ field: "otp", message: otpState === "idle" ? "Tap Get OTP to verify your mobile number." : `Enter the code from the ${otpVia} message and tap Verify.` });
    if (!current) return setError({ field: "course", message: "Choose a programme." });
    if (current.specialisations?.length && !spec) return setError({ field: "specialisation", message: "Choose a specialisation, or Not sure yet." });
    if (!qual) return setError({ field: "qualification", message: "Choose your highest qualification." });
    if (!consent) return setError({ field: "consent", message: "Tick the box so a counsellor may call you." });

    setBusy(true);
    setError(null);
    const company = (formRef.current?.elements.namedItem("company") as HTMLInputElement | null)?.value || "";
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course: current.slug, specialisation: spec, qualification: qual, start: "", name: name.trim(), phone: cleanPhone, consent, company, tracking: readTracking() }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; field?: string; leadId?: string };
      if (!res.ok || !data.ok) {
        setError({ field: data.field || "form", message: data.error || "That did not go through. Try again in a minute." });
        setBusy(false);
        return;
      }
      // Lets the thank-you page count one Google Ads conversion for this lead, and only this lead.
      // No lead ID means the server did not save a new lead (repeat number, bot, dry run): count nothing.
      try {
        sessionStorage.setItem(LEAD_DONE_KEY, "1");
        if (data.leadId) {
          sessionStorage.setItem(CONVERSION_KEY, data.leadId);
          sessionStorage.setItem(CONVERSION_PHONE_KEY, `+91${cleanPhone}`);
        } else {
          sessionStorage.removeItem(CONVERSION_KEY);
          sessionStorage.removeItem(CONVERSION_PHONE_KEY);
        }
      } catch {}
      router.push(`${AMITY_BASE}/thank-you?p=${encodeURIComponent(current.slug)}`);
    } catch {
      setError({ field: "form", message: "No connection. Check your internet and try again." });
      setBusy(false);
    }
  }

  const described = (f: string) => (err(f) ? `${id}-err-${f}` : undefined);
  /** The message sits right under the field it is about, so the visitor sees what to fix. */
  const fieldErr = (f: string) =>
    err(f) ? <p className="qf__fielderr" id={`${id}-err-${f}`} role="alert">{err(f)}</p> : null;
  const formLevel = error && (error.field === "form" || error.field === "consent") ? error.message : "";

  return (
    <form ref={formRef} className="qf" onSubmit={submit} noValidate aria-labelledby={`${id}-h`}>
      <div className="qf__top">
        <h2 id={`${id}-h`} className="qf__h">{heading}</h2>
        {subheading && <p className="qf__sub">{subheading}</p>}
      </div>
      {bullets && bullets.length > 0 && (
        <ul className="qf__bullets">
          {bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
      <div className="qf__body">
        <label className="visually-hidden" htmlFor={`${id}-name`}>Full name</label>
        <input className="qf__in" id={`${id}-name`} name="name" autoComplete="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={err("name") ? true : undefined} aria-describedby={described("name")} />
        {fieldErr("name")}

        <label className="visually-hidden" htmlFor={`${id}-phone`}>Mobile number</label>
        <div className={`qf__phone${otpState === "verified" ? " is-verified" : ""}${err("phone") ? " is-invalid" : ""}`}>
          <span aria-hidden="true">+91</span>
          <input className="qf__in" id={`${id}-phone`} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" placeholder="10-digit mobile number" value={phone} onChange={(e) => onPhoneChange(e.target.value)} onBlur={() => { const pe = phone ? phoneProblem(phone) : null; if (pe) setError({ field: "phone", message: pe }); }} readOnly={otpState === "verified"} aria-invalid={err("phone") ? true : undefined} aria-describedby={described("phone")} />
          {otp && otpState === "verified" && <span className="qf__ok">Verified</span>}
          {otp && (otpState === "idle" || otpState === "sending") && (
            <button type="button" className="qf__otpbtn" onClick={sendCode} disabled={otpState === "sending"} aria-busy={otpState === "sending" || undefined}>
              {otpState === "sending" ? "Sending" : "Get OTP"}
            </button>
          )}
        </div>
        {fieldErr("phone")}
        {otp && (otpState === "sent" || otpState === "checking") && (
          <div className="qf__otprow">
            <label className="visually-hidden" htmlFor={`${id}-otp`}>{`OTP sent to your ${otpVia === "WhatsApp" ? "WhatsApp" : "mobile"}`}</label>
            <input className="qf__in" id={`${id}-otp`} name="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder="Enter OTP" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} aria-invalid={err("otp") ? true : undefined} aria-describedby={described("otp")} />
            <button type="button" className="pillbtn pillbtn--line qf__verify" onClick={verifyCode} disabled={otpState === "checking"} aria-busy={otpState === "checking" || undefined}>
              {otpState === "checking" ? "Checking" : "Verify"}
            </button>
            <p className="qf__resend">
              {cooldown > 0 ? `Code sent on ${otpVia} to +91 ${cleanPhone}. Resend in ${cooldown}s.` : <>Didn&rsquo;t get it? <button type="button" className="linkbtn" onClick={sendCode}>Resend OTP</button></>}
            </p>
          </div>
        )}
        {fieldErr("otp")}

        {choices && !programme && (
          <>
            <label className="visually-hidden" htmlFor={`${id}-course`}>Programme</label>
            <select className="qf__in" id={`${id}-course`} value={slug} onChange={(e) => { setSlug(e.target.value); setSpec(""); setQual(""); }} aria-invalid={err("course") ? true : undefined} aria-describedby={described("course")}>
              <option value="">Select programme</option>
              <optgroup label="After graduation">
                {choices.filter((c) => c.level === "PG").map((c) => <option key={c.slug} value={c.slug}>Online {c.short}</option>)}
              </optgroup>
              <optgroup label="After 12th">
                {choices.filter((c) => c.level === "UG").map((c) => <option key={c.slug} value={c.slug}>Online {c.short}</option>)}
              </optgroup>
            </select>
            {fieldErr("course")}
          </>
        )}

        {current?.specialisations?.length ? (
          <>
            <label className="visually-hidden" htmlFor={`${id}-spec`}>Specialisation</label>
            <select className="qf__in" id={`${id}-spec`} value={spec} onChange={(e) => setSpec(e.target.value)} aria-invalid={err("specialisation") ? true : undefined} aria-describedby={described("specialisation")}>
              <option value="">Select specialisation</option>
              {current.specialisations.map((s) => <option key={s} value={s}>{s}</option>)}
              <option value={NOT_SURE}>{NOT_SURE}</option>
            </select>
            {fieldErr("specialisation")}
          </>
        ) : null}

        <label className="visually-hidden" htmlFor={`${id}-qual`}>Highest qualification</label>
        <select className="qf__in" id={`${id}-qual`} value={qual} onChange={(e) => setQual(e.target.value)} aria-invalid={err("qualification") ? true : undefined} aria-describedby={described("qualification")}>
          <option value="">Highest qualification</option>
          {(current ? QUALIFICATIONS[current.level] : [...QUALIFICATIONS.PG, ...QUALIFICATIONS.UG.filter((q) => !QUALIFICATIONS.PG.includes(q))]).map((q) => <option key={q} value={q}>{q}</option>)}
        </select>
        {fieldErr("qualification")}

        <div className="hp" aria-hidden="true">
          <label htmlFor={`${id}-company`}>Company</label>
          <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <label className="qf__consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>I agree that Success Mentorix may call, SMS or WhatsApp me about this enquiry, and that my number may be used in scrambled form to measure ads.</span>
        </label>

        <button type="submit" className="pillbtn pillbtn--gold qf__submit" aria-busy={busy || undefined} disabled={busy}>
          {busy ? "Sending" : submitLabel}
        </button>
        <p className="qf__err" id={`${id}-err`} role="alert">{formLevel}</p>
      </div>
    </form>
  );
}
