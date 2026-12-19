"use client";
import Link from "next/link";
import { useState } from "react";
import type { Photo } from "./photos";

export type Slide = { title: string; text: string; cta: { href: string; label: string }; second?: { href: string; label: string }; photo: Photo };
export type HeroFact = { label: string; value: string; note: string };

/** Hero slides that change only when the visitor presses an arrow or a dot. No autoplay. */
export default function HeroSlides({ slides, facts, children }: { slides: Slide[]; facts: HeroFact[]; children?: React.ReactNode }) {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + slides.length) % slides.length);
  const s = slides[i];
  return (
    <section className="slides" aria-roledescription="carousel" aria-label="Highlights">
      <div className="wrap slides__grid">
        <div className="slides__copy" aria-live="polite">
          <p className="vh">Slide {i + 1} of {slides.length}</p>
          {i === 0 ? <h1 id="hero-title">{s.title}</h1> : <h2 className="slides__h">{s.title}</h2>}
          <p className="slides__lead">{s.text}</p>
          <div className="banner__actions">
            <Link className="btn btn--primary" href={s.cta.href}>{s.cta.label}</Link>
            {s.second && <Link className="btn btn--on-band" href={s.second.href}>{s.second.label}</Link>}
          </div>
          {children}
        </div>
        <div className="slides__visual">
          <div className="slides__frame">
            {/* Library photos hot-linked from Wikimedia Commons; next/image would need a remote host allow-list. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={s.photo.src} src={s.photo.src} srcSet={s.photo.srcSet} width={s.photo.width} height={s.photo.height} sizes="(max-width: 899px) 100vw, 45vw" alt={s.photo.alt} fetchPriority={i === 0 ? "high" : "auto"} />
          </div>
          {facts.map((f, n) => (
            <div key={f.label} className={`slides__fact slides__fact--${n + 1}`}>
              <span>{f.label}</span>
              <strong className="num">{f.value}</strong>
              <small>{f.note}</small>
            </div>
          ))}
        </div>
        <div className="slides__nav">
          <button type="button" className="slides__arrow" onClick={() => go(i - 1)} aria-label="Previous slide">‹</button>
          <div className="slides__dots">
            {slides.map((_, n) => (
              <button key={n} type="button" className="slides__dot" aria-label={`Show slide ${n + 1}`} aria-current={n === i} onClick={() => go(n)} />
            ))}
          </div>
          <button type="button" className="slides__arrow" onClick={() => go(i + 1)} aria-label="Next slide">›</button>
        </div>
      </div>
    </section>
  );
}
