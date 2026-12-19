"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Close, Menu } from "./icons";

type Item = { href: string; label: string; meta?: string };
export default function MobileMenu({ degrees, unis, links }: { degrees: Item[]; unis: Item[]; links: Item[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const list = (items: Item[]) => (
    <ul>
      {items.map((i) => (
        <li key={i.href}><Link href={i.href}>{i.label}{i.meta && <span>{i.meta}</span>}</Link></li>
      ))}
    </ul>
  );
  return (
    <>
      <button type="button" className="sm-menu-btn" aria-expanded={open} aria-controls="sm-sheet" onClick={() => setOpen((o) => !o)}>
        {open ? <Close size={22} label="Close menu" /> : <Menu label="Open menu" />}
      </button>
      <div id="sm-sheet" className="sm-sheet" data-open={open} hidden={!open}>
        <h2>Programmes</h2>
        {list(degrees)}
        <h2>Universities</h2>
        {list(unis)}
        <h2>More</h2>
        {list(links)}
        <Link className="btn btn--primary" href="/career-counselling">Get free counselling</Link>
      </div>
    </>
  );
}
