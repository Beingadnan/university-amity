/**
 * Indian mobile number checks, shared by the form (instant feedback) and the API (the trusted check).
 * A pattern check cannot prove a number is real; only an OTP can. These rules block the obvious fakes.
 */

/** Keeps digits only and drops a +91 / 0091 / 91 / 0 prefix when 10 digits remain. */
export function normalisePhone(raw: string): string {
  const d = String(raw).replace(/\D/g, "");
  const m = d.match(/^(?:0091|91|0)([6-9]\d{9})$/);
  return m ? m[1] : d;
}

/** Digits for the input box while typing: prefix removed, at most 10 digits. */
export function phoneInputValue(raw: string): string {
  const d = String(raw).replace(/\D/g, "");
  if (d.length > 10) {
    const m = d.match(/^(?:0091|91|0)(\d{1,10})/);
    if (m) return m[1].slice(0, 10);
  }
  return d.slice(0, 10);
}

const MESSAGE = "Enter a valid 10-digit Indian mobile number.";

/** Returns an error message, or null when the number passes. Expects a normalised number. */
export function phoneProblem(phone: string): string | null {
  if (!/^\d{10}$/.test(phone)) return "Enter a 10-digit Indian mobile number.";
  if (!/^[6-9]/.test(phone)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
  if (/(\d)\1{6}/.test(phone)) return MESSAGE; // 7 or more of the same digit in a row (9999999999, 9000000012)
  if (/^(\d\d)\1{4}$/.test(phone)) return MESSAGE; // 9898989898
  if (/^(\d{5})\1$/.test(phone)) return MESSAGE; // 9876598765, 6000060000
  if ("01234567890123456789".includes(phone) || "98765432109876543210".includes(phone)) return MESSAGE; // 6789012345, 9876543210
  return null;
}
