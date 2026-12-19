"use client";
import { useId, useState } from "react";

const INR = new Intl.NumberFormat("en-IN");

/** Monthly instalment for a total fee. 0% means a no-cost EMI; the lender and the rate are set by the university's partner. */
export default function EmiCalculator({ total }: { total: number }) {
  const id = useId();
  const [months, setMonths] = useState(24);
  const [rate, setRate] = useState(0);
  const r = rate / 1200;
  const emi = r === 0 ? total / months : (total * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  return (
    <div className="emi" aria-labelledby={`${id}-h`}>
      <h3 id={`${id}-h`}>EMI calculator</h3>
      <div className="emi__controls">
        <div className="field">
          <label htmlFor={`${id}-m`}>Months</label>
          <select id={`${id}-m`} value={months} onChange={(e) => setMonths(Number(e.target.value))}>
            {[6, 12, 18, 24, 36].map((m) => <option key={m} value={m}>{m} months</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${id}-r`}>Interest a year</label>
          <select id={`${id}-r`} value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            {[0, 10, 12, 14].map((x) => <option key={x} value={x}>{x === 0 ? "0% (no-cost EMI)" : `${x}%`}</option>)}
          </select>
        </div>
      </div>
      <p className="emi__out"><span className="card__figure num">₹{INR.format(Math.round(emi))}</span> a month for {months} months</p>
      <p className="card__meta">An estimate on the full fee of ₹{INR.format(total)}. Which plans are available, and at what rate, is set by the university and its lending partner.</p>
    </div>
  );
}
