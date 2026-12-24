import { createHash, createHmac, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "eow_admin";
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 12; // 12 hours

function sessionSecret(): string | null {
  const value = process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD;
  return value && value.length >= 8 ? value : null;
}

export function adminConfigured(): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  return !!pw && pw.length >= 8;
}

export function passwordMatches(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const a = createHash("sha256").update(candidate).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export function createSessionToken(now = Date.now()): string {
  const secret = sessionSecret();
  if (!secret) throw new Error("Session secret unavailable");
  const exp = now + ADMIN_COOKIE_MAX_AGE * 1000;
  const payload = `admin.${exp}`;
  const sig = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const secret = sessionSecret();
  if (!secret) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expRaw, sig] = parts;
  if (role !== "admin") return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const expected = createHmac("sha256", secret).update(`${role}.${expRaw}`).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
