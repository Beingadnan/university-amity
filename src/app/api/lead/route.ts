import type { NextRequest } from "next/server";
import { bySlug } from "@/content/programmes";
import { isPaidClick, rateLimit, validateLead } from "@/lib/lead";
import { isVerified, OTP_COOKIE, otpEnabled } from "@/lib/otp";

const MAX_BODY_BYTES = 4096;
const TEN_MINUTES = 10 * 60 * 1000;
const ONE_DAY = 24 * 60 * 60 * 1000;

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : req.headers.get("x-real-ip") || "unknown").trim();
}

function json(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  if (!(req.headers.get("content-type") || "").includes("application/json")) {
    return json(415, { error: "Send the form as JSON." });
  }

  // Same-origin check: the form only posts from our own pages.
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) return json(403, { error: "Not allowed." });

  if (!rateLimit(`ip:${clientIp(req)}`, 5, TEN_MINUTES)) {
    return json(429, { error: "Too many tries. Wait a few minutes and try again." });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { error: "The form is too large." });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: "The form could not be read." });
  }

  const result = validateLead(body);
  if (!result.ok) return json(422, { error: result.message, field: result.field });

  // Pretend success to bots so they do not retry; nothing is stored.
  if (result.spam) return json(200, { ok: true });

  const { lead } = result;
  if (!lead.source && otpEnabled() && !isVerified(req.cookies.get(OTP_COOKIE)?.value, lead.phone)) {
    return json(403, { error: "Verify your mobile number with the OTP first.", field: "otp" });
  }
  if (!rateLimit(`phone:${lead.phone}`, 3, ONE_DAY)) {
    // Already received today: the counsellor has it, so treat as success.
    return json(200, { ok: true, duplicate: true });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  const secret = process.env.LEAD_WEBHOOK_SECRET;
  if (!webhook || !secret) {
    if (process.env.LEAD_DRY_RUN === "1") {
      console.info("[lead:dry-run]", { course: lead.course, specialisation: lead.specialisation, hasTracking: Object.keys(lead.tracking).length > 0 });
      return json(200, { ok: true, dryRun: true });
    }
    console.error("[lead] LEAD_WEBHOOK_URL or LEAD_WEBHOOK_SECRET is not set");
    return json(503, { error: "We could not save your request just now. Please try again in a minute." });
  }

  const stamp = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  let payload: { secret: string; lead: Record<string, unknown> };
  if (lead.source === "partner") {
    // A partner enquiry is not a student lead: the sheet files it on its own tab.
    const p = lead.partner!;
    payload = {
      secret,
      lead: { kind: "partner", channel: "website", name: lead.name, phone: lead.phone, organisation: p.organisation, city: p.city, partnerType: p.type, email: p.email, page: p.page, source: "successmentorix.com", receivedAt: new Date().toISOString(), leadId: `PTR-${stamp}` },
    };
  } else {
    const programme = lead.source === "site" ? null : bySlug[lead.course];
    const { site, partner: _partner, ...base } = lead;
    void _partner;
    payload = {
      secret,
      lead: {
        ...base,
        kind: "student",
        // "google_ads" only for a visit from a Google Ads click; anything else came free and is kept
        // apart from the ad leads in the sheet.
        channel: isPaidClick(lead.tracking) ? "google_ads" : "website",
        university: site ? site.university : "Amity",
        level: site ? site.level : programme!.level,
        courseName: site ? site.courseName : programme!.short,
        ...(site ? { source: "successmentorix.com", page: site.page } : {}),
        receivedAt: new Date().toISOString(),
        leadId: `WEB-${stamp}`,
        otpVerified: otpEnabled(),
      },
    };
  }
  const leadId = String(payload.lead.leadId);

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    const text = await res.text();
    if (!res.ok || !text.includes('"ok":true')) {
      console.error("[lead] webhook rejected", res.status, text.slice(0, 200));
      return json(502, { error: "We could not save your request just now. Please try again in a minute." });
    }
    // The sheet already has this number from the last 24 hours: success for the visitor, but no
    // lead ID, so the thank-you page does not count a second Google Ads conversion.
    if (text.includes('"duplicate":true')) return json(200, { ok: true, duplicate: true });
  } catch (err) {
    console.error("[lead] webhook failed", err instanceof Error ? err.message : err);
    return json(502, { error: "We could not save your request just now. Please try again in a minute." });
  }

  return json(200, { ok: true, leadId });
}
