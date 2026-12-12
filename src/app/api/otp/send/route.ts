import type { NextRequest } from "next/server";
import { normalisePhone, rateLimit } from "@/lib/lead";
import { otpEnabled, sendOtp } from "@/lib/otp";

const TEN_MIN = 10 * 60 * 1000;
const json = (status: number, body: Record<string, unknown>) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : req.headers.get("x-real-ip") || "unknown").trim();
}

export async function POST(req: NextRequest) {
  if (!otpEnabled()) return json(404, { error: "OTP is off." });
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) return json(403, { error: "Not allowed." });
  const raw = await req.text();
  if (raw.length > 512) return json(413, { error: "Too large." });
  let phone = "";
  try {
    phone = normalisePhone(String((JSON.parse(raw) as { phone?: unknown }).phone ?? ""));
  } catch {
    return json(400, { error: "The request could not be read." });
  }
  if (!/^[6-9]\d{9}$/.test(phone)) return json(422, { error: "Please enter a valid 10-digit mobile number.", field: "phone" });

  // Each SMS costs money: cap sends per number and per connection.
  if (!rateLimit(`otp-ip:${clientIp(req)}`, 6, TEN_MIN)) return json(429, { error: "Too many codes requested. Wait 10 minutes." });
  if (!rateLimit(`otp-phone:${phone}`, 3, TEN_MIN)) return json(429, { error: "Too many codes for this number. Wait 10 minutes." });

  const result = await sendOtp(phone);
  if (!result.ok) return json(502, { error: result.message });
  const res = json(200, { ok: true });
  // WhatsApp provider: the signed challenge (no code inside) goes back with the verify request only.
  if (result.challenge) {
    const c = result.challenge;
    res.headers.append("Set-Cookie", `${c.name}=${c.value}; Path=/api/otp; Max-Age=${c.maxAge}; HttpOnly; SameSite=Strict${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
  }
  return res;
}
