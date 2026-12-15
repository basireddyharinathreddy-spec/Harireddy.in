import crypto from "crypto";
import { cookies } from "next/headers";

const STAFF_COOKIE_NAME = "myra_staff_session";

function getSecret(): string {
  return (
    process.env.STAFF_SESSION_SECRET ||
    process.env.ADMIN_SESSION_SECRET ||
    "myra-staff-local-dev-secret"
  );
}

export interface StaffSessionPayload {
  email: string;
  exp: number;
}

export function signStaffToken(payload: StaffSessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyStaffToken(token: string): StaffSessionPayload | null {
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
    ) as StaffSessionPayload;
    if (!decoded.exp || decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function getStaffSession(): Promise<StaffSessionPayload | null> {
  const store = await cookies();
  const token = store.get(STAFF_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyStaffToken(token);
}

export function getStaffCookieName(): string {
  return STAFF_COOKIE_NAME;
}

export function validateStaffCredentials(
  email: string,
  password: string
): boolean {
  const configuredEmail =
    process.env.STAFF_ADMIN_EMAIL ||
    process.env.ADMIN_EMAIL ||
    "";
  const configuredPassword =
    process.env.STAFF_ADMIN_PASSWORD ||
    process.env.ADMIN_PASSWORD ||
    "";

  if (!configuredEmail || !configuredPassword) {
    return false;
  }

  return (
    email.trim().toLowerCase() === configuredEmail.toLowerCase() &&
    password === configuredPassword
  );
}
