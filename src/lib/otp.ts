import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

/**
 * Phone verification by one-time code.
 * OTP_PROVIDER=whatsapp: the code goes out as a WhatsApp authentication template through Meta's
 *                    WhatsApp Cloud API (WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_OTP_TEMPLATE,
 *                    optional WHATSAPP_OTP_LANG, default "en", and WHATSAPP_GRAPH_VERSION, default "v23.0").
 *                    The server keeps no state: a signed, httpOnly challenge cookie holds the phone, the
 *                    expiry and an HMAC of the code, never the code itself.
 * OTP_PROVIDER=msg91-whatsapp: same WhatsApp authentication template and challenge cookie, sent through
 *                    MSG91's WhatsApp API (MSG91_AUTHKEY, MSG91_WA_NUMBER = the integrated sender number,
 *                    MSG91_WA_TEMPLATE, MSG91_WA_NAMESPACE, optional MSG91_WA_LANG, default "en").
 * OTP_PROVIDER=msg91: MSG91 SendOTP v5 generates, sends and checks the code (MSG91_AUTHKEY, MSG91_OTP_TEMPLATE_ID).
 * OTP_PROVIDER=dev:   local testing only; the code is printed in the server log. Refused in production.
 * Unset:              OTP is off and the forms submit without it.
 * After a correct code, the browser gets a signed, httpOnly cookie that /api/lead checks.
 */

export type OtpProvider = "whatsapp" | "msg91-whatsapp" | "msg91" | "dev" | "";

export function otpProvider(): OtpProvider {
  const p = (process.env.OTP_PROVIDER || "").toLowerCase();
  if (p === "whatsapp") return "whatsapp";
  if (p === "msg91-whatsapp") return "msg91-whatsapp";
  if (p === "msg91") return "msg91";
  if (p === "dev" && process.env.NODE_ENV !== "production") return "dev";
  return "";
}

export const otpEnabled = () => otpProvider() !== "";

/** Where the student should look for the code; shown in the form's messages. */
const viaWhatsApp = () => otpProvider() === "whatsapp" || otpProvider() === "msg91-whatsapp";
export const otpChannel = (): "WhatsApp" | "SMS" => (viaWhatsApp() ? "WhatsApp" : "SMS");

const COOKIE = "sm_otp";
const VERIFIED_FOR_MS = 30 * 60 * 1000;
const DEV_CODE_TTL_MS = 10 * 60 * 1000;

function secret(): string {
  const s = process.env.OTP_SIGNING_SECRET;
  if (!s || s.length < 32) throw new Error("OTP_SIGNING_SECRET must be set to at least 32 random characters");
  return s;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

/** Cookie value proving this phone was verified, valid for 30 minutes. */
export function verifiedCookie(phone: string): { name: string; value: string; maxAge: number } {
  const payload = `${phone}.${Date.now() + VERIFIED_FOR_MS}`;
  return { name: COOKIE, value: `${payload}.${sign(payload)}`, maxAge: VERIFIED_FOR_MS / 1000 };
}

export function isVerified(cookieValue: string | undefined, phone: string): boolean {
  if (!cookieValue) return false;
  const parts = cookieValue.split(".");
  if (parts.length !== 3) return false;
  const [p, exp, sig] = parts;
  if (p !== phone || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  const expected = Buffer.from(sign(`${p}.${exp}`));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export const OTP_COOKIE = COOKIE;

/* ---------- whatsapp provider: stateless challenge cookie ---------- */
export const CHALLENGE_COOKIE = "sm_otp_ch";
const WA_CODE_TTL_MS = 10 * 60 * 1000;
type Cookie = { name: string; value: string; maxAge: number };

function codeMac(phone: string, exp: string, code: string): string {
  return sign(`wa:${phone}:${exp}:${code}`);
}

function challengeFor(phone: string, code: string): Cookie {
  const exp = String(Date.now() + WA_CODE_TTL_MS);
  return { name: CHALLENGE_COOKIE, value: `${phone}.${exp}.${codeMac(phone, exp, code)}`, maxAge: WA_CODE_TTL_MS / 1000 };
}

function challengeMatches(challenge: string | undefined, phone: string, code: string): "ok" | "expired" | "wrong" {
  if (!challenge) return "expired";
  const parts = challenge.split(".");
  if (parts.length !== 3) return "expired";
  const [p, exp, mac] = parts;
  if (p !== phone || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return "expired";
  const expected = Buffer.from(codeMac(p, exp, code));
  const given = Buffer.from(mac);
  return expected.length === given.length && timingSafeEqual(expected, given) ? "ok" : "wrong";
}

async function sendWhatsApp(phone: string, code: string): Promise<boolean> {
  const token = process.env.WHATSAPP_TOKEN;
  const numberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const template = process.env.WHATSAPP_OTP_TEMPLATE;
  if (!token || !numberId || !template) return false;
  const version = process.env.WHATSAPP_GRAPH_VERSION || "v23.0";
  const body = {
    messaging_product: "whatsapp",
    to: `91${phone}`,
    type: "template",
    template: {
      name: template,
      language: { code: process.env.WHATSAPP_OTP_LANG || "en" },
      // Authentication templates carry the code in the body and again in the copy-code button.
      components: [
        { type: "body", parameters: [{ type: "text", text: code }] },
        { type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: code }] },
      ],
    },
  };
  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${encodeURIComponent(numberId)}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) return true;
    const data = (await res.json().catch(() => ({}))) as { error?: { message?: string; code?: number } };
    console.error("[otp] whatsapp send failed", res.status, data.error?.code, data.error?.message);
  } catch (e) {
    console.error("[otp] whatsapp send error", e instanceof Error ? e.message : e);
  }
  return false;
}

/* ---------- dev provider: codes kept in memory, printed to the server log ---------- */
const devCodes = new Map<string, { code: string; exp: number }>();

/* ---------- send and check ---------- */

async function sendMsg91WhatsApp(phone: string, code: string): Promise<boolean> {
  const authkey = process.env.MSG91_AUTHKEY;
  const number = process.env.MSG91_WA_NUMBER;
  const template = process.env.MSG91_WA_TEMPLATE;
  const namespace = process.env.MSG91_WA_NAMESPACE;
  if (!authkey || !number || !template || !namespace) return false;
  const body = {
    integrated_number: number,
    content_type: "template",
    payload: {
      messaging_product: "whatsapp",
      type: "template",
      template: {
        name: template,
        language: { code: process.env.MSG91_WA_LANG || "en", policy: "deterministic" },
        namespace,
        to_and_components: [
          {
            to: [`91${phone}`],
            components: {
              body_1: { type: "text", value: code },
              button_1: { subtype: "url", type: "text", value: code },
            },
          },
        ],
      },
    },
  };
  try {
    const res = await fetch("https://api.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/", {
      method: "POST",
      headers: { authkey, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
    const data = (await res.json().catch(() => ({}))) as { status?: string; type?: string; message?: string; hasError?: boolean };
    if (res.ok && data.hasError !== true && data.type !== "error" && data.status !== "fail") return true;
    console.error("[otp] msg91 whatsapp send failed", res.status, data.message);
  } catch (e) {
    console.error("[otp] msg91 whatsapp send error", e instanceof Error ? e.message : e);
  }
  return false;
}

type Result = { ok: true } | { ok: false; message: string };
type SendResult = { ok: true; challenge?: Cookie } | { ok: false; message: string };

export async function sendOtp(phone: string): Promise<SendResult> {
  const provider = otpProvider();
  if (provider === "whatsapp" || provider === "msg91-whatsapp") {
    const code = String(randomInt(100000, 1000000));
    const sent = provider === "whatsapp" ? await sendWhatsApp(phone, code) : await sendMsg91WhatsApp(phone, code);
    if (sent) return { ok: true, challenge: challengeFor(phone, code) };
    return { ok: false, message: "We could not send the code on WhatsApp. Check the number is on WhatsApp, or try again in a minute." };
  }
  if (provider === "dev") {
    const code = String(randomInt(100000, 1000000));
    devCodes.set(phone, { code, exp: Date.now() + DEV_CODE_TTL_MS });
    console.info(`[otp:dev] code for ${phone.slice(0, 2)}******${phone.slice(-2)}: ${code}`);
    return { ok: true };
  }
  if (provider === "msg91") {
    const authkey = process.env.MSG91_AUTHKEY;
    const template = process.env.MSG91_OTP_TEMPLATE_ID;
    if (!authkey || !template) return { ok: false, message: "OTP is not configured yet." };
    const url = new URL("https://control.msg91.com/api/v5/otp");
    url.searchParams.set("template_id", template);
    url.searchParams.set("mobile", `91${phone}`);
    url.searchParams.set("otp_length", "6");
    url.searchParams.set("otp_expiry", "10");
    try {
      const res = await fetch(url, { method: "POST", headers: { authkey, "Content-Type": "application/json" }, body: "{}", signal: AbortSignal.timeout(10000) });
      const data = (await res.json().catch(() => ({}))) as { type?: string; message?: string };
      if (res.ok && data.type === "success") return { ok: true };
      console.error("[otp] msg91 send failed", res.status, data.message);
    } catch (e) {
      console.error("[otp] msg91 send error", e instanceof Error ? e.message : e);
    }
    return { ok: false, message: "We could not send the code. Try again in a minute." };
  }
  return { ok: false, message: "OTP is not configured." };
}

export async function checkOtp(phone: string, code: string, challenge?: string): Promise<Result> {
  const provider = otpProvider();
  if (provider === "whatsapp" || provider === "msg91-whatsapp") {
    const r = challengeMatches(challenge, phone, code);
    if (r === "ok") return { ok: true };
    return { ok: false, message: r === "expired" ? "That code has expired. Send a new one." : "That code is not right. Check WhatsApp and try again." };
  }
  if (provider === "dev") {
    const entry = devCodes.get(phone);
    if (!entry || entry.exp < Date.now()) return { ok: false, message: "That code has expired. Send a new one." };
    const a = Buffer.from(entry.code);
    const b = Buffer.from(code);
    if (a.length === b.length && timingSafeEqual(a, b)) {
      devCodes.delete(phone);
      return { ok: true };
    }
    return { ok: false, message: "That code is not right. Check the SMS and try again." };
  }
  if (provider === "msg91") {
    const authkey = process.env.MSG91_AUTHKEY;
    if (!authkey) return { ok: false, message: "OTP is not configured yet." };
    const url = new URL("https://control.msg91.com/api/v5/otp/verify");
    url.searchParams.set("otp", code);
    url.searchParams.set("mobile", `91${phone}`);
    try {
      const res = await fetch(url, { method: "GET", headers: { authkey }, signal: AbortSignal.timeout(10000) });
      const data = (await res.json().catch(() => ({}))) as { type?: string; message?: string };
      if (res.ok && data.type === "success") return { ok: true };
      return { ok: false, message: "That code is not right or has expired. Check the SMS and try again." };
    } catch (e) {
      console.error("[otp] msg91 verify error", e instanceof Error ? e.message : e);
      return { ok: false, message: "We could not check the code. Try again in a minute." };
    }
  }
  return { ok: false, message: "OTP is not configured." };
}
