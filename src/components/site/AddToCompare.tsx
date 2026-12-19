"use client";
import { useCompare } from "./compareStore";
import { Check, Plus } from "./icons";

export default function AddToCompare({ slug, name }: { slug: string; name: string }) {
  const { has, toggle } = useCompare();
  const on = has(slug);
  return (
    <button type="button" className="add-compare" aria-pressed={on} onClick={() => toggle(slug)}>
      {on ? <Check /> : <Plus />}
      {on ? "Added to compare" : "Add to compare"}
      <span className="vh"> {name}</span>
    </button>
  );
}
