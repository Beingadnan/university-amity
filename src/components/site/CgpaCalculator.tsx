"use client";
import { useId, useState } from "react";

/** CGPA to percentage. The 9.5 multiplier is CBSE's rule; many universities publish their own formula on the marksheet. */
export default function CgpaCalculator() {
  const id = useId();
  const [cgpa, setCgpa] = useState("");
  const [scale, setScale] = useState<"9.5" | "10" | "4">("9.5");
  const value = Number(cgpa);
  const max = scale === "4" ? 4 : 10;
  const valid = cgpa !== "" && Number.isFinite(value) && value >= 0 && value <= max;
  const pct = !valid ? null : scale === "9.5" ? value * 9.5 : scale === "10" ? value * 10 : (value / 4) * 100;
  return (
    <div className="emi cgpa">
      <div className="emi__controls">
        <div className="field">
          <label htmlFor={`${id}-c`}>Your CGPA</label>
          <input id={`${id}-c`} inputMode="decimal" value={cgpa} onChange={(e) => setCgpa(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))} aria-invalid={cgpa !== "" && !valid ? true : undefined} aria-describedby={`${id}-help`} placeholder={scale === "4" ? "e.g. 3.2" : "e.g. 7.8"} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-s`}>Formula</label>
          <select id={`${id}-s`} value={scale} onChange={(e) => setScale(e.target.value as typeof scale)}>
            <option value="9.5">CGPA × 9.5 (CBSE, many Indian universities)</option>
            <option value="10">CGPA × 10</option>
            <option value="4">4-point scale</option>
          </select>
        </div>
      </div>
      <p className="emi__out" aria-live="polite">
        {pct == null ? <span className="card__meta" id={`${id}-help`}>{cgpa === "" ? `Enter a CGPA between 0 and ${max}.` : `CGPA must be between 0 and ${max}.`}</span> : <><span className="card__figure num">{pct.toFixed(2)}%</span><span className="card__meta">equivalent percentage</span></>}
      </p>
      <p className="card__meta">If your marksheet or university states its own conversion formula, that formula is the one that counts for admission.</p>
    </div>
  );
}
