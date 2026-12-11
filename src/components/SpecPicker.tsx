"use client";

import { useId, useState } from "react";
import Icon from "./Icon";
import { PREFILL_EVENT } from "./QuickLeadForm";

type Props = { slug: string; short: string; years: number; emi: string; specialisations: string[] };

/** Themes for grouping. A specialisation that matches none goes into "More options". */
const THEMES: { name: string; match: RegExp }[] = [
  { name: "Data and technology", match: /analytics|data science|information technology|digital marketing|software|cyber|blockchain|machine learning|artificial intelligence|fintech|cloud/i },
  { name: "Global business", match: /international/i },
  { name: "Industry", match: /hospital|healthcare|construction/i },
  { name: "Leadership and pathways", match: /entrepreneur|dual|pmi|career restart|project management/i },
  { name: "Core management", match: /general management|human resource|marketing and sales|finance and accounting|production|operations|retail/i },
];

function group(specs: string[]) {
  const out = new Map<string, string[]>();
  for (const s of specs) {
    const theme = THEMES.find((t) => t.match.test(s))?.name ?? "More options";
    out.set(theme, [...(out.get(theme) ?? []), s]);
  }
  const order = ["Core management", "Data and technology", "Global business", "Industry", "Leadership and pathways", "More options"];
  return order.filter((o) => out.has(o)).map((o) => ({ name: o, specs: out.get(o)! }));
}

/** Pick a specialisation, see it summarised, and send it straight into the enquiry form. */
export default function SpecPicker({ slug, short, years, emi, specialisations }: Props) {
  const id = useId();
  const [pick, setPick] = useState(specialisations[0] ?? "");
  const groups = group(specialisations);
  const single = groups.length < 2;

  function ask() {
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { slug, specialisation: pick } }));
    const target = document.getElementById("enquire");
    target?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    target?.querySelector<HTMLInputElement>("input:not([type=hidden]):not([tabindex='-1'])")?.focus({ preventScroll: true });
  }

  return (
    <div className="spick">
      <div className="spick__groups">
        {groups.map((g) => (
          <div key={g.name} className="spick__group" role="group" aria-labelledby={single ? undefined : `${id}-${g.name.replace(/\W+/g, "-")}`} aria-label={single ? "Specialisations" : undefined}>
            {!single && (
              <h3 className="spick__h" id={`${id}-${g.name.replace(/\W+/g, "-")}`}>
                {g.name} <span>{g.specs.length}</span>
              </h3>
            )}
            <div className="spick__chips">
              {g.specs.map((s) => (
                <button key={s} type="button" className="spick__chip" aria-pressed={pick === s} onClick={() => setPick(s)}>
                  {pick === s && <Icon name="check" size={14} />}
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <aside className="spick__card" aria-live="polite" aria-label="Your pick">
        <p className="spick__label">Your pick</p>
        <p className="spick__name">Online {short} in {pick}</p>
        <dl className="spick__facts">
          <div><dt>Duration</dt><dd>{years} years, {years * 2} semesters</dd></div>
          <div><dt>Standard fee</dt><dd>EMI from {emi}/month</dd></div>
        </dl>
        <p className="spick__note">Some specialisations cost more than the standard fee. Your counsellor confirms the exact fee for this one.</p>
        <button type="button" className="pillbtn pillbtn--gold spick__cta" onClick={ask}>
          Get free counselling for this <Icon name="arrow" size={16} />
        </button>
      </aside>
    </div>
  );
}
