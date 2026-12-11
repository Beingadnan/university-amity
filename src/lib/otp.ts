import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

/**
 * Phone verification by one-time code.
 * OTP_PROVIDER=msg91: MSG91 SendOTP v5 generates, sends and checks the code (MSG91_AUTHKEY, MSG91_OTP_TEMPLATE_ID).
 * OTP_PROVIDER=dev:   local testing only; the code is printed in the server log. Refused in production.
 * Unset:              OTP is off and the forms submit without it.
 * After a correct code, the browser gets a signed, httpOnly cookie that /api/lead checks.
 */

export type OtpProvider = "msg91" | "dev" | "";

export function otpProvider(): OtpProvider {
  const p = (process.env.OTP_PROVIDER || "").toLowerCase();
  if (p === "msg91") return "msg91";
  if (p === "dev" && process.env.NODE_ENV !== "production") return "dev";
  return "";
}

export const otpEnabled = () => otpProvider() !== "";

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

/* ---------- dev provider: codes kept in memory, printed to the server log ---------- */
const devCodes = new Map<string, { code: string; exp: number }>();

/* ---------- send and check ---------- */

type Result = { ok: true } | { ok: false; message: string };

export async function sendOtp(phone: string): Promise<Result> {
  const provider = otpProvider();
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

export async function checkOtp(phone: string, code: string): Promise<Result> {
  const provider = otpProvider();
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
