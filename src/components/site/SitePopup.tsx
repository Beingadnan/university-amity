"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import LeadForm, { SITE_LEAD_DONE_KEY } from "./LeadForm";

type Option = { value: string; label: string };

/**
 * Timed enquiry pop-up for the main site. First opens 20 s after landing and once more 60 s after it
 * is closed, so at most twice per visit. It never opens while the visitor is typing, while another
 * dialog is open or the tab is hidden, and stops for the visit once an enquiry is sent.
 */
const FIRST_DELAY_MS = 20_000;
const REPEAT_DELAY_MS = 60_000;
const MAX_SHOWS = 2;
const SHOWN_KEY = "sm_site_popup_shown";
// Pages that already lead with a form, or where a student enquiry pop-up does not belong.
const SKIP_PATHS = ["/contact", "/privacy", "/terms", "/collaborate", "/career-counselling"];

function read(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function busy(): boolean {
  const a = document.activeElement;
  if (a && a.closest("form") && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return true;
  return document.querySelector("dialog[open]") !== null;
}

type Props = { courses: Option[]; universities: Option[]; count: number };

export default function SitePopup({ courses, universities, count }: Props) {
  const pathname = usePathname() || "/";
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const skip = SKIP_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    if (skip) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const shows = () => Number(read(SHOWN_KEY) || "0");
    const done = () => !!read(SITE_LEAD_DONE_KEY);
    const schedule = (ms: number) => {
      timer = setTimeout(function tryOpen() {
        if (done() || shows() >= MAX_SHOWS) return;
        if (document.visibilityState !== "visible" || busy()) {
          timer = setTimeout(tryOpen, 10_000);
          return;
        }
        setMounted(true);
        requestAnimationFrame(() => ref.current?.showModal());
        try {
          sessionStorage.setItem(SHOWN_KEY, String(shows() + 1));
        } catch {}
      }, ms);
    };
    if (!done() && shows() < MAX_SHOWS) schedule(shows() === 0 ? FIRST_DELAY_MS : REPEAT_DELAY_MS);
    const dlg = ref.current;
    const onClose = () => {
      if (!done() && shows() < MAX_SHOWS) schedule(REPEAT_DELAY_MS);
    };
    dlg?.addEventListener("close", onClose);
    return () => {
      clearTimeout(timer);
      dlg?.removeEventListener("close", onClose);
    };
  }, [skip, pathname]);

  if (skip) return null;

  return (
    <dialog
      ref={ref}
      className="sp-pop"
      aria-label="Get free counselling"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="sp-pop__card">
        <button type="button" className="sp-pop__x" aria-label="Close" onClick={() => ref.current?.close()}>
          <span aria-hidden="true">×</span>
        </button>
        <div className="sp-pop__top">
          <span className="sp-pop__brand">
            <Image src="/brand/successmentorix-logo.png" alt="" width={36} height={37} />
            <b>Success Mentorix</b>
          </span>
          <ul className="sp-pop__ticks">
            <li>Free counselling</li>
            <li>Fees as each university publishes them</li>
            <li>{count} universities compared</li>
          </ul>
        </div>
        {mounted && (
          <LeadForm
            title="Talk to a counsellor"
            intro="Tell us what you want to study. A counsellor calls you back with fees, eligibility and the next intake."
            courses={courses}
            universities={universities}
            submitLabel="Get free counselling"
          />
        )}
      </div>
    </dialog>
  );
}
