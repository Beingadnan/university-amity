"use client";
import { amityPath } from "@/content/programmes";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import Icon from "./Icon";

type PlanId = "once" | "annual" | "semester" | "emi";

export type FeeRow = {
  slug: string;
  short: string;
  level: "UG" | "PG";
  years: number;
  listPrice: number;
  plans: Record<PlanId, { amount: number; count: number; total: number }>;
};

const PLANS: { id: PlanId; label: string; per: string; unit: (n: number) => string }[] = [
  { id: "once", label: "Pay once", per: "once", unit: () => "1 payment" },
  { id: "annual", label: "Yearly", per: "a year", unit: (n) => `${n} yearly payments` },
  { id: "semester", label: "Per semester", per: "a semester", unit: (n) => `${n} semester payments` },
  { id: "emi", label: "Monthly EMI", per: "a month", unit: (n) => `${n} monthly payments` },
];

const LEVELS = [
  { id: "PG", label: "After graduation" },
  { id: "UG", label: "After 12th" },
] as const;

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Pick a payment plan and a level; see what each programme costs under it. */
export default function FeeExplorer({ rows }: { rows: FeeRow[] }) {
  const id = useId();
  const [plan, setPlan] = useState<PlanId>("once");
  const [level, setLevel] = useState<"PG" | "UG">("PG");
  const planRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const levelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = PLANS.find((x) => x.id === plan)!;
  const list = rows.filter((r) => r.level === level);

  function arrows<T extends string>(e: React.KeyboardEvent, items: readonly { id: T }[], i: number, set: (v: T) => void, refs: (HTMLButtonElement | null)[]) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = (i + step + items.length) % items.length;
    set(items[n].id);
    refs[n]?.focus();
  }

  return (
    <div className="fx">
      <div className="fx__controls">
        <div className="fx__plans" role="radiogroup" aria-label="Payment plan">
          {PLANS.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => {
                planRefs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={plan === x.id}
              tabIndex={plan === x.id ? 0 : -1}
              className="fx__plan"
              onClick={() => setPlan(x.id)}
              onKeyDown={(e) => arrows(e, PLANS, i, setPlan, planRefs.current)}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="fx__levels" role="radiogroup" aria-label="Programme level">
          {LEVELS.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => {
                levelRefs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={level === x.id}
              tabIndex={level === x.id ? 0 : -1}
              className="fx__level"
              onClick={() => setLevel(x.id)}
              onKeyDown={(e) => arrows(e, LEVELS, i, setLevel, levelRefs.current)}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div className="fx__table" role="table" aria-label={`${p.label} fees, ${LEVELS.find((l) => l.id === level)!.label}`} id={`${id}-t`}>
        <div className="fx__row fx__row--head" role="row">
          <span role="columnheader">Programme</span>
          <span role="columnheader">You pay</span>
          <span role="columnheader">Payments</span>
          <span role="columnheader">Total</span>
          <span role="columnheader">You save</span>
          <span role="columnheader"><span className="sr-only">Details</span></span>
        </div>
        {list.map((r) => {
          const x = r.plans[plan];
          const save = r.listPrice - x.total;
          return (
            <div key={r.slug} className="fx__row" role="row">
              <span role="cell" className="fx__name">
                <b>Online {r.short}</b>
                <small>{r.years} years</small>
              </span>
              <span role="cell" className="fx__pay" data-label="You pay">
                <b>{inr(x.amount)}</b>
                <small>{p.per}</small>
              </span>
              <span role="cell" className="fx__count" data-label="Payments">{p.unit(x.count)}</span>
              <span role="cell" className="fx__total" data-label="Total">
                {inr(x.total)}
                {save > 0 && <s><span className="sr-only">list price </span>{inr(r.listPrice)}</s>}
              </span>
              <span role="cell" className="fx__save" data-label="You save">
                {save > 0 ? <em>{inr(save)}</em> : <span className="fx__nosave">No saving</span>}
              </span>
              <span role="cell" className="fx__go">
                <Link href={amityPath(r.slug)} aria-label={`Online ${r.short} fees and eligibility`}>
                  <Icon name="arrow" size={18} />
                </Link>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
