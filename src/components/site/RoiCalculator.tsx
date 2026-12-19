"use client";
import { useId, useState } from "react";

type Option = { slug: string; label: string; total: number };
const INR = new Intl.NumberFormat("en-IN");

/** Payback on a programme fee from the salary rise the visitor expects. Every figure is the visitor's own input. */
export default function RoiCalculator({ options }: { options: Option[] }) {
  const id = useId();
  const [slug, setSlug] = useState(options[0]?.slug ?? "");
  const [now, setNow] = useState("");
  const [after, setAfter] = useState("");
  const fee = options.find((o) => o.slug === slug)?.total ?? 0;
  const a = Number(now) * 100000;
  const b = Number(after) * 100000;
  const valid = now !== "" && after !== "" && a >= 0 && b > 0;
  const rise = valid ? b - a : 0;
  const months = rise > 0 ? Math.ceil(fee / (rise / 12)) : null;
  const fiveYear = valid ? rise * 5 - fee : 0;
  return (
    <div className="emi">
      <div className="field">
        <label htmlFor={`${id}-p`}>Programme</label>
        <select id={`${id}-p`} value={slug} onChange={(e) => setSlug(e.target.value)}>
          {options.map((o) => <option key={o.slug} value={o.slug}>{o.label} (₹{INR.format(o.total)})</option>)}
        </select>
      </div>
      <div className="emi__controls">
        <div className="field">
          <label htmlFor={`${id}-a`}>Salary now (lakh a year)</label>
          <input id={`${id}-a`} inputMode="decimal" placeholder="4.5" value={now} onChange={(e) => setNow(e.target.value.replace(/[^\d.]/g, "").slice(0, 6))} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-b`}>Salary you expect after (lakh a year)</label>
          <input id={`${id}-b`} inputMode="decimal" placeholder="6" value={after} onChange={(e) => setAfter(e.target.value.replace(/[^\d.]/g, "").slice(0, 6))} />
        </div>
      </div>
      <div aria-live="polite">
        {!valid ? (
          <p className="card__meta">Enter both salaries to see when the fee pays for itself.</p>
        ) : months == null ? (
          <p className="card__meta">The salary after should be higher than the salary now for the fee to pay back.</p>
        ) : (
          <dl className="roi">
            <div><dt>Fee pays back in</dt><dd className="num">{months} months</dd></div>
            <div><dt>Gain over 5 years, after the fee</dt><dd className="num">₹{INR.format(Math.round(fiveYear))}</dd></div>
          </dl>
        )}
      </div>
      <p className="card__meta">A rough estimate from your own numbers, before tax and without salary growth. No degree guarantees a salary.</p>
    </div>
  );
}
