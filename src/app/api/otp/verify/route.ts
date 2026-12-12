import type { NextRequest } from "next/server";
import { normalisePhone, rateLimit } from "@/lib/lead";
import { CHALLENGE_COOKIE, checkOtp, otpChannel, otpEnabled, verifiedCookie } from "@/lib/otp";

const TEN_MIN = 10 * 60 * 1000;
const json = (status: number, body: Record<string, unknown>) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  if (!otpEnabled()) return json(404, { error: "OTP is off." });
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) return json(403, { error: "Not allowed." });
  const raw = await req.text();
  if (raw.length > 512) return json(413, { error: "Too large." });
  let phone = "";
  let code = "";
  try {
    const b = JSON.parse(raw) as { phone?: unknown; code?: unknown };
    phone = normalisePhone(String(b.phone ?? ""));
    code = String(b.code ?? "").trim();
  } catch {
    return json(400, { error: "The request could not be read." });
  }
  if (!/^[6-9]\d{9}$/.test(phone)) return json(422, { error: "Please enter a valid 10-digit mobile number.", field: "phone" });
  if (!/^\d{4,8}$/.test(code)) return json(422, { error: `Enter the code from the ${otpChannel()} message.`, field: "otp" });

  // Stops guessing: five tries per number every 10 minutes.
  if (!rateLimit(`otp-verify:${phone}`, 5, TEN_MIN)) return json(429, { error: "Too many wrong codes. Wait 10 minutes and request a new one." });

  const result = await checkOtp(phone, code, req.cookies.get(CHALLENGE_COOKIE)?.value);
  if (!result.ok) return json(422, { error: result.message, field: "otp" });

  const c = verifiedCookie(phone);
  const res = json(200, { ok: true });
  // A used code cannot be used again: clear the WhatsApp challenge.
  res.headers.append("Set-Cookie", `${CHALLENGE_COOKIE}=; Path=/api/otp; Max-Age=0; HttpOnly; SameSite=Strict${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
  res.headers.append("Set-Cookie", `${c.name}=${c.value}; Path=/api/lead; Max-Age=${c.maxAge}; HttpOnly; SameSite=Strict${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
  return res;
}
