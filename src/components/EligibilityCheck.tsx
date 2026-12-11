"use client";

import { useId, useState } from "react";
import { PREFILL_EVENT } from "./QuickLeadForm";

export type EligOption = { label: string; qualification: string; verdict: string; tone: "yes" | "maybe" | "no" };

type Props = { slug: string; rule: string; options: EligOption[] };

export default function EligibilityCheck({ slug, rule, options }: Props) {
  const id = useId();
  const [pick, setPick] = useState<EligOption | null>(null);

  function continueToForm() {
    if (!pick) return;
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { qualification: pick.qualification, slug } }));
    const target = document.getElementById("enquire");
    target?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="elig">
      <fieldset className="elig__opts">
        <legend className="visually-hidden">Your qualification</legend>
        {options.map((o, i) => (
          <span key={o.label} className="choice">
            <input type="radio" id={`${id}-${i}`} name={`${id}-elig`} checked={pick?.label === o.label} onChange={() => setPick(o)} />
            <label htmlFor={`${id}-${i}`}>{o.label}</label>
          </span>
        ))}
      </fieldset>
      <div className="elig__result" aria-live="polite">
        {pick ? (
          <>
            <p className={`verdict verdict--${pick.tone}`}>{pick.verdict}</p>
            <button type="button" className="btn btn--primary" onClick={continueToForm}>
              {pick.tone === "no" ? "Ask about other programmes" : "Talk to a counsellor"}
            </button>
          </>
        ) : (
          <p className="elig__rule">Amity&rsquo;s rule: {rule}</p>
        )}
      </div>
    </div>
  );
}
