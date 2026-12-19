"use client";
import { amityPath } from "@/content/programmes";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import Icon from "./Icon";
import { PREFILL_EVENT } from "./QuickLeadForm";

export type FinderProgramme = { slug: string; short: string; name: string; level: "UG" | "PG"; family: string; years: number; emi: number; oneTime: number };

type Props = { programmes: FinderProgramme[]; head: React.ReactNode };

const STAGES = [
  { id: "school", label: "Finishing or finished 12th", sub: "Bachelor's degrees you can start after Class 12", level: "UG" as const },
  { id: "graduate", label: "I have a degree", sub: "Master's degrees for graduates", level: "PG" as const },
  { id: "working-degree", label: "Working, with a degree", sub: "A master's you can study online alongside work", level: "PG" as const },
  { id: "working", label: "Working, no degree yet", sub: "Your first degree, studied online", level: "UG" as const },
];

const INTERESTS = [
  { id: "Management", sub: "Business, marketing, HR and finance" },
  { id: "Computing", sub: "Software, IT and computer applications" },
  { id: "Commerce", sub: "Accounts, tax and banking" },
  { id: "Arts and media", sub: "Journalism, media and the humanities" },
  { id: "Science", sub: "Data, statistics and machine learning" },
  { id: "Policy", sub: "Government and public policy" },
];

const STEPS = ["Where you are now", "What you want to work in", "Your programmes"];

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Two questions, one at a time, then the matching programmes with their real fees. */
export default function ProgrammeFinder({ programmes, head }: Props) {
  const id = useId();
  const [step, setStep] = useState(0);
  const [stage, setStage] = useState("");
  const [interest, setInterest] = useState("");
  const body = useRef<HTMLDivElement>(null);
  const level = STAGES.find((s) => s.id === stage)?.level;

  const results = useMemo(() => {
    if (!level || !interest) return [];
    const sameLevel = programmes.filter((x) => x.level === level);
    const exact = sameLevel.filter((x) => x.family === interest);
    if (exact.length) return exact;
    return sameLevel.filter((x) => x.family === "Management" || x.family === "Computing").slice(0, 2);
  }, [programmes, level, interest]);
  const exactMatch = results.some((r) => r.family === interest);

  function go(next: number) {
    setStep(next);
    // Move focus to the new step's heading so keyboard and screen-reader users follow along.
    requestAnimationFrame(() => body.current?.querySelector<HTMLElement>("[data-step-focus]")?.focus());
  }

  function ask(slug: string) {
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { slug } }));
    const target = document.getElementById("enquire");
    target?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    target?.querySelector<HTMLInputElement>("input:not([type=hidden]):not([tabindex='-1'])")?.focus({ preventScroll: true });
  }

  function onKeys(e: React.KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey || step > 1) return;
    const n = Number(e.key);
    if (!Number.isInteger(n) || n < 1) return;
    if (step === 0 && n <= STAGES.length) { setStage(STAGES[n - 1].id); go(1); }
    if (step === 1 && n <= INTERESTS.length) { setInterest(INTERESTS[n - 1].id); go(2); }
  }

  const stageLabel = STAGES.find((s) => s.id === stage)?.label;

  return (
    <div className="quiz">
      <div className="quiz__side">
        {head}
        <ol className="quiz__steps">
          {STEPS.map((s, i) => (
            <li key={s} className={i === step ? "is-now" : i < step ? "is-done" : undefined} aria-current={i === step ? "step" : undefined}>
              <span className="quiz__dot" aria-hidden="true">{i < step ? <Icon name="check" size={14} /> : i + 1}</span>
              <span>
                {s}
                {i === 0 && step > 0 && stageLabel && <small>{stageLabel}</small>}
                {i === 1 && step > 1 && interest && <small>{interest}</small>}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="quiz__body" ref={body} onKeyDown={onKeys}>
        <div className="quiz__bar" aria-hidden="true"><span style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} /></div>

        {step === 0 && (
          <div className="quiz__q" role="group" aria-labelledby={`${id}-q1`}>
            <h3 className="quiz__h" id={`${id}-q1`} tabIndex={-1} data-step-focus>
              <small>Step 1 of 2<span className="quiz__tip">, or press 1 to 4</span></small>
              Where are you now?
            </h3>
            <div className="quiz__opts">
              {STAGES.map((s, i) => (
                <button key={s.id} type="button" className="qopt" aria-pressed={stage === s.id} onClick={() => { setStage(s.id); go(1); }}>
                  <span className="qopt__txt"><b>{s.label}</b><small>{s.sub}</small></span>
                  <span className="qopt__key" aria-hidden="true">{i + 1}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="quiz__q" role="group" aria-labelledby={`${id}-q2`}>
            <h3 className="quiz__h" id={`${id}-q2`} tabIndex={-1} data-step-focus>
              <small>Step 2 of 2<span className="quiz__tip">, or press 1 to 6</span></small>
              What do you want to work in?
            </h3>
            <div className="quiz__opts quiz__opts--two">
              {INTERESTS.map((x, i) => (
                <button key={x.id} type="button" className="qopt" aria-pressed={interest === x.id} onClick={() => { setInterest(x.id); go(2); }}>
                  <span className="qopt__txt"><b>{x.id}</b><small>{x.sub}</small></span>
                  <span className="qopt__key" aria-hidden="true">{i + 1}</span>
                </button>
              ))}
            </div>
            <button type="button" className="quiz__back" onClick={() => go(0)}>
              <Icon name="arrow" size={16} /> Back
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="quiz__out" aria-live="polite">
            <h3 className="quiz__h" tabIndex={-1} data-step-focus>
              {exactMatch ? (results.length > 1 ? `${results.length} programmes fit you` : "This programme fits you") : "The closest fits for you"}
            </h3>
            {!exactMatch && <p className="quiz__note">Amity has no online {interest.toLowerCase()} degree at this level, so these are the nearest options.</p>}
            <ul className="quiz__res">
              {results.map((r) => (
                <li key={r.slug} className="qres">
                  <span className="qres__tile" aria-hidden="true">{r.short.split(" ")[0]}</span>
                  <div className="qres__main">
                    <b className="qres__name">Online {r.short}</b>
                    <span className="qres__full">{r.name}, {r.years} years</span>
                  </div>
                  <div className="qres__fee">
                    <b>{inr(r.emi)}</b><span>a month, or {inr(r.oneTime)} once</span>
                  </div>
                  <div className="qres__act">
                    <Link className="pillbtn pillbtn--line" href={amityPath(r.slug)}>
                      Fees and eligibility<span className="sr-only"> for Online {r.short}</span>
                    </Link>
                    <button type="button" className="pillbtn pillbtn--gold" onClick={() => ask(r.slug)}>
                      Get free counselling<span className="sr-only"> for Online {r.short}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" className="quiz__back" onClick={() => { setStage(""); setInterest(""); go(0); }}>
              <Icon name="arrow" size={16} /> Start again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
