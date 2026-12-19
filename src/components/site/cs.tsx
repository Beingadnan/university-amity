import Link from "next/link";
import type { ReactNode } from "react";
import { phoneDisplay, SITE } from "@/content/site";
import type { Photo } from "./photos";
import LeadForm from "./LeadForm";
import { courseOptions, universityOptions } from "./leadOptions";

/** CollegeSathi-style building blocks for detail pages (university, programme, degree). Real data only. */

export const UpArrow = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>;
export const Verified = () => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="var(--h-green)" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3 1 3-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3L2.6 15.8l1-3-1-3 2.6-1.9 1-3 3.2.1z" /><path d="M8 12.2l2.6 2.6L16.4 9" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export function CsImg({ p, sizes, priority = false, className }: { p: Photo; sizes: string; priority?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP set with srcSet
  return <img className={className} src={p.src} srcSet={p.srcSet} sizes={sizes} width={p.width} height={p.height} alt={p.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />;
}

type Crumb = { href?: string; label: string };

/** Banner photo with a counselling card, then the white identity card that overlaps it. */
export function CsBanner({ crumbs, photo, mono, title, verifiedLabel, chips, actions, aside, note }: { crumbs: Crumb[]; photo: Photo; mono: string; title: string; verifiedLabel?: string; chips: string[]; actions: ReactNode; aside?: ReactNode; note?: string }) {
  return (
    <section className="d-banner">
      <div className="d-banner__photo">
        <CsImg p={photo} sizes="100vw" priority />
        <div className="wrap d-banner__over">
          <ol className="crumbs d-crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => <li key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
          </ol>
          <div className="d-journey">
            <p className="d-journey__h">Start Your Journey Today</p>
            <p className="d-journey__t">Fees, eligibility and the next intake, free on a call or WhatsApp.</p>
            <a className="h-btn h-btn--block" href="#enquire">Talk to an Expert</a>
            <a className="d-journey__call num" href={`tel:+${SITE.phone}`}>or call {phoneDisplay()}</a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="d-id">
          <span className="d-id__mono" aria-hidden="true">{mono}</span>
          <div className="d-id__main">
            <h1>{title}</h1>
            {verifiedLabel && <p className="d-id__ver"><Verified /> {verifiedLabel}</p>}
            <p className="d-id__chips">{chips.filter(Boolean).map((c) => <span key={c}>{c}</span>)}</p>
          </div>
          <div className="d-id__actions">{actions}</div>
          {aside && <div className="d-id__aside">{aside}</div>}
        </div>
        {note && <p className="d-note">{note}</p>}
      </div>
    </section>
  );
}

export function CsTabs({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav className="d-tabs" aria-label="On this page">
      <ul className="wrap">{items.map((i) => <li key={i.href}><a href={i.href}>{i.label}</a></li>)}</ul>
    </nav>
  );
}

/** Poppins bold heading with the accent words underlined in red, as on CollegeSathi's inner pages. */
export function CsHead({ before = "", accent, after = "", sub, center = false, id, light = false }: { before?: string; accent: string; after?: string; sub?: string; center?: boolean; id?: string; light?: boolean }) {
  return (
    <div className={`d-head${center ? " d-head--center" : ""}${light ? " d-head--light" : ""}`}>
      <h2 id={id}>{before}{before && " "}<span className="d-swoosh">{accent}</span>{after}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function CsHighlights({ title, sub, rows, cta }: { title: string; sub?: string; rows: [string, string][]; cta?: { href: string; label: string } }) {
  return (
    <div className="d-hl">
      <div className="d-hl__top">
        <div>
          <h2><span aria-hidden="true">★</span> {title}</h2>
          {sub && <p>{sub}</p>}
        </div>
        {cta && <Link className="h-btn" href={cta.href}>{cta.label} <UpArrow /></Link>}
      </div>
      <dl className="d-hl__grid">{rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </div>
  );
}

export function CsBadges({ title, items }: { title: ReactNode; items: string[] }) {
  return (
    <section className="d-badges">
      <div className="wrap d-badges__grid">
        <h2>{title}</h2>
        <ul>{items.map((a) => <li key={a}><span className="d-badges__ic" aria-hidden="true"><Verified /></span><span>{a}</span></li>)}</ul>
      </div>
    </section>
  );
}

export type CsCard = { href: string; title: string; photo: Photo; badge?: string; meta: string[]; level?: "PG" | "UG"; extra?: ReactNode; cta?: string };

/** Red panel with All / PG / UG tabs (pure CSS) over a row of programme cards. */
export function CsCardPanel({ name, cards }: { name: string; cards: CsCard[] }) {
  const hasPg = cards.some((c) => c.level === "PG");
  const hasUg = cards.some((c) => c.level === "UG");
  return (
    <div className="d-panel">
      <input type="radio" name={`${name}-f`} id={`${name}-all`} className="d-panel__radio" defaultChecked />
      {hasPg && <input type="radio" name={`${name}-f`} id={`${name}-pg`} className="d-panel__radio d-panel__radio--pg" />}
      {hasUg && <input type="radio" name={`${name}-f`} id={`${name}-ug`} className="d-panel__radio d-panel__radio--ug" />}
      {hasPg && hasUg && (
        <div className="d-panel__tabs">
          <label htmlFor={`${name}-all`} className="d-panel__tab d-panel__tab--all">All</label>
          <label htmlFor={`${name}-pg`} className="d-panel__tab d-panel__tab--pg">PG Courses</label>
          <label htmlFor={`${name}-ug`} className="d-panel__tab d-panel__tab--ug">UG Courses</label>
        </div>
      )}
      <div className="d-panel__rail" role="region" aria-label={`${name} programmes`} tabIndex={0}>
        {cards.map((c) => (
          <article key={c.href} className={`d-card${c.level ? ` d-card--${c.level.toLowerCase()}` : ""}`}>
            <div className="d-card__img">
              <CsImg p={c.photo} sizes="(max-width: 639px) 85vw, 360px" />
              {c.badge && <span className="d-card__badge">{c.badge}</span>}
            </div>
            <h3>{c.title}</h3>
            <p className="d-card__meta">{c.meta.filter(Boolean).map((m) => <span key={m}>{m}</span>)}</p>
            {c.extra}
            <Link className="h-btn h-btn--block d-card__btn" href={c.href}>{c.cta ?? "View Program"} <UpArrow /></Link>
          </article>
        ))}
      </div>
    </div>
  );
}

export function CsStats({ quote, items }: { quote: string; items: [string, string][] }) {
  return (
    <section className="d-stats">
      <div className="wrap">
        <p className="d-stats__q"><span aria-hidden="true">&ldquo;</span>{quote}</p>
        <dl>{items.map(([v, l]) => <div key={l}><dt>{v}</dt><dd>{l}</dd></div>)}</dl>
      </div>
    </section>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- photo kept so existing callers need no change
export function CsEnquiry({ photo, defaultCourse = "", defaultUniversity = "" }: { photo: Photo; defaultCourse?: string; defaultUniversity?: string }) {
  return (
    <section className="cs-enq" id="enquire" aria-labelledby="enq-h">
      <div className="wrap">
        <div className="cs-enq__card">
          <div className="cs-enq__copy">
            <p className="cs-enq__kicker">Free counselling</p>
            <h2 id="enq-h" className="cs-enq__title">Not sure which university? <em>Ask us, free.</em></h2>
            <p className="cs-enq__sub">Leave your number and a counsellor calls you back. No charge, no obligation to apply.</p>
            <ul className="cs-enq__list">
              <li>Fees, EMI and eligibility for every university that fits you</li>
              <li>Help choosing a specialisation and an intake</li>
              <li>You apply and pay on the university&apos;s own website</li>
            </ul>
            <div className="cs-enq__who">
              <span className="cs-enq__ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg></span>
              <p>Monday to Saturday, 9:00 to 18:00. Or call <a href={`tel:+${SITE.phone}`} className="num">{phoneDisplay()}</a>.</p>
            </div>
          </div>
          <LeadForm id="enquire-form" title="Request a call back" intro="Takes under a minute." courses={courseOptions} universities={universityOptions} defaultCourse={defaultCourse} defaultUniversity={defaultUniversity} compact />
        </div>
      </div>
    </section>
  );
}
