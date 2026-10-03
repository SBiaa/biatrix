import { createHash, timingSafeEqual } from "crypto";

export const ADMIN_SESSION_COOKIE = "trixbia_admin_session";

function requireAdminPassword(): string {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    throw new Error("ADMIN_PASSWORD não está configurada nas variáveis de ambiente.");
  }
  return password;
}

/** Deterministic session token derived from the admin password — no database, no expiry. */
export function getExpectedSessionToken(): string {
  return createHash("sha256").update(`trixbia-admin-session:${requireAdminPassword()}`).digest("hex");
}

export function isCorrectPassword(candidate: string): boolean {
  const expected = Buffer.from(requireAdminPassword());
  const given = Buffer.from(candidate);
  if (given.length !== expected.length) return false;
  return timingSafeEqual(given, expected);
}

export function isValidSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  return token === getExpectedSessionToken();
}
