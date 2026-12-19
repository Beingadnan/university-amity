"use client";
import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;

/** Sends a Google tag event when gtag is on the page; does nothing otherwise. */
export function track(event: string, params: Record<string, unknown> = {}) {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof g === "function") g("event", event, params);
}

/** Counts call and WhatsApp clicks anywhere on the site. */
export default function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("contact_click", { method: "call", page: location.pathname });
      else if (href.includes("wa.me/")) track("contact_click", { method: "whatsapp", page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
