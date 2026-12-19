"use client";
import Link from "next/link";
import { useState } from "react";

export type LadderDegree = { key: string; short: string; rows: { href: string; uni: string; programme: string; total: number; label: string }[] };

/** Total programme fee by university for one degree, on a shared scale; the lowest in saffron. */
export default function FeeLadder({ degrees }: { degrees: LadderDegree[] }) {
  const [key, setKey] = useState(degrees[0]?.key);
  const d = degrees.find((x) => x.key === key) ?? degrees[0];
  const max = Math.max(...d.rows.map((r) => r.total));
  const min = Math.min(...d.rows.map((r) => r.total));
  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Degree">
        {degrees.map((x) => (
          <button key={x.key} type="button" role="tab" className="tab" aria-selected={x.key === d.key} aria-controls="ladder-panel" onClick={() => setKey(x.key)}>
            {x.short}
          </button>
        ))}
      </div>
      <div className="ladder" id="ladder-panel" role="tabpanel" aria-label={`Online ${d.short} total fees`}>
        {d.rows.map((r) => (
          <div className="ladder__row" key={r.href}>
            <Link className="ladder__name" href={r.href}>{r.uni}<span>{r.programme}</span></Link>
            <div className="ladder__track">
              <div className="ladder__bar" data-low={r.total === min} style={{ width: `${Math.max(28, (r.total / max) * 100)}%` }}>
                <span className="num">{r.label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
