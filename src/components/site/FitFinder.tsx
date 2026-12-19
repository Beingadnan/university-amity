"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AddToCompare from "./AddToCompare";
import DegreeIcon, { type IconKey } from "./DegreeIcon";

export type FitProgramme = {
  slug: string; uniSlug: string; uni: string; degree: string; short: string; level: "PG" | "UG"; family: string;
  total: number; emi: number | null; naac: string; save: number; logo?: { src: string; w: number; h: number; dark?: boolean };
};

const INR = new Intl.NumberFormat("en-IN");
const inr = (n: number) => `₹${INR.format(n)}`;
const FAMILIES: { name: string; icon: IconKey; pg: string; ug: string }[] = [
  { name: "Management", icon: "mba", pg: "MBA", ug: "BBA" },
  { name: "Computing", icon: "bca", pg: "MCA", ug: "BCA" },
  { name: "Commerce", icon: "mcom", pg: "M.Com", ug: "B.Com" },
  { name: "Arts", icon: "ma", pg: "MA", ug: "BA" },
];
const BUDGETS = [{ label: "Up to ₹1 lakh", max: 100000 }, { label: "Up to ₹1.5 lakh", max: 150000 }, { label: "Up to ₹2 lakh", max: 200000 }, { label: "Any budget", max: Infinity }];
const STEPS = ["Level", "Subject", "Budget", "Priority"];
const naacRank = (n: string) => (n.includes("A++") ? 0 : n.includes("A+") ? 1 : 2);
const Tick = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>;
const Up = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>;

/** Four questions, then every programme that fits, sorted by the visitor's priority. Real data only. */
export default function FitFinder({ programmes }: { programmes: FitProgramme[] }) {
  const [level, setLevel] = useState<"PG" | "UG" | "">("");
  const [family, setFamily] = useState("");
  const [budget, setBudget] = useState<number | null>(null);
  const [priority, setPriority] = useState<"fee" | "naac" | "">("");
  const step = !level ? 1 : !family ? 2 : budget == null ? 3 : !priority ? 4 : 5;
  const head = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    head.current?.focus();
  }, [step]);

  const sortFn = (a: FitProgramme, b: FitProgramme) => (priority === "naac" ? naacRank(a.naac) - naacRank(b.naac) || a.total - b.total : a.total - b.total);
  const pool = programmes.filter((p) => p.level === level && p.family === family);
  const results = pool.filter((p) => p.total <= (budget ?? Infinity)).sort(sortFn);
  const nearest = results.length ? [] : [...pool].sort((a, b) => a.total - b.total).slice(0, 2);
  const budgetLabel = BUDGETS.find((b) => b.max === budget)?.label;

  const goTo = (s: number) => {
    if (s <= 1) setLevel("");
    if (s <= 2) setFamily("");
    if (s <= 3) setBudget(null);
    if (s <= 4) setPriority("");
  };
  const answers = [level === "PG" ? "Graduation" : level === "UG" ? "12th" : "", family, budgetLabel ?? "", priority === "fee" ? "Lowest fee" : priority === "naac" ? "Highest NAAC" : ""];
  const opt = (key: string, label: string, onClick: () => void, sub?: string, icon?: IconKey) => (
    <button key={key} type="button" className="fit2__opt" onClick={onClick}>
      {icon && <span className="fit2__opt-ic" aria-hidden="true"><DegreeIcon k={icon} size={22} /></span>}
      <span className="fit2__opt-t"><strong>{label}</strong>{sub && <small>{sub}</small>}</span>
      <span className="fit2__opt-go" aria-hidden="true"><Up /></span>
    </button>
  );

  return (
    <div className="fit2">
      <aside className="fit2__rail" aria-label="Your answers">
        <p className="fit2__rail-h">{step < 5 ? `Question ${step} of 4` : "Your answers"}</p>
        <ol className="fit2__steps">
          {STEPS.map((s, i) => {
            const n = i + 1;
            const state = step > n ? "done" : step === n ? "now" : "next";
            return (
              <li key={s} data-state={state} aria-current={state === "now" ? "step" : undefined}>
                <span className="fit2__dot" aria-hidden="true">{state === "done" ? <Tick /> : n}</span>
                <span className="fit2__lbl"><b>{s}</b>{state === "done" && <small>{answers[i]}</small>}</span>
                {state === "done" && <button type="button" className="fit2__edit" onClick={() => goTo(n)}>Change<span className="vh"> {s.toLowerCase()}</span></button>}
              </li>
            );
          })}
        </ol>
        <p className="fit2__rail-note"><Tick /> Uses each university&apos;s published fee. No sign-up.</p>
      </aside>

      <div className="fit2__main" aria-live="polite">
        {step === 1 && (
          <div className="fit2__q">
            <h2 ref={head} tabIndex={-1}>What have you completed?</h2>
            <p className="fit2__hint">This decides whether you see bachelor&apos;s or master&apos;s degrees.</p>
            <div className="fit2__opts">
              {opt("ug", "12th", () => setLevel("UG"), "See bachelor's degrees: BBA, BCA, B.Com, BA", "bba")}
              {opt("pg", "Graduation", () => setLevel("PG"), "See master's degrees: MBA, MCA, M.Com, MA", "ba")}
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="fit2__q">
            <h2 ref={head} tabIndex={-1}>Which subject interests you?</h2>
            <p className="fit2__hint">Pick the area you want to work in.</p>
            <div className="fit2__opts fit2__opts--4">
              {FAMILIES.map((f) => opt(f.name, f.name, () => setFamily(f.name), `Online ${level === "PG" ? f.pg : f.ug}`, f.icon))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="fit2__q">
            <h2 ref={head} tabIndex={-1}>Your budget for the whole programme?</h2>
            <p className="fit2__hint">Total fee across all semesters, before any scholarship. EMI is available on most programmes.</p>
            <div className="fit2__opts fit2__opts--4">
              {BUDGETS.map((b) => {
                const n = pool.filter((p) => p.total <= b.max).length;
                return opt(b.label, b.label, () => setBudget(b.max), `${n} ${n === 1 ? "programme" : "programmes"}`);
              })}
            </div>
          </div>
        )}
        {step === 4 && (
          <div className="fit2__q">
            <h2 ref={head} tabIndex={-1}>What matters most to you?</h2>
            <p className="fit2__hint">We sort your matches by this.</p>
            <div className="fit2__opts">
              {opt("fee", "Lowest fee", () => setPriority("fee"), "Cheapest total fee first", "bcom")}
              {opt("naac", "Highest NAAC grade", () => setPriority("naac"), "Best accreditation grade first", "elig")}
            </div>
          </div>
        )}
        {step === 5 && (
          <div className="fit2__q">
            <h2 ref={head} tabIndex={-1}>{results.length ? `${results.length} ${results.length === 1 ? "programme fits" : "programmes fit"} your answers` : "Nothing fits all four answers"}</h2>
            <p className="fit2__hint">{results.length ? `Sorted by ${priority === "naac" ? "NAAC grade, then fee" : "total fee"}. Fees as published by each university.` : "Here are the closest options above your budget. EMI can spread the fee."}</p>
            <ol className="fit2__res">
              {(results.length ? results : nearest).map((r, i) => (
                <li key={r.slug} className="fit2__card" data-top={(results.length > 0 && i === 0) || undefined}>
                  {results.length > 0 && i === 0 && <span className="fit2__flag">Best match</span>}
                  <div className="fit2__card-top">
                    <span className={`fit2__logo${r.logo?.dark ? " fit2__logo--dark" : ""}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- small pre-sized logo */}
                      {r.logo ? <img src={r.logo.src} alt={`${r.uni} logo`} width={r.logo.w} height={r.logo.h} loading="lazy" /> : <b>{r.uni}</b>}
                    </span>
                    {r.naac && <span className="fit2__naac">{r.naac.replace("NAAC ", "")}<small>NAAC</small></span>}
                  </div>
                  <h3><Link href={`/courses/${r.slug}`}>{r.uni}, Online {r.short}</Link></h3>
                  <dl className="fit2__money">
                    <div><dt>Total fee</dt><dd className="num">{inr(r.total)}</dd></div>
                    <div><dt>EMI from</dt><dd className="num">{r.emi ? `${inr(r.emi)}/mo` : "On request"}</dd></div>
                  </dl>
                  {r.save > 0 && <p className="fit2__save"><Tick /> Save {inr(r.save)} paying at once</p>}
                  <div className="fit2__card-foot">
                    <Link className="fit2__view" href={`/courses/${r.slug}`}>Fees and details <Up /><span className="vh"> for {r.uni} Online {r.short}</span></Link>
                    <AddToCompare slug={r.uniSlug} name={r.uni} />
                  </div>
                </li>
              ))}
            </ol>
            <div className="fit2__after">
              <p><b>Want a second opinion?</b> A counsellor can go through these with you, free.</p>
              <a className="fit2__cta" href="#enquire">Talk to a counsellor <Up /></a>
              <button type="button" className="fit2__restart" onClick={() => goTo(1)}>Start again</button>
            </div>
          </div>
        )}
        {step > 1 && step < 5 && <button type="button" className="fit2__back" onClick={() => goTo(step - 1)}>Back</button>}
      </div>
    </div>
  );
}
