"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { COMPARE_MAX, useCompare } from "./compareStore";

export type CompareUni = {
  slug: string;
  name: string;
  short: string;
  naac: string;
  feesFrom: string;
  location: string;
  established: string;
  accreditations: string;
  programmes: Record<string, { total: number; label: string; href: string } | null>;
};

/** Pick up to three universities (from ?u=, the compare tray, or the selects) and see them side by side. */
export default function CompareTool({ unis, degrees }: { unis: CompareUni[]; degrees: { key: string; short: string }[] }) {
  const id = useId();
  const params = useSearchParams();
  const tray = useCompare();
  const fromQuery = (params.get("u") || "").split(",").filter((s) => unis.some((u) => u.slug === s)).slice(0, COMPARE_MAX);
  const [chosenByUser, setPicked] = useState<string[] | null>(null);
  const picked = chosenByUser ?? (fromQuery.length ? fromQuery : tray.list);
  const slots = [0, 1, 2].map((i) => picked[i] ?? "");
  const set = (i: number, v: string) => {
    const next = [...slots];
    next[i] = v;
    setPicked(next.filter(Boolean).filter((s, j, a) => a.indexOf(s) === j));
  };
  const chosen = picked.map((s) => unis.find((u) => u.slug === s)!).filter(Boolean);
  const rows: [string, (u: CompareUni) => string][] = [
    ["NAAC grade", (u) => u.naac],
    ["Fees from", (u) => u.feesFrom],
    ["Location", (u) => u.location],
    ["Established", (u) => u.established],
    ["Accreditations", (u) => u.accreditations],
  ];
  return (
    <div>
      <div className="pick">
        {slots.map((s, i) => (
          <div className="field" key={i}>
            <label htmlFor={`${id}-${i}`}>University {i + 1}{i === 2 ? " (optional)" : ""}</label>
            <select id={`${id}-${i}`} value={s} onChange={(e) => set(i, e.target.value)}>
              <option value="">Choose</option>
              {unis.map((u) => <option key={u.slug} value={u.slug} disabled={picked.includes(u.slug) && u.slug !== s}>{u.name}</option>)}
            </select>
          </div>
        ))}
      </div>
      {chosen.length < 2 ? (
        <p className="pick__empty">Choose at least two universities to see them side by side.</p>
      ) : (
        <div className="table-wrap tbl-gap">
          <table className="t">
            <thead><tr><th scope="col"><span className="vh">Measure</span></th>{chosen.map((u) => <th key={u.slug} scope="col"><Link className="link" href={`/universities/${u.slug}`}>{u.name}</Link></th>)}</tr></thead>
            <tbody>
              {rows.map(([label, get]) => <tr key={label}><th scope="row">{label}</th>{chosen.map((u) => <td key={u.slug}>{get(u)}</td>)}</tr>)}
              {degrees.map((d) => {
                const vals = chosen.map((u) => u.programmes[d.key]);
                if (vals.every((v) => !v)) return null;
                const min = Math.min(...vals.filter(Boolean).map((v) => v!.total));
                return (
                  <tr key={d.key}>
                    <th scope="row">Online {d.short}, total fee</th>
                    {vals.map((v, i) => <td key={i} className={`num${v && v.total === min && vals.filter(Boolean).length > 1 ? " is-low" : ""}`}>{v ? <Link href={v.href}>{v.label}</Link> : "Not offered"}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
