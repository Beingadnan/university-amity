"use client";
import { AMITY_BASE, amityPath } from "@/content/programmes";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import QuickLeadForm, { LEAD_DONE_KEY, type QuickProgramme } from "./QuickLeadForm";

/**
 * First show 20 s after landing, then again 40 s after each close. MAX_SHOWS caps how often one visit
 * sees it (Infinity = no cap). It never opens while the visitor is typing, and stops once a lead is sent.
 */
const FIRST_DELAY_MS = 20_000;
const REPEAT_DELAY_MS = 40_000;
const MAX_SHOWS = Infinity;
const SHOWN_KEY = "sm_popup_shown";
const SKIP_PATHS = ["/thank-you", "/privacy", "/about", "/contact", "/terms"].map((p) => `${AMITY_BASE}${p}`);

function read(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

/** True while the visitor is typing in a form or another dialog is open: never interrupt them. */
function busy(): boolean {
  const a = document.activeElement;
  if (a && a.closest("form") && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return true;
  return document.querySelector("dialog[open]") !== null;
}

type Props = { choices: QuickProgramme[]; otp: boolean; otpVia: "WhatsApp" | "SMS" };

export default function LeadPopup({ choices, otp, otpVia }: Props) {
  const pathname = usePathname() || "/";
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const programme = choices.find((c) => pathname === amityPath(c.slug));
  const skip = SKIP_PATHS.some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (skip) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const shows = () => Number(read(SHOWN_KEY) || "0");
    const schedule = (ms: number) => {
      timer = setTimeout(function tryOpen() {
        if (read(LEAD_DONE_KEY) || shows() >= MAX_SHOWS) return;
        if (document.visibilityState !== "visible" || busy()) {
          timer = setTimeout(tryOpen, 10_000); // try again when they are not typing
          return;
        }
        setMounted(true);
        requestAnimationFrame(() => ref.current?.showModal());
        try {
          sessionStorage.setItem(SHOWN_KEY, String(shows() + 1));
        } catch {}
      }, ms);
    };
    if (!read(LEAD_DONE_KEY) && shows() < MAX_SHOWS) schedule(shows() === 0 ? FIRST_DELAY_MS : REPEAT_DELAY_MS);
    const dlg = ref.current;
    const onClose = () => {
      if (!read(LEAD_DONE_KEY) && shows() < MAX_SHOWS) schedule(REPEAT_DELAY_MS);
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
      className="leadpop"
      aria-labelledby="leadpop-h"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close(); // tap on the backdrop closes it
      }}
    >
      <div className="leadpop__card">
        <button type="button" className="leadpop__x" aria-label="Close" onClick={() => ref.current?.close()}>
          <span aria-hidden="true">×</span>
        </button>
        <span className="leadpop__brand"><Image className="leadpop__smlogo" src="/brand/successmentorix-logo.png" alt="" width={40} height={41} /><b>Success Mentorix</b></span>
        <h2 id="leadpop-h" className="leadpop__h">Speak to an admission counsellor</h2>
        <ul className="leadpop__ticks">
          <li>No-cost EMI</li>
          <li>Fees as published by the university</li>
          <li>Free counselling</li>
        </ul>
        {mounted && (
          <QuickLeadForm
            otp={otp}
            otpVia={otpVia}
            programme={programme}
            choices={programme ? undefined : choices}
            heading="Get a call back"
            submitLabel="Get free counselling"
          />
        )}
      </div>
    </dialog>
  );
}
