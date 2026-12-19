"use client";
import { useRef, useState, type ReactNode } from "react";

const Arrow = ({ dir }: { dir: "left" | "right" | "up" | "down" }) => {
  const d = { left: "M15 6l-6 6 6 6", right: "M9 6l6 6-6 6", up: "M6 15l6-6 6 6", down: "M6 9l6 6 6-6" }[dir];
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
};

/** Full-width banner slider. Slides are server-rendered; arrows switch which one shows. Without JS the first slide shows. */
export function BannerSlider({ slides }: { slides: ReactNode[] }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);
  return (
    <div className="h-banner" aria-roledescription="carousel">
      {slides.map((s, n) => (
        <div key={n} className="h-banner__slide" hidden={n !== i} aria-roledescription="slide" aria-label={`${n + 1} of ${slides.length}`}>{s}</div>
      ))}
      {slides.length > 1 && (
        <>
          <button type="button" className="h-round h-banner__prev" onClick={() => go(-1)} aria-label="Previous slide"><Arrow dir="left" /></button>
          <button type="button" className="h-round h-banner__next" onClick={() => go(1)} aria-label="Next slide"><Arrow dir="right" /></button>
        </>
      )}
    </div>
  );
}

/** A horizontal track with prev/next buttons that scroll it by one view. The track itself scrolls with touch or keyboard. */
export function Track({ children, className = "", label, controls = "top" }: { children: ReactNode; className?: string; label: string; controls?: "top" | "sides" | "none" }) {
  const ref = useRef<HTMLDivElement>(null);
  const by = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.9, behavior: "smooth" });
  const buttons = controls !== "none" && (
    <div className={`h-track__ctrl h-track__ctrl--${controls}`}>
      <button type="button" className="h-round h-round--sm" onClick={() => by(-1)} aria-label={`Scroll ${label} back`}><Arrow dir="left" /></button>
      <button type="button" className="h-round h-round--sm" onClick={() => by(1)} aria-label={`Scroll ${label} forward`}><Arrow dir="right" /></button>
    </div>
  );
  return (
    <div className={`h-track ${className}`}>
      {controls === "top" && buttons}
      <div className="h-track__rail" ref={ref} role="region" aria-label={label} tabIndex={0}>{children}</div>
      {controls === "sides" && buttons}
    </div>
  );
}

/** Stacked statement cards with up and down buttons, like CollegeSathi's flip cards. */
export function StatementStack({ items }: { items: string[] }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);
  return (
    <div className="h-stack">
      <button type="button" className="h-round h-round--light" onClick={() => go(-1)} aria-label="Previous statement"><Arrow dir="up" /></button>
      <div className="h-stack__cards" aria-live="polite">
        <span className="h-stack__back h-stack__back--2" aria-hidden="true" />
        <span className="h-stack__back h-stack__back--1" aria-hidden="true" />
        <p className="h-stack__card">{items[i]}</p>
      </div>
      <button type="button" className="h-round h-round--light" onClick={() => go(1)} aria-label="Next statement"><Arrow dir="down" /></button>
    </div>
  );
}
