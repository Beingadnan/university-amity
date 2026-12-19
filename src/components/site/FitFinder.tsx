"use client";
import Link from "next/link";
import { useState } from "react";

export type FitProgramme = { slug: string; uni: string; degree: string; short: string; level: "PG" | "UG"; family: string; total: number; emi: number | null; naac: string };

const FAMILIES = ["Management", "Computing", "Commerce", "Arts"];
const BUDGETS = [{ label: "Up to ₹1 lakh", max: 100000 }, { label: "Up to ₹1.5 lakh", max: 150000 }, { label: "Up to ₹2 lakh", max: 200000 }, { label: "Any budget", max: Infinity }];

/** Four questions, then every programme that fits, sorted by the visitor's priority. Real data only. */
export default function FitFinder({ programmes }: { programmes: FitProgramme[] }) {
  const [level, setLevel] = useState<"PG" | "UG" | "">("");
  const [family, setFamily] = useState("");
  const [budget, setBudget] = useState<number | null>(null);
  const [priority, setPriority] = useState<"fee" | "naac" | "">("");
  const step = !level ? 1 : !family ? 2 : budget == null ? 3 : !priority ? 4 : 5;
  const naacRank = (n: string) => (n.includes("A++") ? 0 : n.includes("A+") ? 1 : 2);
  const results = programmes
    .filter((p) => p.level === level && p.family === family && p.total <= (budget ?? Infinity))
    .sort((a, b) => (priority === "naac" ? naacRank(a.naac) - naacRank(b.naac) || a.total - b.total : a.total - b.total));
  const opt = (selected: boolean, label: string, onClick: () => void, sub?: string) => (
    <button type="button" className="fit__opt" aria-pressed={selected} onClick={onClick}>
      <strong>{label}</strong>
      {sub && <small>{sub}</small>}
    </button>
  );
  const reset = () => { setLevel(""); setFamily(""); setBudget(null); setPriority(""); };
  return (
    <div className="fit">
      <ol className="fit__steps" aria-label="Progress">
        {["Level", "Subject", "Budget", "Priority"].map((s, i) => <li key={s} aria-current={step === i + 1 ? "step" : undefined} data-done={step > i + 1}>{s}</li>)}
      </ol>
      {step === 1 && <div className="fit__q"><h2>What have you completed?</h2><div className="fit__opts">{opt(false, "12th", () => setLevel("UG"), "Bachelor's degrees")}{opt(false, "Graduation", () => setLevel("PG"), "Master's degrees")}</div></div>}
      {step === 2 && <div className="fit__q"><h2>Which subject?</h2><div className="fit__opts">{FAMILIES.map((f) => opt(false, f, () => setFamily(f)))}</div></div>}
      {step === 3 && <div className="fit__q"><h2>Your budget for the whole programme?</h2><div className="fit__opts">{BUDGETS.map((b) => opt(false, b.label, () => setBudget(b.max)))}</div></div>}
      {step === 4 && <div className="fit__q"><h2>What matters most?</h2><div className="fit__opts">{opt(false, "Lowest fee", () => setPriority("fee"))}{opt(false, "Highest NAAC grade", () => setPriority("naac"))}</div></div>}
      {step === 5 && (
        <div className="fit__q" aria-live="polite">
          <h2>{results.length ? `${results.length} ${results.length === 1 ? "programme fits" : "programmes fit"}` : "Nothing fits all four answers"}</h2>
          {results.length === 0 && <p className="card__meta">Try a higher budget, or talk to a counsellor about the nearest options.</p>}
          <div className="grid grid--2 tbl-gap">
            {results.map((r) => (
              <Link key={r.slug} className="card card--link" href={`/courses/${r.slug}`}>
                <h3>{r.uni}, Online {r.short}</h3>
                <p className="card__figure">₹{new Intl.NumberFormat("en-IN").format(r.total)}<small>total fee, {r.naac}</small></p>
              </Link>
            ))}
          </div>
        </div>
      )}
      {step > 1 && <button type="button" className="btn btn--ghost btn--small fit__reset" onClick={reset}>Start again</button>}
    </div>
  );
}
