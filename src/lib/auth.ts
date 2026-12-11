import crypto from "crypto";
import { cookies } from "next/headers";
import type { AdminRole } from "@/types/platform";

const COOKIE_NAME = "myra_admin_session";

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "myra-local-dev-secret-change-in-production"
  );
}

export interface AdminSessionPayload {
  email: string;
  role: AdminRole;
  fullName: string;
  exp: number;
}

export function signSessionToken(payload: AdminSessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): AdminSessionPayload | null {
  try {
    const [encoded, sig] = token.split(".");
    if (!encoded || !sig) return null;
    const expected = crypto
      .createHmac("sha256", getSecret())
      .update(encoded)
      .digest("base64url");
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return null;
    }
    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSessionPayload;
    if (!decoded.exp || decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function getAdminCookieName(): string {
  return COOKIE_NAME;
}

export function validateAdminCredentials(
  email: string,
  password: string
): { ok: true; role: AdminRole; fullName: string } | { ok: false } {
  const configuredEmail =
    process.env.ADMIN_EMAIL || "admin@myraeducationalservices.local";
  const configuredPassword = process.env.ADMIN_PASSWORD || "MyraAdmin@2026";

  if (
    email.trim().toLowerCase() === configuredEmail.toLowerCase() &&
    password === configuredPassword
  ) {
    return { ok: true, role: "super_admin", fullName: "MYRA Administrator" };
  }

  return { ok: false };
}
