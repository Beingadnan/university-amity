"use client";
import Link from "next/link";
import { useCompare } from "./compareStore";
import { Close } from "./icons";

/** Fixed tray that appears once a university is added to compare. */
export default function CompareTray({ names }: { names: Record<string, string> }) {
  const { list, remove, clear } = useCompare();
  const items = list.filter((s) => names[s]);
  if (items.length === 0) return null;
  return (
    <aside className="tray" aria-label="Universities to compare">
      <ul>
        {items.map((s) => (
          <li key={s}>
            {names[s]}
            <button type="button" onClick={() => remove(s)} aria-label={`Remove ${names[s]}`}><Close size={14} /></button>
          </li>
        ))}
      </ul>
      {items.length < 2 ? (
        <span className="tray__hint">Add one more to compare</span>
      ) : (
        <Link className="btn btn--primary btn--small" href={`/compare?u=${items.join(",")}`}>Compare {items.length}</Link>
      )}
      <button type="button" className="btn btn--ghost btn--small" onClick={clear}>Clear</button>
    </aside>
  );
}
