"use client";
import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "./icons";

export type SearchItem = { href: string; label: string; meta: string; terms: string };

/** Type-ahead over programmes and universities. Without JavaScript the field submits to /courses. */
export default function ProgrammeSearch({ items, label = "Search a programme or university", submitLabel, placeholder = "Try MBA, BCA or Amity" }: { items: SearchItem[]; label?: string; submitLabel?: string; placeholder?: string }) {
  const id = useId();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return items.filter((i) => words.every((w) => i.terms.includes(w))).slice(0, 8);
  }, [q, items]);
  return (
    <form className="search" role="search" action="/courses" onSubmit={(e) => { e.preventDefault(); const r = results[active] ?? results[0]; router.push(r ? r.href : "/courses"); }}>
      <label htmlFor={id}>{label}</label>
      <span className="search__icon"><Search /></span>
      <input
        id={id}
        name="q"
        type="search"
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-expanded={open && q.length > 0}
        aria-controls={`${id}-list`}
        aria-activedescendant={results[active] ? `${id}-${active}` : undefined}
        value={q}
        onChange={(e) => { setQ(e.target.value); setActive(0); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
          if (e.key === "Escape") setOpen(false);
        }}
      />
      {open && q.length > 0 && (
        <ul className="search__results" id={`${id}-list`} role="listbox">
          {results.length === 0 && <li className="search__empty">No match. Try a degree like MBA or a university name.</li>}
          {results.map((r, i) => (
            <li key={r.href} role="option" id={`${id}-${i}`} aria-selected={i === active}>
              <a href={r.href} data-active={i === active} onMouseDown={(e) => { e.preventDefault(); router.push(r.href); }}>
                {r.label}<span>{r.meta}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {submitLabel && <button type="submit" className="search__go">{submitLabel}</button>}
    </form>
  );
}
