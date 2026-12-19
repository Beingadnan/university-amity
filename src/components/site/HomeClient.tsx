"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

const Arrow = ({ dir }: { dir: "left" | "right" | "up" | "down" }) => {
  const d = { left: "M15 6l-6 6 6 6", right: "M9 6l6 6-6 6", up: "M6 15l6-6 6 6", down: "M6 9l6 6 6-6" }[dir];
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
};

/** Full-width banner slider. Slides are server-rendered; arrows and dots switch which one shows.
 * Auto-advances every 7 s, pauses on hover or keyboard focus, and never moves for reduced-motion users. Without JS the first slide shows. */
export function BannerSlider({ slides, labels }: { slides: ReactNode[]; labels: string[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);
  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % slides.length), 7000);
    return () => window.clearTimeout(t);
  }, [i, paused, slides.length]);
  return (
    <div className="h-banner" aria-roledescription="carousel" aria-label="Highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {slides.map((s, n) => (
        <div key={n} className="h-banner__slide" data-on={n === i} aria-hidden={n !== i} inert={n !== i} aria-roledescription="slide" aria-label={`${n + 1} of ${slides.length}: ${labels[n]}`}>{s}</div>
      ))}
      {slides.length > 1 && (
        <>
          <button type="button" className="h-round h-banner__prev" onClick={() => go(-1)} aria-label="Previous slide"><Arrow dir="left" /></button>
          <button type="button" className="h-round h-banner__next" onClick={() => go(1)} aria-label="Next slide"><Arrow dir="right" /></button>
          <div className="h-banner__dots">
            {slides.map((_, n) => (
              <button key={n} type="button" aria-label={`Show slide ${n + 1}: ${labels[n]}`} aria-current={n === i} onClick={() => setI(n)} />
            ))}
          </div>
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
/** Poster with a play button; the video loads only when someone asks for it. */
export function StoryVideo({ src, poster, label, length }: { src: string; poster: string; label: string; length: string }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <video ref={(v) => v?.focus()} className="h-story__video" controls autoPlay playsInline preload="auto" poster={poster} width={1280} height={720} aria-label={label}>
        <source src={src} type="video/mp4" />
      </video>
    );
  }
  return (
    <button type="button" className="h-story__poster" onClick={() => setOn(true)} aria-label={`Play video: ${label}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- local poster frame */}
      <img src={poster} alt="" width={1280} height={720} loading="lazy" decoding="async" />
      <span className="h-story__play" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg></span>
      <span className="h-story__len" aria-hidden="true">Watch ({length})</span>
    </button>
  );
}
