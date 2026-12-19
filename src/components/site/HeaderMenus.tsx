"use client";
import { useEffect, useRef } from "react";

/** Closes any open header menu on Escape, outside click or navigation. Menus are <details>, so they work without this. */
export default function HeaderMenus({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const closeAll = (except?: Element | null) => root.querySelectorAll("details[open]").forEach((d) => d !== except && d.removeAttribute("open"));
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      const own = t.closest("details");
      if (!root.contains(t)) closeAll();
      else if (own) closeAll(own);
      if (t.closest(".sm-mega a")) closeAll();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const open = root.querySelector("details[open]");
      if (open) {
        open.removeAttribute("open");
        (open.querySelector("summary") as HTMLElement | null)?.focus();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return <nav ref={ref} className="sm-nav" aria-label="Main">{children}</nav>;
}
