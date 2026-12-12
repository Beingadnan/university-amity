"use client";

import { useEffect } from "react";
import { CONVERSION_KEY, CONVERSION_PHONE_KEY } from "./QuickLeadForm";

type Gtag = (...args: unknown[]) => void;
type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

/**
 * Counts one Google Ads lead conversion, only right after a real form submission on this site.
 * Refreshing the thank-you page or opening it directly counts nothing. The lead ID is sent as
 * transaction_id so Google can drop any duplicate.
 */
export default function ConversionPing() {
  useEffect(() => {
    const id = process.env.NEXT_PUBLIC_GADS_ID;
    const label = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL;
    if (!id || !label) return;
    let leadId: string | null = null;
    let phone: string | null = null;
    try {
      leadId = sessionStorage.getItem(CONVERSION_KEY);
      phone = sessionStorage.getItem(CONVERSION_PHONE_KEY);
      sessionStorage.removeItem(CONVERSION_KEY);
      sessionStorage.removeItem(CONVERSION_PHONE_KEY);
    } catch {}
    if (!leadId) return;
    const w = window as GtagWindow;
    // If gtag.js has not finished loading, queue the event the same way gtag's own snippet does.
    w.dataLayer = w.dataLayer || [];
    const gtag: Gtag =
      w.gtag ||
      function () {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
    // Enhanced conversions for leads: gtag hashes the number (SHA-256) in the browser before sending it.
    if (phone && /^\+91[6-9]\d{9}$/.test(phone)) gtag("set", "user_data", { phone_number: phone });
    gtag("event", "conversion", { send_to: `${id}/${label}`, transaction_id: leadId });
  }, []);
  return null;
}
