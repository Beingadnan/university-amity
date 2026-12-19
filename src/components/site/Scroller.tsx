"use client";
import { useRef } from "react";

/** Horizontal row of cards that scrolls by swipe, trackpad or the two arrow buttons. */
export default function Scroller({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className="scroller">
      <div className="scroller__btns">
        <button type="button" className="slides__arrow slides__arrow--light" onClick={() => move(-1)} aria-label={`Scroll ${label} left`}>‹</button>
        <button type="button" className="slides__arrow slides__arrow--light" onClick={() => move(1)} aria-label={`Scroll ${label} right`}>›</button>
      </div>
      <div className="scroller__track" ref={ref} tabIndex={0} role="region" aria-label={label}>{children}</div>
    </div>
  );
}
