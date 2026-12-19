"use client";
import { amityPath } from "@/content/programmes";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { PREFILL_EVENT } from "./QuickLeadForm";

export type ShelfCard = {
  slug: string;
  short: string;
  /** Short label for tight spots, such as the counselling button. */
  abbr: string;
  hook: string;
  tone: "gold" | "blue" | "teal" | "green" | "violet" | "rose";
  emi: string;
  perDay: string;
  oneTime: string;
  listPrice: string;
  saving: string;
  facts: { label: string; value: string }[];
};

export type ShelfGroup = { id: string; label: string; cards: ShelfCard[] };

/**
 * Programme cards in tabs. Without scripting every group stays visible (the `.js` class gates hiding),
 * so every programme link is always in the HTML.
 */
export default function ProgrammeShelf({ groups, head }: { groups: ShelfGroup[]; head: React.ReactNode }) {
  const base = useId();
  const [active, setActive] = useState(groups[0]?.id ?? "");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent, i: number) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + groups.length) % groups.length;
    setActive(groups[next].id);
    tabs.current[next]?.focus();
  }

  function askCounsellor(slug: string) {
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { slug } }));
    const target = document.getElementById("enquire");
    target?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    target?.querySelector<HTMLInputElement>("input:not([type=hidden]):not([tabindex='-1'])")?.focus({ preventScroll: true });
  }

  return (
    <div className="shelf">
      <div className="shelf__bar">
        {head}
        <div className="shelf__tabs" role="tablist" aria-label="Programme level">
          {groups.map((g, i) => (
            <button
              key={g.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-t-${g.id}`}
              aria-controls={`${base}-p-${g.id}`}
              aria-selected={active === g.id}
              tabIndex={active === g.id ? 0 : -1}
              className="shelf__tab"
              onClick={() => setActive(g.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {g.label} <span className="shelf__count">{g.cards.length}</span>
            </button>
          ))}
        </div>
      </div>

      {groups.map((g) => (
        <div
          key={g.id}
          role="tabpanel"
          id={`${base}-p-${g.id}`}
          aria-labelledby={`${base}-t-${g.id}`}
          className="shelf__panel"
          data-off={active === g.id ? undefined : ""}
        >
          <h3 className="shelf__group">{g.label}</h3>
          <ul className="pcards">
            {g.cards.map((c) => (
              <li key={c.slug} className={`pcard pcard--${c.tone}`}>
                <div className="pcard__top">
                  <span className="pcard__ic" aria-hidden="true">{c.short.split(" ")[0]}</span>
                  <h4 className="pcard__name">Online {c.short}</h4>
                  <p className="pcard__hook">{c.hook}</p>
                  <p className="pcard__price">
                    <b>{c.emi}</b>{" "}
                    <span>a month on EMI, about {c.perDay} a day</span>
                  </p>
                  <p className="pcard__alt">
                    or {c.oneTime} paid once{" "}
                    <s><span className="sr-only">instead of the list price of </span>{c.listPrice}</s>
                  </p>
                  <p className="pcard__save">You save {c.saving} paying once</p>
                  <Link className="pillbtn pcard__cta" href={amityPath(c.slug)}>
                    See fees and eligibility<span className="sr-only"> for Online {c.short}</span> <Icon name="arrow" size={16} />
                  </Link>
                </div>
                <dl className="pcard__facts">
                  {c.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <button type="button" className="pcard__ask" onClick={() => askCounsellor(c.slug)}>
                  <Icon name="phone" size={16} /> Get free counselling<span className="sr-only"> for Online {c.short}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
